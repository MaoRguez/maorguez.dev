// Datos del sitio. Edita este archivo para actualizar el contenido.

export const profile = {
  name: 'Mauricio Rodríguez Ávila',
  shortName: 'Mauricio',
  handle: 'maorguez',
  role: 'Front-end Developer',
  location: 'Bogotá, Colombia',
  tagline:
    'Construyo interfaces web con React y el stack MERN. Ingeniero de Sistemas y docente universitario.',
  about: [
    'Soy Ingeniero de Sistemas y desarrollador front-end. Trabajo principalmente con el stack MERN (MongoDB, Express, React y Node.js) y TypeScript, y me gusta construir interfaces claras, rápidas y accesibles.',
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
  { group: 'Back-end', items: ['Node.js', 'Express', 'MongoDB'] },
  { group: 'Herramientas', items: ['Git', 'GitHub', 'Jest', 'Astro', 'Cloudflare'] },
];

export const timeline = [
  {
    title: 'Front-end Developer',
    place: 'React · MERN',
    text: 'Desarrollo de aplicaciones web con React, Node.js, Express y MongoDB.',
  },
  {
    title: 'Docente universitario',
    place: 'Seguridad Informática · Informática Forense',
    text: 'Clases de seguridad informática e informática forense, y gestión de grupos.',
  },
  {
    title: 'Especialista en Docencia Universitaria',
    place: 'Posgrado',
    text: 'Formación en pedagogía y didáctica para la educación superior.',
  },
  {
    title: 'Ingeniero de Sistemas',
    place: 'Pregrado',
    text: 'Base en desarrollo de software, redes y seguridad.',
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
