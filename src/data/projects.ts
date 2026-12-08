import { Project } from '../types/portfolio';

/**
 * DATOS DE LOS PROYECTOS PRINCIPALES
 *
 * INSTRUCCIONES:
 * 1. Para cambiar los videos de cada proyecto, coloca tus archivos .mp4 en la carpeta /public/videos/.
 * 2. Si no tienes demo en vivo para un proyecto, deja `demoUrl: ""` y el botón se deshabilitará automáticamente.
 * 3. Las tecnologías en `stack` aceptan la categoría ('frontend', 'backend', 'database', 'tool', 'devops') para colores automáticos.
 */

export const projectsData: Project[] = [
  // ─── PROYECTO ESTRELLA ───────────────────────────────────────────────────────
  {
    id: "harness-ai",
    title: "Harness AI — Plataforma Autónoma de Asistencia de Código y Despliegue Cloud",
    shortDescription:
      "Entorno de orquestación para agentes de IA que actúa como un ingeniero de software autónomo supervisado (Human-in-the-Loop): diseña interfaces, escribe código, versiona en GitHub y despliega en la nube de Render de forma automática y segura.",
    videoFileName: "Harrnes.mp4",
    badgeText: "⭐ Proyecto Estrella",
    stack: [
      { name: "TypeScript 5.x", category: "backend" },
      { name: "Node.js 20+", category: "backend" },
      { name: "Google Gemini", category: "tool" },
      { name: "Model Context Protocol", category: "tool" },
      { name: "SQLite", category: "database" },
      { name: "Zod", category: "tool" },
      { name: "Vitest", category: "tool" },
      { name: "Render Cloud", category: "devops" },
      { name: "GitHub API", category: "devops" },
      { name: "tsup / esbuild", category: "tool" },
    ],
    achievements: [
      "Arquitectura ReAct (Reasoning + Acting) con 5 servidores MCP integrados en paralelo: Render, GitHub, Git, Context7 y Stitch — conectados vía Stdio y HTTP Streamable.",
      "Motor de Skills modular con descubrimiento jerárquico: el agente consulta documentación oficial en tiempo real (Context7 MCP) antes de generar código, eliminando alucinaciones de librerías obsoletas.",
      "Barrera de Seguridad Interactiva: clasifica operaciones destructivas (deploys, creación de repos, modificación de variables) y exige confirmación humana [s/N] antes de ejecutarlas.",
      "Self-healing autónomo: si un despliegue falla en Render, el agente lee los logs, identifica el bug, corrige el código local, hace push y redespliega sin intervención manual.",
      "Suite de 197 tests automatizados (Vitest) en 24 suites con cobertura de integración end-to-end. Sesiones persistidas en SQLite con auditoría de tokens y costo acumulado.",
    ],
    githubUrl: "https://github.com/marcoslehonti/harness-ai", // EDITAR con tu repo real
    demoUrl: "",
  },

  // ─── PROYECTO AGENTE CON IA ──────────────────────────────────────────────────
  {
    id: "hovi-agenda",
    title: "Hovi Agenda — Asistente Personal con Agente de IA",
    shortDescription:
      "Agente de IA móvil (texto + voz) que gestiona tareas y presupuestos con lenguaje natural, selecciona el Skill correcto para cada intención y dispara alertas proactivas de gasto — impulsado por un LLM con arquitectura de Skills especializadas.",
    videoFileName: "Agenda.mp4",
    badgeText: "🤖 Agente con IA",
    stack: [
      { name: "React Native", category: "frontend" },
      { name: "TypeScript", category: "frontend" },
      { name: "Node.js", category: "backend" },
      { name: "Express", category: "backend" },
      { name: "PostgreSQL", category: "database" },
      { name: "LLM Integration", category: "tool" },
      { name: "Voice Input", category: "tool" },
      { name: "Push Notifications", category: "tool" },
    ],
    achievements: [
      "Arquitectura de Skills especializadas: el agente cuenta con Skills de Tareas y Skills de Finanzas — cada una con su propia lógica, herramientas y acceso a PostgreSQL.",
      "Agente dual (texto + voz): escribe un prompt o habla directamente — el LLM interpreta la intención, selecciona el Skill correcto y ejecuta la acción.",
      "Skill de Tareas: crea, edita y recuerda compromisos con lenguaje natural («agéndame una reunión el jueves a las 3»), sin tocar la app manualmente.",
      "Skill de Finanzas: registra gastos en la categoría adecuada, actualiza el presupuesto en tiempo real y dispara alertas proactivas cuando una categoría está por agotarse.",
    ],
    githubUrl: "https://github.com/marcoslehonti/hovi-agenda", // EDITAR con tu repo real
    demoUrl: "",
  },

  // ─── PROYECTO FULL STACK ──────────────────────────────────────────────────────
  {
    id: "ecodecor",
    title: "EcoDecor — Sistema ERP/MRP, Cotizador Inteligente & BI con IA",
    shortDescription:
      "Sistema web integral de gestión empresarial (ERP / MRP) para materiales de decoración y revestimientos: inventario multialmacén, cotizaciones con reserva automática de stock y envío de PDFs, dashboard BI (13 KPIs), estimador visual con visión artificial y asistente LLM conectado en tiempo real a PostgreSQL.",
    videoFileName: "Ecodecor.mp4",
    badgeText: "Full Stack App",
    stack: [
      { name: "React 19", category: "frontend" },
      { name: "TypeScript", category: "frontend" },
      { name: "Tailwind CSS v4", category: "frontend" },
      { name: "React Flow", category: "frontend" },
      { name: "Chart.js", category: "frontend" },
      { name: "Node.js & Express 5", category: "backend" },
      { name: "Sequelize ORM", category: "backend" },
      { name: "PostgreSQL (SSL)", category: "database" },
      { name: "Google Gemini AI", category: "tool" },
      { name: "JWT & CASL", category: "backend" },
      { name: "PDFKit & Nodemailer", category: "tool" },
      { name: "Vercel / Render", category: "devops" },
    ],
    achievements: [
      "Estimador Visual con IA (Gemini Multimodal): analiza fotografías de obra, calcula m² netos descontando puertas/ventanas y cruza el rendimiento (yieldM2) y stock real en PostgreSQL para generar cotizaciones automáticamente.",
      "Asistente conversacional LLM conectado a KPIs en vivo: inyecta métricas en tiempo real desde PostgreSQL/Sequelize para responder consultas sobre ventas, cotizaciones y alertas de stock crítico.",
      "Integridad transaccional ACID y seguridad RBAC/ABAC: transacciones Sequelize con bloqueo pesimista (LOCK.UPDATE) sobre ProductStock, autenticación JWT y control de permisos granular con @casl/ability (administrador, asesor, supervisor).",
      "Interfaces espaciales con @xyflow/react + PDF/Email: mapa WMS Drag & Drop para traspasos entre almacenes (Central/Macororo), laboratorio nodal de preparación de materiales, grafo de trazabilidad de proyectos y envío de PDFs corporativos (PDFKit + Nodemailer).",
      "Dashboard de Business Intelligence (Chart.js) con 13 métricas: tendencias comerciales, flujo logístico de Kardex, alertas de quiebre de stock y cálculo SQL de rentabilidad neta por proyecto.",
    ],
    githubUrl: "https://github.com/marcoslehonti/ecodecor", // EDITAR con tu repo real
    demoUrl: "",
  },
];
