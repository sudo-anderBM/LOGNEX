export const SITE_CONFIG = {
  brandName: "LOGNEX",
  location: "Mérida, Yucatán",
  email: "contactoanderr@gmail.com",
  whatsappNumber: "529994929185",
  whatsappDefaultMessage: "Hola, me gustaría platicar sobre un proyecto de automatización o software en LOGNEX."
};

export const AREAS = [
  {
    code: "A",
    title: "Automatización de procesos",
    summary: "Automatizamos tareas repetitivas, flujos de trabajo, notificaciones, registros y operaciones que actualmente requieren intervención manual.",
    problem: "Cuellos de botella, capturas duplicadas y errores humanos entre pasos operativos.",
    benefit: "Ejecución continua, trazabilidad y horas recuperadas para el equipo."
  },
  {
    code: "B",
    title: "Sistemas y plataformas web",
    summary: "Diseñamos plataformas personalizadas para administrar clientes, operaciones, información y procesos internos.",
    problem: "Herramientas desconectadas o formularios improvisados que no soportan reglas de negocio.",
    benefit: "Un entorno propio, escalable y alineado al flujo real de la empresa."
  },
  {
    code: "C",
    title: "Gestión e integración de datos",
    summary: "Conectamos bases de datos, archivos Excel, sistemas existentes y distintas fuentes de información para centralizar y facilitar el acceso a los datos.",
    problem: "Información fragmentada en silos que impide conciliar cifras o responder a tiempo.",
    benefit: "Datos consistentes, consultas confiables y reportes listos para decisión."
  },
  {
    code: "D",
    title: "Inteligencia artificial aplicada",
    summary: "Integramos IA donde realmente aporta valor: asistentes empresariales, consulta de información, clasificación de solicitudes, generación de respuestas y apoyo a procesos operativos.",
    problem: "Solicitudes lentas de revisar o conocimiento técnico atrapado en documentos.",
    benefit: "Triaje más rápido, respuestas consistentes y supervisión humana en puntos críticos."
  }
];

export const FLOW_MODES = {
  ops: {
    stage: "ENTRADA -> REGLAS -> EJECUCIÓN",
    description: "Normaliza registros entrantes, aplica validaciones y dispara notificaciones o actualizaciones sin intervención manual.",
    focus: ["in-1", "core", "out-2"]
  },
  data: {
    stage: "FUENTES -> CONCILIACIÓN -> ÍNDICE",
    description: "Cruza bases de datos, archivos Excel y APIs en un esquema unificado con bitácora de cambios.",
    focus: ["in-2", "core", "out-1"]
  },
  ai: {
    stage: "CONTEXTO -> CLASIFICACIÓN -> SALIDA",
    description: "Enruta consultas y documentos hacia modelos acotados con respaldo verificable y revisión.",
    focus: ["in-3", "core", "out-1"]
  }
};

export const PROCESS_STEPS = [
  { title: "Diagnóstico de flujo", description: "Mapeamos entradas, reglas, excepciones y sistemas actuales antes de proponer código." },
  { title: "Arquitectura y alcance", description: "Definimos límites, contratos de datos, fases de entrega y cotización ligada al alcance." },
  { title: "Construcción modular", description: "Implementamos servicios y vistas en incrementos probables con control de versiones." },
  { title: "Validación operativa", description: "Probamos cargas, casos límite y fallos de red con escenarios reales de tu negocio." },
  { title: "Entrega y continuidad", description: "Desplegamos con documentación clara y soporte acordado según la criticidad del sistema." }
];

export const PROJECTS = [
  {
    title: "Motor de evaluación de anomalías",
    summary: "Pipeline y comparativa de detectores estadísticos sobre series operativas.",
    image: "",
    placeholder: "Captura reservada · métricas y alertas",
    tags: ["Python", "API", "Series"]
  },
  {
    title: "Orquestador por manifiestos",
    summary: "Procesamiento reproducible de lotes y colas locales con trazabilidad.",
    image: "",
    placeholder: "Captura reservada · grafo de ejecución",
    tags: ["Automatización", "JSON", "CLI"]
  },
  {
    title: "Consola operativa interna",
    summary: "Consulta estructurada de estados, filtros y exportación para equipos.",
    image: "",
    placeholder: "Captura reservada · vista de control",
    tags: ["Web", "Datos", "IA"]
  }
];
