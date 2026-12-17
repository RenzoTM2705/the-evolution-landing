# THE EVOLUTION

*An immersive editorial journey through the evolution of technology.*
*The story of how we got here, and what comes next.*

Experiencia web cinematográfica y bilingüe (EN/ES): una intro audiovisual (habitación oscura, TV analógica, timelapse) da paso a una landing editorial de seis capítulos, desde los primeros instrumentos de cálculo hasta la inteligencia artificial.

> **Estado:** Phase 6 — QA final completada; pendiente de autorización para publicar en GitHub y desplegar en Vercel. El video del timelapse sigue pendiente (la intro muestra un marcador identificado).

## Documentación

| Documento | Contenido |
|---|---|
| [PROJECT_BRIEF.md](PROJECT_BRIEF.md) | Alcance, requisitos y preguntas abiertas |
| [CONTEXT.md](CONTEXT.md) | Arquitectura resumida y decisiones |
| [docs/TECHNICAL_ARCHITECTURE.md](docs/TECHNICAL_ARCHITECTURE.md) | Stack, estructura, estados, carga y rendimiento |
| [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) | Dirección artística, tipografía y paletas |
| [docs/ANIMATION_PLAN.md](docs/ANIMATION_PLAN.md) | Coreografía y reglas de animación |
| [docs/INTRO_STORYBOARD.md](docs/INTRO_STORYBOARD.md) | Storyboard y especificaciones del video |
| [docs/HISTORY_RESEARCH.md](docs/HISTORY_RESEARCH.md) | Cronología con fuentes |
| [docs/ASSET_SOURCES.md](docs/ASSET_SOURCES.md) | Recursos y licencias |
| [docs/IMPLEMENTATION_ROADMAP.md](docs/IMPLEMENTATION_ROADMAP.md) | Fases, criterios y riesgos |
| [AGENTS.md](AGENTS.md) | Reglas de trabajo para agentes |

## Stack
React 19 · Vite 8 · TypeScript 7 · Tailwind CSS 4 · GSAP 3 + ScrollTrigger · Lenis · Three.js · pnpm.

## Instalación y ejecución

Requisitos: Node 22+ y pnpm 11.

```powershell
pnpm install
pnpm dev          # servidor de desarrollo (http://localhost:5173)
pnpm typecheck    # TypeScript
pnpm lint         # oxlint
pnpm build        # build de producción en dist/
pnpm preview      # sirve dist/
pnpm test:e2e     # Playwright: e2e, axe, movimiento reducido y métricas (compila antes)
                 # primera vez: pnpm exec playwright install chromium firefox webkit
```

## Pruebas

`pnpm test:e2e` compila y sirve la build de producción (con las mismas cabeceras de seguridad que Vercel) y ejecuta:

- **5 perfiles:** Chromium, Firefox, WebKit, Pixel 7 e iPhone 15.
- **Recorridos:** intro (saltar, no repetir, Repetir intro), raíl de capítulos, menú móvil, cambio de idioma, desbordamiento, consola, CSP y página 404.
- **Accesibilidad:** axe (WCAG 2.2 A/AA) en ES y EN, teclado y movimiento reducido.
- **Proyecto `solo`** (al final, con GPU): LCP, CLS, JS inicial, respuesta del cambio de idioma e intro completa.

La CI de GitHub (`.github/workflows/ci.yml`) ejecuta lint, typecheck y build en cada push a `main`/`develop` y en cada pull request.

## Despliegue (Vercel)

`vercel.json` fija pnpm, la build (`dist/`), las cabeceras de seguridad (CSP, HSTS, nosniff, Referrer-Policy, Permissions-Policy) y la caché larga de `/assets/*`.

| Variable | Uso |
|---|---|
| `SITE_URL` (opcional) | URL pública sin barra final, p. ej. `https://example.com`. Genera canonical, `og:url`, `og:image` absoluta, `sitemap.xml` y la línea `Sitemap:` de `robots.txt`. Sin ella se usa el dominio de producción de Vercel (`VERCEL_PROJECT_PRODUCTION_URL`). |

Para añadir el video del timelapse: colocar `public/media/intro/timelapse-1080p.webm` y `.mp4` (especificaciones en [docs/INTRO_STORYBOARD.md](docs/INTRO_STORYBOARD.md)); la intro lo detecta sin cambiar código.

## Estructura

```text
src/
  app/            # shell, Experience y providers (intro, scroll/Lenis, sonido)
  features/       # intro, hero, capítulos y sus momentos, navegación (menú, raíl)
  components/     # ChapterHeading, ArchivePicture, SourceLinks, ToggleButton
  animation/      # GSAP, transición cromática, coreografía de scroll
  three/          # escena de la intro y campo neuronal (chunks diferidos)
  audio/          # sonido sintetizado con Web Audio
  data/           # eras, capítulos, hitos e imágenes (contenido tipado EN/ES)
  i18n/           # diccionarios EN/ES y contexto de idioma
  a11y/           # utilidades de accesibilidad
  styles/         # tokens Tailwind v4 (@theme, @property) y efectos
e2e/              # pruebas Playwright
public/           # modelo 3D, texturas, imagen para compartir, 404
```
