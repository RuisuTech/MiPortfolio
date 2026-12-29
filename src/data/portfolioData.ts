import { BlogPost, Certification, Education, Experience, ProfileInfo, Project, Skill } from '../types';

export const profileInfo: ProfileInfo = {
  name: "Jose Luis Guzman",
  username: "RuisuTech",
  role: "Desarrollador de Software · Web, Mobile & AI",
  headline: "Desarrollador de software enfocado en la construcción de aplicaciones web, soluciones móviles y la integración de inteligencia artificial.",
  bio: [
    "Soy Jose Luis Guzman (@RuisuTech), desarrollador de software enfocado en soluciones web, entornos móviles e integración de inteligencia artificial.",
    "Estudiante de la carrera de Desarrollo de Software en IDAT y egresado de la Beca Generación Digital Perú (Front-End & Back-End). Complemento mi formación con programas de especialización y estudio independiente en ciencias de la computación.",
    "Cuento con experiencia en el ciclo de desarrollo de aplicaciones, desde el diseño de interfaces dinámicas y adaptables hasta la estructuración de servicios backend, consumo de APIs y modelado de bases de datos.",
    "Me enfoco en la resolución estructurada de problemas, el aprendizaje continuo y la aplicación de buenas prácticas para entregar software funcional y de calidad."
  ],
  location: "Perú",
  email: "jl.osorio.guzman@gmail.com",
  phone: "",
  availability: "",
  githubUrl: "https://github.com/RuisuTech",
  linkedinUrl: "https://www.linkedin.com/in/ruisutech",
  websiteUrl: "https://portfolio.ruisu.tech",
  avatarUrl: "https://avatars.githubusercontent.com/u/138331809?v=4",
  cvDownloadUrl: "/CV_Jose_Luis_Guzman.pdf",
  stats: {
    yearsExperience: 2,
    projectsCompleted: 17,
    openSourceContributions: 21,
    codeReviews: 13,
  }
};

// Imagen por defecto para los proyectos (utilizando el logo oficial de RuisuTech)
export const DEFAULT_PROJECT_IMAGE = "https://avatars.githubusercontent.com/u/138331809?v=4";
export const DEFAULT_PROJECT_BANNER = "/project-default.svg";

