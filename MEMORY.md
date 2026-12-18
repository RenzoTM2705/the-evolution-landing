# MEMORY.md

> Conserva solo información estable que evite repetir contexto. No es un diario ni un changelog.

## Decisiones cerradas
- Intro: habitación en Three.js + timelapse en video (`VideoTexture` → pantalla completa) — aprobado el 2026-12-16.
- Video del timelapse: lo genera el propietario con IA a partir de `docs/INTRO_STORYBOARD.md`; hasta entonces, placeholder identificado.
- Web bilingüe EN/ES; documentación en español.
- Plantillas copiadas: set operativo sin `.opencode/` ni checklists de backend/seguridad.
- Despliegue previsto: Vercel.
- Audio: recursos CC0/CC BY verificados (o síntesis Web Audio para la estática).
- Diseño y tipografía guiados por la skill `frontend-design` (Anthropic).

## Restricciones vigentes
- Trabajo por fases con aprobación explícita entre fases.
- Sin push, deploy ni publicación sin autorización.
- Sin `Co-Authored-By` ni atribución a asistentes de IA en commits o PRs.
- Ningún dato histórico sin fuente; ningún recurso sin licencia registrada.
- Gestor de paquetes: pnpm.

## Errores resueltos relevantes
- ScrollTrigger recalcula en orden de creación: un disparador creado antes que un pin situado encima ignora su altura (hasta 10 600 px de desfase). Siempre `ScrollTrigger.sort()` antes de `refresh()` y recalcular al cambiar la altura de la página (fuentes, idioma).
- Títulos y años que cambian de ejes al hacer scroll alteran su altura y empujan el contenido: reservar su caja con copias invisibles en los ejes inicial y final.
- Raíl y capítulo activo: usar un listener de scroll (en el siguiente fotograma), no un rango de ScrollTrigger medido antes de que existan los pins.
- Imágenes con `w-auto` + `width/height`: alto 0 hasta cargar. Usar `aspect-ratio` explícito.
- Un `vite preview` que quede abierto en el puerto 4183 hace que Playwright pruebe una build antigua: `reuseExistingServer: false`.
- Britannica devuelve 403 a peticiones automáticas: usar CHM, MacTutor, Nobel, arXiv o comunicados oficiales como fuente verificable.
- El servidor de desarrollo de Vite responde con index.html (200) a archivos públicos inexistentes: para detectar si existe el video se comprueba el content-type `video/*`.
- Wikimedia Commons contiene imágenes generadas por IA etiquetadas como históricas (p. ej. «Jack Kilby First Integrated Circuit 1958.jpg»): revisar el autor en los metadatos antes de usar una imagen.

## Preferencias de colaboración
- Idioma: nunca mezclar inglés y español en la página; todo sigue el selector EN/ES (marca, capítulos y nombres de instituciones incluidos).
- Imágenes: solo dominio público o CC0 (decisión del propietario, Phase 3).
- Respuestas en español. Desde Phase 1, ramas y commits en español (con prefijos convencionales).
- Preferir cambios pequeños y explicaciones claras.
- Antes de decisiones irreversibles o fuera del alcance, pedir confirmación.

## Estado actual
- Fase: Phase 6 QA completada; GitHub y Vercel pendientes de autorización (Phases 0–5 aprobadas).
- Hecho: base React/Vite/TS, Tailwind v4 con tokens por era, fuentes, i18n EN/ES, GSAP + Lenis, menú, timeline, hero y esqueleto de los 6 capítulos con transición cromática.
- Hecho en Phase 2: intro cinematográfica (preloader, habitación Three.js con TV CC0, estática por shader, cámara, marcador del timelapse, empalme con el hero), audio sintetizado, Skip/Esc, Replay, sessionStorage, fallback 2D, watchdog.
- Hecho en Phase 3: 68 hitos EN/ES verificados, 14 piezas destacadas, 6 imágenes PD/CC0 (AVIF/WebP), créditos en el cierre.
- Hecho en Phase 4: un momento orquestado por capítulo (cronología horizontal, ensamblaje de componentes, monitor CRT, red conectada, NeuralField WebGL, cierre con Replay), ejes tipográficos con scroll, revelado de imágenes y salida del hero. 44 ScrollTriggers en escritorio, estables tras Replay y cambio de idioma.
- Hecho en Phase 5: suite Playwright en 5 perfiles (`pnpm run test:e2e`), axe sin violaciones WCAG A/AA, LCP 1,6–1,7 s (CPU 4× + 4G), CLS 0, JS inicial 145 kB gzip, cambio de idioma 16 ms.
- Hecho en Phase 6: metadatos y OG, robots/sitemap en build, 404 propia, `vercel.json` con CSP/HSTS/caché (replicado en `vite preview`), CI de GitHub.
- Timelapse integrado: duración leída al precargar; el `<video>` precargado es el que se muestra; horizonte HTML que baja del 50 % al 78 %.
- `scrollbar-gutter: stable` en html: bloquear el scroll no cambia el ancho, así que desbloquearlo no exige `ScrollTrigger.refresh()` (bloqueaba ~140 ms con CPU 4×).
- Repositorio aprobado: `the-evolution-landing` (público, cuenta del propietario).
- Publicado: GitHub `RenzoTM2705/the-evolution-landing` y https://the-evolution-landing.vercel.app (push a `main` despliega). Pendiente externo: video del timelapse del propietario en `public/media/intro/timelapse-1080p.{webm,mp4}`.
- Bloqueos: ninguno.

## Mantenimiento
Eliminar notas obsoletas. Mover decisiones arquitectónicas vigentes a `CONTEXT.md`. El estado vivo está en `.agent-state/`.
