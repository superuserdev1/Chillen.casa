const english = document.documentElement.lang === "en";
const t = english
  ? { name: "your.name", off: "Turn off the sun", on: "Turn on the sun", subject: "I'd like a chillen.casa address",
      ask: (n) => `Hi!\n\nI'd like to have ${n}@chillen.casa.\n\nIf it's taken, my second choice is: \n`,
      open: "Hi!\n\nI'd like an address. My choices are:\n1. \n2. \n" }
  : { name: "tu.nombre", off: "Apagar el sol", on: "Encender el sol", subject: "Quiero mi correo chillen.casa",
      ask: (n) => `Hola:\n\nMe gustaría tener ${n}@chillen.casa.\n\nSi está cogida, mi segunda opción es: \n`,
      open: "Hola:\n\nMe gustaría tener una dirección. Mis opciones son:\n1. \n2. \n" };

const input = document.getElementById("nombre");
const preview = document.getElementById("vista-nombre");
const plate = document.getElementById("placa");
const light = document.getElementById("luz");
const languages = document.querySelectorAll(".bubble a");

// "José Ñáñez" -> "jose.nanez": solo letras, números, puntos y guiones.
const clean = (text) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim()
    .replace(/\s+/g, ".").replace(/[^a-z0-9.-]/g, "").replace(/\.{2,}/g, ".").replace(/^[.-]+|[.-]+$/g, "");

input.addEventListener("input", () => {
  const name = clean(input.value) || t.name;
  preview.textContent = name;
  plate.textContent = name.length > 10 ? `${name.slice(0, 9)}…` : name;
});

// La noche viaja en el enlace (#noche) al cambiar de idioma; no se guarda nada.
function setNight(night) {
  document.documentElement.classList.toggle("night", night);
  light.textContent = night ? t.on : t.off;
  for (const a of languages) a.hash = night ? "noche" : "";
}
light.addEventListener("click", () => setNight(!document.documentElement.classList.contains("night")));
if (location.hash === "#noche") setNight(true);

document.getElementById("form-nombre").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = clean(input.value);
  location.href = `mailto:hola@chillen.casa?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(name ? t.ask(name) : t.open)}`;
});