export const projectsData: Project[] = [
  // ── Casos de estudio principales ──────────────────────
  {
    id: "fimaza-mobile",
    title: "Fimaza",
    tagline: "Inventario y ventas multiplataforma para negocios de calzado",
    description: "Sistema de inventario, ventas, compras y almacén para negocios de calzado, con una sola base de código para web, Android e iOS.",
    fullDescription: "Aplicación multiplataforma para gestión de inventario, ventas, compras y almacén de negocios de calzado. Construida con Expo SDK 54, React Native, React 19 y TypeScript estricto; usa Supabase (PostgreSQL, Auth, RLS y Edge Functions) como backend y Playwright para pruebas E2E. En producción en https://fimaza.ruisu.tech.",
    category: "Mobile",
    tags: ["Expo", "React Native", "TypeScript", "Supabase", "PostgreSQL", "Playwright"],
    githubUrl: "https://github.com/RuisuTech/Fimaza",
    demoUrl: "https://fimaza.ruisu.tech",
    caseStudy: true,
    featured: true,
    year: "2026",
    stars: 1,
    problem: "Los negocios de calzado necesitaban controlar stock, ventas, compras y guías en un solo flujo, sin depender de planillas ni perder trazabilidad entre tienda y almacén.",
    approach: "Expo + React Native con TypeScript estricto y Supabase (PostgreSQL, Auth y RLS). RPCs transaccionales con bloqueo FOR UPDATE garantizan que el stock solo cambie con ventas, guías o ajustes; Playwright cubre los flujos E2E.",
    metrics: [
      { label: "Plataformas", value: "Web / Android / iOS" },
      { label: "Backend", value: "Supabase" },
      { label: "Testing", value: "Playwright E2E" }
    ],
    keyFeatures: [
      "Base de código unificada con Expo, React Native y TypeScript estricto",
      "Roles diferenciados (administrador, vendedor, almacenero, jefe de ventas) con RLS y RPCs",
      "Flujo de ventas con boleta y guía de salida; compras con guía de entrada y factura",
      "Stock consistente: solo cambia con ventas, guías o ajustes de inventario",
      "Pruebas E2E con Playwright sobre los flujos críticos en producción"
    ],
    architecture: [
      "App: Expo SDK 54, React Native 0.81, expo-router y TypeScript estricto",
      "Backend: Supabase PostgreSQL con Auth, RLS y Edge Functions",
      "Calidad y despliegue: Playwright E2E, export web en Vercel y builds Android/iOS"
    ],
    image: "/assets/mockups/fimaza-showcase.png"
  },
  {
    id: "nextwaifu-ai-mobile",
    title: "NextWAIFU",
    tagline: "Compañera virtual con IA y avatar reactivo a emociones",
    description: "Aplicación móvil y web con React Native, Expo y Google Gemini que responde con empatía y cambia de expresión según la emoción.",
    fullDescription: "Aplicación móvil y web construida con React Native (Expo), React 19 y TypeScript que integra la API de Google Gemini para conversar con una compañera virtual empática. El avatar cambia según la emoción detectada (6 emociones), la API key se protege con un proxy serverless en Vercel y la experiencia se despliega en web y Android.",
    category: "AI",
    tags: ["Google Gemini", "React Native", "Expo", "TypeScript", "Vercel Edge", "ElevenLabs"],
    githubUrl: "https://github.com/RuisuTech/WAIFU",
    demoUrl: "https://waifu.ruisu.tech/",
    caseStudy: true,
    featured: true,
    year: "2026",
    stars: 1,
    problem: "Las apps de chat con IA suelen reducirse a texto; faltaba una experiencia cercana donde la respuesta tuviera presencia visual y emocional consistente en móvil y web.",
    approach: "React Native + Expo con TypeScript y Google Gemini; un parser de emociones mapea cada respuesta a uno de 6 avatares. La API key queda detrás de un proxy en Vercel Edge Function, ElevenLabs añade voz con fallback al sistema y AsyncStorage conserva la configuración.",
    metrics: [
      { label: "Modelo IA", value: "Google Gemini" },
      { label: "Avatar reactivo", value: "6 emociones" },
      { label: "Plataformas", value: "Web / Android" }
    ],
    keyFeatures: [
      "Chat con Google Gemini y prompts personalizables (nombre, identidad y personalidad)",
      "Avatar que cambia de expresión según la emoción detectada en la respuesta",
      "Proxy serverless en Vercel para proteger la API key de Gemini",
      "Voz opcional con ElevenLabs y fallback a la voz del sistema",
      "Tema claro/oscuro y persistencia de preferencias con AsyncStorage"
    ],
    architecture: [
      "Frontend: React Native 0.81, Expo SDK 54, Expo Router y TypeScript",
      "IA: Google Gemini + parser de emociones; ElevenLabs opcional",
      "Infraestructura: Edge Function proxy en Vercel, AsyncStorage y despliegue web/Android"
    ],
    image: "/assets/mockups/NextWAIFU.png"
  },
  {
    id: "conversafe-ai-powered",
    title: "ConverSAfe",
    tagline: "Salas de chat en tiempo real con análisis de conversaciones por IA",
    description: "Plataforma full stack de salas de chat con roles, mensajería en tiempo real y un asistente que analiza las conversaciones con IA.",
    fullDescription: "Proyecto colaborativo full stack que combina un frontend en React y Vite con un backend Node.js/Express, MongoDB y Socket.IO, además de un microservicio en Python (FastAPI) que analiza las conversaciones con Google Gemini. La autenticación JWT con roles diferencia administradores y usuarios, y todo el stack se orquesta con Docker Compose.",
    category: "Fullstack",
    tags: ["React", "Vite", "Node.js", "Express", "MongoDB", "Socket.IO", "FastAPI", "Google Gemini", "Docker"],
    githubUrl: "https://github.com/conversafe/ConverSAfe-AI-Powered",
    caseStudy: false,
    featured: false,
    year: "2025",
    stars: 1,
    problem: "En salas de chat concurridas es difícil seguir el contexto y obtener señales útiles de la conversación; se necesitaba una plataforma que uniera mensajería en vivo con análisis asistido por IA.",
    approach: "Backend Express + MongoDB para salas, usuarios y métricas; Socket.IO para mensajería en tiempo real; microservicio FastAPI + Gemini para analizar la conversación; JWT y roles para separar administración y participación; Docker Compose para orquestar todo el stack.",
    metrics: [
      { label: "Tiempo real", value: "Socket.IO" },
      { label: "IA", value: "FastAPI + Gemini" },
      { label: "Entorno", value: "Docker Compose" }
    ],
    keyFeatures: [
      "Salas de chat con participantes y mensajería en tiempo real vía Socket.IO",
      "Panel de administración con creación de canales, roles y métricas de uso",
      "Microservicio de análisis conversacional con FastAPI y Google Gemini",
      "Autenticación JWT, recuperación de cuenta y control de roles",
      "Orquestación completa del stack con Docker Compose"
    ],
    architecture: [
      "Frontend: React 19, Vite y TypeScript con Tailwind CSS",
      "Backend: Node.js + Express, MongoDB, JWT y Socket.IO",
      "IA y datos: microservicio Python (FastAPI) con Google Gemini",
      "Entorno: Docker Compose para frontend, backend, data y MongoDB"
    ],
    image: DEFAULT_PROJECT_IMAGE
  },

  // ── 2026 ──────────────────────────────────────────────
  {
    id: "huella-web",
    title: "Huella",
    tagline: "Gestión veterinaria clara: agenda, pacientes y vacunas",
    description: "Aplicación web y móvil para clínicas veterinarias con agenda, pacientes, dueños, vacunas e historial clínico.",
    fullDescription: "Huella (antes VetCare) es una aplicación web y móvil para clínicas veterinarias: agenda, pacientes, dueños, vacunas e historial clínico en una interfaz editorial, clara y sin ruido. Incluye modo invitado, cálculo automático del estado de vacunación, consulta de DNI simulada y temas claro y oscuro.",
    category: "Mobile",
    tags: ["TypeScript", "React", "Tailwind CSS", "Mobile UI", "IDAT"],
    githubUrl: "https://github.com/RuisuTech/Huella",
    demoUrl: "https://huella.ruisu.tech",
    caseStudy: true,
    featured: true,
    year: "2026",
    stars: 1,
    problem: "Las clínicas veterinarias necesitaban reunir agenda, pacientes, dueños, vacunas e historial clínico en una sola interfaz clara, sin perder trazabilidad entre mascotas y citas.",
    approach: "React + TypeScript + Tailwind con agenda filtrable, cálculo automático del estado de vacunación, modo invitado y temas claro/oscuro persistentes; diseño responsive con sidebar en escritorio y navegación inferior en móvil.",
    metrics: [
      { label: "Módulos", value: "Agenda · Vacunas · Historial" },
      { label: "Acceso", value: "Modo invitado" },
      { label: "Diseño", value: "Responsive + temas" }
    ],
    keyFeatures: [
      "Dashboard con citas del día, pacientes activos y vacunas por atender",
      "Agenda con búsqueda instantánea y filtros por estado y prioridad",
      "Pacientes, dueños e historial clínico con búsqueda y fichas editables",
      "Vacunas con cálculo automático del estado de vacunación",
      "Modo invitado y temas claro/oscuro con persistencia local"
    ],
    architecture: [
      "Frontend: React con TypeScript y Tailwind CSS",
      "UX: sidebar en escritorio, navegación inferior en móvil y foco visible"
    ],
    image: "/assets/mockups/vetcare-showcase.png"
  },
  {
    id: "clinica-api-dotnet",
    title: "ClinicaAPI",
    tagline: "API REST para gestión de clínica",
    description: "Servicio RESTful para administrar pacientes, médicos y citas médicas.",
    fullDescription: "API RESTful en C# con ASP.NET Core (.NET 8) para el curso de Servicios Web en IDAT. CRUD de pacientes, médicos y citas con eliminación lógica.",
    category: "Backend",
    tags: ["ASP.NET Core", ".NET 8", "C#", "REST API", "CRUD", "IDAT"],
    githubUrl: "https://github.com/RuisuTech/ClinicaAPI",
    featured: true,
    year: "2026",
    stars: 1,
    metrics: [
      { label: "Framework", value: ".NET 8" },
      { label: "Lenguaje", value: "C#" },
      { label: "Operaciones", value: "CRUD Completo" }
    ],
    keyFeatures: [
      "Endpoints RESTful para Pacientes, Médicos y Citas",
      "Validación de datos de entrada y manejo de respuestas HTTP",
      "Control de auditoría y eliminación lógica de registros",
      "Estructura organizada en controladores y modelos"
    ],
    architecture: [
      "Backend: ASP.NET Core (.NET 8) con C#",
      "Patrón: Arquitectura en capas con controladores RESTful"
    ],
    image: "/assets/mockups/clinica-api-showcase.png"
  },

  // ── 2025 ──────────────────────────────────────────────
  {
    id: "restaurant-john-kong",
    title: "Restaurant John Kong",
    tagline: "Reservas, menú, pedidos y pagos con QR",
    description: "Sistema de reservas y gestión para restaurante con panel admin, carta, pedidos, pagos simulados y códigos QR.",
    fullDescription: "Proyecto de Desarrollo de Interfaces 2 en IDAT. Aplicación web con experiencia diferenciada para clientes y administradores: reservas con calendario, menú, pedidos, pagos simulados con Stripe, autenticación con Firebase y lectura de QR para identificar mesas.",
    category: "Fullstack",
    tags: ["React 19", "Vite 6", "Tailwind CSS", "Firebase Auth", "Stripe", "EmailJS", "QR", "Vercel", "IDAT"],
    githubUrl: "https://github.com/RuisuTech/Restaurant-John-Kong",
    demoUrl: "https://johnkong.ruisu.tech",
    featured: true,
    year: "2025",
    stars: 1,
    metrics: [
      { label: "Frontend", value: "React 19 + Vite 6" },
      { label: "Auth", value: "Firebase Auth" },
      { label: "Funcionalidad", value: "Reservas · Pedidos · QR" }
    ],
    keyFeatures: [
      "Menú del restaurante con categorías y flujo de pedidos",
      "Reservas con calendario interactivo y panel de administración",
      "Autenticación con email y Google mediante Firebase Auth",
      "Pagos simulados con Stripe, notificaciones por EmailJS y lectura de QR",
      "API serverless en Vercel y pruebas con Vitest"
    ],
    architecture: [
      "Frontend: React 19, React Router 7 y Tailwind CSS en Vite 6",
      "Servicios: Firebase Auth, Vercel Serverless Functions, Stripe y EmailJS"
    ],
    image: "/assets/mockups/restaurant-john-kong.png"
  },
  {
    id: "pondera-calc",
    title: "Pondera",
    tagline: "Calculadora de promedio ponderado minimalista",
    description: "Calculadora rápida de promedio ponderado con dos notas, validación y persistencia local.",
    fullDescription: "Calculadora de promedio ponderado rápida y minimalista, con el sistema visual de kit.ruisu.tech. Ingresa dos notas con su peso porcentual y obtén el resultado al instante, con carga de ejemplo, validación inline, persistencia en localStorage y copia del resultado.",
    category: "Frontend",
    tags: ["JavaScript", "HTML5", "CSS3", "Kit RuisuTech", "Vercel"],
    githubUrl: "https://github.com/RuisuTech/Pondera",
    demoUrl: "https://pondera.ruisu.tech",
    featured: false,
    year: "2024",
    stars: 1,
    metrics: [
      { label: "Diseño", value: "Kit RuisuTech" },
      { label: "Cálculo", value: "Ponderado 100%" },
      { label: "Persistencia", value: "localStorage" }
    ],
    keyFeatures: [
      "Promedio ponderado de dos notas con validación de porcentajes",
      "Carga de ejemplo y validación con mensajes inline",
      "Persistencia local y copia del resultado al portapapeles",
      "Accesible: skip link, aria-live, foco visible y reduced-motion"
    ],
    architecture: [
      "Frontend: HTML5, CSS3 y JavaScript vanilla sin build"
    ],
    image: "/assets/mockups/mi-promedio.png"
  },
  {
    id: "avecescodeamos-community",
    title: "AVecesCodeamos",
    tagline: "Sitio conmemorativo de la comunidad de estudio",
    description: "Espacio web de recuerdo del grupo \"A Veces Codeamos\" de la Beca Generación Digital.",
    fullDescription: "Espacio web creado con React y Tailwind CSS como recuerdo del grupo de estudio formado durante la Beca Generación Digital Perú.",
    category: "Frontend",
    tags: ["React 18", "Vite", "Tailwind CSS", "Beca Generación Digital"],
    githubUrl: "https://github.com/RuisuTech/AVecesCodeamos",
    featured: false,
    year: "2025",
    stars: 1,
    metrics: [
      { label: "Comunidad", value: "Generación Digital" },
      { label: "Framework", value: "React + Vite" },
      { label: "Despliegue", value: "Vercel" }
    ],
    keyFeatures: [
      "Diseño conmemorativo para el grupo de estudio de la beca",
      "Sección informativa y reproductor de video de recuerdo",
      "Despliegue en Vercel con integración a GitHub"
    ],
    architecture: [
      "Frontend: React 18 con Vite y Tailwind CSS"
    ],
    image: "/assets/mockups/a-veces-codeamos.png"
  },
  {
    id: "enlaces-social",
    title: "Enlaces",
    tagline: "Cuarto de enlaces con la piel de RuisuTech",
    description: "Perfil de enlaces sociales con estética editorial nocturna, luz que sigue al cursor y copia de enlace.",
    fullDescription: "Tarjeta de enlaces personales de Jose Luis Guzman con el sistema visual de kit.ruisu.tech: cuarto oscuro, luz azul que persigue al cursor, superficies de vidrio y tipografía editorial. Nació del desafío Social links profile de Frontend Mentor y evolucionó a una pieza propia del ecosistema.",
    category: "Frontend",
    tags: ["TypeScript", "React", "Tailwind CSS", "Kit RuisuTech", "Frontend Mentor"],
    githubUrl: "https://github.com/RuisuTech/Enlaces",
    demoUrl: "https://enlaces.ruisu.tech",
    featured: false,
    year: "2024",
    stars: 1,
    metrics: [
      { label: "Diseño", value: "Kit RuisuTech" },
      { label: "Enfoque", value: "Mobile-first" },
      { label: "Despliegue", value: "Vercel" }
    ],
    keyFeatures: [
      "Cuarto oscuro ambiental con halos, haz de luz, viñeta y grano",
      "Luz que sigue al cursor y se apaga en táctil o reduced-motion",
      "Enlaces con índice numérico, subrayado animado y flecha ↗",
      "Copiar enlace con confirmación en vivo y objetivos táctiles cómodos"
    ],
    architecture: [
      "Frontend: React, TypeScript y Tailwind CSS v4",
      "Sistema visual: tokens y componentes de kit.ruisu.tech"
    ],
    image: "/assets/mockups/mi-enlace.jpg"
  },
  {
    id: "blog-personal",
    title: "Blog Personal",
    tagline: "Cuarto oscuro, una luz azul y mucho aire para leer",
    description: "Blog personal de RuisuTech con historia, artículos y el kit visual del ecosistema.",
    fullDescription: "Blog personal de RuisuTech: un cuarto oscuro, una luz azul y mucho aire para leer. Incluye presentación, historia como programador autodidacta, artículos personales y una entrada sobre la Beca Generación Digital Perú.",
    category: "Frontend",
    tags: ["HTML5", "CSS3", "Google Fonts", "Kit RuisuTech", "Blog"],
    githubUrl: "https://github.com/RuisuTech/Blog-Personal",
    demoUrl: "https://blog.ruisu.tech",
    featured: false,
    year: "2025",
    stars: 1,
    metrics: [
      { label: "Enfoque", value: "Lectura" },
      { label: "Stack", value: "HTML + CSS" },
      { label: "Diseño", value: "Kit RuisuTech" }
    ],
    keyFeatures: [
      "Hero con presentación breve y sección Sobre mí",
      "Artículos personales y entrada sobre la Beca Generación Digital",
      "Sin frameworks ni build, con Google Fonts y kit visual propio",
      "Diseño editorial centrado en la legibilidad"
    ],
    architecture: [
      "Frontend: HTML5 y CSS3 estáticos sin dependencias"
    ],
    image: "/assets/mockups/miespacio.png"
  },

  // ── 2024 ──────────────────────────────────────────────
  {
    id: "tarjeta-interactiva",
    title: "Tarjeta Interactiva",
    tagline: "Tarjeta personalizable con vista previa en vivo",
    description: "Herramienta para crear una tarjeta con datos propios, imagen de fondo y color adaptativo.",
    fullDescription: "Herramienta rápida para crear una vista previa de tarjeta con datos personalizados y una imagen de fondo propia. Todo ocurre en el navegador: sin registros, sin pantallas intermedias y con guardado local. Porta el sistema visual de kit.ruisu.tech.",
    category: "Frontend",
    tags: ["React 18", "TypeScript", "Vite", "Tailwind CSS v4", "Frontend Mentor"],
    githubUrl: "https://github.com/RuisuTech/Tarjeta-Interactiva",
    demoUrl: "https://tarjeta.ruisu.tech",
    featured: false,
    year: "2024",
    stars: 1,
    metrics: [
      { label: "Color", value: "Contraste adaptativo" },
      { label: "Persistencia", value: "localStorage" },
      { label: "Diseño", value: "Kit RuisuTech" }
    ],
    keyFeatures: [
      "Vista previa en vivo mientras escribes",
      "Imagen de fondo personalizable con fondo difuminado",
      "Color de texto adaptativo según la imagen de fondo",
      "Carga de ejemplo, guardado local y feedback discreto",
      "Accesible por teclado y respetuoso con reduced-motion"
    ],
    architecture: [
      "Frontend: React 18, TypeScript y Tailwind CSS v4 en Vite",
      "Sistema visual: tokens y componentes de kit.ruisu.tech"
    ],
    image: "/assets/mockups/nextcard-showcase.png"
  },
  {
    id: "buscador-web",
    title: "Buscador",
    tagline: "Buscador web con redirección a Google",
    description: "Interfaz minimalista con fondo y tema personalizables que abre tus consultas en Google.",
    fullDescription: "Buscador web rápido que abre tus consultas en Google, con fondo personalizable, tema oscuro/claro y la piel del sistema de diseño de RuisuTech. Incluye atajos de teclado, SEO completo y funciona sin dependencias ni build.",
    category: "Frontend",
    tags: ["HTML5", "CSS3", "JavaScript", "Google Search", "Kit RuisuTech"],
    githubUrl: "https://github.com/RuisuTech/Buscador",
    demoUrl: "https://buscador.ruisu.tech",
    featured: false,
    year: "2024",
    stars: 1,
    metrics: [
      { label: "Tecnología", value: "JavaScript Vanilla" },
      { label: "Dependencias", value: "0 Librerías" },
      { label: "Diseño", value: "Kit RuisuTech" }
    ],
    keyFeatures: [
      "Campo de búsqueda con atajo / y limpieza con Escape",
      "Tema oscuro/claro y fondo personalizable con localStorage",
      "Carga de ejemplo y apertura de resultados en pestaña nueva",
      "SEO con Open Graph, JSON-LD y accesibilidad por teclado"
    ],
    architecture: [
      "HTML5 semántico, CSS3 y JavaScript vanilla sin build"
    ],
    image: "/assets/mockups/mi-buscador.png"
  },
  {
    id: "chaupimonte-experience",
    title: "Chaupimonte",
    tagline: "Café de especialidad de Oxapampa",
    description: "Sitio web de una sola página para Chaupimonte: historia, productos, galería y ubicación.",
    fullDescription: "Web estática y responsiva que presenta la marca Chaupimonte, café de especialidad originario de Oxapampa (1,850 m.s.n.m.) con tienda en Miraflores, Lima: historia, productos, tostado artesanal, galería y ubicación con mapa integrado.",
    category: "Frontend",
    tags: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "JSON-LD", "IDAT"],
    githubUrl: "https://github.com/RuisuTech/Chaupimonte",
    demoUrl: "https://chaupimonte.ruisu.tech",
    featured: false,
    year: "2024",
    stars: 1,
    metrics: [
      { label: "Estructura", value: "HTML5 Semántico" },
      { label: "Diseño", value: "Responsive" },
      { label: "SEO", value: "JSON-LD + Open Graph" }
    ],
    keyFeatures: [
      "Carrusel de productos con autoplay, controles y gestos táctiles",
      "Menú móvil accesible con cierre por Escape y scroll suave",
      "Galería de imágenes y animaciones de entrada con IntersectionObserver",
      "Mapa de Google Maps embebido con horarios y contacto por WhatsApp"
    ],
    architecture: [
      "Frontend: HTML5 semántico, CSS3 puro y JavaScript vanilla"
    ],
    image: "/assets/mockups/chaupimonte.png"
  },
  {
    id: "kit-ruisutech",
    title: "Kit RuisuTech",
    tagline: "Sistema de diseño universal del ecosistema",
    description: "Sistema de diseño portado de ruisu.tech: cuarto oscuro, luz azul, rosa y prompt maestro.",
    fullDescription: "El diseño universal de RuisuTech, portado tal cual de ruisu.tech: cuarto oscuro, luz azul que persigue al cursor y rosa azul. Incluye tokens y componentes CSS, lamp.js, una plantilla viva y PROMPT.md para construir cualquier web del ecosistema.",
    category: "Frontend",
    tags: ["Tailwind CSS v4", "CSS", "JavaScript", "HTML", "Kit RuisuTech", "Vercel"],
    githubUrl: "https://github.com/RuisuTech/Kit",
    demoUrl: "https://kit.ruisu.tech",
    featured: true,
    year: "2026",
    stars: 0,
    metrics: [
      { label: "Tokens", value: "3 hojas CSS" },
      { label: "Componentes", value: "Clases de ruisu.tech" },
      { label: "Plantilla", value: "Prompt maestro" }
    ],
    keyFeatures: [
      "Tokens, base y componentes portados 1:1 de ruisu.tech",
      "Luz que persigue al cursor con lerp 0.055 y reduced-motion",
      "Guía viva construida con las mismas piezas del sistema",
      "PROMPT.md reutilizable para construir nuevas webs del ecosistema"
    ],
    architecture: [
      "CSS: Tailwind CSS v4 con tokens night, ink, mist, faint y azure",
      "Plantilla: HTML estático, lamp.js sin dependencias y despliegue en Vercel"
    ],
    image: DEFAULT_PROJECT_IMAGE
  },
  {
    id: "backend-egg-java",
    title: "Back-End-Egg",
    tagline: "Prácticas de POO en Java",
    description: "Ejercicios de herencia, polimorfismo y colecciones en Java.",
    fullDescription: "Ejercicios de POO, herencia, polimorfismo, excepciones y colecciones realizados durante el módulo Back-End de la Beca Generación Digital.",
    category: "Backend",
    tags: ["Java", "POO", "Algoritmos", "Beca Generación Digital", "Egg"],
    githubUrl: "https://github.com/RuisuTech/Back-End-Egg",
    featured: false,
    year: "2024",
    stars: 1,
    metrics: [
      { label: "Lenguaje", value: "Java" },
      { label: "Paradigma", value: "POO" },
      { label: "Programa", value: "Generación Digital" }
    ],
    keyFeatures: [
      "Implementación de principios de POO (clases, interfaces y herencia)",
      "Resolución de ejercicios de algoritmia y estructuras de datos",
      "Manejo de colecciones y control de excepciones"
    ],
    architecture: [
      "Java SE orientado a objetos"
    ],
    image: DEFAULT_PROJECT_IMAGE
  },
  {
    id: "frontend-egg-projects",
    title: "Front-End-Egg",
    tagline: "Prácticas de maquetación y DOM",
    description: "Ejercicios de JavaScript, HTML5 y CSS3 del módulo Front-End.",
    fullDescription: "Ejercicios de manipulación del DOM, validación de formularios y diseño responsivo del módulo Front-End de la Beca Generación Digital.",
    category: "Frontend",
    tags: ["JavaScript", "HTML5", "CSS3", "DOM", "Beca Generación Digital", "Egg"],
    githubUrl: "https://github.com/RuisuTech/Front-End-Egg",
    featured: false,
    year: "2024",
    stars: 1,
    metrics: [
      { label: "Lenguaje", value: "JavaScript" },
      { label: "Manejo", value: "DOM Dinámico" },
      { label: "Programa", value: "Generación Digital" }
    ],
    keyFeatures: [
      "Manejo de eventos y manipulación dinámica del DOM",
      "Formularios con validación en el cliente",
      "Diseño adaptable mediante Flexbox y CSS Grid"
    ],
    architecture: [
      "Frontend con JavaScript vanilla, HTML5 y CSS3"
    ],
    image: DEFAULT_PROJECT_IMAGE
  },
  {
    id: "java-codigofacilito",
    title: "Java-CodigoFacilito",
    tagline: "Fundamentos de Java y POO",
    description: "Prácticas de sintaxis, colecciones y desarrollo orientado a objetos.",
    fullDescription: "Prácticas de fundamentos de Java, control de flujo, colecciones y POO basadas en el curso de Código Facilito.",
    category: "Backend",
    tags: ["Java", "Código Facilito", "POO", "Colecciones"],
    githubUrl: "https://github.com/RuisuTech/Java-CodigoFacilito",
    featured: false,
    year: "2024",
    stars: 1,
    metrics: [
      { label: "Lenguaje", value: "Java" },
      { label: "Fuente", value: "Código Facilito" },
      { label: "Enfoque", value: "POO y Colecciones" }
    ],
    keyFeatures: [
      "Uso de colecciones estándar en Java (Listas, Sets, Maps)",
      "Estructuración modular de código en paquetes y clases",
      "Ejercicios prácticos de lógica de programación"
    ],
    architecture: [
      "Java SE con programación orientada a objetos"
    ],
    image: DEFAULT_PROJECT_IMAGE
  }
];

