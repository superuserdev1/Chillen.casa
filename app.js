const input = document.getElementById("nombre");
const preview = document.getElementById("vista-nombre");

// "José Ñáñez" -> "jose.nanez": solo letras, números, puntos y guiones.
const clean = (text) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim()
    .replace(/\s+/g, ".").replace(/[^a-z0-9.-]/g, "").replace(/\.{2,}/g, ".").replace(/^[.-]+|[.-]+$/g, "");

input.addEventListener("input", () => { preview.textContent = clean(input.value) || "tu.nombre"; });

document.getElementById("pedir").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = clean(input.value);
  const body = name
    ? `Hola:\n\nMe gustaría tener ${name}@chillen.casa.\n\nSi está cogida, mi segunda opción es: \n`
    : "Hola:\n\nMe gustaría tener una dirección. Mis opciones son:\n1. \n2. \n";
  location.href = `mailto:hola@chillen.casa?subject=${encodeURIComponent("Quiero mi correo chillen.casa")}&body=${encodeURIComponent(body)}`;
});
