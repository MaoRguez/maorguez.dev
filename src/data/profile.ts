// Contenido del sitio en español (es) e inglés (en).
// Cada texto traducible es un objeto { es, en }. Edita aquí para actualizar el sitio.

export const languages = { es: 'Español', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'es';

type L = Record<Lang, string>;

// ---------- Datos ----------

const base = {
  name: 'Mauricio Rodríguez Ávila',
  handle: 'maorguez',
  url: 'https://maorguez.dev',
  avatar: '/avatar.png',
  email: 'contacto@maorguez.dev',
  socials: [
    { label: 'GitHub', href: 'https://github.com/MaoRguez', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/maorguez/', icon: 'linkedin' },
    { label: 'X', href: 'https://x.com/MaoRguez', icon: 'x' },
  ],
} as const;

const role: L = { es: 'Ingeniero de Software', en: 'Software Engineer' };
const location: L = { es: 'Bogotá, Colombia', en: 'Bogotá, Colombia' };

const tagline: L = {
  es: 'Ingeniero de software en Bancolombia con más de 5 años de experiencia llevando aplicaciones de cero a producción: front-end en Angular y React, APIs y microservicios en Java, con foco en seguridad, rendimiento y confiabilidad.',
  en: 'Software engineer at Bancolombia with 5+ years of experience taking applications from scratch to production: Angular and React front-ends, APIs and Java microservices, with a focus on security, performance and reliability.',
};

const about: L[] = [
  {
    es: 'Soy Ingeniero de Sistemas y desde 2021 trabajo como ingeniero de software en Bancolombia, donde participo en todo el ciclo de vida del software: diseño, desarrollo, pruebas, despliegue y operación. He llevado aplicaciones de cero a producción, construyendo componentes mantenibles y accesibles en Angular e integrándolos con el back-end mediante APIs REST y microservicios en Java, con patrones de resiliencia para sistemas distribuidos.',
    en: "I'm a Systems Engineer and since 2021 I've worked as a software engineer at Bancolombia, where I take part in the whole software lifecycle: design, development, testing, deployment and operations. I've taken applications from scratch to production, building maintainable, accessible Angular components and integrating them with the back end through REST APIs and Java microservices, using resilience patterns for distributed systems.",
  },
  {
    es: 'Me enfoco en que el software sea seguro, confiable y rápido: aplico prácticas DevSecOps y gestión de vulnerabilidades, observabilidad con métricas, logs y trazas, optimización de rendimiento y pruebas automatizadas. Cuando surge un incidente, analizo la causa raíz para que no se repita, y uso herramientas de IA de forma responsable para investigar y documentar.',
    en: 'I focus on making software secure, reliable and fast: I apply DevSecOps practices and vulnerability management, observability with metrics, logs and traces, performance optimization and automated testing. When an incident happens I analyze the root cause so it does not recur, and I use AI tools responsibly for research and documentation.',
  },
  {
    es: 'También tengo una larga trayectoria en la docencia universitaria: he dictado clases de Seguridad Informática e Informática Forense, y soy Especialista en Docencia Universitaria. Esa experiencia me hizo proactivo, asertivo y bueno guiando equipos.',
    en: "I also have a long background in higher education: I've taught Information Security and Computer Forensics, and I hold a postgraduate specialization in University Teaching. That experience made me proactive, assertive and good at guiding teams.",
  },
];

const skills: { group: L; items: (L | string)[] }[] = [
  { group: { es: 'Front-end', en: 'Front-end' }, items: ['Angular', 'React', 'TypeScript', 'JavaScript', 'Next.js', 'HTML5', 'CSS3'] },
  { group: { es: 'Back-end', en: 'Back-end' }, items: ['Java', { es: 'Microservicios', en: 'Microservices' }, { es: 'APIs REST', en: 'REST APIs' }, 'Node.js', 'Express', 'MongoDB', 'MySQL', 'Firebase'] },
  { group: { es: 'Herramientas', en: 'Tools' }, items: ['DevOps', 'CI/CD', { es: 'Gestión de vulnerabilidades', en: 'Vulnerability management' }, 'Git', 'GitHub', 'Jest', 'Webpack', 'Sass', 'Figma', 'Scrum', 'Cloudflare'] },
];

type RawTimelineItem = { title: L; place: string; period: L; text: L };

const experience: RawTimelineItem[] = [
  {
    title: { es: 'Ingeniero de Software', en: 'Software Engineer' },
    place: 'Bancolombia',
    period: { es: 'Jul 2021 — Actualidad', en: 'Jul 2021 — Present' },
    text: {
      es: 'Desarrollo de aplicaciones de punta a punta, de cero a producción: front-end en Angular, integración con el back-end mediante APIs REST y microservicios en Java, pipelines DevOps y gestión de vulnerabilidades, a lo largo de todo el ciclo de vida del software.',
      en: 'End-to-end application development, from scratch to production: Angular front-ends, back-end integration through REST APIs and Java microservices, DevOps pipelines and vulnerability management across the whole software lifecycle.',
    },
  },
  {
    title: { es: 'Front-end Developer', en: 'Front-end Developer' },
    place: 'Luxxon',
    period: { es: 'Mar 2021', en: 'Mar 2021' },
    text: {
      es: 'Red social para ver partidos de fútbol en horario local con videollamada y chat. Vistas de usuario, consumo de APIs REST y manejo de zonas horarias con Luxon, trabajando con Scrum. Next.js, React, TypeScript, Firebase y Jitsi.',
      en: 'Social network to watch football matches in local time with video calls and chat. User views, REST API integration and time-zone handling with Luxon, working with Scrum. Next.js, React, TypeScript, Firebase and Jitsi.',
    },
  },
  {
    title: { es: 'Front-end Developer', en: 'Front-end Developer' },
    place: 'Cday · Platzi Master',
    period: { es: 'Ene 2021', en: 'Jan 2021' },
    text: {
      es: 'App de música (proyecto final de Platzi Master): vistas de usuario, consumo de la API de Deezer y CRUD. React, Webpack y Sass, con Express, Node.js y MongoDB.',
      en: 'Music app (Platzi Master capstone project): user views, Deezer API integration and CRUD. React, Webpack and Sass, with Express, Node.js and MongoDB.',
    },
  },
  {
    title: { es: 'Docente', en: 'Instructor' },
    place: 'Escuela Militar de Suboficiales Sargento Inocencio Chincá',
    period: { es: 'Oct 2017 — Dic 2020', en: 'Oct 2017 — Dec 2020' },
    text: {
      es: 'Docente de seguridad informática e informática forense en la tecnología de criminalística de campo, y en el diplomado de técnicas y procesos de criminalística.',
      en: 'Taught information security and computer forensics in the field criminalistics technical program and in the criminalistics techniques and processes diploma.',
    },
  },
  {
    title: { es: 'Profesional de contratación (ERP SEVEN)', en: 'Procurement Specialist (ERP SEVEN)' },
    place: 'CAPRECOM',
    period: { es: 'Jul 2015 — Ene 2016', en: 'Jul 2015 — Jan 2016' },
    text: {
      es: 'Gestión del módulo de contratación del ERP SEVEN para la división de contratos y licitaciones del nivel central.',
      en: 'Managed the procurement module of the SEVEN ERP for the central contracts and tenders division.',
    },
  },
  {
    title: { es: 'Administrador de software de salud', en: 'Healthcare Software Administrator' },
    place: 'CAPRECOM',
    period: { es: 'Nov 2013 — Jul 2015', en: 'Nov 2013 — Jul 2015' },
    text: {
      es: 'Parametrización y soporte técnico del aplicativo de facturación de la subdirección IPS, junto al área de sistemas y el proveedor.',
      en: 'Configured and supported the billing application of the healthcare services unit, together with the IT department and the vendor.',
    },
  },
];

const education: RawTimelineItem[] = [
  {
    title: { es: 'Platzi Master', en: 'Platzi Master' },
    place: 'Platzi',
    period: { es: '2020 — 2023', en: '2020 — 2023' },
    text: {
      es: 'Programa por invitación de desarrollo web: JavaScript, React, Node.js, Express, Angular, MySQL y MongoDB, aplicado en proyectos reales.',
      en: 'Invitation-only web development program: JavaScript, React, Node.js, Express, Angular, MySQL and MongoDB, applied to real projects.',
    },
  },
  {
    title: { es: 'Especialización en Docencia Universitaria', en: 'Specialization in University Teaching' },
    place: 'Universidad Cooperativa de Colombia',
    period: { es: '2018 — 2020', en: '2018 — 2020' },
    text: {
      es: 'Currículo y didáctica para la educación superior.',
      en: 'Curriculum and instruction for higher education.',
    },
  },
  {
    title: { es: 'Ingeniería de Sistemas', en: 'B.Eng. in Systems Engineering' },
    place: 'Universidad Cooperativa de Colombia',
    period: { es: '2008 — 2012', en: '2008 — 2012' },
    text: {
      es: 'Cofundador del semillero de investigación Red Espinal Libre, para reducir la brecha digital en El Espinal (Tolima) con redes comunitarias libres.',
      en: 'Co-founder of the Red Espinal Libre research group, which worked to close the digital divide in El Espinal (Tolima) with free community networks.',
    },
  },
];

type RawProject = { name: L | string; description: L; tags: string[]; repo: string; demo?: string };

const projects: RawProject[] = [
  {
    name: 'Luxxon',
    description: {
      es: 'Red social para ver partidos de fútbol en horario local con personas de todo el mundo, con videollamada y chat integrados. Rol: Front-end Developer.',
      en: 'Social network to watch football matches in local time with people around the world, with built-in video calls and chat. Role: Front-end Developer.',
    },
    tags: ['Next.js', 'React', 'TypeScript', 'Firebase'],
    repo: 'https://github.com/luxoncorp/luxon',
  },
  {
    name: 'Cday',
    description: {
      es: 'Proyecto final de Platzi Master: app de música para crear listas, buscar canciones, crear un perfil y reproducir tu música favorita.',
      en: 'Platzi Master capstone: a music app to create playlists, search songs, build a profile and play your favorite music.',
    },
    tags: ['React', 'Node.js', 'MongoDB', 'Sass'],
    repo: 'https://github.com/team2Erick',
    demo: 'https://frontend-cdaymusic.vercel.app',
  },
  {
    name: { es: 'Curso Next.js', en: 'Next.js Course' },
    description: {
      es: 'Aplicación construida con Next.js y TypeScript, desplegada en Vercel.',
      en: 'Application built with Next.js and TypeScript, deployed on Vercel.',
    },
    tags: ['Next.js', 'React', 'TypeScript'],
    repo: 'https://github.com/MaoRguez/cursonextjs',
    demo: 'https://cursonextjs.vercel.app/',
  },
  {
    name: 'Store Angular',
    description: {
      es: 'Tienda en línea (PlatziStore) creada con Angular y TypeScript.',
      en: 'Online store (PlatziStore) built with Angular and TypeScript.',
    },
    tags: ['Angular', 'TypeScript'],
    repo: 'https://github.com/MaoRguez/store-angular',
  },
  {
    name: 'Estate',
    description: { es: 'Sitio inmobiliario hecho con React.', en: 'Real estate website built with React.' },
    tags: ['React', 'JavaScript'],
    repo: 'https://github.com/MaoRguez/Estate',
  },
  {
    name: 'BikeStore',
    description: {
      es: 'Tienda de bicicletas construida con Gatsby y React.',
      en: 'Bike shop built with Gatsby and React.',
    },
    tags: ['Gatsby', 'React'],
    repo: 'https://github.com/MaoRguez/BikeStore',
  },
  {
    name: 'PlatziVideo',
    description: {
      es: 'Catálogo de videos, proyecto práctico de React.',
      en: 'Video catalog, a hands-on React project.',
    },
    tags: ['React', 'JavaScript'],
    repo: 'https://github.com/MaoRguez/PlatziVideo',
  },
  {
    name: 'Platzi Badges',
    description: {
      es: 'Gestor de insignias para conferencias, hecho con React.',
      en: 'Conference badge manager built with React.',
    },
    tags: ['React', 'JavaScript'],
    repo: 'https://github.com/MaoRguez/Platzi-badges',
  },
  {
    name: 'React Hooks',
    description: {
      es: 'Ejercicios y ejemplos con los hooks de React.',
      en: 'Exercises and examples using React hooks.',
    },
    tags: ['React', 'JavaScript'],
    repo: 'https://github.com/MaoRguez/react-hooks',
  },
  {
    name: { es: 'SPA con JavaScript', en: 'JavaScript SPA' },
    description: {
      es: 'Single Page Application con JavaScript vanilla, sin frameworks.',
      en: 'Single Page Application in vanilla JavaScript, no frameworks.',
    },
    tags: ['JavaScript'],
    repo: 'https://github.com/MaoRguez/curso-spa_platzi',
  },
  {
    name: 'Mobile First',
    description: {
      es: 'Maquetación responsive con enfoque mobile first.',
      en: 'Responsive layout built with a mobile-first approach.',
    },
    tags: ['HTML', 'CSS'],
    repo: 'https://github.com/MaoRguez/mobile-first',
  },
];

// ---------- Áreas de experiencia ----------

const expertise: { title: L; text: L }[] = [
  {
    title: { es: 'Análisis y resolución de incidentes', en: 'Incident analysis & resolution' },
    text: {
      es: 'Diagnóstico y resolución de incidentes con análisis de causa raíz, documentación y medidas para evitar que se repitan.',
      en: 'Diagnosing and resolving incidents through root-cause analysis, documentation and measures to prevent recurrence.',
    },
  },
  {
    title: { es: 'Seguridad y DevSecOps', en: 'Security & DevSecOps' },
    text: {
      es: 'Seguridad y automatización en todo el ciclo de vida del software: gestión de vulnerabilidades y controles preventivos y correctivos.',
      en: 'Security and automation across the whole software lifecycle: vulnerability management and preventive and corrective controls.',
    },
  },
  {
    title: { es: 'Conocimiento del producto', en: 'Product knowledge' },
    text: {
      es: 'Comprensión de la arquitectura, los requisitos y el propósito de negocio del producto, y del valor que entrega al usuario final.',
      en: 'Understanding the product’s architecture, requirements and business purpose, and the value it delivers to end users.',
    },
  },
  {
    title: { es: 'APIs y sistemas distribuidos', en: 'APIs & distributed systems' },
    text: {
      es: 'Diseño e integración de APIs con contratos y versionamiento, integración síncrona y asíncrona (mensajería, eventos) y resiliencia: reintentos, circuit breakers, timeouts e idempotencia.',
      en: 'Designing and integrating APIs with contracts and versioning, sync and async integration (messaging, events) and resilience: retries, circuit breakers, timeouts and idempotency.',
    },
  },
  {
    title: { es: 'Arquitectura de componentes', en: 'Component architecture' },
    text: {
      es: 'Componentes mantenibles, escalables y desacoplados, con patrones de diseño y código testeable y sostenible en el tiempo.',
      en: 'Maintainable, scalable and decoupled components built with design patterns and testable, sustainable code.',
    },
  },
  {
    title: { es: 'UX, UI y accesibilidad', en: 'UX, UI & accessibility' },
    text: {
      es: 'Interfaces usables, accesibles e inclusivas: diseño responsive, design systems, librerías de componentes e internacionalización.',
      en: 'Usable, accessible and inclusive interfaces: responsive design, design systems, component libraries and internationalization.',
    },
  },
  {
    title: { es: 'IA aplicada', en: 'Applied AI' },
    text: {
      es: 'Uso responsable de herramientas de IA para investigar, analizar, resolver problemas y documentar, validando siempre la información.',
      en: 'Responsible use of AI tools for research, analysis, problem solving and documentation, always validating the output.',
    },
  },
  {
    title: { es: 'Observabilidad y confiabilidad', en: 'Observability & reliability' },
    text: {
      es: 'Métricas, logs y trazas; prácticas SRE con SLIs, SLOs y error budgets, alertas efectivas y postmortems.',
      en: 'Metrics, logs and traces; SRE practices with SLIs, SLOs and error budgets, effective alerting and postmortems.',
    },
  },
  {
    title: { es: 'Rendimiento', en: 'Performance' },
    text: {
      es: 'Profiling y análisis de cuellos de botella, caching, carga diferida y artefactos más livianos para una experiencia fluida.',
      en: 'Profiling and bottleneck analysis, caching, lazy loading and lighter bundles for a smooth user experience.',
    },
  },
  {
    title: { es: 'Pruebas y calidad', en: 'Testing & quality' },
    text: {
      es: 'Pruebas unitarias, de integración y de aceptación, automatizadas y complementadas con análisis estático de código.',
      en: 'Unit, integration and acceptance tests, automated and backed by static code analysis.',
    },
  },
];

// ---------- Textos de la interfaz ----------

const ui = {
  es: {
    nav: { about: 'Sobre mí', expertise: 'Especialidades', projects: 'Proyectos', journey: 'Trayectoria', contact: 'Contacto' },
    home: 'Inicio',
    mainNav: 'Principal',
    hello: 'Hola, soy',
    photoAlt: 'Foto de',
    seeProjects: 'Ver proyectos',
    contactBtn: 'Contactar',
    experience: 'Experiencia',
    expertiseLead: 'Las áreas en las que me especializo como ingeniero de software.',
    education: 'Educación',
    allRepos: 'Ver todos los repositorios en GitHub →',
    contactTitle: '¿Trabajamos juntos?',
    contactLead:
      'Estoy abierto a nuevos proyectos, colaboraciones y oportunidades como ingeniero de software. Escríbeme y te respondo pronto.',
    writeEmail: 'Escríbeme',
    writeLinkedin: 'LinkedIn',
    footer: 'Hecho con Astro y React en Cloudflare',
    switchLang: 'Read in English',
    projectsUi: {
      all: 'Todos',
      filterLabel: 'Filtrar proyectos por tecnología',
      code: 'Código',
      demo: 'Demo',
      codeOf: 'Código de',
      demoOf: 'Demo de',
    },
  },
  en: {
    nav: { about: 'About', expertise: 'Expertise', projects: 'Projects', journey: 'Journey', contact: 'Contact' },
    home: 'Home',
    mainNav: 'Main',
    hello: "Hi, I'm",
    photoAlt: 'Photo of',
    seeProjects: 'See projects',
    contactBtn: 'Get in touch',
    experience: 'Experience',
    expertiseLead: 'The areas I specialize in as a software engineer.',
    education: 'Education',
    allRepos: 'See all repositories on GitHub →',
    contactTitle: "Let's work together",
    contactLead:
      "I'm open to new projects, collaborations and software engineering opportunities. Reach out and I'll get back to you soon.",
    writeEmail: 'Email me',
    writeLinkedin: 'LinkedIn',
    footer: 'Built with Astro and React on Cloudflare',
    switchLang: 'Leer en español',
    projectsUi: {
      all: 'All',
      filterLabel: 'Filter projects by technology',
      code: 'Code',
      demo: 'Demo',
      codeOf: 'Source code of',
      demoOf: 'Live demo of',
    },
  },
} satisfies Record<Lang, unknown>;

// ---------- Acceso por idioma ----------

const pick = (v: L | string, lang: Lang) => (typeof v === 'string' ? v : v[lang]);

export type TimelineItem = { title: string; place: string; period: string; text: string };
export type Project = { name: string; description: string; tags: string[]; repo: string; demo?: string };
export type ProjectsUi = (typeof ui)['es']['projectsUi'];

export function getLang(locale: string | undefined): Lang {
  return locale && locale in languages ? (locale as Lang) : defaultLang;
}

export function localePath(lang: Lang, path = '/') {
  return lang === defaultLang ? path : `/${lang}${path}`;
}

export function getContent(lang: Lang) {
  const tl = (items: RawTimelineItem[]): TimelineItem[] =>
    items.map((i) => ({ title: i.title[lang], place: i.place, period: i.period[lang], text: i.text[lang] }));

  return {
    lang,
    profile: {
      ...base,
      role: role[lang],
      location: location[lang],
      tagline: tagline[lang],
      about: about.map((p) => p[lang]),
    },
    skills: skills.map((s) => ({ group: s.group[lang], items: s.items.map((i) => pick(i, lang)) })),
    expertise: expertise.map((e) => ({ title: e.title[lang], text: e.text[lang] })),
    experience: tl(experience),
    education: tl(education),
    projects: projects.map((p) => ({ ...p, name: pick(p.name, lang), description: p.description[lang] })),
    t: ui[lang],
  };
}
