// ================== PRIMER FORMULARIO ==================
document.addEventListener("DOMContentLoaded", () => {
    const btnContinuar = document.getElementById("btnContinuar");
    const registroContainer = document.querySelector(".registro-container");
    const formAdicional = document.getElementById("form-adicional");
    const formExtra = document.getElementById("formExtra");

    btnContinuar.addEventListener("click", function () {
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();
        const usuario = document.getElementById("usuario").value.trim();
        const nombre = document.getElementById("nombre").value.trim();
        const apellido = document.getElementById("apellido").value.trim();
        const pais = document.getElementById("pais").value;
        const telefono = document.getElementById("telefono").value.trim();
        const aceptar = document.getElementById("aceptar").checked;

        if (!email || !password || !usuario || !nombre || !apellido || !pais || !telefono) {
            alert("Por favor completa todos los campos.");
            return;
        }

        if (password.length < 6) {
            alert("La contraseña debe tener al menos 6 caracteres.");
            return;
        }

        if (!aceptar) {
            alert("Debes aceptar los Términos y Condiciones.");
            return;
        }

        // Ocultamos la tarjeta del primer formulario
        registroContainer.classList.add("hidden");

        // Mostramos el segundo bloque
        formAdicional.classList.remove("hidden");

        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // ================== SEGUNDO FORMULARIO ==================
    formExtra.addEventListener("submit", function (e) {
        e.preventDefault();

        const direccion = document.getElementById("direccion").value.trim();
        const ciudad = document.getElementById("ciudad").value.trim();
        const postal = document.getElementById("postal").value.trim();
        const nacimiento = document.getElementById("nacimiento").value;

        if (!direccion || !ciudad || !nacimiento) {
            alert("Por favor completa toda la información adicional requerida.\n Los campos de empresa y RNC/Tax ID son opcionales.");
            return;
        }

        alert("Registro completado correctamente. Ahora puedes iniciar sesión, redirigiendo...");

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1800);
    });

});
