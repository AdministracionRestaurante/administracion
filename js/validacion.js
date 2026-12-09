const correo = "admin@gmail.com";
const clave = "admin123";

const formulario = document.querySelector("form");
const correo_input = document.getElementById("correo-input");
const clave_input = document.getElementById("clave-input");

formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    if (correo_input.value.trim() !== correo || clave_input.value.trim() !== clave) {
        alert("Credenciales incorrectas");
        return;
    }
    window.location.href = "html/panel_principal.html";
});

