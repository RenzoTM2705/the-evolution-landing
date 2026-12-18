# INTRO_STORYBOARD.md — Cinematic Intro

> Duración objetivo: **~17 s** (rango del brief: 10–20 s). Se reproduce automáticamente una vez por sesión, se puede omitir en cualquier momento y repetir desde el menú.
> Técnica aprobada: habitación en **Three.js** + timelapse en **video externo** (`VideoTexture` → pantalla completa).

## 1. Línea de tiempo

| t (s) | Escena | Imagen | Cámara | Luz | Audio |
|---|---|---|---|---|---|
| 0.0 – 1.2 | **0 · Negro** | Negro absoluto. El preloader ya terminó y se funde a negro. | Fija | Ninguna | Silencio (o room tone a −40 dB si el sonido está activo) |
| 1.2 – 4.0 | **1 · Dark room** | Aparece la habitación: pared de yeso con textura, ménsula con TV CRT, suelo apenas sugerido, motas de polvo en suspensión. | Plano general ligeramente contrapicado, deriva lateral muy lenta (≈ 2 cm/s) para sentir el espacio real | Luz de ventana fría casi inexistente + luz de rebote cálida de la propia TV (apagada: solo reflejo del cristal) | Room tone |
| 4.0 – 6.5 | **2 · Analog interference** | La TV se enciende: destello del tubo, estática en escala de grises, distorsión horizontal, *rolling bar*, leve aberración RGB en los bordes. La luz de la pantalla parpadea sobre la pared. | Fija; micro‑vibración al encenderse | La pantalla pasa a ser la fuente principal (luz de área animada sincronizada con el brillo del ruido) | Clic de encendido → zumbido CRT → estática |
| 6.5 – 10.0 | **3 · Camera approach** | La TV crece en el encuadre; la pared desaparece por los bordes; profundidad de campo cada vez menor; las líneas de escaneo se hacen visibles. | *Dolly‑in* real en Three.js (posición, no FOV), curva `expo.inOut`; ligera corrección de inclinación para acabar frontal | La pantalla domina; el resto cae a negro | La estática sube y se filtra (paso bajo que se abre) |
| 10.0 – 10.6 | **3b · Through the screen** | La cámara atraviesa el cristal: curvatura de barril, las líneas de escaneo se agrandan, destello blanco breve, la estática se resuelve en el primer fotograma del timelapse. | Continúa el dolly; el plano de la pantalla ocupa el viewport | Destello | *Whoosh* breve + corte del zumbido |
| 10.6 – 16.6 | **4 · Technology timelapse** | Video a pantalla completa (≈ 6 s), 7 hitos encadenados sin texto. | Movimiento interno del video (avance constante hacia delante) | Gradación sepia → acero → azul → cian → violeta → monocromo | Música/pulso del timelapse (pista separada, no embebida) |
| 16.6 – 18.0 | **5 · Hero transformation** | El último fotograma (horizonte de luz blanca sobre negro) se congela y se convierte en el fondo del hero; THE EVOLUTION aparece por ejes tipográficos (de `wdth 150/wght 100` a su valor de hero), después el subtítulo y el indicador de scroll. | Fija | Monocromo | La música baja a −18 dB y queda como ambiente (si el sonido está activo) |

Total: ~18 s (≈ 17 s de secuencia y 1 s de negro inicial).

## 2. Storyboard por escena (descripción de encuadre)

```
E1 Dark room            E2 Interference        E3 Approach            E4 Timelapse           E5 Hero
┌──────────────┐        ┌──────────────┐       ┌──────────────┐       ┌──────────────┐       ┌──────────────┐
│ ░░  pared ░░ │        │    ┌────┐    │       │ ┌──────────┐ │       │ ≡≡ ábaco ≡≡  │       │              │
│     ┌────┐   │        │    │▓▒░▓│ ←luz│       │ │▓▒░▓▒░▓▒░│ │       │   → … → IA   │       │ THE EVOLUTION│
│     │    │   │        │    └────┘    │       │ │░▓▒░▓▒░▓▒│ │       │              │       │ from the …   │
│    ═╧════╧═  │        │   ═══════    │       │ └──────────┘ │       │              │       │      ↓       │
└──────────────┘        └──────────────┘       └──────────────┘       └──────────────┘       └──────────────┘
```

