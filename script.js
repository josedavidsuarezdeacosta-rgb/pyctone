// Obtener elementos
const modal = document.getElementById("modalPago");
const btnPago = document.getElementById("btnPago");
const cerrar = document.querySelector(".cerrar");
const form = document.querySelector("#modalPago form");

// Abrir modal al hacer clic en "Adjuntar pago"
btnPago.onclick = function() {
  modal.style.display = "flex"; // ✅ mantener centrado
}

// Cerrar modal al hacer clic en la X
cerrar.onclick = function() {
  modal.style.display = "none"; // ✅ ocultar
}

// Cerrar modal al hacer clic fuera del contenido
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}

// Evitar que el formulario recargue la página
form.addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Formulario enviado correctamente ✅");
  modal.style.display = "none";
});

//Boton para quitar el archivo
const inputArchivo = document.getElementById("archivo");
const btnQuitar = document.getElementById("btnQuitar");

btnQuitar.onclick = function() {
  inputArchivo.value = ""; // limpia el input
  alert("Archivo eliminado ❌");
}