export const skillsData: Skill[] = [
  // Frontend
  { name: "HTML5", category: "Frontend", level: 95, experienceYears: 3, highlight: true },
  { name: "CSS3", category: "Frontend", level: 95, experienceYears: 3, highlight: true },
  { name: "JavaScript", category: "Frontend", level: 92, experienceYears: 3, highlight: true },
  { name: "TypeScript", category: "Frontend", level: 92, experienceYears: 2, highlight: true },
  { name: "React", category: "Frontend", level: 95, experienceYears: 2, highlight: true },
  { name: "Tailwind CSS", category: "Frontend", level: 95, experienceYears: 2, highlight: true },
  { name: "Vite", category: "Frontend", level: 90, experienceYears: 2, highlight: true },

  // Backend
  { name: "Node.js", category: "Backend", level: 90, experienceYears: 2, highlight: true },
  { name: "Express", category: "Backend", level: 88, experienceYears: 2, highlight: true },
  { name: "C#", category: "Backend", level: 80, experienceYears: 1, highlight: false },
  { name: ".NET / ASP.NET", category: "Backend", level: 80, experienceYears: 1, highlight: false },
  { name: "Python", category: "Backend", level: 85, experienceYears: 2, highlight: true },
  { name: "Java", category: "Backend", level: 86, experienceYears: 2, highlight: true },
  { name: "Spring Boot", category: "Backend", level: 84, experienceYears: 2, highlight: true },

  // Mobile
  { name: "React Native", category: "Mobile", level: 92, experienceYears: 2, highlight: true },

  // Bases de datos
  { name: "PostgreSQL", category: "Bases de datos", level: 88, experienceYears: 2, highlight: true },
  { name: "MySQL", category: "Bases de datos", level: 88, experienceYears: 2, highlight: true },
  { name: "SQLite", category: "Bases de datos", level: 85, experienceYears: 2, highlight: true },
  { name: "Supabase", category: "Bases de datos", level: 86, experienceYears: 2, highlight: true },

  // DevOps
  { name: "Docker", category: "DevOps", level: 86, experienceYears: 2, highlight: true },
  { name: "Linux", category: "DevOps", level: 88, experienceYears: 2, highlight: true },
  { name: "Nginx", category: "DevOps", level: 84, experienceYears: 2, highlight: true },
  { name: "Cloudflare", category: "DevOps", level: 85, experienceYears: 2, highlight: true },
  { name: "Vercel", category: "DevOps", level: 92, experienceYears: 2, highlight: true },

  // AI & Automation
  { name: "Google Gemini", category: "AI & Automation", level: 92, experienceYears: 2, highlight: true },
  { name: "n8n", category: "AI & Automation", level: 88, experienceYears: 1, highlight: true },
  { name: "OpenCode", category: "AI & Automation", level: 86, experienceYears: 1, highlight: true },

  // Tools
  { name: "Git", category: "Tools", level: 94, experienceYears: 3, highlight: true },
  { name: "GitHub", category: "Tools", level: 94, experienceYears: 3, highlight: true },
  { name: "Postman", category: "Tools", level: 90, experienceYears: 2, highlight: true },
  { name: "VS Code", category: "Tools", level: 95, experienceYears: 3, highlight: true }
];

