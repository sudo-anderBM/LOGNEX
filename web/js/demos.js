// Animaciones ilustrativas para las tarjetas de "Sistemas" (no son datos reales).
const css = `
.project-frame { padding: 0; background: #ececf1; }
.demo { width: 100%; height: 100%; display: block; font: 600 10px -apple-system, "Inter", sans-serif; fill: #111113; }
`;
const estilo = document.createElement("style");
estilo.textContent = css;
document.head.append(estilo);

// 1. Serie que avanza y marca una anomalía
const serie = "M0 110 L30 100 L60 112 L90 96 L120 105 L150 45 L180 108 L210 98 L240 110 L270 100 L300 110";
const anomalias = `
<svg class="demo" viewBox="0 0 300 180" role="img" aria-label="Ilustración: detección de una anomalía">
  <g stroke="#d6d6dc"><path d="M0 60H300M0 100H300M0 140H300"/></g>
  <g>
    <animateTransform attributeName="transform" type="translate" from="0 0" to="-300 0" dur="7s" repeatCount="indefinite"/>
    ${[0, 300].map((x) => `
    <g transform="translate(${x} 0)">
      <path d="${serie}" fill="none" stroke="#6fae2a" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="150" cy="45" r="6" fill="#ff453a"/>
      <circle cx="150" cy="45" r="6" fill="none" stroke="#ff453a">
        <animate attributeName="r" values="6;20" dur="1.4s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="1;0" dur="1.4s" repeatCount="indefinite"/>
      </circle>
    </g>`).join("")}
  </g>
</svg>`;

// 2. Grafo de ejecución con paquetes viajando
const rutas = ["M60 90 C100 90 100 45 140 45 C180 45 190 90 240 90", "M60 90 C100 90 100 135 140 135 C180 135 190 90 240 90"];
const nodo = (x, y, texto, retraso) => `
  <g>
    <rect x="${x - 30}" y="${y - 15}" width="60" height="30" rx="10" fill="#fff">
      <animate attributeName="fill" values="#fff;#b7f36b;#fff" dur="3s" begin="${retraso}s" repeatCount="indefinite"/>
    </rect>
    <text x="${x}" y="${y + 4}" text-anchor="middle">${texto}</text>
  </g>`;
const grafo = `
<svg class="demo" viewBox="0 0 300 180" role="img" aria-label="Ilustración: tareas ejecutándose en un grafo">
  ${rutas.map((d) => `<path d="${d}" fill="none" stroke="#c7c7cc" stroke-width="2"/>`).join("")}
  ${rutas.map((d, i) => `<circle r="4" fill="#6fae2a"><animateMotion path="${d}" dur="3s" begin="${i * 0.5}s" repeatCount="indefinite"/></circle>`).join("")}
  ${nodo(50, 90, "Lote", 0)}${nodo(145, 45, "Validar", 1)}${nodo(145, 135, "Procesar", 1.5)}${nodo(245, 90, "Listo", 2.4)}
</svg>`;

// 3. Consola con estados que cambian
const filas = ["Pedidos", "Inventario", "Facturas"];
const consola = `
<svg class="demo" viewBox="0 0 300 180" role="img" aria-label="Ilustración: consola con estados de procesos">
  <rect x="30" y="22" width="240" height="136" rx="16" fill="#fff"/>
  ${filas.map((nombre, i) => `
  <g transform="translate(48 ${52 + i * 36})">
    <circle r="5" cx="5" cy="0" fill="#ffb020">
      <animate attributeName="fill" values="#ffb020;#6fae2a;#6fae2a" keyTimes="0;0.5;1" calcMode="discrete" dur="4s" begin="${i * 0.7}s" repeatCount="indefinite"/>
    </circle>
    <text x="20" y="4">${nombre}</text>
    <rect x="104" y="-4" width="98" height="8" rx="4" fill="#ececf1"/>
    <rect x="104" y="-4" width="0" height="8" rx="4" fill="#b7f36b">
      <animate attributeName="width" values="0;98;98" keyTimes="0;0.5;1" dur="4s" begin="${i * 0.7}s" repeatCount="indefinite"/>
    </rect>
  </g>`).join("")}
</svg>`;

const demos = [anomalias, grafo, consola];
const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll(".project-frame").forEach((marco, i) => {
  if (!demos[i] || marco.querySelector("img")) return; // respeta capturas reales
  marco.innerHTML = demos[i];
  if (quieto) marco.firstElementChild.pauseAnimations();
});
