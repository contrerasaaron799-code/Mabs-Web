# DESIGN.md - M.A.B.S. Mérida

## Context (from discovery)

- Artifact type: marketing / landing page for a community marching show band recruitment campaign.
- Positioning: ceremonial + energetic, Salesian community warmth with gala-show pride.
- Audience: teens and young adults in Mérida, estado Mérida, Venezuela, mostly first-time performers and their families. Primary action: pick a role and write to the band on WhatsApp.
- Adjectives: cermonial, cercana, luminosa, sin pretensiones, en formación.
- Visual word translations:
  - ceremonial -> navy field, gold hairline frames, numbered section markers
  - cercana -> warm light surface, plain spoken Spanish, visible zero-experience promise
  - luminosa -> gold accent used as a spotlight only on active or selected states
  - sin pretensiones -> honest typed placeholders instead of fake photos, zero-level pill
  - en formación -> cadence rule that runs top to bottom like a marching formation
- Aesthetic essence (3 words): formación, oro, pertenencia.
- Single-minded proposition: nobody needs experience to belong here; choose your place and start next Wednesday.
- Archetype: Hero / Caregiver hybrid (shows excellence, removes fear of entry).
- References: marching-band program guides and Salesian youth communications; avoid corporate SaaS templates and nightclub neon.
- Mode: both (dark hero, roles, social proof, footer; light route, philosophy, leadership, closing) | Density: balanced.
- Constraints: exact base palette supplied by the brief; Vite + React + TypeScript; plain CSS custom properties; accessible controls; reduced motion; local SVG placeholders.

## Aesthetic

- Direction: bespoke ceremonial editorial, "desfile de gala".
- Defining trait: a 1px gold cadence rule plus numbered section markers (01-07) that organize every section like a marching formation.
- Signature move: the gold frame is earned, never decorative. It appears on the crest, on the active or expanded role, on the active portrait, and on unseen stories; inactive elements stay neutral.

## Typography

- Display: Fraunces (variable optical size, weights 500/700/900) | Google Fonts | OFL. Chosen for ceremonial weight and warm personality.
- Body: Manrope (400/500/600/700/800) | Google Fonts | OFL. Geometric, clear at small sizes, neutral enough to carry long instructions.
- Scale: ratio 1.25 Major Third, base 16px.
  - display: clamp(3rem, 7vw, 6.25rem), line-height 0.98
  - h1: clamp(2.25rem, 4.6vw, 4rem), line-height 1.06
  - h2: clamp(1.75rem, 3vw, 2.75rem), line-height 1.12
  - h3: 1.25rem, line-height 1.3
  - body: 1rem (16px), line-height 1.6
  - small: 0.875rem (14px), line-height 1.5
- Weights: 400/600/700/800 body, 700/900 display | Measure: 60-68ch | Tracking: section numerals and uppercase cargo labels +0.12em, display -0.02em.

## Color

- Strategy: exact brief palette. Navy and gold carry institutional ceremony, wine marks dance and belonging, WhatsApp green is reserved for the single conversion action. No indigo or violet band.
- Distribution: 60 neutral (dark and warm light grounds), 30 navy, 10 gold/wine accents.
- Palette (role -> hex, authored in :root):
  - bg-dark: #0D1017
  - bg-light: #F8F6F2
  - surface-light: #FFFFFF
  - surface-dark: #161B26
  - brand-navy: #0F2557
  - brand-gold: #D4A843
  - accent-wine: #6E1D34
  - text-light-primary: #111827
  - text-light-secondary: #4B5563
  - text-dark-primary: #F8F6F2
  - text-dark-secondary: #CBD5E1
