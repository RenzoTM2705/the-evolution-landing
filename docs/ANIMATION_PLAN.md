# ANIMATION_PLAN.md

## 1. Principios
1. **Un momento orquestado por capítulo.** Todo lo demás es quietud o respuesta a la acción del usuario.
2. Cada animación tiene un **propósito narrativo** (indicado abajo). Si no lo tiene, no se hace.
3. Solo `transform`, `opacity`, `clip-path` y `font-variation-settings` (titulares grandes, pocas instancias). Nada de animar `width`, `top`, `filter: blur` grandes ni sombras.
4. **Bidireccional y robusto**: todo `scrub` o `toggleActions` funciona hacia atrás, con saltos por ancla y con scroll rápido. Ningún estado depende de haber pasado por el anterior.
5. Una sola instancia de Lenis, un solo registro de plugins y ninguna timeline creada en cada render.

## 2. Reglas de implementación
- `useGSAP(() => { … }, { scope: ref, dependencies: [locale] })`: limpieza automática al desmontar o al cambiar de idioma.
- `gsap.matchMedia()` con tres contextos: `(min-width: 1024px) and (prefers-reduced-motion: no-preference)` (escritorio completo), `(min-width: 768px) and (max-width: 1023px)` (tablet: sin pin horizontal) y `(max-width: 767px), (prefers-reduced-motion: reduce)` (móvil/reducido: revelados simples por opacidad o ninguno).
- Pins: como máximo **uno por capítulo** y nunca dos pins consecutivos sin una sección libre entre ellos.
- `invalidateOnRefresh: true` en todo lo que dependa de medidas (horizontal scroll).
- `fastScrollEnd: true` y `preventOverlaps: true` en los grupos de reveals.
- Las listas de hitos usan `ScrollTrigger.batch` (no un trigger por elemento).
- Los callbacks no crean listeners; cualquier listener manual se elimina en la función de limpieza.

## 3. Coreografía global

| Sistema | Disparador | Propósito |
|---|---|---|
| Transición cromática | Solape de ~60 vh entre capítulos, `scrub: true` | El paso de época se siente en el ambiente, no como un corte |
| Ejes tipográficos del titular | `scrub` mientras el titular del capítulo entra (de los ejes de la era anterior a los de la actual) | «La tipografía evoluciona» (idea rectora) |
| Timeline rail | `onUpdate` del progreso global | Orientación: dónde estoy en la historia |
| Grano de película | Opacidad por era (máxima en Origin, 0 en Next) | Textura histórica decreciente |

## 4. Por capítulo

### Hero (tras la intro)
- Entrada: titular de `wdth 150 / wght 100` → `wdth 100 / wght 700`, letra a letra (stagger 0.03), 1.4 s; después el subtítulo con opacidad y el indicador de scroll (pulso lento infinito, detenido con movimiento reducido).
- Salida al hacer scroll: el titular escala 1 → 0.85 y se funde mientras el fondo del último fotograma se oscurece.

### 01 — THE ORIGIN
- **Momento orquestado**: *cronología horizontal fijada* de ábaco → Lovelace (~10 hitos). Pin + `x` del track con `scrub: 1`; la imagen de cada hito se revela con `clip-path: inset()` al pasar el centro.
- Parallax moderado (≤ 15 % de velocidad diferencial) en dos capas: objeto y texto.
- Tipografía cinética: los numerales (base 60, cero, indoarábigos) se transforman uno en otro (morfado por `opacity` + `scale` entre glifos).
- Móvil: lista vertical con revelado por máscara simple.

### 02 — THE MACHINES
- **Momento orquestado**: *ensamblaje de componentes*: válvula → transistor → circuito integrado → microprocesador. Escena fijada en la que cada pieza se reduce de escala y la siguiente aparece en su interior («transiciones de escala»: el 4004 contiene miles de transistores).
- Revelado de fotografías (ENIAC, UNIVAC) con máscara horizontal que imita una persiana industrial.
- Móvil: secuencia vertical; cada componente se revela al entrar.

### 03 — THE DIGITAL REVOLUTION
- **Momento orquestado**: *cambio de composición entre épocas*: un marco de monitor CRT fijo en pantalla cuyo contenido cambia (1968 demo → Altair → Apple II → Macintosh → Web) con el scroll, con breve interferencia entre estados (reutiliza el lenguaje de la intro).
- Tipografía a gran escala de los años desplazándose en sentido contrario al scroll.
- Timeline interactiva: los años son botones que saltan dentro del pin (`lenis.scrollTo` a la etiqueta correspondiente).

