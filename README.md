# Puro Gozo · Web

Landing de una sola página para **Puro Gozo — eventos de coctelería & experiencias**.
Hecha con [Astro](https://astro.build): sencilla, rápida, estática y fácil de ampliar.

## Cómo arrancarla en local

Necesitas [Node.js](https://nodejs.org) (versión 18 o superior). Desde esta carpeta (`Web`):

```bash
npm install      # solo la primera vez
npm run dev      # arranca el servidor de desarrollo
```

Luego abre en el navegador la dirección que aparece (normalmente `http://localhost:4321`).
Cada vez que guardes un archivo, la web se recarga sola.

## Para publicarla

```bash
npm run build    # genera la web final en la carpeta /dist
```

El contenido de `/dist` es una web estática que puedes subir a **Netlify, Vercel,
GitHub Pages** o cualquier hosting. En Netlify/Vercel basta con arrastrar la carpeta
`dist` o conectar el repositorio.

## Estructura del proyecto

```
Web/
├─ public/assets/        Imágenes (logo, y aquí irán las fotos reales)
├─ src/
│  ├─ layouts/Layout.astro     Estructura HTML base, fuentes y SEO
│  ├─ components/              Cada sección de la web:
│  │   ├─ Nav.astro              · Navegación
│  │   ├─ Hero.astro             · Inicio
│  │   ├─ Nosotros.astro         · Quiénes somos
│  │   ├─ QueHacemos.astro       · Qué hacemos + planes
│  │   ├─ Contacto.astro         · Contacto
│  │   ├─ Formulario.astro       · Goza con nosotros (formulario)
│  │   └─ Footer.astro           · Pie de página
│  ├─ pages/index.astro       Monta todas las secciones
│  └─ styles/global.css       Colores de marca, tipografías y utilidades
```

## Cosas pendientes / para el futuro

- **Fotos reales**: hay huecos reservados en "Qué hacemos" con el texto
  "Foto próximamente". Para sustituirlos, cambia el `<div class="servicio__foto">`
  por `<img src="/assets/tu-foto.jpg" alt="...">`.
- **Envío del formulario**: ahora mismo el formulario muestra la pantalla de
  gracias pero **no envía nada todavía**. Cuando queramos, lo conectamos a un
  servicio (p. ej. Formspree o Web3Forms) para que llegue un email.
- **Colores y tipografías** de marca están centralizados en `src/styles/global.css`.

## Marca

- **Colores**: Terracota `#b3543a` · Mostaza `#d89a49` · Crema `#f7f3ee` ·
  Burdeos `#602714` · Verde Oliva `#4b5847` · Melocotón `#ecbb87` · Café `#281d16`
- **Tipografías**: Sora (títulos) + DM Sans (texto)
- **Eslogan**: *Los buenos momentos son para gozarlos.*
