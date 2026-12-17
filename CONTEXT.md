# CONTEXT.md — THE EVOLUTION

> Documento vivo de arquitectura. Detalle completo en [docs/TECHNICAL_ARCHITECTURE.md](docs/TECHNICAL_ARCHITECTURE.md).

## Propósito
Experiencia web cinematográfica y bilingüe (EN/ES) que recorre la evolución tecnológica, desde los primeros instrumentos de cálculo hasta la IA contemporánea. Es una pieza de portfolio que demuestra frontend avanzado, motion design y storytelling.

## Alcance y usuarios
- Usuarios principales: reclutadores, estudios creativos y público interesado en tecnología.
- Problema / necesidad: mostrar dominio técnico y visual con contenido real y verificable.
- Funcionalidades incluidas: intro 3D + video, hero, 6 capítulos, menú, timeline, sonido, replay, EN/ES, fallbacks y movimiento reducido.
- Fuera de alcance: backend, CMS, formularios, analítica y cuentas.

## Stack
- Framework y versión: React 19.3 + Vite 8.4.
- Lenguaje: TypeScript 7.0 (strict).
- Estilos/UI: Tailwind CSS 4.3 (`@tailwindcss/vite`, configuración CSS-first) + CSS propio para efectos.
- Animación: GSAP 3.15 + ScrollTrigger + `@gsap/react`; Lenis 1.3 para el scroll suave.
- 3D: three 0.187 (directo, sin R3F).
- Routing: N/A (una página con anclas).
- Formularios/validación: N/A.
- Backend/API: N/A.
- Base de datos: N/A.
- Hosting/deploy: Vercel (Phase 6, con autorización).
- Testing: lint (oxlint) + typecheck; Playwright/Vitest a evaluar en Phase 5 (requieren aprobación).
- Analítica: N/A.
- Gestor de paquetes: pnpm.

## Arquitectura
App shell → providers (Intro, Audio, Locale, Scroll) → features (preloader, intro, navigation, hero, chapters, credits) → `animation/`, `three/`, `audio/` → `data/` (contenido y recursos tipados, sin JSX).
Máquina de estados de la intro: `PRELOADING → INTRO_PLAYING → INTRO_COMPLETED → MAIN_EXPERIENCE` (+ `REPLAY`), con sessionStorage y watchdog.

## Agentes y herramientas
- Sin configuración multiagente OpenCode.
- Skill de diseño: `frontend-design` (Anthropic, Apache 2.0).
- Estado vivo en `.agent-state/`.

## Estructura de carpetas
Ver [docs/TECHNICAL_ARCHITECTURE.md §2](docs/TECHNICAL_ARCHITECTURE.md#2-estructura-de-carpetas). Aún no existe código (Phase 0).

## Integraciones y variables de entorno
Ninguna. Sitio estático sin secretos.

## Decisiones técnicas
| Decisión | Motivo | Fecha / contexto |
|---|---|---|
| Intro con habitación en Three.js + timelapse en video | Profundidad real de cámara y Replay controlable; el video aporta el realismo del timelapse | 2026-12-16, Phase 0 (aprobado por el propietario) |
| Video del timelapse generado con IA por el propietario | Control creativo; especificaciones y prompts en INTRO_STORYBOARD | 2026-12-16, Phase 0 |
| Web bilingüe EN/ES con diccionarios tipados, sin librería de i18n | Dos idiomas; errores de traducción detectados al compilar | 2026-12-16, Phase 0 |
| Three.js directo, sin React Three Fiber | Escena única imperativa; `dispose()` explícito; menos bundle | 2026-12-16, Phase 0 |
| Tipografía variable Anybody + Newsreader (OFL) | Idea rectora «la tipografía evoluciona» (ejes por era) | 2026-12-16, Phase 0 (skill frontend-design) |
| Audio arranca silenciado; unlock por gesto | Políticas de autoplay de los navegadores | 2026-12-16, Phase 0 |
| Despliegue previsto en Vercel | Preferencia del propietario | 2026-12-16, Phase 0 |

## Requisitos no funcionales
- Responsive: móvil, tablet y escritorio, con variantes de animación por `gsap.matchMedia`.
- Accesibilidad: WCAG 2.2 AA; contraste de todas las paletas ≥ 4.5:1 (verificado).
- Rendimiento: LCP < 2.5 s, CLS < 0.05, INP < 200 ms; video ≤ 5 MB; carga diferida por capítulo.
- Seguridad: sitio estático; CSP básica en Vercel.
- SEO: metadatos y Open Graph; `hreflang` a evaluar.
