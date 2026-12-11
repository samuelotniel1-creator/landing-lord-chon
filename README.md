# Lord-Chon · Landing

Landing para Lord-Chon (tejuino, tuba, duritos preparados y Maruchan para fiestas en Puerto Vallarta).
Next.js 16 (App Router) + Tailwind CSS 4. La página se genera como estática.

## Desarrollo

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de producción
```

## Dónde cambiar cosas

| Qué | Archivo |
|---|---|
| Número de WhatsApp, paquetes, precios, tipos de evento | `src/lib/site.ts` |
| Colores de marca (tokens) y animaciones | `src/app/globals.css` |
| Textos de cada sección | `src/components/*.tsx` |
| Imágenes | `public/img/` |
| Título y descripción para Google/redes | `src/app/layout.tsx` |

## Fondos animados (21st.dev)

- Hero: [Mesh Gradient](https://21st.dev/@paper-design/components/mesh-gradient) → `src/components/ui/mesh-gradient.tsx` (WebGL, Apache-2.0 vía Paper Shaders), con la paleta del logo y reacción al cursor.
- Cotización: [Background Gradient Animation](https://21st.dev/@designali-in/components/background-gradient-animation) → `src/components/ui/background-gradient-animation.tsx`, con un blob que sigue al cursor.

Ambos se pausan fuera de pantalla y respetan `prefers-reduced-motion`.

## Despliegue en Vercel

Importa el repo en https://vercel.com/new: detecta Next.js solo, sin configuración extra.
Con la CLI: `npm i -g vercel && vercel --prod`.
