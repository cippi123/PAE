// Buscar los elementos del DOM que necesitamos
let boton = document.getElementById("calcular");
let inputHoras = document.getElementById("horas");
// Agregar un evento al botón
boton.addEventListener("click", function() {
// Obtener el valor ingresado
let valor = inputHoras.value;
// Validar que no esté vacío
if (valor === "") {
alert("Ingresa una cantidad válida.");
return;
}
// Convertir el valor a número
let horas = Number(valor);
// Validar el valor ingresado
if (horas < 0 || horas > 24) {
alert("Ingresa una cantidad válida.");
} else if (horas > 5) {
alert("Revisa tu tiempo de uso de pantallas.");
} else {

alert("¡Buen trabajo! Mantén un uso equilibrado.");
}
});