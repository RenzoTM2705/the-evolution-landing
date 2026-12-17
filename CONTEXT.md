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
Ver [docs/TECHNICAL_ARCHITECTURE.md §2](docs/TECHNICAL_ARCHITECTURE.md#2-estructura-de-carpetas). Implementado en Phase 1: `app/`, `features/{hero,chapters,navigation}`, `components/`, `animation/`, `data/`, `i18n/`, `a11y/`, `styles/`. Phase 2: `features/intro/`, `three/{intro,utils}/`, `audio/`, `app/providers/IntroProvider`. Pendiente: `features/credits` (Phase 5).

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
| Dependencias con versión exacta en package.json | Reproducibilidad; el lockfile se versiona | 2026-12-16, Phase 1 |
| El hero usa la paleta «next» (monocroma) y la historia arranca en sepia | Empalma con el último fotograma del timelapse; el final enlaza con el principio | 2026-12-16, Phase 1 |
| Capítulo activo calculado por posición en cada update de ScrollTrigger | Correcto tras saltos directos, scroll rápido e inverso | 2026-12-16, Phase 1 |
| Menú compacto («Menú») por debajo de 1024 px | Los seis controles no caben en una línea en tablet/móvil | 2026-12-16, Phase 1 |
| Contextos React en archivos `*Context.ts` separados de los providers | Fast Refresh (regla only-export-components) | 2026-12-16, Phase 1 |
| Máquina de estados de la intro como reducer puro (`introMachine.ts`) + watchdog de 25 s | Transiciones predecibles; nunca se queda atrapado en la intro | 2026-12-16, Phase 2 |
| Intro cargada con `React.lazy` (chunk propio con Three.js) | El bundle principal queda en ~131 kB gzip; quien ya vio la intro no descarga Three.js | 2026-12-16, Phase 2 |
| Sonidos de la intro sintetizados con Web Audio | Sin archivos ni licencias; se activan solo tras un gesto | 2026-12-16, Phase 2 |
| Fallback 2D (estática en canvas) sin WebGL; preloader con timeout de 8 s | La intro siempre se completa aunque falle el 3D o la red | 2026-12-16, Phase 2 |
| Con `prefers-reduced-motion` la intro no se reproduce automáticamente | Evita el movimiento de cámara; Replay sigue disponible a petición | 2026-12-16, Phase 2 |
| Solo imágenes de dominio público o CC0 | Decisión del propietario para evitar riesgos de copyright; sin obligaciones de atribución ni share-alike | 2026-12-17, Phase 3 |
| Imágenes en `src/assets` con `import.meta.glob` y `srcset` AVIF/WebP | Hash en el nombre (caché larga) y anchos reales en el nombre del archivo | 2026-12-17, Phase 3 |
| Fechas no confirmadas como periodos («Antigüedad», «Siglo IX»…) | No inventar años; mantener el hito si el hecho está verificado | 2026-12-17, Phase 3 |
| Un solo idioma por vista: marca, capítulos, cierre, fuentes y créditos traducidos | Petición del propietario: no mezclar inglés y español | 2026-12-17, antes de Phase 4 |
| Pins solo en tablet/escritorio con movimiento; en móvil y movimiento reducido todo es lista o figura estática | Las mismas consultas en `gsap.matchMedia` y en CSS evitan estados intermedios | 2026-12-17, Phase 4 |
| NeuralField con un único uniform de progreso; Three.js en chunk diferido, lienzo creado a 1,5 viewports y liberado al alejarse | El scrub no cuesta CPU; el bundle principal no incluye Three.js | 2026-12-17, Phase 4 |
| Coreografía de scroll montada tras el primer fotograma (`MotionReadyContext`, `useScrollMotion`) | Crear ~45 ScrollTriggers fuerza layout de toda la página; fuera de la ruta crítica el LCP baja de 2,0 a 1,3 s (CPU 4×) | 2026-12-17, Phase 5 |
| Imágenes de archivo con `aspect-ratio` explícito | Sin él medían 0 px hasta cargar: CLS y posiciones de pins/saltos erróneas | 2026-12-17, Phase 5 |
| Playwright como suite e2e; el proyecto `solo` (métricas e intro completa) corre al final y con GPU | La contención de CPU distorsiona las métricas; SwiftShader se bloquea con la intro completa | 2026-12-17, Phase 5 |
| CSP estricta (`script-src 'self'`) en `vercel.json`, replicada en `vite preview` | Las pruebas e2e corren bajo la misma política que producción | 2026-12-17, Phase 6 |
| URL pública desde `SITE_URL` o `VERCEL_PROJECT_PRODUCTION_URL` en build | Canonical, OG y sitemap absolutos sin codificar un dominio | 2026-12-17, Phase 6 |
| Hitos destacados (`featured`) como piezas grandes; el resto agrupado en cronologías `<ol>` | Ritmo editorial sin tarjetas; la cronología es una secuencia real | 2026-12-17, Phase 3 |

## Requisitos no funcionales
- Responsive: móvil, tablet y escritorio, con variantes de animación por `gsap.matchMedia`.
- Accesibilidad: WCAG 2.2 AA; contraste de todas las paletas ≥ 4.5:1 (verificado).
- Rendimiento: LCP < 2.5 s, CLS < 0.05, INP < 200 ms; video ≤ 5 MB; carga diferida por capítulo.
- Seguridad: sitio estático; CSP básica en Vercel.
- SEO: metadatos y Open Graph; `hreflang` a evaluar.
