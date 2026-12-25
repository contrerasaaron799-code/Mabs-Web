# M.A.B.S. Mérida — María Auxiliadora Banda Show

Landing page complete, responsiva y accesible para la captación de nuevos integrantes de la
María Auxiliadora Banda Show (Mérida, estado Mérida, Venezuela). Construida con Vite + React + TypeScript y
CSS con tokens centralizados en `:root`.

## Arranque local

```bash
npm install
npm run dev
```

## Build y despliegue en Vercel

```bash
npm run build
npm run preview
```

En Vercel: importar el repositorio, framework `Vite`, comando `npm run build`, carpeta
`dist`. `vercel.json` ya deja configurado el build y los rewrites.

## Estructura

```text
DESIGN.md                         Sistema de diseño y auditoría
index.html                        Fuentes, metadatos y montaje
vercel.json                       Configuración de despliegue
public/assets/*.svg              20 placeholders tipados (escudo, desfile, uniformes, retratos, reels)
src/main.tsx                      Punto de entrada y estilos
src/App.tsx                       Orden de secciones y BandProvider
src/context/BandContext.tsx       Estado global: rol, fase, checklist y mensaje de WhatsApp
src/data/content.ts               Contenido, assets, enlaces y número de WhatsApp
src/components/
  Header.tsx                      Navegación sticky + menú móvil (aria-expanded)
  Hero.tsx                        Video de desfile, escudo enmarcado y CTA
  RolesSection.tsx                Tarjetas expandibles con glow y píldora "Nivel necesario: ¡Cero!"
  PhasesSection.tsx               Tablist de 2 fases con navegación por flechas
  PhilosophySection.tsx           3 pilares salesianos con revelado por hover/tap
  LeadershipSection.tsx           Carrusel con marco dorado solo en el retrato activo
  SocialProofSection.tsx          Historias verticales + modal con focus trap
  ClosingSection.tsx              Checklist, mensaje de listo y botón WhatsApp dinámico
  Footer.tsx                      Ubicación, horarios y redes
  MediaPlaceholder.tsx            Componente tipado con fallback si falta un asset
  SectionHead.tsx                 Numeración de cadencia y encabezados
  Icons.tsx                       Iconos SVG inline (24px, trazo 1.75)
src/styles/
  tokens.css                      Paleta base exacta + derivados, tipografía, espaciado, motion
  base.css                        Reset, Botones, media placeholders, reduced motion
  sections.css                    Estilos de las 7 secciones y responsive
```

## Antes de publicar

1. Reemplazar `WHATSAPP_NUMBER` en `src/data/content.ts` por el número oficial en formato
   internacional (por ejemplo `52999...`).
2. Sustituir los SVG de `public/assets/` por fotos, videos y retratos reales:
   - `hero-desfile.svg` o asignar `BRAND.heroVideoSrc` a un `.mp4` real.
   - `musicos-ensayo.svg`, `uniforme-*.svg`, `color-guards.svg`, `fase-*.svg`,
     `retrato-*.svg` y `reel-*.svg`.
   - **Fotos `.jpeg` / `.jpg` / `.png` / `.webp`:** basta con colocar el archivo en
     `public/assets/` con el **mismo nombre base** que el placeholder (por ejemplo
     `retrato-director-general.jpeg` junto a `retrato-director-general.svg`); el sitio
     prefiere automáticamente la foto real. Si el nombre es distinto (como
     `DG.jpeg`, `DM.jpeg`, `DA.jpeg` o `fase-formacion.jpeg`), la ruta se indica en
     `src/data/content.ts`. Al agregar/quitar archivos, Vite recarga el sitio solo.
   - **Carrusel de los 3 pilares (Razón / Religión / Amor):** solo fotos, 3 por pilar,
     con entrada animada (fade + zoom sutil). Para reemplazarlas, deposita
     `media-razon.jpeg`, `media-religion.jpeg`, `media-amor.jpeg`, etc. en
     `public/assets/` o edita `PHILOSOPHY_MEDIA` en `src/data/content.ts`.
     Ya no se usan `razon.mp4`, `religion.mp4` ni `amor.mp4`.
3. Actualizar `SOCIAL_LINKS` en `src/data/content.ts` con las URLs oficiales.

Los componentes `MediaPlaceholder` mantienen la proporción, prueban extensiones alternativas
(`.jpeg`, `.jpg`, `.png`, `.webp`, `.svg`) si un archivo falla y muestran un aviso tipado al
agotarlas, sin romper el layout.

## Verificación de estados interactivos

- **Selección de rol (Sección 2):** hacer clic en cualquier tarjeta. `aria-expanded` y
  `aria-pressed` pasan a `true`, aparece el glow dorado y la píldora
  `Nivel necesario: ¡Cero!`. En Manos Libres, Batuteras, Pomponeras y Madrinas aparece la
  etiqueta vino `Elegido` y el borde vino. El rol queda guardado en `BandContext`.
- **Toggle de fases (Sección 3):** alternar pestañas o usar las flechas izquierda/derecha.
  La pestaña activa de Escuela es dorada con texto oscuro; la de Banda Show Oficial es
  azul marino con texto claro e insignia dorada. El panel cambia horario y estética.
- **Hover / tap salesiano (Sección 4):** pasar el cursor o tocar cada columna. El fondo
  adopta un tinte del 12–13% del color de su barra superior (azul, oro o vino) y se revela
  el ejemplo real. En teclado, `aria-expanded` cambia al activar la tarjeta.
- **Liderazgo (Sección 5):** usar los chips de cargo, las flechas o las flechas del
  teclado. Solo el retrato activo muestra el marco de 2px en `--brand-gold`.
- **Checklist y WhatsApp (Sección 7):** elegir un rol marca automáticamente la primera
  casilla. Al marcar las 3, el mensaje
  `¡Ya estás listo para tu primer miércoles en la Escuela!` resalta con borde vino y filete
  interior dorado. La vista previa y el `href` de WhatsApp se regeneran con
  `encodeURIComponent` incluyendo rol, fase y estado del checklist.
- **Historias (Sección 6):** abrir una historia abre el modal con `aria-modal="true"`,
  mueve el foco al botón de cerrar, lo devuelve al cerrar con `Escape` y cambia el borde
  dorado a borde atenuado. `Reiniciar bordes` restaura los bordes sin vistas.

Verificado en Chrome: sin desbordamiento horizontal a 375, 768, 1024 y 1440px; 21 imágenes
SVG cargadas sin errores; `prefers-reduced-motion` desactiva transiciones y scroll suave.
