# HANDOFF.md

## Objetivo de la transferencia

Permitir que cualquier sesión publique el proyecto (GitHub + Vercel) o continúe su mantenimiento.

## Estado real del proyecto

Phases 0–5 aprobadas; Phase 6 (QA final) completada en `develop`, pendiente de aprobación. **Sin remoto Git y sin despliegue**: ambos requieren autorización explícita del propietario. `main` solo tiene el commit inicial.

## Cambios realizados

- Phases 1–3: base, intro cinematográfica (Three.js, audio sintetizado), contenido editorial (68 hitos EN/ES, 6 imágenes PD/CC0).
- Phase 4: momento orquestado por capítulo (ver `docs/ANIMATION_PLAN.md` §7).
- Phase 5: Playwright (5 perfiles + `solo`), rendimiento (LCP 1,6–1,8 s con CPU 4× + 4G), accesibilidad (axe sin violaciones).
- Corrección posterior: raíl sincronizado por tramos y animaciones que terminan con el elemento centrado.
- Phase 6: metadatos Open Graph/Twitter, imagen para compartir, `robots.txt`/`sitemap.xml` generados en build (`SITE_URL` o dominio de Vercel), 404 propia, `vercel.json` (CSP, HSTS, caché), CI de GitHub, README de despliegue.

## Decisiones técnicas

Ver `CONTEXT.md` → «Decisiones técnicas».

## Problemas conocidos

- **El video del timelapse no está**: la intro muestra el marcador «El video definitivo aún no está en el proyecto». Visible en producción si se despliega así.
- Sin prueba con lector de pantalla real (NVDA) ni en móvil físico.
- Picos de ~13 ms por paso de scroll en transiciones de era (variables en `:root`); revisar en dispositivo real.
- La intro completa bloquea el WebGL por software (SwiftShader) en headless; las pruebas usan GPU.
- Vercel usará la versión de pnpm compatible con `lockfileVersion: '9.0'`; verificar la primera build.

## Pruebas ejecutadas y resultados

Ver `.agent-state/QA_REPORT.md`. `pnpm test:e2e`, lint, typecheck y build en verde; 86/86 enlaces externos responden 200; `pnpm audit` sin vulnerabilidades; sin secretos en el repo ni en `dist/`.

## Próxima acción

Con autorización: crear el repositorio en GitHub (cuenta del propietario), hacer push de `main` y `develop`, crear el proyecto en Vercel, desplegar y verificar en producción (cabeceras, 404, OG, robots/sitemap, intro).

## Restricciones

Ver `AGENTS.md`: commits y ramas en español, sin atribución a IA, push y deploy solo con autorización.
