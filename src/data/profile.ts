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
  socials: [
    { label: 'GitHub', href: 'https://github.com/MaoRguez', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/maorguez/', icon: 'linkedin' },
    { label: 'X', href: 'https://x.com/MaoRguez', icon: 'x' },
  ],
} as const;

const role: L = { es: 'Ingeniero de Software', en: 'Software Engineer' };
const location: L = { es: 'Bogotá, Colombia', en: 'Bogotá, Colombia' };

const tagline: L = {
  es: 'Ingeniero de software en Bancolombia con más de 5 años de experiencia: llevo aplicaciones de cero a producción, desde el front-end en Angular y React hasta microservicios en Java, APIs REST y DevOps.',
  en: 'Software engineer at Bancolombia with 5+ years of experience taking applications from scratch to production, from Angular and React front-ends to Java microservices, REST APIs and DevOps.',
};

const about: L[] = [
  {
    es: 'Soy Ingeniero de Sistemas y desde 2021 trabajo como ingeniero de software en Bancolombia. Allí participo en todo el ciclo de vida del software: diseño, desarrollo, pruebas, despliegue y operación. He construido aplicaciones desde cero hasta producción, integrando front-ends en Angular con el back-end mediante APIs REST y microservicios en Java, con prácticas DevOps y gestión de vulnerabilidades para mantener el software seguro.',
    en: "I'm a Systems Engineer and I've worked as a software engineer at Bancolombia since 2021. There I take part in the whole software lifecycle: design, development, testing, deployment and operations. I've built applications from scratch to production, integrating Angular front-ends with the back end through REST APIs and Java microservices, applying DevOps practices and vulnerability management to keep the software secure.",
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

// ---------- Textos de la interfaz ----------

const ui = {
  es: {
    nav: { about: 'Sobre mí', projects: 'Proyectos', journey: 'Trayectoria', contact: 'Contacto' },
    home: 'Inicio',
    mainNav: 'Principal',
    hello: 'Hola, soy',
    photoAlt: 'Foto de',
    seeProjects: 'Ver proyectos',
    contactBtn: 'Contactar',
    experience: 'Experiencia',
    education: 'Educación',
    allRepos: 'Ver todos los repositorios en GitHub →',
    contactTitle: '¿Trabajamos juntos?',
    contactLead:
      'Estoy abierto a nuevos proyectos, colaboraciones y oportunidades como ingeniero de software. Escríbeme y te respondo pronto.',
    writeLinkedin: 'Escríbeme en LinkedIn',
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
    nav: { about: 'About', projects: 'Projects', journey: 'Journey', contact: 'Contact' },
    home: 'Home',
    mainNav: 'Main',
    hello: "Hi, I'm",
    photoAlt: 'Photo of',
    seeProjects: 'See projects',
    contactBtn: 'Get in touch',
    experience: 'Experience',
    education: 'Education',
    allRepos: 'See all repositories on GitHub →',
    contactTitle: "Let's work together",
    contactLead:
      "I'm open to new projects, collaborations and software engineering opportunities. Reach out and I'll get back to you soon.",
    writeLinkedin: 'Message me on LinkedIn',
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
    experience: tl(experience),
    education: tl(education),
    projects: projects.map((p) => ({ ...p, name: pick(p.name, lang), description: p.description[lang] })),
    t: ui[lang],
  };
}
