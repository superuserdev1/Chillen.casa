const input = document.getElementById("nombre");
const preview = document.getElementById("vista-nombre");

// "José Ñáñez" -> "jose.nanez": solo letras, números, puntos y guiones.
const clean = (text) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim()
    .replace(/\s+/g, ".").replace(/[^a-z0-9.-]/g, "").replace(/\.{2,}/g, ".").replace(/^[.-]+|[.-]+$/g, "");

const plate = document.getElementById("placa");

input.addEventListener("input", () => {
  const name = clean(input.value) || "tu.nombre";
  preview.textContent = name;
  plate.textContent = name.length > 10 ? `${name.slice(0, 9)}…` : name;
});

const light = document.getElementById("luz");
light.addEventListener("click", () => {
  const night = document.documentElement.classList.toggle("night");
  light.textContent = night ? "Encender el sol" : "Apagar el sol";
});

document.getElementById("form-nombre").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = clean(input.value);
  const body = name
    ? `Hola:\n\nMe gustaría tener ${name}@chillen.casa.\n\nSi está cogida, mi segunda opción es: \n`
    : "Hola:\n\nMe gustaría tener una dirección. Mis opciones son:\n1. \n2. \n";
  location.href = `mailto:hola@chillen.casa?subject=${encodeURIComponent("Quiero mi correo chillen.casa")}&body=${encodeURIComponent(body)}`;
});
