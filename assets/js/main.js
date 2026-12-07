// Pequeñas mejoras de la página
const yearElement = document.querySelector("#year");

if (yearElement) {
  yearElement.textContent = `© ${new Date().getFullYear()}`;
}