## 3. Implementación de cada escena (resumen técnico)
- **Habitación**: `Television_01` (Poly Haven, CC0) sobre ménsula primitiva; pared = plano con textura CC0 de yeso (normal + roughness 1k); suelo en penumbra. `MeshStandardMaterial`, sombras suaves solo de la luz de la pantalla (1 shadow map de 1024 px).
- **Estática**: `ShaderMaterial` en la malla de la pantalla (ruido hash por fotograma, *rolling bar*, desplazamiento horizontal por líneas, viñeta, aberración RGB ≤ 1.5 px). Sin texturas de video para el ruido.
- **Polvo**: ~300 partículas `Points` con tamaño atenuado; desactivadas en móvil.
- **Acercamiento**: timeline GSAP sobre `camera.position`/`lookAt` (sin cambiar el FOV); DoF barato (bokeh solo en escritorio de gama alta; en el resto, viñeta y desenfoque CSS al final).
- **Atravesar la pantalla**: al llegar al plano, se cruza (*crossfade*) a un `<video>` HTML a pantalla completa, alineado con la pantalla 3D; el `<canvas>` WebGL se pausa y se libera.
- **Hero**: el `poster` del hero es el último fotograma exportado del video, lo que garantiza el empalme exacto aunque el video falle.

## 4. Especificaciones del video del timelapse

| Parámetro | Valor |
|---|---|
| Resolución maestra | 1920 × 1080 (16:9). Exportar además 1280 × 720 para móvil y conexiones lentas. Opcional: 1080 × 1920 (9:16) para móvil en vertical. |
| Duración | 6 s (máximo 8 s) |
| FPS | 24 fps (cadencia cinematográfica) |
| Formatos | **WebM AV1** (principal) + **WebM VP9** (respaldo) + **MP4 H.264 High** (Safari antiguo/iOS) |
| Bitrate / peso objetivo | 1080p ≤ 5 MB · 720p ≤ 2.5 MB (CRF ~32 AV1 / ~34 VP9 / ~23 H.264 `-preset slow`) |
| Audio | **Sin pista de audio** (el sonido va aparte para poder controlarlo y respetar el autoplay sin sonido) |
| Color | SDR Rec.709, 8 bits. Gradación progresiva: sepia cálida → gris acero → azul eléctrico → cian → violeta/índigo → monocromo. |
| Contraste | Negros profundos pero no aplastados (nivel ≈ 4–6 %), para que la compresión no genere bandas. |
| **Primer fotograma** | Estática analógica en escala de grises (igual que el shader de la TV) que se disuelve en los primeros 6–8 fotogramas hacia el plano del ábaco. Permite un empalme invisible con la pantalla 3D. |
| **Último fotograma** | Composición monocroma centrada: negro absoluto con un horizonte de luz blanca suave en el tercio inferior y gran espacio negativo arriba, donde aparece THE EVOLUTION. Mantener este fotograma fijo 12 fotogramas (0.5 s). |
| Movimiento interno | Avance continuo hacia delante (empuje de cámara) en todos los planos, a la misma velocidad aparente, para que los cortes parezcan un solo viaje. |
| Seguridad de títulos | Nada relevante en el 10 % exterior (recortes en móvil). |
| Entrega | Archivo maestro ProRes/DNxHR o H.264 de alta calidad (≥ 40 Mbps); la compresión final se hace en Phase 5 con ffmpeg. |

## 5. Prompts plano a plano (para generar con IA)

Generar cada plano por separado (5–8 s), recortar a ~0.8–1 s útil y montar con *match cuts* o transiciones de morfado. Mantener la misma «cámara» en todos: lente de 35 mm, *dolly* lento hacia delante, profundidad de campo reducida, grano fino, 24 fps, sin texto, sin logotipos, sin personas reconocibles.

Prefijo común (añadir a cada prompt):
> *Cinematic macro shot, slow continuous dolly forward, 35mm lens, shallow depth of field, fine film grain, dark background with controlled low-key lighting, no text, no logos, no recognizable people, photorealistic, 24fps.*

| # | Hito | Prompt específico (EN) | Gradación |
|---|---|---|---|
| 1 | Primeros instrumentos | *An ancient wooden abacus with worn beads on a dark stone surface, a single warm candle-like key light, dust in the air, camera glides over the beads.* | Sepia / bronce |
| 2 | Máquinas mecánicas | *Close-up of brass gears and a stepped drum of an 18th–19th century mechanical calculator turning slowly, polished bronze reflections, dark workshop.* | Bronce → gris |
| 3 | Electrónica temprana | *Rows of glowing vacuum tubes and patch cables of a 1940s room-sized computer, cold steel panels, soft blue-white practical lights.* | Gris industrial / azul acero |
| 4 | Computación personal | *A 1980s beige personal computer with a curved CRT monitor showing green glowing text characters, keyboard in foreground, dark room, scanlines visible.* | Azul tecnológico |
| 5 | Internet | *Abstract flight through glowing fiber optic strands and pulses of light traveling through cables, deep blue darkness.* | Azul eléctrico → cian |
| 6 | Dispositivos móviles | *A modern smartphone lying face-up in darkness, its screen lighting up, light lines radiating outward into a network of connected points.* | Cian / azul digital |
| 7 | Inteligencia artificial | *An abstract three-dimensional neural network of luminous nodes and connections forming in darkness, violet and indigo light, particles converging.* | Violeta / índigo |
| 8 | Cierre (empalme hero) | *The luminous network collapses into a single soft horizontal line of white light across a pure black void, minimal, monochrome, wide negative space above.* | Monocromo |

