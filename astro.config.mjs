// @ts-check
import { defineConfig } from 'astro/config';

// Cloudflare Pages define automáticamente CF_PAGES=1 durante su build.
// Con esto la web funciona en las DOS plataformas sin tocar nada a mano:
//   · GitHub Pages  -> cuelga de /puro-gozo/
//   · Cloudflare Pages (dominio propio) -> cuelga de la raíz /
const enCloudflare = process.env.CF_PAGES === '1';

// https://astro.build
export default defineConfig({
  // Dirección final del sitio (mejora SEO y enlaces absolutos).
  // Cuando tengamos el dominio definitivo, ajustar 'purogozo.com' si cambia.
  site: enCloudflare ? 'https://purogozo.com' : 'https://rubenvg1996.github.io',

  // Subcarpeta en GitHub Pages; raíz en Cloudflare.
  base: enCloudflare ? '/' : '/puro-gozo',

  compressHTML: true,
});
