# CURRENT_TASK.md

## Objetivo actual

PHASE 3 — Editorial Experience (completada, pendiente de aprobación). Phases 0–2 aprobadas.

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
- [ ] Aprobación de Phase 3.
- [ ] Phase 4 — Advanced Motion Design (rama `feat/fase-4-animacion`).
- [ ] Video del timelapse (lo entrega el propietario): `public/media/intro/timelapse-1080p.webm` y `.mp4`.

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
