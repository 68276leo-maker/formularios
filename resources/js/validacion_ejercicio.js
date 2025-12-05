(function () {

    const form = document.getElementById("formRegistro");

    const nombre = document.getElementById("nombre");
    const email = document.getElementById("email");
    const telefono = document.getElementById("telefono");
    const nacimiento = document.getElementById("nacimiento");
    const pais = document.getElementById("pais");
    const archivo = document.getElementById("archivo");

    const radiosEntrada = document.getElementsByName("entrada");

    /* ------------------ País dinámico ------------------ */
    const listaPaises = ["México", "Colombia", "Argentina", "Chile", "Perú", "España"];

    listaPaises.forEach(p => {
        const opt = document.createElement("option");
        opt.value = p.toLowerCase();
        opt.textContent = p;
        pais.appendChild(opt);
    });

    /* ---------------- VALIDACIONES ---------------- */

    function validar() {
        let ok = true;

        // Nombre
        if (nombre.value.trim() === "") {
            nombre.setCustomValidity("El nombre es obligatorio");
            document.getElementById("error-nombre").textContent = nombre.validationMessage;
            ok = false;
        } else {
            nombre.setCustomValidity("");
            document.getElementById("error-nombre").textContent = "";
        }

        // Email
        if (!email.validity.valid) {
            email.setCustomValidity("Debes ingresar un correo válido");
            document.getElementById("error-email").textContent = email.validationMessage;
            ok = false;
        } else {
            email.setCustomValidity("");
            document.getElementById("error-email").textContent = "";
        }

        // Teléfono
        if (!/^[0-9]{10}$/.test(telefono.value)) {
            telefono.setCustomValidity("El teléfono debe tener exactamente 10 dígitos");
            document.getElementById("error-telefono").textContent = telefono.validationMessage;
            ok = false;
        } else {
            telefono.setCustomValidity("");
            document.getElementById("error-telefono").textContent = "";
        }

        // Fecha de nacimiento
        if (!nacimiento.value) {
            nacimiento.setCustomValidity("La fecha de nacimiento es obligatoria");
            document.getElementById("error-nacimiento").textContent = nacimiento.validationMessage;
            ok = false;
        } else {
            nacimiento.setCustomValidity("");
            document.getElementById("error-nacimiento").textContent = "";
        }

        // País
        if (pais.value === "") {
            pais.setCustomValidity("Selecciona un país");
            document.getElementById("error-pais").textContent = pais.validationMessage;
            ok = false;
        } else {
            pais.setCustomValidity("");
            document.getElementById("error-pais").textContent = "";
        }

        // Entrada (radio)
        let seleccionado = false;
        radiosEntrada.forEach(r => { if (r.checked) seleccionado = true; });

        if (!seleccionado) {
            document.getElementById("error-entrada").textContent = "Selecciona un tipo de entrada";
            ok = false;
        } else {
            document.getElementById("error-entrada").textContent = "";
        }

        // Archivo
        if (!archivo.files.length) {
            archivo.setCustomValidity("Debes subir un archivo PDF o imagen");
            document.getElementById("error-archivo").textContent = archivo.validationMessage;
            ok = false;
        } else {
            const file = archivo.files[0];
            const valido =
                file.type === "application/pdf" ||
                file.type.startsWith("image/");

            if (!valido) {
                archivo.setCustomValidity("El archivo debe ser PDF o imagen");
                document.getElementById("error-archivo").textContent = archivo.validationMessage;
                ok = false;
            } else {
                archivo.setCustomValidity("");
                document.getElementById("error-archivo").textContent = "";
            }
        }

        return ok;
    }

    /* Evento submit */
    form.addEventListener("submit", function (e) {
        if (!validar()) {
            e.preventDefault();
        }
    });

})();