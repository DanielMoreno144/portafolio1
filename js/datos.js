/* ==========================================================
   datos.js — AQUÍ editas tu información
   - CONFIG: tu correo, tus redes y tu CV
   - PROYECTOS: cada proyecto y el enlace "https://..." donde lo subiste
   - TECNOLOGIAS: las tecnologías que se muestran (las barras se calculan solas)
   ========================================================== */

var CONFIG = {
  correo: "morenosantiago091@gmail.com",
  github: "",    // ejemplo: "https://github.com/tu-usuario"
  linkedin: "",  // ejemplo: "https://www.linkedin.com/in/tu-usuario"
  cv: ""         // ejemplo: "docs/cv-daniel.pdf" (guarda tu PDF en la carpeta docs)
};

var TECNOLOGIAS = [
  { id: "html", nombre: "HTML", sigla: "H5" },
  { id: "css", nombre: "CSS", sigla: "C3" },
  { id: "javascript", nombre: "JavaScript", sigla: "JS" },
  { id: "flutter", nombre: "Flutter", sigla: "Fl" },
  { id: "threejs", nombre: "Three.js", sigla: "3D" },
  { id: "mediapipe", nombre: "MediaPipe", sigla: "MP" },
  { id: "sqlite", nombre: "SQLite", sigla: "SQL" },
  { id: "pwa", nombre: "PWA", sigla: "PWA" }
];

/* cat: "web", "movil" o "datos"
   tono: color de la tarjeta (t-blue, t-black, t-navy, t-sand)
   demo: enlace de la página en línea (déjalo "" si aún no la subes)
   codigo: enlace del código, por ejemplo GitHub (opcional)
   tecnologias: ids de TECNOLOGIAS usadas en el proyecto */
var PROYECTOS = [
  { id: "alimcheck", titulo: "AlimCheck", cat: "movil", tono: "t-blue", etiqueta: "App móvil",
    texto: "Aplicación Flutter de seguimiento de bienestar y cuidado, con una arquitectura reorganizada por completo.",
    aportes: ["Separé el código en módulos independientes.", "Corregí errores de gestión de estado.", "Añadí modelos con tipos definidos.", "Mejoré la validación de formularios y los patrones de uso."],
    stack: ["Flutter", "Arquitectura modular", "Estado"], tecnologias: ["flutter"], demo: "", codigo: "" },

  { id: "alimcheck-docs", titulo: "AlimCheck Docs", cat: "web", tono: "t-black", etiqueta: "Visor web",
    texto: "Visor web de la documentación de AlimCheck con partículas en 3D y control con gestos de la mano.",
    aportes: ["Efectos de partículas con Three.js.", "Control por gestos con MediaPipe.", "Ajuste de la calidad del dibujo de partículas y de la precisión de los gestos."],
    stack: ["Three.js", "MediaPipe", "JavaScript"], tecnologias: ["html", "css", "javascript", "threejs", "mediapipe"], demo: "", codigo: "" },

  { id: "dulce-encanto", titulo: "Dulce Encanto", cat: "web", tono: "t-sand", etiqueta: "Menú digital",
    texto: "Menú digital en un solo archivo, con pantalla de inicio animada y detalle de cada producto.",
    aportes: ["Pantalla de bienvenida animada.", "Filtro por categorías.", "Ventana de producto con carrusel de fotos que se arrastra.", "Corrección de un error de arrastre interceptando los eventos nativos del navegador."],
    stack: ["HTML", "CSS", "JavaScript"], tecnologias: ["html", "css", "javascript"], demo: "", codigo: "" },

  { id: "alimcheck-web", titulo: "AlimCheck web", cat: "web", tono: "t-navy", etiqueta: "Aplicación web",
    texto: "Primera versión web de AlimCheck, para el seguimiento del bienestar de personas bajo cuidado.",
    aportes: ["Comencé con varias páginas en HTML, CSS y JavaScript con localStorage.", "La convertí a una sola página con enrutador por hash.", "Añadí almacenamiento en memoria como respaldo cuando el navegador no permite guardar."],
    stack: ["HTML", "JavaScript", "SPA"], tecnologias: ["html", "css", "javascript"], demo: "", codigo: "" },

  { id: "mi-familia", titulo: "Mi Familia", cat: "movil", tono: "t-blue", etiqueta: "PWA",
    texto: "Maqueta de una aplicación web instalable para controlar la toma de medicamentos.",
    aportes: ["Paneles que se deslizan desde abajo.", "Service worker para uso instalable.", "Estructura de varios archivos propia de una PWA."],
    stack: ["PWA", "Service Worker", "JavaScript"], tecnologias: ["html", "css", "javascript", "pwa"], demo: "", codigo: "" },

  { id: "panel-cine", titulo: "Panel de cine", cat: "datos", tono: "t-black", etiqueta: "Administración",
    texto: "Panel de administración de una base de datos de cine que corre completo en el navegador.",
    aportes: ["Altas, bajas, consultas y cambios sobre un esquema completo.", "Resolución de llaves foráneas.", "Consola SQL en vivo.", "Interfaz oscura con temática de cine."],
    stack: ["sql.js", "SQLite", "CRUD"], tecnologias: ["html", "css", "javascript", "sqlite"], demo: "", codigo: "" },

  { id: "registro-medicamentos", titulo: "Registro de medicamentos", cat: "datos", tono: "t-navy", etiqueta: "App JavaScript",
    texto: "Aplicación de un registro farmacéutico hecha con los fundamentos de JavaScript.",
    aportes: ["Filtros y ordenamiento.", "Totales con reduce.", "Alertas de fecha de vencimiento.", "Datos guardados en el navegador con localStorage."],
    stack: ["JavaScript", "localStorage", "Alertas"], tecnologias: ["javascript"], demo: "", codigo: "" },

  { id: "presentacion-cine", titulo: "Presentación cinematográfica", cat: "web", tono: "t-sand", etiqueta: "Experiencia interactiva",
    texto: "Presentación interactiva que se controla con las manos frente a la cámara.",
    aportes: ["Un gesto distinto para cada dedo.", "Cortinas, haces de luz y tiras de película animadas.", "Efecto de confeti."],
    stack: ["MediaPipe", "Partículas", "Canvas"], tecnologias: ["html", "css", "javascript", "mediapipe"], demo: "", codigo: "" }
];