### 04 — THE CONNECTED WORLD
- **Momento orquestado**: *elementos que se conectan*: un SVG de nodos (dispositivos) cuyas líneas se dibujan (`stroke-dashoffset`) conforme aparecen los hitos de 1973 → 2019; cada línea nueva conecta el hito con los anteriores.
- Transición de profundidad: capas de imágenes en tres planos con parallax.
- Sin pin; scroll libre.

### 05 — THE INTELLIGENCE ERA
- **Momento orquestado**: *NeuralField* (Three.js, `Points` + `LineSegments`). Los nodos representan los hitos (1943 → 2024): al hacer scroll, se activan en orden y se conectan, de modo que la red crece con la historia. **La visualización es la cronología**, no un decorado.
- Transiciones luminosas: el `--glow` violeta aumenta con la densidad de la red.
- Solo escritorio y tablet de gama alta; en móvil o sin WebGL se usa un SVG estático equivalente.
- El canvas se crea al acercarse (`IntersectionObserver`, margen de 1 viewport) y se libera al alejarse 2 viewports.

### 06 — WHAT COMES NEXT?
- Casi sin movimiento: espacio negativo, texto que aparece por opacidad.
- **Momento orquestado (cierre)**: THE EVOLUTION NEVER ENDS se escribe con los ejes al máximo (`wdth 150 / wght 150`) y la línea de luz del final de la intro reaparece en el horizonte, de modo que el final conecta con el principio. Un enlace discreto «Replay intro» cierra el ciclo.

## 5. Movimiento reducido
- Sin intro animada (hero estático con el póster).
- Sin pins ni scroll horizontal: las cronologías se convierten en listas verticales.
- Transición cromática por clase, sin scrub; ejes tipográficos fijos por capítulo.
- Lenis desactivado (scroll nativo).
- La narrativa y todo el contenido se conservan.

## 6. Matriz de pruebas (Phase 4 y 6)
| Caso | Esperado |
|---|---|
| Scroll muy rápido (rueda/arrastre de barra) | Sin saltos de estado; los pins se liberan correctamente |
| Salto por menú a un capítulo lejano | Paleta, ejes y estado del rail correctos al llegar |
| Scroll hacia atrás | Todo revierte limpiamente |
| Cambio EN↔ES a mitad de página | `refresh` sin desalineación de pins |
| Resize y rotación | Pins recalculados (`invalidateOnRefresh`) |
| Replay intro desde el final de la página | Intro completa y vuelta al hero sin triggers duplicados (`ScrollTrigger.getAll().length` estable) |

## 7. Implementación (Phase 4)
| Capítulo | Componente | Escritorio | Tablet | Móvil / movimiento reducido |
|---|---|---|---|---|
| El origen | `HorizontalChronology` | Pin + pista horizontal (1.ª cronología); el foco por teclado desplaza la pista | Lista vertical | Lista vertical |
| Las máquinas | `ComponentAssembly` | Pin: válvula → transistor → CI → microprocesador | Igual | Cuadrícula estática 2×2 |
| La revolución digital | `CrtSequence` | Pin: monitor con estática entre estados; botones de año saltan dentro del pin | Igual | Oculto (los hitos siguen en la cronología) |
| El mundo conectado | `ConnectedNetwork` | Nodos y líneas con scrub, sin pin | Igual | Igual con movimiento; red completa con movimiento reducido |
| La era de la inteligencia | `IntelligenceNetwork` | Pin + NeuralField WebGL (calidad alta) | SVG estático salvo calidad alta | SVG estático |
| ¿Qué viene después? | `Closing` | Ejes a `wdth 150 / wght 150`, horizonte que se extiende, «Repetir intro» | Igual | Estático |

Regla (2026-12-17, petición del propietario): **toda animación ligada al scroll termina cuando su elemento queda centrado** (`end: 'center center'`), nunca fuera de pantalla. Los pins muestran su contenido centrado durante todo el tramo.

Global (`chapterMotion.ts`): ejes tipográficos de cada título interpolados desde la era anterior, años grandes que se abren, fotografías reveladas con `clip-path`, salida del hero.
