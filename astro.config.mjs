// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build
export default defineConfig({
  // Configuración para GitHub Pages.
  // 'base' debe coincidir con el nombre del repositorio.
  // Si cambias el nombre del repo, cambia también este valor.
  base: '/puro-gozo',

  // 'site' es tu usuario de GitHub. Mejora SEO y enlaces absolutos.
  site: 'https://rubenvg96-dev.github.io',

  compressHTML: true,
});
