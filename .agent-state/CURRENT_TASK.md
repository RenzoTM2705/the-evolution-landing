# CURRENT_TASK.md

## Objetivo actual

PHASE 6 — Final QA & Delivery (QA completada; publicación pendiente de autorización). Phases 0–5 aprobadas.

## Estado

- Fase: completado, pendiente de aprobación del propietario.
- Agente actual: Claude Code.
- Modelo actual: Claude Opus 5.5.

## Trabajo completado

- [x] Phase 0: planificación (docs/).
- [x] Phase 1: base, tokens, i18n, GSAP+Lenis, menú, timeline, hero y 6 capítulos.
- [x] Phase 2: máquina de estados, preloader, escena Three.js, shader de estática, cámara, marcador del timelapse, empalme con el hero, audio Web Audio, Skip/Esc, Replay, sessionStorage, fallback 2D, watchdog, carga diferida.

## Trabajo pendiente

- [x] Phase 3: 68 hitos EN/ES verificados, piezas destacadas, cronologías, 6 imágenes PD/CC0, créditos.
- [x] Phase 3 aprobada; corrección de idioma único (`fix/idioma-unico`).
- [x] Phase 4: momentos orquestados por capítulo, ejes tipográficos con scroll, revelado de imágenes, salida del hero, NeuralField WebGL, cierre con Replay.
- [x] Phase 4 aprobada; corrección del fundido de la cronología horizontal.
- [x] Phase 5: Playwright (Chromium, Firefox, WebKit, Pixel 7, iPhone 15) con e2e, axe y movimiento reducido; LCP, CLS, JS inicial e INP medidos; correcciones de imágenes, botón de idioma, precarga de fuentes y montaje diferido de animaciones.
- [x] Phase 5 aprobada; corrección del raíl y de las animaciones centradas.
- [x] Phase 6: SEO (OG, robots, sitemap), 404, cabeceras de seguridad y caché, CI, enlaces, auditoría de dependencias y secretos, README.
- [x] Timelapse del propietario integrado.
- [x] Repositorio público `the-evolution-landing` y push de `main`/`develop`.
- [x] Despliegue en Vercel verificado en producción (cabeceras, 404, OG, robots/sitemap, intro completa sin violaciones de CSP).
- [ ] Pendiente sin cubrir: lector de pantalla real (NVDA), dispositivo móvil físico, compresión del video (falta el archivo).
- [ ] Video del timelapse (lo entrega el propietario): `public/media/intro/timelapse-1080p.webm` y `.mp4`.

## Archivos afectados (Phase 5)

- `playwright.config.ts`, `e2e/` (helpers, intro, navigation, a11y, vitals.solo), `package.json` (`test:e2e`, @playwright/test, @axe-core/playwright), `tsconfig.node.json`, `.gitignore`.
- `vite.config.ts` (precarga de fuentes), `src/animation/motionReady.ts`, `src/animation/gsap.ts` (`useScrollMotion`), `src/app/Experience.tsx`, `src/components/ArchivePicture.tsx` (aspect-ratio), `src/features/navigation/NavBar.tsx` (nombre accesible), `src/i18n/LocaleProvider.tsx` (startTransition).

## Archivos afectados (Phase 4)

- `src/animation/chapterMotion.ts` (ejes tipográficos, años, imágenes, salida del hero), `src/animation/gsap.ts` (`window.__scrollTrigger` solo en dev).
- `src/features/chapters/HorizontalChronology.tsx` (El origen), `moments/ChapterMoment.tsx`, `ComponentAssembly.tsx` (Las máquinas), `CrtSequence.tsx` (Digital), `ConnectedNetwork.tsx` (Conectado), `IntelligenceNetwork.tsx` + `neuralLayout.ts` (Inteligencia), `Closing.tsx` (cierre).
- `src/three/neural/NeuralField.ts` (chunk diferido), `src/features/intro/StaticNoise.tsx` (pausa fuera de pantalla), `src/app/providers/ScrollProvider.tsx` (`scrollToY`), `src/styles/effects.css`.

## Archivos afectados (Phase 3)

| Archivo | Cambio |
|---|---|
| `src/data/{milestones,images,chapters}.ts` | 68 hitos, registro de imágenes, periodos corregidos |
| `src/features/chapters/{ChapterSection,Exhibit,Chronology,Closing}.tsx` | Composición editorial y créditos |
| `src/components/{ArchivePicture,SourceLinks}.tsx` | Nuevos (ArchiveFigure eliminado) |
| `src/assets/chapters/` | 6 imágenes AVIF/WebP |
| `docs/HISTORY_RESEARCH.md`, `docs/ASSET_SOURCES.md` | Verificaciones y estado de recursos |

## Archivos afectados (Phase 2)

| Archivo | Cambio |
|---|---|
| `src/features/intro/*` | Nuevos: máquina de estados, secuencia, timeline, estática 2D |
| `src/three/*` | Nuevos: escena, shader, carga de recursos, capacidades, dispose |
| `src/audio/AudioController.ts` | Nuevo |
| `src/app/providers/{IntroProvider,introContext,ScrollProvider,SoundProvider}` | Nuevo / bloqueo de scroll / audio real |
| `src/app/{App,Experience}.tsx`, `src/features/hero/Hero.tsx`, `src/features/navigation/NavBar.tsx` | Integración, entrada del hero, Replay activo |
| `public/models/television_01/`, `public/textures/wall/` | Recursos CC0 de Poly Haven |

## Próxima acción

Tras la aprobación: crear `feat/fase-4-animacion` desde `develop`.

## Bloqueos y decisiones pendientes

- Preguntas abiertas en `PROJECT_BRIEF.md` (fecha del video, enlace al portfolio, nombre del repo en GitHub, dominio).
- Sin probar: `prefers-reduced-motion` emulado (la herramienta del navegador no lo permite) y salida de audio audible.

## Última actualización

- Fecha: 2026-12-16
- Actualizado por: Claude Code (Claude Opus 5.5)
