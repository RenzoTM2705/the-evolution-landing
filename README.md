# THE EVOLUTION

*An immersive editorial journey through the evolution of technology.*
*The story of how we got here, and what comes next.*

Experiencia web cinematográfica y bilingüe (EN/ES): una intro audiovisual (habitación oscura, TV analógica, timelapse) da paso a una landing editorial de seis capítulos, desde los primeros instrumentos de cálculo hasta la inteligencia artificial.

> **Estado:** Phase 3 — Editorial Experience completada (pendiente de aprobación): 68 hitos verificados en EN/ES y 6 imágenes de archivo de dominio público/CC0. El video del timelapse sigue pendiente (marcador identificado).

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

## Stack previsto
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

## Estructura

```text
src/
  app/            # shell, Experience y providers (scroll/Lenis, sonido)
  features/       # hero, capítulos, navegación (menú, timeline)
  components/     # ChapterHeading, ArchiveFigure, ToggleButton
  animation/      # registro de GSAP y transición cromática por era
  data/           # eras, capítulos e hitos (contenido tipado EN/ES)
  i18n/           # diccionarios EN/ES y contexto de idioma
  a11y/           # utilidades de accesibilidad
  styles/         # tokens Tailwind v4 (@theme, @property) y efectos
```
