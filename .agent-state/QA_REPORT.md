# QA_REPORT.md

> Resultado de una auditoría independiente. QA no modifica código: registra hallazgos y los entrega a Developer. No dupliques aquí el estado general del proyecto (eso va en `CURRENT_TASK.md`).

## Funcionalidad auditada

Phase 5 — rendimiento, accesibilidad y compatibilidad de la build de producción (`vite preview`).

## Requisitos evaluados

| ID | Requisito | Estado |
|---|---|---|
| RNF-LCP | LCP < 2,5 s (hero, intro ya vista) | verificado: 1,6–1,7 s con CPU 4× y red 4G (Chromium) |
| RNF-CLS | CLS < 0,05 | verificado: 0,000 |
| RNF-JS | JS inicial < 200 kB gzip sin three.js | verificado: 144,6 kB; three.js no se descarga |
| RNF-INP | INP < 200 ms | verificado en el cambio de idioma: 16–24 ms (CPU 4×) |
| RNF-A11Y | WCAG 2.2 A/AA (axe) | verificado: 0 violaciones en ES y EN y en el diálogo de la intro |
| RNF-RM | Movimiento reducido | verificado por emulación: sin intro automática, sin pins, versiones estáticas |
| RNF-COMPAT | Chrome, Firefox, Safari, móvil | verificado en Chromium, Firefox, WebKit, Pixel 7 e iPhone 15 (emulados) |

## Pruebas ejecutadas

| Comando / verificación | Resultado | Notas |
|---|---|---|
| `pnpm run test:e2e` | OK | 5 perfiles + proyecto `solo` (métricas e intro completa con GPU) |
| `pnpm run typecheck` / `lint` / `build` | OK | |
| Lector de pantalla NVDA | no ejecutado | requiere prueba manual |
| Dispositivo móvil físico | no ejecutado | solo emulación |

## Hallazgos

| Severidad | Hallazgo | Archivo / ubicación | Estado |
|---|---|---|---|
| ALTO | Imágenes de archivo con alto 0 hasta cargar: CLS, saltos del menú desviados ~1 300 px y pins mal calculados | `src/components/ArchivePicture.tsx` | corregido |
| MEDIO | Nombre accesible del botón de idioma sin el texto visible (WCAG 2.5.3) | `src/features/navigation/NavBar.tsx` | corregido |
| MEDIO | LCP 3,9 s (CPU 4× + 4G): fuentes descubiertas tarde y ScrollTriggers creados antes del primer pintado | `vite.config.ts`, `src/app/Experience.tsx` | corregido (1,6 s) |
| MEDIO | Cambio de idioma bloqueaba ~2 s con CPU 4× | `src/i18n/LocaleProvider.tsx` | corregido (16 ms) |
| BAJO | Picos de ~13 ms por paso de scroll en las transiciones de era (variables en `:root` recalculan estilos de toda la página) | `src/animation/eraTransitions.ts` | aceptado; revisar en dispositivo real en Phase 6 |
| BAJO | La intro completa bloquea el WebGL por software (SwiftShader) en headless; con GPU termina en ~18 s | entorno de pruebas | aceptado (pruebas con GPU) |

## Estado de aprobación

APROBADO CON OBSERVACIONES (NVDA y móvil físico pendientes).

## Firma

- Fecha: 2026-12-17
- Auditado por: `QA` — Claude Opus 5.5

---

## Phase 6 — QA final (2026-12-17)

| Comprobación | Resultado |
|---|---|
| `pnpm test:e2e` (5 perfiles + `solo`), lint, typecheck, build | OK |
| CSP de producción en la vista previa: intro 3D, página completa y 404 | 0 violaciones en los 5 perfiles |
| Enlaces externos (86) | 86 × HTTP 200 |
| `pnpm audit` | Sin vulnerabilidades conocidas |
| Secretos en el repositorio y en `dist/` | Ninguno |
| Historial Git | 22 commits del propietario; sin trailers de coautoría |
| Contenido de prueba visible | **Marcador del timelapse en la intro** (pendiente del video del propietario) |

Estado: APROBADO CON OBSERVACIONES (video pendiente; NVDA y móvil físico sin probar).

### Producción (2026-12-17) — https://the-evolution-landing.vercel.app

CSP, HSTS, nosniff, Referrer-Policy y Permissions-Policy presentes; `/no-existe` → 404 propia; robots.txt, sitemap.xml, canonical y `og:*` con el dominio de producción; caché inmutable en `/assets/*` y de 7 días en `/media/*`; intro completa con el timelapse (WebM) sin violaciones de CSP ni recursos con error.
