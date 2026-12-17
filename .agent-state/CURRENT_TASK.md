# CURRENT_TASK.md

## Objetivo actual

PHASE 1 — Foundation & Design System (completada, pendiente de aprobación). Fase anterior: Phase 0 aprobada.

## Estado

- Fase: completado, pendiente de aprobación del propietario.
- Agente actual: Claude Code.
- Modelo actual: Claude Opus 5.5.

## Trabajo completado

- [x] Repo `the-evolution` inicializado (`main`, `develop`, `doc/phase-0-planning`).
- [x] Plantillas copiadas y adaptadas (AGENTS, PROJECT_BRIEF, CONTEXT, MEMORY, checklists, `.agent-state`).
- [x] Skill `frontend-design` verificada e instalada en `~/.claude/skills/`.
- [x] Versiones de dependencias verificadas en npm (sin instalar).
- [x] Cronología verificada contra fuentes; imágenes y licencias consultadas en las APIs de Commons y Poly Haven.
- [x] 8 entregables en `docs/` + `PROJECT_BRIEF.md`.

## Trabajo pendiente

- [x] Phase 1: base, tokens, i18n, GSAP+Lenis, menú, timeline, hero y 6 capítulos (typecheck, lint y build OK; probado en 375/768/1280/1440 px).
- [ ] Aprobación de Phase 1.
- [ ] Phase 2 — Cinematic Intro (rama `feat/fase-2-intro`).

## Archivos afectados

| Archivo | Cambio |
|---|---|
| `docs/*.md` | Nuevos (planificación) |
| `PROJECT_BRIEF.md`, `CONTEXT.md`, `MEMORY.md`, `AGENTS.md`, `README.md` | Adaptados al proyecto |

## Próxima acción

Tras la aprobación: crear `feat/fase-2-intro` desde `develop`. Pendiente sin probar: modo prefers-reduced-motion emulado y número de ScrollTriggers tras cambiar de idioma.

## Bloqueos y decisiones pendientes

- Preguntas abiertas en `PROJECT_BRIEF.md` (fecha del video, enlace al portfolio, nombre del repo en GitHub, dominio).

## Última actualización

- Fecha: 2026-12-16
- Actualizado por: Claude Code (Claude Opus 5.5)
