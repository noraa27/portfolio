/* ============================================================
   TODO EL CONTENIDO DEL PORTFOLIO VIVE AQUÍ.
   Los textos traducibles van como { es: "...", en: "..." }.
   Los que no cambian (nombre, email, enlaces...) van como texto normal.
   ============================================================ */
window.PORTFOLIO = {
  name: "Nora",
  navName: "", // nombre que sale arriba a la izquierda con el punto (vacío = primer nombre de "name")
  roles: {
    es: ["Backend Developer", "Java & Spring Boot", "Ingeniera de Software", "Creadora de APIs"],
    en: ["Backend Developer", "Java & Spring Boot", "Software Engineer", "API Builder"],
  },
  location: { es: "Madrid, España", en: "Madrid, Spain" },
  available: true, // muestra el indicador "Disponible para nuevos retos"
  tagline: {
    es: "Construyo software robusto, escalable y bien probado. Me gusta convertir problemas complejos en sistemas sencillos.",
    en: "I build robust, scalable, well-tested software. I love turning complex problems into simple systems.",
  },
  about: {
    es: [
      "Soy desarrolladora de software especializada en backend. Trabajo sobre todo con Java y Spring Boot, diseñando microservicios, APIs REST y modelos de datos sobre PostgreSQL.",
      "Me importa el código que se puede mantener: tests de verdad, métricas de calidad en Sonar y arquitectura clara. Fuera del teclado, viajo todo lo que puedo.",
    ],
    en: [
      "I'm a software developer specialised in backend. I mostly work with Java and Spring Boot, designing microservices, REST APIs and data models on PostgreSQL.",
      "I care about maintainable code: real tests, quality metrics in Sonar and clear architecture. Away from the keyboard, I travel as much as I can.",
    ],
  },
  email: "noraaa2706@gmail.com",
  links: {
    github: "https://github.com/noraa27",
    linkedin: "https://www.linkedin.com/in/nora-itafti-rivas/",
    cv: "cv.pdf", // o { es: "cv.pdf", en: "cv-en.pdf" } si tienes un CV en cada idioma
  },

  stats: [
    { value: 3, suffix: "+", label: { es: "años programando", en: "years coding" } },
    { value: 12, suffix: "", label: { es: "proyectos entregados", en: "projects delivered" } },
    { value: 85, suffix: "%", label: { es: "cobertura media de tests", en: "average test coverage" } },
  ],

  stack: [
    { group: { es: "Lenguajes", en: "Languages" }, items: ["Java", "SQL", "JavaScript", "TypeScript", "Python"] },
    { group: "Backend", items: ["Spring Boot", "Spring Data JPA", "Hibernate", "REST APIs", "Microservices"] },
    { group: { es: "Datos", en: "Data" }, items: ["PostgreSQL", "H2", "MySQL", "Redis"] },
    { group: { es: "Calidad y DevOps", en: "Quality & DevOps" }, items: ["JUnit 5", "Mockito", "SonarQube", "Docker", "Git", "CI/CD"] },
  ],

  experience: [
    {
      role: "Backend Developer",
      company: { es: "Empresa Actual", en: "Current Company" },
      period: { es: "2024 — Actualidad", en: "2024 — Present" },
      description: {
        es: "Desarrollo de microservicios en Spring Boot con PostgreSQL. Diseño de componentes de correlación de datos y suites de pruebas de integración con H2 para cumplir los umbrales de calidad en Sonar.",
        en: "Building Spring Boot microservices with PostgreSQL. Designing data-correlation components and H2 integration test suites to meet Sonar quality gates.",
      },
      tech: ["Java", "Spring Boot", "PostgreSQL", "H2", "SonarQube"],
    },
    {
      role: "Junior Developer",
      company: { es: "Empresa Anterior", en: "Previous Company" },
      period: "2022 — 2024",
      description: {
        es: "Mantenimiento y evolución de APIs REST, migraciones de base de datos y automatización de despliegues.",
        en: "Maintaining and evolving REST APIs, database migrations and deployment automation.",
      },
      tech: ["Java", "REST", "MySQL", "Docker"],
    },
    {
      role: { es: "Formación", en: "Education" },
      company: { es: "Grado / Ciclo en Informática", en: "Computer Science Degree" },
      period: "2018 — 2022",
      description: {
        es: "Describe aquí tu formación, bootcamp o certificaciones.",
        en: "Describe your education, bootcamp or certifications here.",
      },
      tech: [],
    },
  ],

  projects: [
    {
      title: { es: "Chatbot de captación para gestoría", en: "Lead-capture chatbot for an accounting firm" },
      description: {
        es: "Chatbot para una gestoría online que capta y filtra clientes: explica las tarifas de forma clara (con recargo por urgencia), no resuelve consultas gratis y permite reservar cita por videollamada desde un calendario dentro del propio chat. Cada reserva se notifica a la gestoría por correo.",
        en: "Chatbot for an online accounting firm that captures and qualifies leads: it explains pricing clearly (including an urgency surcharge), doesn't give free advice, and lets clients book a video-call appointment from a calendar inside the chat. Each booking is emailed to the firm.",
      },
      tags: ["Chatbot"], // añade aquí las tecnologías que usa (p. ej. "JavaScript", "Node.js"...)
      category: "Full Stack",
      repo: "", // enlace al repo si es público, p. ej. "https://github.com/noraa27/chatbot-gestoria"
      demo: "", // enlace a la web donde esté alojado
      featured: true,
    },
    {
      title: { es: "App de turnos y vacaciones", en: "Shift & holiday management app" },
      description: {
        es: "Aplicación web para gestionar los turnos de trabajo y las solicitudes de vacaciones de un equipo. Frontend en Angular con componentes de Angular Material y backend en Python.",
        en: "Web app to manage a team's work shifts and holiday requests. Angular frontend with Angular Material components and a Python backend.",
      },
      tags: ["Angular", "TypeScript", "Angular Material", "Python"],
      category: "Full Stack",
      repo: "", // p. ej. "https://github.com/noraa27/app-turnos"
      demo: "", // enlace al hosting cuando la publiques
    },
  ],
};

