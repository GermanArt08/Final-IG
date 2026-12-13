document.addEventListener("DOMContentLoaded", function() {

    // Obtener los elementos principales del formulario.
    const form = document.querySelector("#formContacto");
    // Abre un chat directo al WhatsApp de contacto.
    const enlaceWhatsapp = document.querySelector("#detalleWhatsapp");
    const numeroWhatsApp = "5491153856084"; // Formato internacional, sin + ni espacios.
    if (enlaceWhatsapp) {
        const mensaje = "Hola, estaba mirando tu página y quería saber...";
        enlaceWhatsapp.href = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;
    }


    // Si el script se carga en una página que no tiene este formulario, no continúa.
    if (!form) {
        return;
    }

    const contador = document.querySelector("#contadorMensaje");
    const estadoEnvio = document.querySelector("#estado-envio");
    const MAX = 500;
    const MIN = 20;
    const MAX_ARCHIVOS = 1;
    const MAX_TAMANO_ARCHIVO = 25 * 1000 * 1000;

    const SUPABASE_FUNCTION_URL = "https://mydbodtqyaxmtsvuligy.supabase.co/functions/v1/contacto";
    const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_XzjGTO-Kk4fV_0HuZxIR8A_nxD48o7b";
    const botonEnviar = form.querySelector('button[type="submit"]');

    // Relacionar cada motivo con su campo opcional de archivo.
    const camposArchivo = [
        {
            motivo: "encargo-cuadro",
            contenedor: document.querySelector("#campo-archivo-cuadro"),
            input: form.elements.archivoCuadro,
            ayuda: "ayuda-archivo-cuadro",
            error: "error-archivo-cuadro"
        },
        {
            motivo: "encargo-prop",
            contenedor: document.querySelector("#campo-archivo-prop"),
            input: form.elements.archivoProp,
            ayuda: "ayuda-archivo-prop",
            error: "error-archivo-prop"
        },
        {
            motivo: "cosplay",
            contenedor: document.querySelector("#campo-archivo-cosplay"),
            input: form.elements.archivoCosplay,
            ayuda: "ayuda-archivo-cosplay",
            error: "error-archivo-cosplay"
        }
    ];

    const campoTituloOtro = document.querySelector("#campo-titulo-otro");
    const inputTituloOtro = form.elements.tituloOtro;

    function mostrarEstado(mensaje, clase) {
        estadoEnvio.textContent = mensaje;
        estadoEnvio.classList.remove("text-danger", "text-success", "text-warning");
        if (clase) {
            estadoEnvio.classList.add(clase);
        }
    }

    // Mostrar el error y marcar el control para lectores de pantalla.
    function mostrarError(input, idError, mensaje) {
        const elementoError = document.querySelector(`#${idError}`);
        elementoError.textContent = mensaje;
        input.classList.toggle("is-invalid", mensaje !== "");

        if (mensaje) {
            input.setAttribute("aria-invalid", "true");
        } else {
            input.removeAttribute("aria-invalid");
        }

        return mensaje === "";
    }

    // Mostrar solo los controles correspondientes al motivo seleccionado.
    function actualizarCamposCondicionales() {
        const motivo = form.elements.motivo.value;
        camposArchivo.forEach(function(campo) {
            const mostrar = motivo === campo.motivo;
            campo.contenedor.hidden = !mostrar;
            campo.input.disabled = !mostrar;
            campo.input.multiple = MAX_ARCHIVOS > 1;
            document.querySelector(`#${campo.ayuda}`).textContent =
                MAX_ARCHIVOS === 1
                    ? "Podés adjuntar un solo archivo de hasta 25 MB. Si necesitás enviar varios, unilos en un archivo .zip."
                    : "Podés adjuntar hasta " + MAX_ARCHIVOS + " archivos de hasta 25 MB cada uno. Si necesitás enviar más, unilos en un archivo .zip.";

            if (!mostrar) {
                // Al cambiar de motivo, descartar el archivo del motivo anterior.
                campo.input.value = "";
                mostrarError(campo.input, campo.error, "");
            }
        });

        const esOtroMotivo = motivo === "otro";
        campoTituloOtro.hidden = !esOtroMotivo;
        inputTituloOtro.disabled = !esOtroMotivo;
        inputTituloOtro.required = esOtroMotivo;
        inputTituloOtro.setAttribute("aria-required", String(esOtroMotivo));

        if (!esOtroMotivo) {
            inputTituloOtro.value = "";
            mostrarError(inputTituloOtro, "error-titulo-otro", "");
        }

    }

    // Validar el nombre.
    function validarNombre() {
        const nombre = form.elements.nombre.value.trim();
        let error = "";

        if (nombre === "") {
            error = "Escribí tu nombre.";
        } else if (nombre.length < 2) {
            error = "El nombre debe tener al menos 2 caracteres.";
        } else if (nombre.length > 60) {
            error = "El nombre no puede superar los 60 caracteres.";
        } else if (!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' -]+$/.test(nombre)) {
            error = "Usá letras, espacios, apóstrofes o guiones.";
        }

        return mostrarError(form.elements.nombre, "error-nombre", error);
    }

    // Validar el formato del correo electrónico.
    function validarEmail() {
        const email = form.elements.email.value.trim();
        let error = "";

        if (email === "") {
            error = "Escribí tu correo electrónico.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
            error = "El formato debe ser nombre@dominio.com.";
        }

        return mostrarError(form.elements.email, "error-email", error);
    }

    // Comprobar que se haya elegido un motivo.
    function validarMotivo() {
        const motivo = form.elements.motivo.value;
        const error = motivo === "" ? "Elegí el motivo de tu mensaje." : "";

        return mostrarError(form.elements.motivo, "error-motivo", error);
    }

    // El título aparece y es obligatorio solamente para "Otro motivo".
    function validarTituloOtro() {
        if (form.elements.motivo.value !== "otro") {
            return mostrarError(inputTituloOtro, "error-titulo-otro", "");
        }

        const titulo = inputTituloOtro.value.trim();
        let error = "";

        if (titulo === "") {
            error = "Escribí un título para tu mensaje.";
        } else if (titulo.length > 100) {
            error = "El título no puede superar los 100 caracteres.";
        }

        return mostrarError(inputTituloOtro, "error-titulo-otro", error);
    }

    // Los adjuntos son opcionales. El control no tiene el atributo multiple;
    // esta comprobación agrega una segunda defensa ante más de un archivo.
    function validarArchivo() {
        let valido = true;

        camposArchivo.forEach(function(campo) {
            if (campo.contenedor.hidden) {
                return;
            }

            let error = "";

            if (campo.input.files.length > MAX_ARCHIVOS) {
                error = MAX_ARCHIVOS === 1
                    ? "Podés adjuntar un solo archivo."
                    : "Podés adjuntar hasta " + MAX_ARCHIVOS + " archivos.";
            } else {
                Array.from(campo.input.files).forEach(function(archivo) {
                    if (archivo.size > MAX_TAMANO_ARCHIVO) {
                        error = "Cada archivo puede pesar como máximo 25 MB.";
                    }
                });
            }

            if (!mostrarError(campo.input, campo.error, error)) {
                valido = false;
            }
        });

        return valido;
    }

    // El mensaje es obligatorio y debe tener entre 20 y 500 caracteres.
    function validarMensaje() {
        const mensaje = form.elements.mensaje.value.trim();
        let error = "";

        if (mensaje === "") {
            error = "Escribí tu mensaje.";
        } else if (mensaje.length < MIN) {
            error = "Contá un poco más: faltan " + (MIN - mensaje.length) + " caracteres.";
        } else if (mensaje.length > MAX) {
            error = "El mensaje supera el máximo de " + MAX + " caracteres.";
        }

        return mostrarError(form.elements.mensaje, "error-mensaje", error);
    }

    // Actualizar el contador mientras se escribe.
    form.elements.mensaje.addEventListener("input", function() {
        contador.textContent = form.elements.mensaje.value.length + " / " + MAX;
    });

    // Actualizar los campos condicionales cuando cambia el motivo.
    form.elements.motivo.addEventListener("change", function() {
        actualizarCamposCondicionales();
        validarMotivo();
    });

    // Volver a validar un campo cuando se corrige, pero solo si ya mostraba error.
    [
        { input: form.elements.nombre, validar: validarNombre },
        { input: form.elements.email, validar: validarEmail },
        { input: form.elements.mensaje, validar: validarMensaje },
        { input: inputTituloOtro, validar: validarTituloOtro }
    ].forEach(function(campo) {
        campo.input.addEventListener("input", function() {
            if (campo.input.classList.contains("is-invalid")) {
                campo.validar();
            }
        });
    });

    camposArchivo.forEach(function(campo) {
        campo.input.addEventListener("change", function() {
            if (campo.input.classList.contains("is-invalid")) {
                validarArchivo();
            }
        });
    });

    // Enviar con FormData conserva el archivo adjunto y los campos del formulario.
    async function enviarConSupabase() {
        botonEnviar.disabled = true;
        botonEnviar.textContent = "Enviando...";
        mostrarEstado("Enviando tu mensaje...");

        try {
            const datosFormulario = new FormData(form);

            // No mandar controles de archivo vacíos como adjuntos.
            camposArchivo.forEach(function(campo) {
                if (campo.input.files.length === 0) {
                    datosFormulario.delete(campo.input.name);
                }
            });

            const respuesta = await fetch(SUPABASE_FUNCTION_URL, {
                method: "POST",
                headers: {
                    apikey: SUPABASE_PUBLISHABLE_KEY
                },
                body: datosFormulario
            });

            const datosRespuesta = await respuesta.json().catch(function() {
                return {};
            });

            if (!respuesta.ok) {
                let detalle = datosRespuesta.error || datosRespuesta.message || "";

                if (Array.isArray(datosRespuesta.errors) && datosRespuesta.errors.length > 0) {
                    detalle = datosRespuesta.errors.map(function(error) {
                        const codigo = error.code || "";
                        const campo = error.field ? " (" + error.field + ")" : "";
                        const mensaje = error.message ? ": " + error.message : "";
                        return codigo + campo + mensaje;
                    }).join("; ");
                }

                throw new Error(
                    detalle || "Supabase respondió con el estado " + respuesta.status + "."
                );
            }

            mostrarEstado("Tu mensaje se envió correctamente. ¡Gracias!", "text-success");
            form.reset();
            contador.textContent = "0 / " + MAX;
            form.querySelectorAll(".invalid-feedback").forEach(function(error) {
                error.textContent = "";
            });
            form.querySelectorAll(".is-invalid").forEach(function(campo) {
                campo.classList.remove("is-invalid");
                campo.removeAttribute("aria-invalid");
            });
            actualizarCamposCondicionales();
        } catch (error) {
            mostrarEstado(
                "Supabase no aceptó el envío: " + error.message,
                "text-danger"
            );
        } finally {
            botonEnviar.disabled = false;
            botonEnviar.textContent = "Enviar mensaje";
        }
    }

    // Comprobar todos los campos al intentar enviar el formulario.
    form.addEventListener("submit", async function(event) {
        event.preventDefault();

        let valido = true;

        if (!validarNombre()) valido = false;
        if (!validarEmail()) valido = false;
        if (!validarMotivo()) valido = false;
        if (!validarTituloOtro()) valido = false;
        if (!validarArchivo()) valido = false;
        if (!validarMensaje()) valido = false;

        if (valido) {
            if (!SUPABASE_FUNCTION_URL || !SUPABASE_PUBLISHABLE_KEY) {
                mostrarEstado(
                    "Formulario válido. Falta configurar la URL o la clave pública de Supabase.",
                    "text-danger"
                );
                estadoEnvio.focus();
                return;
            }

            await enviarConSupabase();
        } else {
            mostrarEstado("Revisá los campos señalados antes de continuar.", "text-danger");

            // Llevar el foco al primer campo inválido para facilitar la corrección.
            const primerCampoInvalido = form.querySelector('[aria-invalid="true"]');
            if (primerCampoInvalido) {
                primerCampoInvalido.focus();
            }
        }
    });

    // Preparar el formulario en el estado inicial.
    actualizarCamposCondicionales();
});
