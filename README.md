# maorguez.dev

Sitio personal de Mauricio Rodríguez Ávila: [https://maorguez.dev](https://maorguez.dev)

Hecho con [Astro](https://astro.build) y React, desplegado en Cloudflare Workers.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:4321
```

## Contenido

Todo el contenido (bio, habilidades, proyectos, trayectoria y redes) está en
`src/data/profile.ts`.

## Despliegue

```bash
npm run deploy   # astro build && wrangler deploy
```

Los dominios `maorguez.dev` y `www.maorguez.dev` se configuran en `wrangler.jsonc`.