export const experienceData: Experience[] = [
  {
    id: "exp-1",
    company: "Proyectos Personales & Open Source (GitHub)",
    role: "Desarrollador de Software",
    period: "2024 - Presente",
    location: "Perú (Remoto)",
    type: "Remoto",
    summary: "Desarrollo y publicación de proyectos personales y de código abierto en GitHub, aplicando tecnologías modernas de frontend, backend y mobile.",
    achievements: [
      "Desarrollo de Fimaza, sistema multiplataforma de inventario y ventas con Expo, React Native, TypeScript, Supabase y pruebas E2E con Playwright.",
      "Desarrollo de NextWAIFU (WAIFU), aplicación móvil y web construida con React Native (Expo), TypeScript, Google Gemini, avatar reactivo y voz opcional con ElevenLabs.",
      "Participación en ConverSAfe-AI-Powered, plataforma colaborativa de salas de chat con Socket.IO, Express, MongoDB y análisis de conversaciones con FastAPI + Gemini.",
      "Implementación de Tarjeta Interactiva, herramienta con vista previa en vivo, imagen de fondo personalizable y contraste adaptativo.",
      "Creación de Kit RuisuTech, sistema de diseño universal con tokens, componentes y prompt maestro reutilizable."
    ],
    techStack: ["React Native", "Expo", "Google Gemini", "TypeScript", "React", "Supabase", "Socket.IO", "Docker", "Tailwind CSS", "Vercel", "Git"]
  },
  {
    id: "exp-2",
    company: "Escuela Superior IDAT",
    role: "Desarrollador en Proyectos Académicos",
    period: "2024 - Presente",
    location: "Perú (Remoto)",
    type: "Remoto",
    summary: "Desarrollo de aplicaciones web, servicios web y sistemas de información en los cursos de la carrera de Desarrollo de Software.",
    achievements: [
      "Desarrollo de Huella (antes VetCare), aplicación de gestión veterinaria con agenda, pacientes, vacunas e historial clínico.",
      "Construcción de Fimaza, aplicación móvil con TypeScript y React Native para control de inventario de calzado.",
      "Desarrollo de Restaurant John Kong con React 19, autenticación con Firebase, reservas, pedidos y pagos simulados con Stripe.",
      "Implementación de ClinicaAPI, servicio RESTful en C# con ASP.NET Core (.NET 8), validaciones y borrado lógico.",
      "Creación de Pondera, calculadora de promedio ponderado con validación y persistencia local."
    ],
    techStack: ["C#", "ASP.NET Core (.NET 8)", "React", "React Native", "TypeScript", "Firebase Auth", "MySQL", "Java", "Tailwind CSS"]
  },
  {
    id: "exp-3",
    company: "Beca Generación Digital Perú (MTPE, BID, Es Hoy, Egg)",
    role: "Especialización en Front-End & Back-End",
    period: "2024",
    location: "Perú (Remoto)",
    type: "Remoto",
    summary: "Capacitación intensiva en desarrollo web (JavaScript, HTML, CSS) y desarrollo backend con Java POO, trabajando en equipo y con control de versiones.",
    achievements: [
      "Desarrollo de laboratorios y proyectos modulares en JavaScript y Java (POO, colecciones, algoritmos).",
      "Creación del sitio conmemorativo de la comunidad de estudio 'A Veces Codeamos' con React y Tailwind CSS.",
      "Práctica constante de control de versiones con Git y GitHub en entornos colaborativos."
    ],
    techStack: ["Java", "JavaScript", "HTML5", "CSS3", "React", "Tailwind CSS", "Git"]
  }
];

