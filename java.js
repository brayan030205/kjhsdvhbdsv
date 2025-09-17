// Mostrar solo la sección seleccionada
function mostrarSeccion(id) {
  const secciones = document.querySelectorAll(".seccion");
  secciones.forEach(sec => sec.classList.add("oculto"));

  const activa = document.getElementById(id);
  if (activa) {
    activa.classList.remove("oculto");
    window.scrollTo({ top: 0, behavior: "smooth" }); // sube al inicio
  }
}

// Mostrar Inicio al cargar
document.addEventListener("DOMContentLoaded", () => {
  mostrarSeccion("inicio");
});
