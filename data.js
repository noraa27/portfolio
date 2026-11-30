/* ============================================================
   TODO EL CONTENIDO DEL PORTFOLIO VIVE AQUÍ.
   Los textos traducibles van como { es: "...", en: "..." }.
   Los que no cambian (nombre, email, enlaces...) van como texto normal.
   ============================================================ */
window.PORTFOLIO = {
  name: "Nora",
  navName: "", // nombre que sale arriba a la izquierda con el punto (vacío = primer nombre de "name")
  roles: {
    es: ["Backend Developer", "Java & Spring Boot", "Ingeniera de Software"],
    en: ["Backend Developer", "Java & Spring Boot", "Software Engineer"],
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
      "Me importa el código que se puede mantener. Fuera del teclado, viajo todo lo que puedo.",
    ],
    en: [
      "I'm a software developer specialised in backend. I mostly work with Java and Spring Boot, designing microservices, REST APIs and data models on PostgreSQL.",
      "I care about maintainable code. Away from the keyboard, I travel as much as I can.",
    ],
  },
  email: "noraaa2706@gmail.com",
  links: {
    github: "https://github.com/noraa27",
    linkedin: "https://www.linkedin.com/in/nora-itafti-rivas/",
    cv: "cv.pdf", // o { es: "cv.pdf", en: "cv-en.pdf" } si tienes un CV en cada idioma
  },

  stats: [
    { value: 3, suffix: "+", label: { es: "años programando", en: "years coding" } }
  ],

  stack: [
    { group: { es: "Lenguajes", en: "Languages" }, items: ["Java", "SQL", "JavaScript", "TypeScript", "Python"] },
    { group: "Backend", items: ["Spring Boot", "REST APIs", "Microservices"] },
    { group: { es: "Datos", en: "Data" }, items: ["PostgreSQL", "MySQL", ] },
    { group: { es: "Calidad y DevOps", en: "Quality & DevOps" }, items: ["Docker", "Git", "CI/CD"] },
  ],

  experience: [
    {
      role: "Software Engineer",
      company: { es: "Accenture", en: "Accenture" },
      period: { es: "Apr 2024 — Actualidad", en: "2024 — Present" },
      description: {
        es: "Desarrollo de microservicios en Spring Boot con PostgreSQL. Diseño de componentes de correlación de datos.",
        en: "Building Spring Boot microservices with PostgreSQL. Designing data-correlation components and H2 integration test suites to meet Sonar quality gates.",
      },
      tech: ["Java", "Spring Boot", "PostgreSQL", "Kafka", "ElasticSearch", "Bash", "Kibana", "Logstash", "AWS Services", "Angular", "HTML", "CSS", "Typescript", "Git"],
    },
    {
      role: "Junior Developer",
      company: { es: "Nucleoo", en: "Nucleoo" },
      period: "Feb 2023 — Aug 2023",
      description: {
        es: "Desarrollo de APIs REST e interfaz de usuario con Angular",
        en: "Developing REST APIs and user interface using Angular",
      },
      tech: ["Python", "REST", "SQLAlchemy", "Angular", "HTML", "CSS", "Typescript", "CI/CD", "Sonar", "Git"],
    },
    {
      role: { es: "Formación", en: "Education" },
      company: { es: "Grado en  Ingeniería Informática", en: "Computer Science Engineering Bachelor Degree" },
      period: "2017 — 2023",
      description: {
        es: "Universidad de Granada",
        en: "University of Granada",
      },
      tech: [],
    },
  ],

  projects: [
    {
      title: { es: "Proyecto destacado", en: "Featured project" },
      description: {
        es: "Microservicio que procesa y correlaciona eventos en tiempo real. Explica en una o dos frases el problema, tu solución y el resultado.",
        en: "Microservice that processes and correlates events in real time. Explain the problem, your solution and the result in one or two sentences.",
      },
      tags: ["Java", "Spring Boot", "PostgreSQL"],
      category: "Backend",
      repo: "https://github.com/tu-usuario/proyecto-1",
      demo: "",
      featured: true,
    },
    {
      title: { es: "API de reservas", en: "Booking API" },
      description: {
        es: "API REST documentada con OpenAPI, autenticación JWT y tests de integración.",
        en: "REST API documented with OpenAPI, JWT authentication and integration tests.",
      },
      tags: ["Spring Boot", "JWT", "OpenAPI"],
      category: "Backend",
      repo: "https://github.com/tu-usuario/proyecto-2",
      demo: "",
    },
    {
      title: { es: "Dashboard web", en: "Web dashboard" },
      description: {
        es: "Panel para visualizar métricas consumiendo una API propia.",
        en: "Dashboard that visualises metrics from a custom API.",
      },
      tags: ["JavaScript", "Chart.js"],
      category: "Frontend",
      repo: "https://github.com/tu-usuario/proyecto-3",
      demo: "https://tu-usuario.github.io/proyecto-3",
    },
    {
      title: { es: "Herramienta CLI", en: "CLI tool" },
      description: {
        es: "Utilidad de línea de comandos para automatizar una tarea repetitiva.",
        en: "Command-line utility that automates a repetitive task.",
      },
      tags: ["Python", "CLI"],
      category: { es: "Herramientas", en: "Tools" },
      repo: "https://github.com/tu-usuario/proyecto-4",
      demo: "",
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
