# DESIGN_SYSTEM.md — Dirección artística y tokens

> Elaborado aplicando la skill `frontend-design` (Anthropic, Apache 2.0, instalada en `~/.claude/skills/frontend-design/`): primero un plan de tokens y después una revisión contra el brief para descartar soluciones genéricas.

## 1. Idea rectora

**«La tipografía evoluciona con la tecnología».**
El elemento memorable del proyecto (donde se concentra la audacia) es el **titular cinético**: una sola familia variable (*Anybody*, ejes de anchura 50–150 y peso 100–900) cuyos ejes se desplazan con el progreso narrativo. Las letras pasan de ser **estrechas y pesadas**, como grabadas en bronce (THE ORIGIN), a **anchas y ligeras**, casi de luz (WHAT COMES NEXT). La forma del texto cuenta la historia antes de leerlo.

El resto permanece sobrio: texto editorial en serif de lectura, mucho espacio negativo, imágenes de archivo tratadas como piezas de museo y color controlado por era.

> Revisión contra el brief: el primer borrador usaba una serif de alto contraste sobre negro con un acento cálido único, que es uno de los patrones genéricos señalados por la skill. Se sustituyó por el sistema de ejes variables, más ligado al tema (evolución), y por paletas que cambian de forma gradual en vez de un acento fijo.

## 2. Tipografía

| Rol | Familia | Configuración |
|---|---|---|
| Display / titulares / título del hero | **Anybody** (variable) | `font-variation-settings` animado por era (ver tabla). Mayúsculas solo donde el brief las fija (THE EVOLUTION, nombres de capítulo, cierre). |
| Texto editorial, leyendas, fechas | **Newsreader** (variable, eje `opsz`) | `opsz` automático (`font-optical-sizing: auto`), cifras tabulares (`font-variant-numeric: tabular-nums`) para años. |
| UI (menú, controles) | Newsreader, tamaño de texto | Sentence case; sin mayúsculas espaciadas ni etiquetas sobre los títulos. |

Sin tipografía monoespaciada (evita el tópico de «etiquetas de datos en mono»).

### Ejes por era (titulares)
| Era | `wdth` | `wght` | Carácter |
|---|---|---|---|
| THE ORIGIN | 55 | 850 | Estrecha y masiva: inscripción, bronce |
| THE MACHINES | 75 | 750 | Industrial, de placa de identificación |
| THE DIGITAL REVOLUTION | 100 | 600 | Neutra y regular: rejilla, píxel |
| THE CONNECTED WORLD | 115 | 450 | Abierta y aireada |
| THE INTELLIGENCE ERA | 130 | 300 | Ancha y luminosa |
| WHAT COMES NEXT? | 150 | 150 | Máxima anchura y mínimo peso: casi solo luz |

### Escala (base 18 px, razón 1,333, cuarta justa)
`--step--1: 0.84rem · --step-0: 1.125rem · --step-1: 1.5rem · --step-2: 2rem · --step-3: 2.66rem · --step-4: 3.55rem · --step-5: 4.73rem · --step-6: clamp(3.5rem, 12vw, 11rem)` (titular de capítulo/hero).
- Interlineado: cuerpo serif 1.6; titulares 0.9–1.0.
- Medida: ≤ 68 caracteres en texto corrido (`max-width: 34em`).
- Texto mínimo: 16 px en móvil (cumple con «nada de tipografía excesivamente pequeña»).

## 3. Color: paletas evolutivas

Cada era define 4 tokens semánticos. Todos los pares cumplen WCAG AA (calculado en Phase 0):

| Era | `--bg` | `--ink` | `--muted` | `--accent` | Contraste ink / muted / accent |
|---|---|---|---|---|---|
| Origin (negro cálido, beige envejecido, bronce, sepia) | `#14100B` | `#E8DCC4` | `#A8977A` | `#B98A57` | 13.9 / 6.6 / 6.2 |
| Machines (gris industrial, azul acero, blanco frío) | `#111417` | `#E9EEF2` | `#9097A0` | `#7E9AB2` | 15.8 / 6.3 / 6.3 |
| Digital (negro azulado, azul tecnológico, eléctrico) | `#060A18` | `#DDE6FF` | `#8593B8` | `#4D86FF` | 15.8 / 6.5 / 5.8 |
| Connected (cian, azul digital, fríos) | `#03121A` | `#D9F6FA` | `#86AAB6` | `#3FD5E8` | 16.8 / 7.6 / 10.8 |
| Intelligence (violeta, índigo, azul profundo, luz artificial) | `#0A0720` | `#ECE8FF` | `#9C95C8` | `#9B74FF` | 16.5 / 7.1 / 6.0 |
| Next (blanco, gris, negro absoluto) | `#000000` | `#FFFFFF` | `#8C8C8C` | `#D4D4D4` | 21 / 6.3 / 14.2 |

Tokens auxiliares por era: `--glow` (color de luz para partículas/halo, solo decorativo) y `--grain-opacity` (más grano en Origin, ninguno en Next).

### Transición cromática
- Los tokens activos viven en `:root` como propiedades registradas con `@property` (tipo `<color>`), de modo que el navegador puede interpolarlas.
- GSAP + ScrollTrigger interpola entre la paleta de la era saliente y la entrante a lo largo de **~60 vh de solapamiento** entre capítulos (scrub), nunca con un corte.
- Fallback sin `@property`: cambio por clase con `transition: background-color 1.2s` sobre los elementos que usan los tokens.
- Constantes en todas las eras: la familia tipográfica, la rejilla, el menú y la línea temporal (cambian de color, no de forma).