export const educationData: Education[] = [
  {
    id: "edu-1",
    institution: "Escuela de Educación Superior Tecnológica Privada IDAT",
    degree: "Desarrollo de Software / Computación e Informática",
    period: "2024 - En curso",
    location: "Perú (Remoto)",
    honors: "En curso (Estudios regulares)",
    courses: [
      "Servicios Web (ASP.NET Core .NET 8, C#)",
      "Desarrollo de Interfaces 2 (React 19, Firebase, Tailwind CSS)",
      "Desarrollo de Aplicaciones Móviles (React Native)",
      "Modelado y Administración de Bases de Datos (MySQL)",
      "Programación Orientada a Objetos (Java y C#)"
    ]
  },
  {
    id: "edu-2",
    institution: "Beca Generación Digital Perú (MTPE, BID, Asociación Es Hoy, Egg)",
    degree: "Especialización en Desarrollo Front-End & Back-End (Egresado)",
    period: "2024",
    location: "Perú (Remoto)",
    honors: "Certificado oficial emitido por Egg Cooperation",
    courses: [
      "Desarrollo Front-End con JavaScript y Diseño Web",
      "Desarrollo Back-End con Java y Programación Orientada a Objetos",
      "Metodologías Ágiles y Trabajo Colaborativo en Equipo",
      "Control de Versiones Profesional con Git y GitHub"
    ]
  },
  {
    id: "edu-3",
    institution: "Harvard University (CS50)",
    degree: "CS50: Introduction to Computer Science",
    period: "2024",
    location: "Online / Autoaprendizaje",
    honors: "Estudio independiente mediante clases y material abierto",
    courses: [
      "Ciencias de la Computación, Algoritmos y Estructuras de Datos",
      "Gestión de Memoria y Punteros en lenguaje C",
      "Bases de Datos Relacionales (SQL) y Programación Web",
      "Resolución de problemas de lógica y algoritmos"
    ]
  },
  {
    id: "edu-4",
    institution: "Oracle Next Education (ONE) & Alura Latam",
    degree: "Formación Principiante en Programación & Java POO",
    period: "2023",
    location: "Remoto",
    honors: "Certificados oficiales emitidos por Alura Latam / Oracle",
    courses: [
      "Formación Principiante en Programación (Lógica y bases computacionales)",
      "Formación Java Orientado a Objetos (Java POO y modularidad)",
      "Buenas prácticas de desarrollo de software",
      "Pensamiento algorítmico y resolución de problemas"
    ]
  },
  {
    id: "edu-5",
    institution: "Platzi",
    degree: "Curso de Programación Básica",
    period: "2023",
    location: "Online",
    honors: "Curso libre introductorio",
    courses: [
      "Primer contacto con el desarrollo web",
      "Construcción de aplicación web con PokéAPI",
      "Fundamentos iniciales de HTML, CSS y JavaScript"
    ]
  }
];

