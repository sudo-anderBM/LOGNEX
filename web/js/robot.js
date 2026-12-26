// Robotito de LOGNEX: flota, sigue el puntero, se arrastra y saluda.
const css = `
.bot { position: fixed; right: 20px; bottom: 20px; z-index: 50; width: 84px; padding: 0; border: 0; background: none; cursor: grab; touch-action: none; }
.bot:active { cursor: grabbing; }
.bot svg { display: block; width: 100%; overflow: visible; filter: drop-shadow(0 12px 14px rgba(0,0,0,.18)); animation: flotar 3.2s ease-in-out infinite; }
.bot .ojos { transition: transform .12s ease-out; }
.bot .ojo { transform-box: fill-box; transform-origin: center; animation: parpadeo 4.5s infinite; }
.bot .brazo { transform-box: fill-box; transform-origin: top center; }
.bot.saluda .brazo { animation: saludo .45s ease-in-out 3; }
.globo { position: absolute; right: 0; bottom: calc(100% + 10px); width: max-content; max-width: 210px; padding: 10px 14px; border-radius: 18px; background: #fff; color: #111113; box-shadow: 0 10px 30px rgba(0,0,0,.16); font: 500 14px/1.35 -apple-system, "Inter", sans-serif; text-align: left; opacity: 0; transform: translateY(6px); pointer-events: none; transition: .25s; }
.bot.habla .globo { opacity: 1; transform: none; }
.bot.izq .globo { right: auto; left: 0; }
@keyframes flotar { 50% { transform: translateY(-8px); } }
@keyframes parpadeo { 0%, 94%, 100% { transform: scaleY(1); } 97% { transform: scaleY(.1); } }
@keyframes saludo { 50% { transform: rotate(-135deg); } }
@media (max-width: 720px) { .bot { width: 62px; right: 12px; bottom: 12px; } }
@media (prefers-reduced-motion: reduce) { .bot svg, .bot .ojo, .bot.saluda .brazo { animation: none; } }
`;

const estilo = document.createElement("style");
estilo.textContent = css;
document.head.append(estilo);

const bot = document.createElement("button");
bot.type = "button";
bot.className = "bot";
bot.setAttribute("aria-label", "Asistente de LOGNEX");
bot.innerHTML = `
  <span class="globo" role="status"></span>
  <svg viewBox="0 0 100 120" aria-hidden="true">
    <line x1="50" y1="8" x2="50" y2="22" stroke="#111113" stroke-width="4" stroke-linecap="round"/>
    <circle cx="50" cy="8" r="6" fill="#b7f36b"/>
    <rect x="12" y="20" width="76" height="56" rx="24" fill="#fff" stroke="#d2d2d7" stroke-width="2"/>
    <rect x="22" y="31" width="56" height="34" rx="16" fill="#111113"/>
    <g class="ojos" fill="#b7f36b">
      <ellipse class="ojo" cx="39" cy="48" rx="5" ry="7"/>
      <ellipse class="ojo" cx="61" cy="48" rx="5" ry="7"/>
    </g>
    <rect x="28" y="80" width="44" height="34" rx="16" fill="#fff" stroke="#d2d2d7" stroke-width="2"/>
    <circle cx="50" cy="96" r="6" fill="#b7f36b"/>
    <rect x="14" y="83" width="10" height="24" rx="5" fill="#d2d2d7"/>
    <rect class="brazo" x="76" y="83" width="10" height="24" rx="5" fill="#d2d2d7"/>
  </svg>`;
document.body.append(bot);

const globo = bot.querySelector(".globo");
const ojos = bot.querySelector(".ojos");
const frases = [
  "¡Hola! Soy el asistente de LOGNEX.",
  "¿Qué tarea te quita más tiempo?",
  "Puedes arrastrarme a donde quieras.",
  "Tócame otra vez para ir al contacto.",
];
let turno = 0;
let reloj;

function hablar(texto) {
  const caja = bot.getBoundingClientRect();
  bot.classList.toggle("izq", caja.left < window.innerWidth / 2);
  globo.textContent = texto;
  bot.classList.add("habla", "saluda");
  clearTimeout(reloj);
  reloj = setTimeout(() => bot.classList.remove("habla", "saluda"), 3200);
}

// Los ojos siguen el puntero
window.addEventListener("pointermove", (e) => {
  const caja = bot.getBoundingClientRect();
  const dx = e.clientX - (caja.left + caja.width / 2);
  const dy = e.clientY - (caja.top + caja.height / 3);
  const d = Math.hypot(dx, dy) || 1;
  ojos.style.transform = `translate(${(dx / d) * 5}px, ${(dy / d) * 4}px)`;
});

// Arrastrar sin salirse de la pantalla
let inicio = null;
let movido = false;

bot.addEventListener("pointerdown", (e) => {
  const caja = bot.getBoundingClientRect();
  inicio = { x: e.clientX, y: e.clientY, dx: e.clientX - caja.left, dy: e.clientY - caja.top };
  movido = false;
  bot.setPointerCapture(e.pointerId);
});

bot.addEventListener("pointermove", (e) => {
  if (!inicio) return;
  if (Math.hypot(e.clientX - inicio.x, e.clientY - inicio.y) > 6) movido = true;
  if (!movido) return;
  const maxX = document.documentElement.clientWidth - bot.offsetWidth;
  const maxY = window.innerHeight - bot.offsetHeight;
  bot.style.left = `${Math.min(Math.max(0, e.clientX - inicio.dx), maxX)}px`;
  bot.style.top = `${Math.min(Math.max(0, e.clientY - inicio.dy), maxY)}px`;
  bot.style.right = bot.style.bottom = "auto";
});

bot.addEventListener("pointerup", () => { inicio = null; });
bot.addEventListener("pointercancel", () => { inicio = null; });

bot.addEventListener("click", () => {
  if (movido) return;
  if (turno === frases.length) {
    document.getElementById("contacto")?.scrollIntoView();
    turno = 0;
    return;
  }
  hablar(frases[turno++]);
});

setTimeout(() => hablar("¡Hola! Tócame."), 1200);