- Derived tints: philosophy hover tints at 12% opacity over white; gold glow uses color-mix with transparent; dark borders use color-mix(in srgb, #F8F6F2 14%, transparent).
- Dark mode overrides: not needed, both light and dark sections are designed explicitly on the page.

## Spacing, radius, shadow

- Spacing base: 4px, scale 4/8/12/16/24/32/48/64/96/128.
- Radius: 4px (cards and frames) and 999px (pills and toggles). No large blob rounding.
- Shadow approach: defined edges with one gold glow reserved for expanded roles and highlighted completion message. Never stack a hairline border and a diffuse drop shadow on one surface.

## Layout and composition

- Grid: 12-column editorial grid on desktop, gutters 24px, max width 1240px with asymmetric offsets; single column on mobile.
- Spacing rhythm: tight within a card group (12-16px), generous between sections (96-128px).
- Signature layout move: section 2 places the featured Músicos card and Color Guards card in a 7/5 split above a four-column uniform row, breaking the uniform 3-card grid.
- Density: balanced | Scanning: Z, with numbered markers anchoring each band.
- Responsive: mobile-first breakpoints 640px, 900px, 1200px. No horizontal overflow at 375px.

## Components and states

- Button hierarchy: primary filled gold on dark, primary filled navy or WhatsApp green on light, secondary outlined, tertiary text link. States: default, hover, active, focus-visible, disabled, loading (not used on static landing).
- Role cards: button with aria-expanded and aria-pressed; selected state updates BandContext; expanded state reveals gold glow, zero-level pill and detail copy.
- Phase switch: role="tablist" with arrow-key navigation; active tab color changes per phase (gold for school, navy for official).
- Philosophy cards: hover on desktop, tap/click with aria-expanded on touch and keyboard; reveals tint and concrete example.
- Leadership carousel: prev/next, dot buttons with aria-pressed, arrow-key support; gold portrait frame only on active item.
- Story modal: role="dialog" aria-modal="true", focus trap, Escape to close, focus returned to trigger.
- Checklist: native checkboxes styled with gold fill; first item binds to role selection from context; all three checked highlights completion banner.
- Focus ring: 2px solid var(--brand-gold) with 3px offset on dark, 2px solid var(--brand-navy) with 3px offset on light; always visible via :focus-visible.

## Motion

- Duration scale: fast 160ms, normal 240ms, slow 400ms.
- Easing: cubic-bezier(0.22, 1, 0.36, 1) ease-out for entrances, cubic-bezier(0.4, 0, 1, 1) for exits.
- What animates: transform, opacity, box-shadow, background-color. Never width, height, top or left.
- Reduced motion: all transitions and animations set to 0.01ms, smooth scrolling disabled.

## Iconography

- Set: inline custom SVG in a 24px grid, 1.75px stroke, round caps and joins. No emoji as icons.

## Imagery and illustration

- Mode: typed local SVG placeholders with clear captions and aspect ratios; real photos and video can replace them by changing src in src/data/content.ts.
- Rules: navy/gold/wine geometric placeholders that echo drumlines, uniforms and banners; no stock cliches, no gradient blobs, no fake portraits of real members.
- Text-over-image contrast: dark scrim over hero media ensures headline stays above 7:1.

## Dark mode (if in scope)

- Designed dark bands: #0D1017 ground, #161B26 surface, #F8F6F2 primary text, #CBD5E1 secondary text, gold accent with high contrast on dark.

## Accessibility

- Contrast: AA verified across both grounds; gold-on-dark and dark-on-gold above 7:1; wine tags use light foreground.
- Focus: visible managed focus everywhere, modal focus trap and return.
- Keyboard: all interactive controls operable, tablist and carousel arrows supported, skip link present.
- Targets: minimum 44x44px for buttons, tabs, carousel controls, checkboxes and story cards.
- Color independence: state is also shown by text labels, borders, badges and aria attributes.
- Reduced motion: yes.

## Tokens (source of truth)

```css
:root {
  --bg-dark: #0D1017;
  --bg-light: #F8F6F2;
  --surface-light: #FFFFFF;
  --surface-dark: #161B26;
  --brand-navy: #0F2557;
  --brand-gold: #D4A843;
  --accent-wine: #6E1D34;
  --text-light-primary: #111827;
  --text-light-secondary: #4B5563;
  --text-dark-primary: #F8F6F2;
  --text-dark-secondary: #CBD5E1;
}
```

- Adapter: plain CSS custom properties in src/styles/tokens.css.

## Cards and surfaces

- Cards: defined 1px border, 4px radius, padding 24-32px. No cards nested inside cards; no hairline border plus diffuse drop shadow on the same element.

## Slop audit

- Date: 2026-12-23 | Result: pass after fixes
- Notes: artifact = recruitment landing page; positioning = warm Salesiano band community in Mérida, Venezuela; adjectives = ceremonial, close, patient, bright. Aesthetic = numbered cadence + earned 1px gold frame; display Fraunces + body Manrope; exact supplied navy/gold/wine over dark and off-white grounds. Signature move: cadence markers 01–07 with gold frame reserved for active/selected states. Sección 3 (Filosofía) = 2-column layout (`1fr / 1.15fr`, `align-items: stretch`, 32px gap) where the pillar carousel card fills the same height as the "Recuerdos del pilar" photo panel; flanking 44x44 arrows stay vertically centered, hint anchored to the card base with `margin-top: auto`, 3px pillar top bar, 12–13% tint on hover/tap and always-visible example text; 3 fotos por pilar sin videos, synced to the active pillar with animated fade/zoom entrance (respeta reduced motion) y fallback por extensión vía `MediaPlaceholder`. Stacks with `height: auto` below 900px. Sección 4 (Alto Mando) = tarjeta sin cabecera superior; retrato alineado al mismo `top` y `aspect-ratio: 3/4` que DG/DM/DA (`align-items: stretch`), flechas circulares de 30px sobre el retrato (`top: 50%`, `rgba(13,16,23,0.72)`, borde dorado) y cargo específico, nombre/contador y descripción en la parte inferior con la misma estructura que las demás tarjetas. Verified full state matrices, keyboard operators, reduced motion, responsive overflow, and AA contrast. Fotos reales ya integradas: `DG.jpeg`, `DM.jpeg`, `DA.jpeg` y `fase-formacion.jpeg`; el resto de fotos/video y el número de WhatsApp siguen como placeholders tipados, con preferencia automática por `.jpeg/.jpg/.png/.webp` si se depositan con el mismo nombre base.

## Changelog

- 2026-12-22: initial system from the M.A.B.S. Mérida master plan and exact supplied palette.
- 2026-12-23: Filosofía Salesiana converted into a single left-column HTML card carousel with centered side arrows and synchronized media, keeping right columns empty.
- 2026-12-23: Filosofía Salesiana reorganized into a 2-column desktop grid (pillar carousel left, media panel right), stacking below 900px; pillar text always visible; safe per-video fallback.
- 2026-12-23: Filosofía equal-column height via `align-items: stretch`, `height: 100%` flex-column card, base hint pinned with `margin-top: auto`, restored base card surface rules, and `height: auto` on mobile.
- 2026-12-23: Alto Mando card header removed; portrait aligned with DG/DM/DA, 30px overlay arrows inside the portrait, member role/name/counter and description placed below.
- 2026-12-23: Retratos reales de Director General, Director Musical y Directora Artística (`DG.jpeg`, `DM.jpeg`, `DA.jpeg`); eliminados los 3 SVG placeholder anteriores.
- 2026-12-23: Nombres bajo el cargo de cada director (`Miguel Zambrano`, `Juan Rangel`, `Ines Zambrano`), en el mismo slot que el nombre del Alto Mando para alinear las 4 tarjetas.
- 2026-12-24: Resolución automática de fotos reales `.jpeg/.jpg/.png/.webp` en `public/assets` (manifiesto virtual de Vite + fallback por extensión en `MediaPlaceholder`); integrada `fase-formacion.jpeg` en Escuela de Formación y Filosofía.
- 2026-12-24: Carrusel de los 3 pilares convertido a solo fotos (3 por pilar, sin videos), con animación fade + zoom sutil al cambiar de imagen/pilar y `prefers-reduced-motion` respetado.
