// Chat del robot: respuestas por palabras clave (sin API) y paso a WhatsApp.
import { SITE_CONFIG } from "./config.js";

const TEMAS = [
  { claves: ["precio", "costo", "cuanto", "cotiz", "presupuesto"],
    texto: "El precio depende del alcance. Cuéntame qué proceso quieres mejorar y mándalo por WhatsApp para cotizarlo." },
  { claves: ["automat", "repetit", "captura", "manual"],
    texto: "Automatizamos capturas, notificaciones y registros que hoy se hacen a mano." },
  { claves: ["web", "pagina", "sistema", "plataforma", "app"],
    texto: "Hacemos plataformas a la medida para clientes, operaciones y procesos internos." },
  { claves: ["excel", "dato", "base", "reporte"],
    texto: "Conectamos Excel, bases de datos y otros sistemas para tener la información en un solo lugar." },
  { claves: ["ia", "inteligencia", "asistente", "chatbot"],
    texto: "Aplicamos IA donde aporta: asistentes, clasificación de solicitudes y consulta de información." },
  { claves: ["donde", "ubica", "merida"],
    texto: "Estamos en Mérida, Yucatán." },
  { claves: ["hola", "buenas", "buenos"],
    texto: "¡Hola! ¿Qué tarea te quita más tiempo en tu negocio?" },
];
const SUGERENCIAS = ["¿Qué hacen?", "¿Cuánto cuesta?", "¿Pueden con mi Excel?"];
const GENERAL = "Automatizamos procesos, creamos sistemas web, integramos datos y aplicamos IA. ¿Qué necesitas resolver?";

const css = `
.chat { position: fixed; right: 16px; bottom: 16px; z-index: 60; width: min(360px, 100% - 32px); height: min(500px, 100dvh - 32px); display: flex; flex-direction: column; background: #fff; color: #111113; border-radius: 26px; overflow: hidden; box-shadow: 0 24px 70px rgba(0,0,0,.25); font: 15px/1.4 -apple-system, "Inter", sans-serif; }
.chat[hidden] { display: none; }
.chat header { display: flex; justify-content: space-between; align-items: center; padding: 14px 18px; border-bottom: 1px solid #ececf1; font-weight: 600; }
.chat button, .chat a { font: inherit; cursor: pointer; }
.chat .cerrar { border: 0; background: #ececf1; border-radius: 50%; width: 30px; height: 30px; }
.msgs { flex: 1; overflow-y: auto; padding: 14px; display: flex; flex-direction: column; gap: 8px; }
.msg { max-width: 82%; padding: 9px 14px; border-radius: 18px; background: #ececf1; align-self: flex-start; }
.msg.yo { align-self: flex-end; background: #b7f36b; }
.chips { display: flex; gap: 6px; overflow-x: auto; padding: 0 14px 8px; }
.chips button { white-space: nowrap; border: 1px solid #d2d2d7; background: #fff; border-radius: 999px; padding: 6px 12px; font-size: 13px; }
.chat form { display: flex; gap: 8px; padding: 8px 14px; }
.chat input { flex: 1; min-width: 0; border: 0; border-radius: 999px; background: #f5f5f7; padding: 10px 16px; font: inherit; font-size: 16px; }
.chat form button { border: 0; border-radius: 999px; background: #111113; color: #fff; padding: 0 16px; }
.wa { margin: 0 14px 14px; text-align: center; padding: 11px; border-radius: 999px; background: #b7f36b; font-weight: 600; color: #080808; text-decoration: none; }
`;
const estilo = document.createElement("style");
estilo.textContent = css;
document.head.append(estilo);

const panel = document.createElement("section");
panel.className = "chat";
panel.hidden = true;
panel.setAttribute("role", "dialog");
panel.setAttribute("aria-label", "Chat de LOGNEX");
panel.innerHTML = `
  <header>Asistente LOGNEX <button type="button" class="cerrar" aria-label="Cerrar">✕</button></header>
  <div class="msgs" aria-live="polite"></div>
  <div class="chips">${SUGERENCIAS.map((s) => `<button type="button">${s}</button>`).join("")}</div>
  <form><input aria-label="Tu mensaje" placeholder="Escribe tu pregunta" autocomplete="off" maxlength="300"><button>Enviar</button></form>
  <a class="wa" target="_blank" rel="noopener">Continuar en WhatsApp</a>`;
document.body.append(panel);

const msgs = panel.querySelector(".msgs");
const input = panel.querySelector("input");
const wa = panel.querySelector(".wa");
const preguntas = [];

function burbuja(texto, mia = false) {
  const div = document.createElement("div");
  div.className = mia ? "msg yo" : "msg";
  div.textContent = texto; // textContent evita inyectar HTML
  msgs.append(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function actualizarWhatsApp() {
  const texto = preguntas.length
    ? `${SITE_CONFIG.whatsappDefaultMessage}\n\nMis preguntas:\n- ${preguntas.join("\n- ")}`
    : SITE_CONFIG.whatsappDefaultMessage;
  wa.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(texto)}`;
}

function responder(pregunta) {
  burbuja(pregunta, true);
  preguntas.push(pregunta);
  actualizarWhatsApp();
  // Quita acentos y compara palabra por palabra (por inicio de palabra)
  const palabras = pregunta.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().split(/[^a-z0-9]+/);
  const coincide = (clave) => palabras.some((p) => (clave.length < 4 ? p === clave : p.startsWith(clave)));
  const tema = TEMAS.find((t) => t.claves.some(coincide));
  setTimeout(() => burbuja(tema ? tema.texto : GENERAL), 450);
}

panel.querySelector("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const texto = input.value.trim();
  if (!texto) return;
  input.value = "";
  responder(texto);
});

panel.querySelectorAll(".chips button").forEach((b) => b.addEventListener("click", () => responder(b.textContent)));

const cerrar = () => { panel.hidden = true; document.querySelector(".bot")?.focus(); };
panel.querySelector(".cerrar").addEventListener("click", cerrar);
panel.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrar(); });

export function abrirChat() {
  panel.hidden = false;
  if (!msgs.children.length) burbuja("¡Hola! Soy el asistente de LOGNEX. ¿En qué te ayudo?");
  actualizarWhatsApp();
}
