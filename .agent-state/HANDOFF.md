# HANDOFF.md

## Objetivo de la transferencia

Permitir que cualquier sesión continúe con PHASE 4 una vez aprobada la PHASE 3.

## Estado real del proyecto

Phases 0–3 en `develop`. App React + Vite funcionando con intro cinematográfica completa (salvo el video definitivo, sustituido por un marcador identificado). Sin remoto Git, sin despliegue.

## Cambios realizados

- Phase 1: sistema de diseño, i18n, navegación, timeline, hero y esqueleto de capítulos.
- Phase 2: intro (ver `.agent-state/CURRENT_TASK.md`).
- Phase 3: contenido editorial completo (68 hitos EN/ES), imágenes PD/CC0, créditos.

## Decisiones técnicas

Ver `CONTEXT.md` → «Decisiones técnicas» (Phase 2 añade 5 filas).

## Problemas conocidos

- El chunk de la intro pesa ~161 kB gzip (Three.js); Vite avisa de chunk > 500 kB sin comprimir. Aceptado: solo se descarga si la intro se reproduce.
- `prefers-reduced-motion` y el audio audible no se han probado de forma automática.
- Página de ~24 000 px de alto en escritorio: Phase 4 debe medir el rendimiento de las transiciones con este contenido.
- La imagen del perceptrón es blanca de alto contraste sobre fondo oscuro: valorar un tratamiento en Phase 4.
- Ajustar `SCREEN` en `IntroScene.ts` si se cambia el modelo de TV.

## Pruebas ejecutadas y resultados

- `pnpm run typecheck`, `pnpm run lint` (0 avisos), `pnpm run build` OK.
- Navegador: intro completa a 1280×800 y 375×812, Esc/Skip, Replay desde mitad de página, recarga sin intro (sessionStorage), fallback sin WebGL, foco al hero al terminar, scroll bloqueado durante la intro.

## Próxima acción concreta

Crear `feat/fase-4-animacion` desde `develop` tras la aprobación del propietario.

## Restricciones para el siguiente agente

- Ramas y commits en español; sin trailers de co-autoría de IA.
- Sin push ni deploy sin autorización explícita.
- No inventar historia ni recursos (ver `docs/HISTORY_RESEARCH.md`, `docs/ASSET_SOURCES.md`).

## Contexto mínimo a leer

- `AGENTS.md`, `.agent-state/CURRENT_TASK.md`, `CONTEXT.md`, `MEMORY.md`
- `docs/IMPLEMENTATION_ROADMAP.md`, `docs/ANIMATION_PLAN.md`, `docs/HISTORY_RESEARCH.md`

## Firma

- Fecha: 2026-12-16
- Transferido por: Claude Code (Claude Opus 5.5)
- Recibido por: —
