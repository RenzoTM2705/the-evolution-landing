# TECHNICAL_ARCHITECTURE.md

## 1. Stack y versiones (verificadas en npm el 2026-12-16)

| Paquete | Versión | Motivo | Notas de compatibilidad |
|---|---|---|---|
| react / react-dom | 19.3.1 | UI declarativa | — |
| vite | 8.4.4 | Dev server y build | — |
| @vitejs/plugin-react | 6.3.1 | JSX/Fast Refresh | peer `vite ^8` ✅ |
| typescript | 7.0.2 | Tipado estricto | Mismo major que usa `sneaker-landing` |
| tailwindcss + @tailwindcss/vite | 4.3.5 | Estilos (configuración CSS-first con `@theme`) | peer `vite ^5–^8` ✅. **Sin `tailwind.config.js` ni PostCSS**. |
| gsap | 3.15.1 | Animación principal (incluye ScrollTrigger, gratuito) | — |
| @gsap/react | 2.1.2 | Hook `useGSAP` (contexto y limpieza automáticos) | peer `gsap ^3.12.5`, `react >=17` ✅ |
| lenis | 1.3.31 | Scroll suave sincronizado con ScrollTrigger | peer `react >=17` (opcional) ✅ |
| three / @types/three | 0.187.0 | Escena 3D de la intro y visualización del capítulo 05 | — |
| @fontsource-variable/anybody, @fontsource-variable/newsreader | 5.3.1 | Fuentes OFL autoalojadas | — |
| oxlint | 1.98.0 | Lint (igual que en los otros proyectos del usuario) | — |

Gestor de paquetes: **pnpm** (11.0.9). Node 22.19.

**Descartado** — React Three Fiber/drei: la intro es una única escena guiada por una timeline imperativa. Three.js directo en una clase con `dispose()` explícito evita renders de React en el bucle de animación y reduce el bundle. Se reevaluará si el capítulo 05 necesitara una escena compleja.
**Descartado** — librería de i18n: con dos idiomas y contenido en datos tipados, basta un contexto propio (~1 kB).

Dependencias de desarrollo a evaluar en Phase 5: `@playwright/test` (pruebas e2e de la intro, el replay y la navegación) y `vitest` (máquina de estados e i18n). Requieren aprobación.

## 2. Estructura de carpetas

```text
src/
  app/
    App.tsx                 # application shell: providers + layout
    providers/
      IntroProvider.tsx     # máquina de estados de la intro (context)
      AudioProvider.tsx     # audio controller
      LocaleProvider.tsx    # EN/ES
      ScrollProvider.tsx    # Lenis + ScrollTrigger (instancia única)
  features/
    preloader/              # Preloader.tsx, useCriticalAssets.ts
    intro/
      CinematicIntro.tsx    # orquestador (React) de la secuencia
      introTimeline.ts      # timeline GSAP maestra (pura, reiniciable)
      IntroControls.tsx     # Skip · Sound · estado accesible
      fallback/             # Intro2D.tsx (sin WebGL), StaticPoster.tsx
    navigation/
      NavBar.tsx            # HISTORY · TIMELINE · FUTURE · SOUND · REPLAY · EN/ES
      TimelineRail.tsx      # progreso por capítulos + navegación
      useActiveChapter.ts   # sincroniza scroll ↔ estado activo
    hero/Hero.tsx
    chapters/
      Chapter.tsx           # plantilla común (heading, intro, slots)
      origin/ machines/ digital/ connected/ intelligence/ next/
      #  cada carpeta: <Name>Chapter.tsx + <name>.animation.ts
    credits/Credits.tsx     # atribuciones desde assets.ts
  three/
    intro/IntroScene.ts     # clase: init(), play(), seek(), dispose()
    intro/staticShader.ts   # GLSL de la estática
    intelligence/NeuralField.ts
    utils/disposeObject.ts, loadModel.ts, capabilities.ts
  animation/
    gsap.ts                 # registro único de plugins y defaults
    eraColors.ts            # interpolación de paletas por scroll
    reveals.ts              # text/image/mask reveal reutilizables
    matchMedia.ts           # variantes desktop/tablet/mobile/reduced
  audio/
    AudioController.ts      # Web Audio: buses, fades, unlock, mute
    sounds.ts               # mapa de sonidos (rutas de ASSET_SOURCES)
  data/
    eras.ts                 # paletas y ejes tipográficos por era
    chapters.ts             # estructura de capítulos (ids, eras, orden)
    milestones.ts           # hitos: año, título/texto EN-ES, fuente, imagen
    assets.ts               # registro de recursos con licencia (espejo de ASSET_SOURCES.md)
  i18n/
    dictionaries/en.ts, es.ts   # textos de interfaz tipados
    useT.ts
  a11y/
    useReducedMotion.ts, SkipLink.tsx, focus.ts, announce.ts (aria-live)
  hooks/
    useMediaQuery.ts, useSessionFlag.ts, useVisibility.ts
  styles/
    theme.css               # @import tailwindcss + @theme + @property
    effects.css             # CRT, grano, máscaras, glitch (CSS propio)
  main.tsx
public/
  media/intro/  models/  textures/  hdri/  audio/
```