Comprobaciones antes de entregar el video:
- [ ] Ningún plano muestra logotipos, marcas ni rostros reconocibles.
- [ ] Ningún objeto anacrónico (p. ej. pantallas planas en el plano de 1940).
- [ ] Primer y último fotograma según §4.
- [ ] Registrar herramienta, versión, fecha y términos de uso en [ASSET_SOURCES.md](ASSET_SOURCES.md).

## 6. Audio de la intro

| Capa | Momento | Fuente | Volumen |
|---|---|---|---|
| Room tone | 1.2 – 10 s | Freesound CC0 (por seleccionar) | −32 dB |
| Clic de encendido + zumbido CRT | 4.0 s | Freesound CC0 o síntesis Web Audio | −20 dB |
| Estática | 4.0 – 10.6 s | Síntesis Web Audio (ruido blanco filtrado) o archivo CC0 | −18 → −12 dB |
| *Whoosh* de paso | 10.0 s | Síntesis | −16 dB |
| Música del timelapse | 10.6 – 18 s → bucle ambiente | CC0 (por seleccionar) | −14 dB → −24 dB |

**Autoplay**: la intro arranca siempre **sin sonido**. El preloader ofrece dos acciones accesibles: «Enter with sound» / «Entrar con sonido» (el clic desbloquea el `AudioContext`) y la entrada sin sonido. El conmutador SOUND ON/OFF está disponible durante toda la experiencia y su estado se guarda en `sessionStorage`.

## 7. Estados, omisión y repetición

```mermaid
stateDiagram-v2
  [*] --> PRELOADING
  PRELOADING --> INTRO_PLAYING: recursos críticos listos (o timeout 8 s → modo fallback)
  PRELOADING --> MAIN_EXPERIENCE: intro ya vista en la sesión / reduced motion
  INTRO_PLAYING --> INTRO_COMPLETED: fin de la secuencia / Skip
  INTRO_COMPLETED --> MAIN_EXPERIENCE: hero listo, scroll habilitado
  MAIN_EXPERIENCE --> INTRO_PLAYING: REPLAY INTRO
```

- **Skip intro**: botón visible desde el primer segundo y tecla `Esc`; salta directamente al estado final del hero (sin reproducir las transiciones intermedias).
- **Bloqueo**: durante `INTRO_PLAYING`, Lenis se detiene, el contenido principal recibe `inert` y el foco queda en los controles de la intro.
- **Fallos**: si WebGL no está disponible → secuencia 2D (imagen de la habitación + estática en canvas + video). Si el video falla o tarda más de 4 s → se muestra el póster del hero y se pasa a `INTRO_COMPLETED`. Nunca hay bloqueo permanente: un *watchdog* fuerza `MAIN_EXPERIENCE` a los 25 s.
- **Movimiento reducido**: sin intro animada; se muestra el hero estático con el póster y un enlace «Play intro» opcional.
- **sessionStorage**: `evolution:intro-played = "1"` al completar u omitir.

## 8. Video entregado (2026-12-17)

- Maestro del propietario: 1280×720, 24 fps, **10 s**, 8 planos (estática → ábaco → engranajes → válvulas → PC → fibra → móvil → red neuronal → horizonte).
- Codificado sin audio: WebM VP9 (CRF 34, 2 pasadas) y MP4 H.264 (CRF 23, `faststart`).
- La duración se lee de los metadatos al precargar; la línea de tiempo se adapta a ella (intro total ≈ 22 s; *watchdog* subido a 32 s).
- El último fotograma tiene el horizonte a media altura: una línea HTML idéntica lo sustituye por fundido y desciende hasta el horizonte del hero (78 %).

## 9. Ajustes de ritmo y rendimiento (2026-12-17)

- Entrada más corta: negro 0–0,3 s, habitación 0,3–2 s, TV encendida a los 2 s, acercamiento 3,4–6,4 s, paso por la pantalla a los 6,3 s. El video empieza a los ~6,5 s (antes 10,1 s); intro total ≈ 18,4 s.
- El video se descarga entero durante el preloader y la habitación (el mismo elemento `<video>` que se precarga es el que se muestra).
- La escena WebGL se libera en cuanto el video la cubre (antes seguía dibujándose detrás durante los 10 s del timelapse).
- Paso a la página: `scrollbar-gutter: stable` evita el `ScrollTrigger.refresh()` completo al desbloquear el scroll, y la historia está memorizada para que los cambios de estado de la intro no la vuelvan a renderizar. Tareas largas en el paso (CPU 4×): 71 + 198 ms → 62 ms.
