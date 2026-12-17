# PROJECT_BRIEF.md — THE EVOLUTION

> Brief de alcance. Los datos desconocidos se marcan como `Por definir`. Documentación ampliada en [`docs/`](docs/).

## Resumen
- Nombre: **THE EVOLUTION**. *An immersive editorial journey through the evolution of technology.*
- Tipo: experiencia web inmersiva / proyecto experimental de portfolio (landing de una sola página).
- Objetivo: demostrar capacidades avanzadas de frontend, dirección visual, animación web, storytelling y optimización con la calidad de un estudio creativo.
- Audiencia: reclutadores, estudios creativos y clientes potenciales del autor; público general interesado en tecnología.
- Problema que resuelve: mostrar en una sola pieza el dominio de React, GSAP, Three.js y el diseño editorial, con contenido histórico real y verificable.

## Alcance inicial
- Rutas: una página (`/`) con intro cinematográfica, hero y 6 capítulos. Créditos al final.
- Funcionalidades imprescindibles:
  - Intro audiovisual (habitación 3D, TV, interferencia, acercamiento, timelapse en video, transformación en el hero).
  - Estados PRELOADING → INTRO_PLAYING → INTRO_COMPLETED → MAIN_EXPERIENCE, sessionStorage, Skip y Replay.
  - Seis capítulos editoriales con cronologías, imágenes de archivo y transición cromática por era.
  - Menú: HISTORY · TIMELINE · FUTURE · SOUND ON/OFF · REPLAY INTRO · selector EN/ES.
  - Timeline de progreso navegable.
  - Bilingüe **EN/ES**.
  - Movimiento reducido, fallbacks (sin WebGL, sin video, sin audio).
- Fuera de alcance: CMS, backend, formularios, analítica, cuentas de usuario, más idiomas.
- CTA principal: recorrer la historia (indicador de scroll).
- CTA secundario: Replay intro.

## Contenido y marca
- Nombre y descripción: ver arriba.
- Tono: cinematográfico, editorial y sobrio; divulgativo sin ser enciclopédico.
- Logo/identidad: no existe; la identidad es tipográfica (ver [DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md)).
- Colores/tipografía: paletas por era definidas en el brief maestro; tipografías Anybody + Newsreader (OFL).
- Imágenes y derechos: archivo con licencia libre verificada (ver [ASSET_SOURCES.md](docs/ASSET_SOURCES.md)). Video del timelapse generado con IA por el propietario.
- Datos de contacto/redes del autor: Por definir (solo si el propietario los proporciona).

## Requisitos funcionales
| ID | Requisito | Prioridad | Criterio de aceptación |
|---|---|---|---|
| RF-01 | Intro automática en la primera visita de la sesión | Must | Se reproduce al entrar; no se repite al recargar en la misma sesión |
| RF-02 | Skip intro accesible | Must | Botón visible desde el primer segundo + `Esc`; lleva al hero |
| RF-03 | Replay intro desde el menú | Must | Reproduce la secuencia completa y restaura la landing sin triggers duplicados |
| RF-04 | Control de sonido | Must | Arranca sin sonido; SOUND ON/OFF funcional y accesible (`aria-pressed`) |
| RF-05 | Fallbacks de la intro | Must | Sin WebGL, sin video o con error se llega al hero en ≤ 25 s, sin bloqueo |
| RF-06 | Seis capítulos con contenido verificado | Must | Cada hito con fuente en HISTORY_RESEARCH |
| RF-07 | Transición cromática por era | Must | Cambio gradual vinculado al scroll, sin cortes |
| RF-08 | Navegación y timeline sincronizadas | Must | Estado activo correcto con scroll, saltos y teclado |
| RF-09 | Selector EN/ES | Must | Todo el texto de interfaz y contenido traducido; `<html lang>` actualizado |
| RF-10 | Créditos de recursos | Must | Cada recurso con autor, licencia y enlace |
| RF-11 | Movimiento reducido | Must | Experiencia estática que conserva la narrativa |

## Requisitos no funcionales
- Responsive: escritorio (experiencia completa), tablet (complejidad reducida) y móvil (vertical, legible, sin pins horizontales).
- Accesibilidad: objetivo WCAG 2.2 AA; teclado, foco visible, contraste (verificado por paleta), alt, `prefers-reduced-motion`.
- SEO/indexación: indexable; metadatos y Open Graph; `hreflang` EN/ES a evaluar en Phase 5.
- Rendimiento: LCP < 2.5 s, CLS < 0.05, INP < 200 ms; JS inicial < 200 kB gzip sin three; video ≤ 5 MB.
- Seguridad/privacidad: sitio estático, sin cookies ni datos personales; CSP básica.
- Navegadores objetivo: últimas 2 versiones de Chrome, Edge, Firefox y Safari (macOS/iOS); Chrome Android.

## Integraciones
- Formulario / email: N/A.
- CRM / API: N/A.
- Analítica: N/A (no se añade sin aprobación ni consentimiento).
- CMS: N/A (contenido en `src/data/`).
- Base de datos: N/A.
- Otros: hosting en Vercel (Phase 6, con autorización).

## Entregables y aceptación
- [ ] Páginas y funcionalidades acordadas completadas.
- [ ] Contenido histórico verificado y textos EN/ES aprobados.
- [ ] Pruebas y checklists completados.
- [ ] Build y deploy aprobados por el propietario.

## Preguntas abiertas
- [ ] Fecha objetivo de entrega del video del timelapse (propietario).
- [ ] ¿Enlace de vuelta al portfolio del autor y datos de contacto en el cierre? (propietario, antes de Phase 3).
- [ ] Nombre del repositorio en GitHub y visibilidad (pública/privada) (propietario, antes del primer push).
- [ ] ¿Dominio propio o subdominio de Vercel? (propietario, Phase 6).