## 4. Layout y rejilla

- Rejilla editorial de 12 columnas en escritorio, 6 en tablet y 4 en móvil; márgenes `clamp(1.25rem, 4vw, 4rem)`.
- **Composición asimétrica**: el titular ocupa 8–12 columnas; el texto editorial se alinea a la izquierda en 4–5 columnas desplazadas; las imágenes rompen la rejilla (sangrado) solo en momentos clave.
- Alineación: texto a la izquierda; centrado únicamente en el hero y el cierre.
- Sin tarjetas: los hitos se presentan como piezas de exposición (imagen + año + pie), no como cajas con sombra.
- Profundidad por capas (fondo, objeto y texto) con parallax moderado, no por sombras.

```
Escritorio: capítulo tipo
┌───────────────────────────────────────────────┐
│ THE MACHINES                    (titular 12c) │
│                                               │
│  ┌──────────── imagen ─────────┐  1946        │
│  │       (sangrado izq.)       │  ENIAC…      │
│  └─────────────────────────────┘  texto 4c    │
│                                               │
│  ── cronología horizontal fijada ─────────▶   │
└───────────────────────────────────────────────┘
```

## 5. Componentes base (Phase 1)
| Componente | Notas |
|---|---|
| `ChapterHeading` | Titular con ejes por era; `aria-level` correcto. |
| `ArchiveFigure` | `<figure>` con imagen responsive, año, pie y crédito accesible. |
| `MilestoneTrack` | Cronología horizontal (fijada en escritorio, lista vertical en móvil). |
| `NavBar` | HISTORY · TIMELINE · FUTURE · SOUND · REPLAY INTRO · EN/ES. |
| `TimelineRail` | Indicador de progreso por capítulos, navegable con teclado. |
| `IconButton` / `ToggleButton` | Área táctil ≥ 44 × 44 px, `aria-pressed` en los conmutadores. |

## 6. Iconografía, imagen y textura
- Fotografías de archivo con tratamiento por era: sepia en Origin, desaturado frío en Machines y color natural a partir de Digital. Se aplica con filtros CSS en tiempo de ejecución para no crear archivos derivados (ver [ASSET_SOURCES.md](ASSET_SOURCES.md)).
- Grano de película procedural (canvas), desactivado con `prefers-reduced-motion` y en Next.
- Iconos lineales mínimos (sonido, replay, idioma) en SVG propio.

## 7. Movimiento (resumen)
Un único momento orquestado por capítulo; el resto es respuesta a la acción del usuario. Detalle en [ANIMATION_PLAN.md](ANIMATION_PLAN.md).
- Duraciones: micro 150–250 ms · UI 400 ms · escena 0.8–1.6 s.
- Curvas: `power3.out` (entradas) y `expo.inOut` (escenas); nada de rebotes.

## 8. Breakpoints (Tailwind v4)
`sm 640 · md 768 · lg 1024 · xl 1280 · 2xl 1536`. Escritorio cinematográfico desde `lg`; tablet `md–lg`; móvil `< md`.

## 9. Integración con Tailwind CSS v4
Configuración CSS-first (sin `tailwind.config.js`), en `src/styles/theme.css`:

```css
@import "tailwindcss";

@property --bg     { syntax: "<color>"; inherits: true; initial-value: #14100B; }
@property --ink    { syntax: "<color>"; inherits: true; initial-value: #E8DCC4; }
@property --muted  { syntax: "<color>"; inherits: true; initial-value: #A8977A; }
@property --accent { syntax: "<color>"; inherits: true; initial-value: #B98A57; }

@theme {
  --font-display: "Anybody Variable", system-ui, sans-serif;
  --font-serif: "Newsreader Variable", Georgia, serif;
  --color-bg: var(--bg);
  --color-ink: var(--ink);
  --color-muted: var(--muted);
  --color-accent: var(--accent);
}
```
Las paletas de cada era se definen como objetos en `src/data/eras.ts` (fuente única) y se aplican mediante GSAP sobre `document.documentElement`.

## 10. Ajustes aplicados en Phase 1
- **Tamaño de titulares por anchura**: `.display-fit` reduce el cuerpo en proporción inversa al eje `wdth` (`clamp(2.5rem, 10.5vw × 100 / wdth, 11rem)`), para que palabras largas como INTELLIGENCE quepan en el viewport en las eras más anchas.
- **Hero monocromo**: el hero usa la paleta de WHAT COMES NEXT (empalme con el timelapse) y la transición a sepia ocurre al entrar en THE ORIGIN.
- **Menú**: controles en línea desde `lg` (1024 px); por debajo, un botón «Menú» abre el índice de capítulos junto con los controles.
- **Huecos de imagen**: recuadro punteado con el nombre del recurso previsto («Imagen pendiente: …») hasta la integración en Phase 3.

## 11. Accesibilidad visual
- Foco visible: anillo de 2 px `--accent` con separación de 3 px, en todas las eras.
- Ningún texto sobre video o imagen sin velo que garantice ≥ 4.5:1.
- El estado activo del menú y de la línea temporal no depende solo del color (subrayado + `aria-current`).
