document.addEventListener("DOMContentLoaded", function () {
  const formulario = document.getElementById("formulario");

  if (!formulario) {
    return;
  }

  formulario.addEventListener("submit", function (evento) {
    const nombre = document.getElementById("nombre")?.value.trim() ?? "";
    const correo = document.getElementById("correo")?.value.trim() ?? "";

    if (nombre === "") {
      alert("Por favor, escribe tu nombre.");
      evento.preventDefault();
      return;
    }

    const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

    if (!correoValido) {
      alert("Escribe un correo válido.");
      evento.preventDefault();
      return;
    }

    alert("¡Formulario enviado!");
  });
});