export const certificationsData: Certification[] = [
  {
    id: "cert-1",
    title: "Beca Generación Digital Perú (Front-End & Back-End)",
    issuer: "MTPE, BID, Es Hoy & Egg Cooperation",
    issueDate: "2024",
    credentialUrl: "https://egg-csv-bulk-certificates-prod.s3.amazonaws.com/certificates/65d6688b339a554a49904f5e-1734053500724.pdf",
    badgeColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/30"
  },
  {
    id: "cert-2",
    title: "Oracle Next Education (ONE) - Formación Java Orientado a Objetos G5",
    issuer: "Oracle & Alura Latam",
    issueDate: "2023",
    credentialUrl: "https://app.aluracursos.com/user/joseluisosorioguzman11/degree-javaoo-grupo5-one-15581/certificate",
    badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/30"
  },
  {
    id: "cert-3",
    title: "Oracle Next Education (ONE) - Formación Principiante en Programación G5",
    issuer: "Oracle & Alura Latam",
    issueDate: "2023",
    credentialUrl: "https://app.aluracursos.com/user/joseluisosorioguzman11/degree-programacion-primeros-pasos-grupo5-one-15570/certificate",
    badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
  }
];

export const blogPostsData: BlogPost[] = [
  {
    id: "post-1",
    slug: "el-arte-de-aprender-programacion-de-los-errores",
    title: "El Aprendizaje Continuo en Programación: Superando Desafíos Técnicos",
    excerpt: "Reflexiones sobre el proceso formativo en desarrollo de software: cómo interpretar errores en consola y convertirlos en oportunidades para comprender a fondo la tecnología.",
    date: "28 Feb 2025",
    readTime: "5 min de lectura",
    category: "Carrera Tech",
    tags: ["Aprendizaje", "JavaScript", "Buenas Prácticas", "Debugging"],
    views: 1240,
    coverImage: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
    content: `
### El proceso de aprendizaje técnico

Al iniciarse en la programación, encontrar errores en consola o fallas de compilación es parte natural del trabajo. Con la práctica, el análisis de estos mensajes se convierte en una de las herramientas de diagnóstico más valiosas para comprender el comportamiento del software.

---

### Tres hábitos útiles en el desarrollo cotidiano

1. **Leer con atención el mensaje de error y el stack trace**: Analizar la línea exacta y el tipo de excepción antes de buscar soluciones genéricas ayuda a entender la causa raíz del problema.
2. **Desarrollar proyectos con requerimientos definidos**: Desarrollar proyectos como *Huella*, *Fimaza* y *Pondera* permite enfrentarse a casos de uso prácticos como control de estados, manejo de inventario y validación de datos.
3. **Revisar la documentación oficial**: Consultar las fuentes oficiales de frameworks y librerías permite escribir código más ordenado y actualizado.
`
  },
  {
    id: "post-2",
    slug: "tailwind-css-por-que-cambio-mi-flujo-de-trabajo",
    title: "Uso de Tailwind CSS en el Desarrollo Web y Móvil",
    excerpt: "Experiencia utilizando Tailwind CSS para maquetación modular y consistente en aplicaciones web y móviles.",
    date: "14 Feb 2025",
    readTime: "6 min de lectura",
    category: "Frontend",
    tags: ["Tailwind CSS", "React", "Mobile UI", "UI Design"],
    views: 980,
    coverImage: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
    content: `
### Adopción del diseño utilitario

Al trabajar en proyectos como **Restaurant John Kong** y **Tarjeta Interactiva**, el uso de utilidades CSS permitió agilizar la maquetación sin perder consistencia en el espaciado y la paleta de colores.

---

### Aspectos clave en el flujo de trabajo

- **Estandarización visual**: La escala de medidas y colores de Tailwind facilita mantener coherencia entre distintas vistas.
- **Diseño responsivo**: Los prefijos condicionales (\`sm:\`, \`md:\`, \`lg:\`) simplifican la adaptación entre pantallas móviles y de escritorio.
- **Soporte para temas**: La gestión de modo claro y oscuro se integra de forma directa mediante selectores y clases de estado.
`
  },
  {
    id: "post-3",
    slug: "nextwaifu-compañera-virtual-gemini-react-native",
    title: "Desarrollo de NextWAIFU: React Native y la API de Google Gemini",
    excerpt: "Estructura e integración de la API de Gemini en una aplicación móvil con Expo y TypeScript.",
    date: "02 Feb 2025",
    readTime: "7 min de lectura",
    category: "Arquitectura",
    tags: ["Google Gemini", "React Native", "AI", "Mobile", "TypeScript"],
    views: 1410,
    coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    content: `
### Integración con modelos de lenguaje

En **NextWAIFU**, el objetivo fue integrar la API de Google Gemini dentro de una aplicación móvil en React Native con Expo, complementando el texto con cambios visuales en el avatar.

---

### Componentes de la solución:

1. **Avatares reactivos**: Según el tipo de respuesta clasificada por la API, se actualiza el estado visual del avatar.
2. **Consumo de Google Gemini**: Conexión mediante peticiones estructuradas para obtener respuestas contextuales.
3. **Configuraciones locales**: Uso de AsyncStorage para guardar las preferencias de interfaz y credenciales del usuario de manera local.
`
  }
];
