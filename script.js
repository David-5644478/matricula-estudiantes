document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const usuarioInput = document.getElementById("usuario");
  const claveInput = document.getElementById("clave");
  const errorMsg = document.getElementById("errorLogin");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const usuario = usuarioInput.value.trim();
    const clave = claveInput.value.trim();

    const userValido = "admin";
    const passValida = "1234";

    if (usuario === "" || clave === "") {
      errorMsg.textContent = "Por favor, complete todos los campos.";
      return;
    }

    if (usuario === userValido && clave === passValida) {
 
      window.location.href = "matricula.html";
    } else {
      errorMsg.textContent = "Usuario o contraseña incorrectos.";
    }
  });
});
