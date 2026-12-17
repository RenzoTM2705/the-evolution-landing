# IMPLEMENTATION_ROADMAP.md

> Cada fase termina con: resumen, archivos, decisiones, pruebas, problemas, pendientes, evidencia visual y **solicitud de aprobación**. No se avanza sin autorización explícita.
> Git: rama por fase desde `develop` (`feat/fase-N-…`), Conventional Commits con descripción en español (desde Phase 1), merge `--no-ff` a develop. `main` no se toca hasta la versión final. Sin push, deploy ni co‑autoría de Claude.

## PHASE 0 — Discovery & Planning ✅ (pendiente de aprobación)
Entregables: PROJECT_BRIEF, TECHNICAL_ARCHITECTURE, DESIGN_SYSTEM, ANIMATION_PLAN, INTRO_STORYBOARD, HISTORY_RESEARCH, ASSET_SOURCES y este roadmap.

## PHASE 1 — Foundation & Design System
Rama: `feat/fase-1-base`
- Scaffold Vite + React + TS (plantilla `react-ts`), pnpm, scripts `dev`, `build`, `preview`, `lint`, `typecheck`.
- Tailwind v4 con `@tailwindcss/vite`; `theme.css` con `@theme` y `@property`.
- Fuentes autoalojadas (Anybody y Newsreader), `font-display: swap` y subset latin.
- `data/eras.ts`, `data/chapters.ts`; i18n base EN/ES.
- `animation/gsap.ts`, `ScrollProvider` (Lenis + ScrollTrigger).
- Componentes base: `ChapterHeading`, `ArchiveFigure`, `NavBar` (enlaces funcionales a anclas), `TimelineRail` (estado activo), `ToggleButton`.
- Esqueleto de los 6 capítulos con contenido mínimo real (títulos y 1 hito con fuente) y transición cromática funcionando.
- **Aceptación**: `pnpm build`, `pnpm lint` y `pnpm typecheck` sin errores; layout responsive en 375, 768, 1280 y 1920 px; navegación por teclado del menú; captura por breakpoint.

## PHASE 2 — Cinematic Intro
Rama: `feat/fase-2-intro`
- Descarga (con aprobación) y optimización del modelo TV y la textura de pared → `public/`.
- `IntroProvider` (reducer + sessionStorage + watchdog), `Preloader`.
- `IntroScene` (habitación, luz, estática por shader, polvo, dolly-in, paso por la pantalla).
- Integración del video **o placeholder identificado** si aún no existe.
- `AudioController` (unlock, mute, buses, estática sintetizada).
- Skip, Replay, fallback 2D, póster y modo de movimiento reducido.
- **Aceptación**: primera visita reproduce; recarga no reproduce; Replay reproduce y restaura; Skip funciona con ratón y `Esc`; sin WebGL o sin video se llega al hero; ningún bloqueo (probado bloqueando el video en DevTools); `renderer.info.memory` vuelve a 0 tras `dispose`.

## PHASE 3 — Editorial Experience
Rama: `feat/fase-3-editorial`
- Confirmar los ⚠️ de HISTORY_RESEARCH; redactar textos EN/ES (≤ 60 palabras por hito).
- Descargar y optimizar imágenes aprobadas (AVIF/WebP, 3 anchos); `data/milestones.ts` y `data/assets.ts`.
- Hero + 6 capítulos con contenido, cronologías y créditos.
- **Aceptación**: cada hito enlaza a su fuente; cada imagen tiene alt y crédito; selector EN/ES completo; sin rutas inexistentes.

## PHASE 4 — Advanced Motion Design
Rama: `feat/fase-4-animacion`
- Momentos orquestados de cada capítulo (ver [ANIMATION_PLAN.md](ANIMATION_PLAN.md)), NeuralField, ejes tipográficos por scroll y variantes `matchMedia`.
- **Aceptación**: matriz de pruebas de ANIMATION_PLAN §6; número de ScrollTriggers estable tras Replay y cambio de idioma; 60 fps en escritorio de referencia (perfil de Chrome DevTools).

## PHASE 5 — Optimization & Responsiveness ✅ (ver `.agent-state/QA_REPORT.md`)
Rama: `feat/fase-5-optimizacion`
- Compresión final del video (ffmpeg AV1/VP9/H.264), imágenes y audio.
- Code splitting por capítulo; Lighthouse; auditoría de memoria WebGL.
- Revisión en Chrome, Firefox, Safari (WebKit vía Playwright) y móvil real si está disponible.
- Accesibilidad: axe, teclado, lector de pantalla (NVDA), movimiento reducido.
- (Con aprobación) Playwright para e2e de intro, replay y navegación.
- **Objetivos**: LCP < 2.5 s (hero tras intro vista), CLS < 0.05, JS inicial < 200 kB gzip (sin three), INP < 200 ms, Lighthouse Accesibilidad ≥ 95.

## PHASE 6 — Final QA & Delivery ✅ QA (publicación pendiente de autorización)
Rama: `feat/fase-6-entrega` → merge a develop → (con autorización) a `main`.
- Checklist QUALITY_CHECKLIST + SEO_LAUNCH_CHECKLIST; README con instalación, ejecución y despliegue; documentación final de recursos.
- **Deploy a Vercel y push a GitHub solo con autorización explícita.**

## Riesgos técnicos y mitigación

| Riesgo | Impacto | Mitigación |
|---|---|---|
| Autoplay con audio bloqueado | Intro muda sin explicación | Arranque siempre sin sonido + «Enter with sound» en el preloader + SOUND ON/OFF |
| Video de IA no entregado a tiempo o con artefactos | Bloquea Phase 2 | Placeholder identificado; checklist de calidad del storyboard; la intro funciona sin video |
| Empalme visible TV 3D → video → hero | Rompe la ilusión | Primer fotograma = estática; último fotograma = póster del hero; crossfade alineado con la pantalla |
| Rendimiento WebGL en móvil y portátiles con GPU integrada | Tirones, batería | Detección de capacidades, DPR limitado, fallback 2D, render solo durante la intro |
| Conflictos Lenis + pins + horizontal + Replay | Saltos, triggers duplicados | Instancia única, `useGSAP` + `matchMedia`, `refresh` controlado, pruebas de la matriz |
| Bilingüe: textos de distinta longitud | Pins desalineados, cortes | `refresh` al cambiar de idioma; diseño con holgura del 30 %; pruebas en ambos idiomas |
| Licencias de imágenes mal atribuidas | Riesgo legal en portfolio | Registro en ASSET_SOURCES con verificación por API; sección de créditos generada desde datos |
| Imágenes históricas de baja resolución | Calidad visual | Buscar versiones de mayor resolución (Smithsonian Open Access, LoC) o usarlas a menor tamaño de forma intencionada |
| Fuentes bloqueadas por anti-bot (Britannica) | Verificación incompleta | Fuentes primarias e institucionales alternativas (CHM, MacTutor, Nobel, arXiv) |
| TypeScript 7 (compilador nuevo) y alguna herramienta incompatible | Errores de tipado o build | Probado en `sneaker-landing`; si falla, fijar TS 5.9 con aprobación |