/* ============================================================
   TEXTOS FIJOS DE LA INTERFAZ (menú, botones, títulos...)
   ============================================================ */
window.UI_TEXT = {
  es: {
    "nav.home": "Inicio",
    "nav.about": "Sobre mí",
    "nav.stack": "Stack",
    "nav.experience": "Experiencia",
    "nav.projects": "Proyectos",
    "nav.contact": "Contacto",
    "nav.menu": "Abrir menú",
    "hero.status": "Disponible para nuevos retos",
    "hero.hello": "Hola, soy",
    "hero.projects": "Ver proyectos",
    "hero.cv": "Descargar CV",
    "hero.scroll": "Bajar",
    "projects.all": "Todos",
    "projects.filter": "Filtrar proyectos",
    "projects.code": "Código",
    "projects.demo": "Demo",
    "projects.featured": "Proyecto destacado",
    "contact.kicker": "05. ¿Hablamos?",
    "contact.title": "Construyamos algo<br /><em>juntos.</em>",
    "contact.text": "Estoy abierta a nuevas oportunidades y colaboraciones. Escríbeme y te respondo lo antes posible.",
    "contact.button": "Escríbeme",
    "footer.made": "Hecho a mano con HTML, CSS y JS",
    "lang.switch": "Cambiar idioma",
  },
  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.stack": "Stack",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "nav.menu": "Open menu",
    "hero.status": "Open to new opportunities",
    "hero.hello": "Hi, I'm",
    "hero.projects": "See projects",
    "hero.cv": "Download CV",
    "hero.scroll": "Scroll down",
    "projects.all": "All",
    "projects.filter": "Filter projects",
    "projects.code": "Code",
    "projects.demo": "Demo",
    "projects.featured": "Featured project",
    "contact.kicker": "05. Let's talk",
    "contact.title": "Let's build something<br /><em>together.</em>",
    "contact.text": "I'm open to new opportunities and collaborations. Drop me a line and I'll get back to you soon.",
    "contact.button": "Get in touch",
    "footer.made": "Handmade with HTML, CSS & JS",
    "lang.switch": "Change language",
  },
};