## 3. Flujo de datos y separación de responsabilidades

```mermaid
flowchart LR
  data[data/*.ts\ncontenido + recursos] --> chapters[features/chapters]
  data --> intro[features/intro]
  i18n[i18n] --> chapters & nav[features/navigation] & intro
  IntroProvider -->|estado| intro & nav & ScrollProvider
  ScrollProvider -->|Lenis + ScrollTrigger| chapters & nav
  AudioProvider --> intro & nav
  animation[animation/*] --> chapters & intro
  three[three/*] --> intro & chapters
```

- **Contenido** (`data/`) sin JSX ni estilos; los componentes solo lo renderizan.
- **Animación** en archivos `*.animation.ts` o `animation/`, invocada desde `useGSAP` con `scope`; los componentes no contienen timelines largas en línea.
- **Estilos**: Tailwind en JSX para layout/tipografía/espaciado; `effects.css` para CRT, grano, máscaras y filtros.
- **3D**: clases imperativas sin React; el componente solo monta, comunica el progreso y llama a `dispose()`.

## 4. Máquina de estados de la intro

```ts
type IntroState = 'PRELOADING' | 'INTRO_PLAYING' | 'INTRO_COMPLETED' | 'MAIN_EXPERIENCE';
type IntroEvent =
  | { type: 'ASSETS_READY' } | { type: 'ASSETS_TIMEOUT' }
  | { type: 'SKIP' } | { type: 'SEQUENCE_END' } | { type: 'HERO_READY' }
  | { type: 'REPLAY' } | { type: 'FATAL_ERROR' };
```
- Reducer puro (fácil de probar) en `IntroProvider`.
- Arranque: si `sessionStorage['evolution:intro-played'] === '1'` o `prefers-reduced-motion: reduce` → `MAIN_EXPERIENCE`.
- `INTRO_PLAYING`: `lenis.stop()`, `<main inert>`, `document.body` sin scroll; foco en los controles de la intro.
- `INTRO_COMPLETED`: guarda la marca en sessionStorage, ejecuta la entrada del hero y emite `HERO_READY`.
- `MAIN_EXPERIENCE`: `lenis.start()`, quita `inert`, `ScrollTrigger.refresh()` y devuelve el foco al hero.
- **Replay**: `window.scrollTo(0)` inmediato → estado `INTRO_PLAYING` → la timeline maestra se reconstruye desde cero (`tl.revert()` + nueva instancia) y `IntroScene` se vuelve a inicializar. Al terminar se restauran el hero y los ScrollTriggers.
- **Watchdog**: 25 s máximo en estados de la intro → `MAIN_EXPERIENCE`. Cualquier excepción del 3D o del video → `FATAL_ERROR` → fallback.

## 5. Carga de recursos

| Prioridad | Recursos | Estrategia |
|---|---|---|
| Crítica (preloader) | Fuentes (subset latin), modelo TV (glb Draco ≤ 400 kB), textura de pared 1k, primeros segundos del video (`preload="auto"` en la variante adecuada) | `Promise.allSettled` con timeout de 8 s; la barra de progreso refleja bytes reales cuando se conocen |
| Alta | Póster del hero, audio de la intro (solo si el usuario activa el sonido) | Precarga tras el arranque |
| Diferida | Imágenes de capítulos, NeuralField, música ambiente | `loading="lazy"`, `IntersectionObserver` y `import()` dinámico por capítulo |

