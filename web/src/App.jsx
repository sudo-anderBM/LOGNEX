import { useEffect, useState } from "react";

const WHATSAPP = ""; // ej. "5219991234567"
const EMAIL = "contacto@lognex.example"; // cambiar por el real

const SERVICIOS = [
  ["A", "Automatización de procesos",
    "Automatizamos tareas repetitivas, flujos de trabajo, notificaciones, registros y operaciones que actualmente requieren intervención manual.",
    "Cuellos de botella, capturas duplicadas y errores humanos entre pasos operativos.",
    "Ejecución continua, trazabilidad y horas recuperadas para el equipo."],
  ["B", "Sistemas y plataformas web",
    "Diseñamos plataformas personalizadas para administrar clientes, operaciones, información y procesos internos.",
    "Herramientas desconectadas o formularios improvisados que no soportan reglas de negocio.",
    "Un entorno propio, escalable y alineado al flujo real de la empresa."],
  ["C", "Gestión e integración de datos",
    "Conectamos bases de datos, archivos Excel, sistemas existentes y distintas fuentes de información para centralizar y facilitar el acceso a los datos.",
    "Información fragmentada en silos que impide conciliar cifras o responder a tiempo.",
    "Datos consistentes, consultas confiables y reportes listos para decisión."],
  ["D", "Inteligencia artificial aplicada",
    "Integramos IA donde realmente aporta valor: asistentes empresariales, consulta de información, clasificación de solicitudes, generación de respuestas y apoyo a procesos operativos.",
    "Solicitudes lentas de revisar o conocimiento técnico atrapado en documentos.",
    "Triaje más rápido, respuestas consistentes y supervisión humana en puntos críticos."],
];

const METODO = [
  ["Diagnóstico de flujo", "Mapeamos entradas, reglas, excepciones y sistemas actuales antes de proponer código."],
  ["Arquitectura y alcance", "Definimos límites, contratos de datos, fases de entrega y cotización ligada al alcance."],
  ["Construcción modular", "Implementamos servicios y vistas en incrementos probables con control de versiones."],
  ["Validación operativa", "Probamos cargas, casos límite y fallos de red con escenarios reales de tu negocio."],
  ["Entrega y continuidad", "Desplegamos con documentación clara y soporte acordado según la criticidad del sistema."],
];

const MUESTRAS = [
  ["Motor de evaluación de anomalías", "Pipeline y comparativa de detectores estadísticos sobre series operativas.", "Python · API · Series"],
  ["Orquestador por manifiestos", "Procesamiento reproducible de lotes y colas locales con trazabilidad.", "Automatización · JSON · CLI"],
  ["Consola operativa interna", "Consulta estructurada de estados, filtros y exportación para equipos.", "Web · Datos · IA"],
];

const FUENTES = ["ERP / CRM", "Hojas / CSV", "Eventos"];

function Pipeline() {
  const [paso, setPaso] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setPaso((p) => (p + 1) % 3), 1400);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="pipeline">
      <small>SYS // PIPELINE</small>
      <div className="fila">
        {FUENTES.map((f) => (
          <span key={f} className={paso === 0 ? "nodo activo" : "nodo"}>{f}</span>
        ))}
      </div>
      <div className="flecha">↓</div>
      <div className={paso === 1 ? "nodo activo" : "nodo"}>f(x) · Estado limpio</div>
      <div className="flecha">↓</div>
      <div className={paso === 2 ? "nodo activo" : "nodo"}>Acción / Alerta</div>
      <p>Normaliza registros entrantes, aplica validaciones y dispara notificaciones o actualizaciones sin intervención manual.</p>
    </div>
  );
}

function Contacto() {
  const [estado, setEstado] = useState("");

  async function enviar(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setEstado("Enviando…");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setEstado("Recibido. Te contactaremos pronto.");
    } catch {
      setEstado("No se pudo enviar. Intenta de nuevo o escríbenos por correo.");
    }
  }

  return (
    <form onSubmit={enviar}>
      <label>Nombre o empresa<input name="nombre" placeholder="Ej. Operaciones del Sur" required /></label>
      <label>Correo<input name="correo" type="email" placeholder="nombre@empresa.com" required /></label>
      <label>Área principal
        <select name="area">
          {SERVICIOS.map(([l, t]) => <option key={l} value={l}>{l}. {t}</option>)}
        </select>
      </label>
      <label>Proceso y objetivo
        <textarea name="mensaje" rows="5" placeholder="Qué entra, qué se valida y qué resultado esperas." required />
      </label>
      <button className="btn">Preparar envío</button>
      <p role="status">{estado}</p>
    </form>
  );
}

export default function App() {
  return (
    <>
      <nav>
        <b>LOGNEX</b>
        <div>
          <a href="#servicios">Qué hacemos</a>
          <a href="#metodo">Método</a>
          <a href="#contacto">Contacto</a>
        </div>
      </nav>

      <header>
        <div>
          <h1>Transformamos procesos en <em>soluciones inteligentes.</em></h1>
          <p>Tu operación puede funcionar mejor. Analizamos tus procesos y desarrollamos tecnología a la medida para automatizar tareas, conectar información y optimizar la forma en que trabaja tu negocio.</p>
          <a className="btn" href="#contacto">Cuéntanos tu proyecto</a>
          <a className="btn alt" href="#metodo">Conoce cómo trabajamos</a>
        </div>
        <Pipeline />
      </header>

      <section id="servicios">
        <small>01 · Qué hacemos</small>
        <h2>Ingeniería adaptada a tu operación real.</h2>
        <p>No trabajamos con una solución rígida. Nos adaptamos a las necesidades, herramientas y operación de cada cliente.</p>
        <div className="grid">
          {SERVICIOS.map(([letra, titulo, desc, problema, beneficio]) => (
            <article key={letra}>
              <span className="letra">{letra}</span>
              <h3>{titulo}</h3>
              <p>{desc}</p>
              <h4>Problema que resuelve</h4>
              <p>{problema}</p>
              <h4>Beneficio para el negocio</h4>
              <p>{beneficio}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="metodo">
        <small>02 · Cómo trabajamos</small>
        <h2>Método verificable, de principio a fin.</h2>
        <p>Cada etapa tiene criterios de salida definidos para evitar improvisaciones y mantener el alcance bajo control.</p>
        <ol>
          {METODO.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
        </ol>
      </section>

      <section>
        <small>03 · Arquitectura y muestras</small>
        <h2>Espacios reservados para evidencia técnica.</h2>
        <p>Sin testimonios inventados ni métricas ficticias: cada bloque admite capturas reales del sistema o repositorio.</p>
        <div className="grid">
          {MUESTRAS.map(([t, d, tags]) => (
            <article key={t}>
              <div className="captura">Captura reservada</div>
              <h3>{t}</h3>
              <p>{d}</p>
              <small>{tags}</small>
            </article>
          ))}
        </div>
      </section>

      <section id="contacto">
        <small>04 · Contacto</small>
        <h2>Cuéntanos tu proyecto.</h2>
        <p>Describe el proceso actual, dónde se pierde tiempo o información y qué sistemas participan.</p>
        <p>
          {WHATSAPP && <a href={`https://wa.me/${WHATSAPP}`}>WhatsApp directo · </a>}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
        <Contacto />
      </section>

      <footer>LOGNEX · Mérida, Yucatán</footer>
    </>
  );
}