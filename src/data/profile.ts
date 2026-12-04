// Datos del sitio. Edita este archivo para actualizar el contenido.

export const profile = {
  name: 'Mauricio Rodríguez Ávila',
  shortName: 'Mauricio',
  handle: 'maorguez',
  role: 'Ingeniero de Software',
  location: 'Bogotá, Colombia',
  tagline:
    'Ingeniero de software en Bancolombia, con más de 5 años construyendo aplicaciones web con React, TypeScript y el stack MERN.',
  about: [
    'Soy Ingeniero de Sistemas y llevo más de 5 años trabajando como ingeniero de software. Hoy formo parte de Bancolombia. Trabajo principalmente con el stack MERN (MongoDB, Express, React y Node.js) y TypeScript, y me gusta construir interfaces claras, rápidas y accesibles.',
    'También tengo una larga trayectoria en la docencia universitaria: he dictado clases de Seguridad Informática e Informática Forense, y soy Especialista en Docencia Universitaria. Esa experiencia me hizo proactivo, asertivo y bueno guiando equipos.',
  ],
  url: 'https://maorguez.dev',
  avatar: '/avatar.png',
  socials: [
    { label: 'GitHub', href: 'https://github.com/MaoRguez', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/maorguez/', icon: 'linkedin' },
    { label: 'X', href: 'https://x.com/MaoRguez', icon: 'x' },
  ],
} as const;

export const skills = [
  { group: 'Front-end', items: ['React', 'TypeScript', 'JavaScript', 'Next.js', 'Angular', 'HTML5', 'CSS3'] },
  { group: 'Back-end', items: ['Node.js', 'Express', 'MongoDB', 'MySQL', 'Firebase'] },
  { group: 'Herramientas', items: ['Git', 'GitHub', 'Jest', 'Webpack', 'Sass', 'Figma', 'Scrum', 'Cloudflare'] },
];

export type TimelineItem = {
  title: string;
  place: string;
  period: string;
  text: string;
};

export const experience: TimelineItem[] = [
  {
    title: 'Ingeniero de Software',
    place: 'Bancolombia',
    period: 'Jul 2021 — Actualidad',
    text: 'Ingeniero de software de tiempo completo en Bancolombia, en Bogotá.',
  },
  {
    title: 'Front-end Developer',
    place: 'Luxxon',
    period: 'Mar 2021',
    text: 'Red social para ver partidos de fútbol en horario local con videollamada y chat. Vistas de usuario, consumo de APIs REST y manejo de zonas horarias con Luxon, trabajando con Scrum. Next.js, React, TypeScript, Firebase y Jitsi.',
  },
  {
    title: 'Front-end Developer',
    place: 'Cday · Platzi Master',
    period: 'Ene 2021',
    text: 'App de música (proyecto final de Platzi Master): vistas de usuario, consumo de la API de Deezer y CRUD. React, Webpack y Sass, con Express, Node.js y MongoDB.',
  },
  {
    title: 'Docente',
    place: 'Escuela Militar de Suboficiales Sargento Inocencio Chincá',
    period: 'Oct 2017 — Dic 2020',
    text: 'Docente de seguridad informática e informática forense en la tecnología de criminalística de campo, y en el diplomado de técnicas y procesos de criminalística.',
  },
  {
    title: 'Profesional de contratación (ERP SEVEN)',
    place: 'CAPRECOM',
    period: 'Jul 2015 — Ene 2016',
    text: 'Gestión del módulo de contratación del ERP SEVEN para la división de contratos y licitaciones del nivel central.',
  },
  {
    title: 'Administrador de software de salud',
    place: 'CAPRECOM',
    period: 'Nov 2013 — Jul 2015',
    text: 'Parametrización y soporte técnico del aplicativo de facturación de la subdirección IPS, junto al área de sistemas y el proveedor.',
  },
];

export const education: TimelineItem[] = [
  {
    title: 'Platzi Master',
    place: 'Platzi',
    period: '2020 — 2023',
    text: 'Programa por invitación de desarrollo web: JavaScript, React, Node.js, Express, Angular, MySQL y MongoDB, aplicado en proyectos reales.',
  },
  {
    title: 'Especialización en Docencia Universitaria',
    place: 'Universidad Cooperativa de Colombia',
    period: '2018 — 2020',
    text: 'Currículo y didáctica para la educación superior.',
  },
  {
    title: 'Ingeniería de Sistemas',
    place: 'Universidad Cooperativa de Colombia',
    period: '2008 — 2012',
    text: 'Cofundador del semillero de investigación Red Espinal Libre, para reducir la brecha digital en El Espinal (Tolima) con redes comunitarias libres.',
  },
];

export type Project = {
  name: string;
  description: string;
  tags: string[];
  repo: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    name: 'Luxxon',
    description:
      'Red social para ver partidos de fútbol en horario local con personas de todo el mundo, con videollamada y chat integrados. Rol: Front-end Developer.',
    tags: ['Next.js', 'React', 'TypeScript', 'Firebase'],
    repo: 'https://github.com/luxoncorp/luxon',
  },
  {
    name: 'Cday',
    description:
      'Proyecto final de Platzi Master: app de música para crear listas, buscar canciones, crear un perfil y reproducir tu música favorita.',
    tags: ['React', 'Node.js', 'MongoDB', 'Sass'],
    repo: 'https://github.com/team2Erick',
    demo: 'https://frontend-cdaymusic.vercel.app',
  },
  {
    name: 'Curso Next.js',
    description: 'Aplicación construida con Next.js y TypeScript, desplegada en Vercel.',
    tags: ['Next.js', 'React', 'TypeScript'],
    repo: 'https://github.com/MaoRguez/cursonextjs',
    demo: 'https://cursonextjs.vercel.app/',
  },
  {
    name: 'Store Angular',
    description: 'Tienda en línea (PlatziStore) creada con Angular y TypeScript.',
    tags: ['Angular', 'TypeScript'],
    repo: 'https://github.com/MaoRguez/store-angular',
  },
  {
    name: 'Estate',
    description: 'Sitio inmobiliario hecho con React.',
    tags: ['React', 'JavaScript'],
    repo: 'https://github.com/MaoRguez/Estate',
  },
  {
    name: 'BikeStore',
    description: 'Tienda de bicicletas construida con Gatsby y React.',
    tags: ['Gatsby', 'React'],
    repo: 'https://github.com/MaoRguez/BikeStore',
  },
  {
    name: 'PlatziVideo',
    description: 'Catálogo de videos, proyecto práctico de React.',
    tags: ['React', 'JavaScript'],
    repo: 'https://github.com/MaoRguez/PlatziVideo',
  },
  {
    name: 'Platzi Badges',
    description: 'Gestor de insignias para conferencias, hecho con React.',
    tags: ['React', 'JavaScript'],
    repo: 'https://github.com/MaoRguez/Platzi-badges',
  },
  {
    name: 'React Hooks',
    description: 'Ejercicios y ejemplos con los hooks de React.',
    tags: ['React', 'JavaScript'],
    repo: 'https://github.com/MaoRguez/react-hooks',
  },
  {
    name: 'SPA con JavaScript',
    description: 'Single Page Application con JavaScript vanilla, sin frameworks.',
    tags: ['JavaScript'],
    repo: 'https://github.com/MaoRguez/curso-spa_platzi',
  },
  {
    name: 'Mobile First',
    description: 'Maquetación responsive con enfoque mobile first.',
    tags: ['HTML', 'CSS'],
    repo: 'https://github.com/MaoRguez/mobile-first',
  },
];