Selección del video: `<source>` AV1 → VP9 → H.264 y variante 720p si `navigator.connection.saveData`, viewport < 768 px o conexión lenta.

## 6. Scroll y GSAP

- Registro único de plugins en `animation/gsap.ts` (`gsap.registerPlugin(ScrollTrigger, useGSAP)`).
- Lenis sincronizado: `lenis.on('scroll', ScrollTrigger.update)`, `gsap.ticker.add(t => lenis.raf(t * 1000))` y `gsap.ticker.lagSmoothing(0)`. Una sola instancia en `ScrollProvider`.
- Todas las animaciones se crean dentro de `useGSAP(() => …, { scope })` (limpieza automática con `gsap.context`) y de `gsap.matchMedia()` para las variantes responsive y de movimiento reducido.
- `ScrollTrigger.refresh()` solo tras: fuentes cargadas, salida de la intro, cambio de idioma (la longitud del texto cambia) y resize con debounce.
- Navegación por anclas: `lenis.scrollTo(target, { offset })`; con movimiento reducido, `scrollIntoView` instantáneo.

## 7. Three.js: rendimiento y liberación

- `renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75))` (1.25 en móvil). Antialias solo en escritorio.
- Render solo mientras la intro es visible; `setAnimationLoop(null)` al terminar.
- `dispose()` recorre la escena: geometrías, materiales, texturas, render targets, `renderer.dispose()` y `forceContextLoss()`. Se comprueba con `renderer.info.memory` en Phase 5.
- `capabilities.ts`: detección de WebGL2, memoria del dispositivo y `hardwareConcurrency` para elegir calidad (alta, media o fallback 2D).

## 8. Audio

`AudioController` (singleton) con Web Audio API:
- Buses: `sfx`, `music` y `master` (mute = rampa de ganancia de 200 ms, no `pause`).
- `unlock()` solo dentro de un gesto del usuario (clic en «Enter with sound» o en SOUND).
- La estática se sintetiza con un `AudioBufferSourceNode` de ruido y filtros (sin archivo).
- Se suspende el `AudioContext` cuando la pestaña está oculta (`visibilitychange`).

## 9. Internacionalización (EN/ES)

- Idioma inicial: `sessionStorage` → `navigator.language` → `en`. Se actualiza `<html lang>`.
- Textos de interfaz en `i18n/dictionaries/{en,es}.ts` con un tipo común (las claves que faltan son un error de compilación).
- Contenido histórico: `milestones.ts` con campos `{ en: string; es: string }`.
- **Un solo idioma por vista** (decisión del propietario, 2026-12-17): todo el texto visible y accesible sigue el selector EN/ES, incluidos la marca («La evolución»), los capítulos, el cierre, las etiquetas de las fuentes, los títulos de obras citadas, los nombres de instituciones (p. ej. «Museo de Historia de la Computación») y el `<title>` del documento. Solo se mantienen sin traducir nombres propios de productos, sistemas, revistas e identificadores (Nature, arXiv, NeXT, Deep Blue…).
- SEO bilingüe (rutas `/` y `/es/` con prerender y `hreflang`): se evalúa en Phase 5; en Phase 1 el idioma no cambia la URL.

## 10. Accesibilidad (arquitectura)
- Landmarks: `header` (nav), `main` (capítulos como `section` con `aria-labelledby`), `footer` (créditos).
- Enlace «Skip intro» y «Skip to content» como primeros elementos enfocables.
- `aria-live="polite"` para anunciar el cambio de capítulo y el estado del sonido.
- Cronología horizontal: en el DOM sigue siendo una lista ordenada; el desplazamiento horizontal es solo visual.

## 11. Despliegue (Vercel, Phase 6)
- Build estático `pnpm build` → `dist/`.
- Cabeceras: `Cache-Control: public, max-age=31536000, immutable` para `/assets/*` y `/media/*` con hash; CSP básica.
- Videos en `public/media` (≤ 5 MB cada uno, dentro de los límites de Vercel). Si crecieran, se valorará un CDN externo (requiere aprobación).
- **No** se despliega ni se publica sin autorización explícita.
