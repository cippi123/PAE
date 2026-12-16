// Interacción: valida la cantidad de libros ingresada por el visitante.
const formulario = document.getElementById("formulario-lectura");
const entrada = document.getElementById("cantidad-libros");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const textoIngresado = entrada.value.trim();
  const cantidad = Number(textoIngresado);

  mensaje.className = "mensaje";

  if (textoIngresado === "" || !Number.isInteger(cantidad) || cantidad < 0) {
    mensaje.textContent = "Por favor, ingresá un número entero igual o mayor que cero.";
    mensaje.classList.add("error");
    entrada.focus();
    return;
  }

  if (cantidad > 5) {
    mensaje.textContent = "¡Excelente! Tienes un gran hábito de lectura.";
  } else if (cantidad >= 1 && cantidad <= 5) {
    mensaje.textContent = "¡Muy bien! Sigue disfrutando de la lectura.";
  } else {
    mensaje.textContent = "¡Anímate a comenzar un nuevo libro!";
  }

  mensaje.classList.add("exito");
});
