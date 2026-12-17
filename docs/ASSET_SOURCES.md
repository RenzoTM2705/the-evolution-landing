# ASSET_SOURCES.md — Registro de recursos y licencias

> Fuente de verdad sobre **cada** recurso externo. Un recurso no se integra si no figura aquí con licencia verificada.
> Estado al cierre de Phase 0 (2026-12-16): **ningún recurso está descargado ni integrado en el proyecto.** Las rutas son las previstas.

## Leyenda de estado
- 🔎 **Candidato**: licencia leída en la página de origen (API de Wikimedia Commons / Poly Haven), pendiente de aprobación y descarga.
- 📥 **Integrado**: descargado, optimizado y referenciado en el código (ninguno todavía).
- 🧩 **Placeholder**: sustituto temporal identificado como tal en la interfaz.
- ⛔ **Descartado**: no usar (motivo indicado).

## Reglas de licencia
- **CC0 / dominio público**: uso libre; se acredita igualmente por buena práctica.
- **CC BY**: atribución obligatoria (autor, título, enlace a la fuente y a la licencia).
- **CC BY-SA**: atribución obligatoria. Si se publica un **archivo modificado** (recorte, viraje a sepia, cambio de color), ese archivo se distribuye bajo la misma licencia. Los filtros CSS aplicados en tiempo de ejecución no generan un archivo derivado, pero se acreditará «modificado» si se preprocesa.
- Marcas comerciales (logotipos de Apple, Microsoft, Meta, OpenAI, Google…): **no se usan**. Los productos se muestran mediante fotografía del objeto con licencia libre o tratamiento tipográfico.
- Las imágenes generadas por IA se marcan como tales y nunca se presentan como fotografía histórica.
- Todas las atribuciones se mostrarán en una sección «Credits / Créditos» accesible desde el cierre y en este archivo.

---

## 1. Video de la intro (timelapse)

| Recurso | Origen | Autor | Licencia | Ruta prevista | Estado |
|---|---|---|---|---|---|
| Timelapse de la evolución tecnológica (16:9) | Generado por el propietario del proyecto con IA a partir de [INTRO_STORYBOARD.md](INTRO_STORYBOARD.md) | Propietario del proyecto | Según términos de la herramienta de IA usada (**pendiente: registrar herramienta, plan y fecha**) | `public/media/intro/timelapse-720p.webm` (VP9, 2,5 MB) · `.mp4` (H.264, 3,5 MB); maestro: 1280×720, 24 fps, 10 s, entregado el 2026-12-17; audio eliminado | ✅ Integrado |
| Variante vertical (9:16) | Ídem | Ídem | Ídem | `public/media/intro/timelapse-portrait.webm` · `.mp4` | Opcional |
| Póster / último fotograma | Extraído del video final | Ídem | Ídem | `public/media/intro/timelapse-last-frame.avif` | Pendiente |

**Placeholder hasta la entrega**: pantalla de la TV con el ruido procedural (shader) y una tarjeta de texto «TIMELAPSE PLACEHOLDER — final video pending» claramente identificada. No se sustituye por una animación improvisada.

> Al registrar el video definitivo, comprobar que los términos de la herramienta de IA permiten uso comercial/portfolio y si exigen etiquetado de contenido generado.

## 2. 3D — habitación y televisión

| Recurso | URL | Autor | Licencia | Ruta prevista | Estado |
|---|---|---|---|---|---|
| Television 01 (TV CRT vintage, ~60 × 47 × 46 cm, 1 918 polígonos) | https://polyhaven.com/a/Television_01 | Gabriel Radić | CC0 ([Poly Haven License](https://polyhaven.com/license)) | `public/models/television_01/` (glTF 1k + texturas 1k, 0,53 MB; sin comprimir) | ✅ Integrado (Phase 2) |
| Television 02 | https://polyhaven.com/a/television_02 | Benny Weimer | CC0 | — | 🔎 Alternativa |
| Clay Plaster (textura de pared: color, normal GL, rugosidad, 1k) | https://polyhaven.com/a/clay_plaster | Amal Kumar | CC0 | `public/textures/wall/` (1,48 MB) | ✅ Integrado (Phase 2) |
| HDRI interior tenue (iluminación ambiente) | https://polyhaven.com/hdris | Varios | CC0 | — | ⛔ Descartado en Phase 2: la luz es una direccional tenue + la luz de la pantalla |

Nota de dirección: el brief pide una TV «instalada en la pared». Television 01 es un televisor de sobremesa; se montará sobre una **ménsula de pared** modelada con geometría primitiva (sin recurso externo). Si se prefiere un aparato montado de fábrica, se buscará alternativa CC0/CC BY en Sketchfab y se registrará aquí.

## 2b. Sonido de la intro (Phase 2)

Todos los sonidos de la intro (tono de habitación, zumbido y pitido del CRT, estática, clic de encendido y barrido al atravesar la pantalla) se **sintetizan en el navegador con Web Audio** (`src/audio/AudioController.ts`). No hay archivos de audio externos ni licencias de terceros. Se podrán sustituir por grabaciones CC0/CC BY en Phase 5 si se registran aquí.

## 3. Imágenes históricas (Wikimedia Commons)

Licencias leídas vía API de Commons (`extmetadata`) el 2026-12-16 y de nuevo el 2026-12-17 antes de descargar.

**Decisión del propietario (Phase 3): solo se integran imágenes de dominio público o CC0** (sin obligaciones de atribución ni «compartir igual»). Las CC BY / CC BY-SA quedan como 🔎 candidatas no integradas. Se excluye además la foto de Steve Jobs (derechos de imagen de una persona real).

Formato integrado: AVIF (calidad 45) + WebP (70) en 640 px y 1280 px o el ancho nativo si es menor, en `src/assets/chapters/<era>/<nombre>-<ancho>.<ext>`; metadatos y créditos en `src/data/images.ts`. Peso total: 1,6 MB (AVIF + WebP).

| Capítulo | Recurso | Autor | Licencia | Ruta prevista | Estado |
|---|---|---|---|---|---|
| 01 | [Tablilla YBC 7289](https://commons.wikimedia.org/wiki/File:YBC-7289-OBV-REV.jpg) | A. Urcia, Yale Peabody Museum | CC0 | `src/assets/chapters/origin/ybc7289-*.avif` (recortada: solo el anverso) | ✅ Integrado (Phase 3) |
| 01 | [Suanpan (ilustración)](https://commons.wikimedia.org/wiki/File:Suanpan-T.png) | Jccsvq | CC BY-SA 4.0 | `…/origin/suanpan.avif` | 🔎 (baja resolución: 50×222; buscar foto mejor) |
| 01 | [Mecanismo de Anticitera, fragmento 20](https://commons.wikimedia.org/wiki/File:Antikythera_Fragment_20_(Front).webp) | Logg Tandy | CC BY 4.0 | `…/origin/antikythera.avif` | 🔎 |
| 01 | [Huesos de Napier, c. 1700 (CHM)](https://commons.wikimedia.org/wiki/File:Napier%27s_Bones_circa_1700,_Computer_History_Museum.jpg) | The wub | CC BY-SA 4.0 | `…/origin/napier.avif` | 🔎 |
| 01 | [Pascalina, Arts et Métiers](https://commons.wikimedia.org/wiki/File:Arts_et_Metiers_Pascaline_dsc03869.jpg) | David Monniaux | CC BY-SA 3.0 | `…/origin/pascaline.avif` | 🔎 |
| 01 | [Stepped Reckoner (grabado)](https://commons.wikimedia.org/wiki/File:Leibniz_Stepped_Reckoner_drawing.png) | Hermann Julius Meyer | Dominio público | `…/origin/leibniz.avif` | ✅ Integrado (Phase 3) |
| 01 | [Telar de Jacquard con tarjetas](https://commons.wikimedia.org/wiki/File:A_Jacquard_loom_showing_information_punchcards,_National_Museum_of_Scotland.jpg) | Stephencdickson | CC BY-SA 4.0 | `…/origin/jacquard.avif` | 🔎 |
| 01 | [Difference Engine No. 1](https://commons.wikimedia.org/wiki/File:Charles_Babbage_Difference_Engine_No1.jpg) | Marcin Wichary | CC BY 2.0 | `…/origin/difference-engine.avif` | 🔎 |
| 01 | [Analytical Engine, modelo de prueba](https://commons.wikimedia.org/wiki/File:Analytical_engine_trial_model,_Charles_Babbage,_1834-1871_-_Science_Museum,_London_-_DSC05565.jpg) | Daderot | CC0 | `…/origin/analytical-engine.avif` | ✅ Integrado (Phase 3) |
| 01 | [Retrato de Ada Lovelace](https://commons.wikimedia.org/wiki/File:Ada_Lovelace_portrait.jpg) | Alfred Edward Chalon | Dominio público | `…/origin/lovelace.avif` | ✅ Integrado (Phase 3) |
| 02 | [Zuse Z3 (réplica)](https://commons.wikimedia.org/wiki/File:Z3_Deutsches_Museum.JPG) | Venusianer (de.wikipedia) | CC BY-SA 3.0 | `…/machines/z3.avif` | 🔎 |
| 02 | [Colossus, Bletchley Park](https://commons.wikimedia.org/wiki/File:Colossus_Computer,_Bletchley_Park_-_geograph.org.uk_-_1590865.jpg) | Ian Petticrew | CC BY-SA 2.0 | `…/machines/colossus.avif` | 🔎 (480×640) |
| 02 | [Harvard Mark I](https://commons.wikimedia.org/wiki/File:Aiken-IBM_Automatic_Sequence_Controlled_Calculator.jpg) | Capvideo | CC BY 4.0 | `…/machines/harvard-mark1.avif` | 🔎 |
| 02 | [ENIAC con dos programadoras](https://commons.wikimedia.org/wiki/File:Two_women_operating_ENIAC.gif) | U.S. Army | Dominio público | `…/machines/eniac.avif` | ✅ Integrado (Phase 3) |
| 02 | [Consola UNIVAC I (CHM)](https://commons.wikimedia.org/wiki/File:UNIVAC_I_console,_1951,_Computer_History_Museum.jpg) | The wub | CC BY-SA 4.0 | `…/machines/univac.avif` | 🔎 |
| 02 | [Réplica de circuito integrado](https://commons.wikimedia.org/wiki/File:Replica_IC.png) | Florian Schäffer | CC BY-SA 4.0 | `…/machines/ic.avif` | 🔎 |
| 02 | [Intel 4004 (Science Museum)](https://commons.wikimedia.org/wiki/File:Intel_4004_open.jpg) | Science Museum | CC BY 4.0 | `…/machines/intel-4004.avif` | 🔎 |
| 03 | [Primer ratón, 1964](https://commons.wikimedia.org/wiki/File:The_First_Mouse,_1964_-_prototype,_invented_by_Douglas_Engelbart_and_built_by_Bill_English_at_the_Stanford_Research_Institute_(SRI)_-_National_Museum_of_American_History_(2015-10-13_by_Kazuhisa_OTSUBO).jpg) | Kazuhisa Otsubo | CC BY 2.0 | `…/digital/first-mouse.avif` | 🔎 |
| 03 | [Altair 8800 y teletipo](https://commons.wikimedia.org/wiki/File:Altair_8800_and_Model_33_ASR_Teletype.jpg) | Tim Colegrove | CC BY-SA 4.0 | `…/digital/altair.avif` | 🔎 |
| 03 | [Apple II, Musée Bolo](https://commons.wikimedia.org/wiki/File:Apple_II_at_Mus%C3%A9e_Bolo.jpg) | Rama & Musée Bolo | CC BY-SA 2.0 fr | `…/digital/apple-ii.avif` | 🔎 |
| 03 | [Steve Jobs y el Macintosh, 1984](https://commons.wikimedia.org/wiki/File:Steve_Jobs_and_Macintosh_computer,_January_1984,_by_Bernard_Gotfryd_-_edited.jpg) | Bernard Gotfryd | Dominio público | — | ⛔ Excluida en Phase 3 (derechos de imagen de persona real) |
| 03 | [NeXTcube, primer servidor web](https://commons.wikimedia.org/wiki/File:NeXTcube_first_webserver.JPG) | Geni | CC BY-SA 4.0 | `…/digital/nextcube.avif` | 🔎 |
| 04 | [Motorola DynaTAC 8000X](https://commons.wikimedia.org/wiki/File:DynaTAC8000X.jpg) | Redrum0486 | CC BY-SA 3.0 | `…/connected/dynatac.avif` | 🔎 |
| 04 | [iPhone de primera generación](https://commons.wikimedia.org/wiki/File:IPhone_First_Generation_8GB_(3680480234).jpg) | Carl Berkeley | CC BY-SA 2.0 | `…/connected/iphone-2007.avif` | 🔎 |
| 04 | [Servidores de la Wikimedia Foundation](https://commons.wikimedia.org/wiki/File:Wikimedia_Foundation_Servers-8055_13.jpg) | Victorgrigas | CC BY-SA 3.0 | `…/connected/datacenter.avif` | 🔎 |
| 05 | [Mark I Perceptron (manual)](https://commons.wikimedia.org/wiki/File:Mark_I_Perceptron,_Figure_2_of_operator%27s_manual.png) | J. C. Hay, A. E. Murray | Dominio público | `…/intelligence/perceptron.avif` | ✅ Integrado (Phase 3) |
| 05 | [Deep Blue en museo](https://commons.wikimedia.org/wiki/File:Say_hello_to_Deep_Blue_(2586059148).jpg) | Erik Pitti | CC BY 2.0 | `…/intelligence/deep-blue.avif` | 🔎 |
| 02 | [«Jack Kilby First Integrated Circuit 1958.jpg»](https://commons.wikimedia.org/wiki/File:Jack_Kilby_First_Integrated_Circuit_1958.jpg) | Metadatos: «OpenAI ChatGPT» | — | — | ⛔ Generada por IA: no es fotografía histórica |

**Pendientes de búsqueda**: tabuladora de Hollerith, Atanasoff-Berry, Manchester Baby, EDSAC, réplica del transistor de 1947, IBM System/360, Xerox Alto, IBM PC 5150, Liber Abaci. Fuentes alternativas a consultar: Library of Congress, NASA Image Library (dominio público), Smithsonian Open Access (CC0), Science Museum Group Collection.

Formato final: AVIF + WebP de respaldo, `srcset` en 3 anchos (640 / 1280 / 1920), carga diferida fuera de la intro.

## 4. Audio

Freesound exige iniciar sesión para descargar; la selección final se hace en Phase 2, con filtro **CC0** (o CC BY con atribución). Se registra aquí el ID exacto del sonido, el autor y la licencia de cada uno.

| Uso | Búsqueda propuesta | Plataforma | Licencia objetivo | Ruta prevista | Estado |
|---|---|---|---|---|---|
| Estática de TV (bucle 4–6 s) | «tv static», «white noise crt» | [Freesound](https://freesound.org/help/faq/) | CC0 | `public/audio/tv-static.webm` (Opus) + `.mp3` | 🔎 Por seleccionar |
| Zumbido CRT / encendido | «crt hum», «tv power on» | Freesound | CC0 | `public/audio/crt-on.webm` | 🔎 |
| Ambiente de habitación (room tone) | «room tone night» | Freesound | CC0 | `public/audio/room-tone.webm` | 🔎 |
| Música ambiental (landing, bucle) | Ambient / drone, 60–120 s | Freesound / Pixabay Music | CC0 o licencia Pixabay (verificar texto vigente) | `public/audio/ambient-loop.webm` | 🔎 |

**Alternativa sin archivo**: la estática de TV puede sintetizarse con Web Audio (ruido blanco filtrado), lo que reduce el peso y elimina dependencias de licencia. Se decidirá en Phase 2.

## 5. Tipografías

| Familia | Uso | Origen | Autor | Licencia | Instalación prevista | Estado |
|---|---|---|---|---|---|---|
| Anybody (variable: wdth 50–150, wght 100–900) | Display / titulares cinéticos | [Google Fonts](https://fonts.google.com/specimen/Anybody) | Tyler Finck | SIL OFL 1.1 | `@fontsource-variable/anybody` 5.3.1 (autoalojada) | 🔎 Propuesta |
| Newsreader (variable: opsz 6–72, wght 200–800) | Texto editorial, fechas (cifras tabulares) | [Google Fonts](https://fonts.google.com/specimen/Newsreader) | Production Type | SIL OFL 1.1 | `@fontsource-variable/newsreader` 5.3.1 | 🔎 Propuesta |

Licencia OFL: https://openfontlicense.org/ — permite uso, incrustación y redistribución web.

## 6. Texturas y ruido procedurales (sin licencia externa)
- Grano de película, ruido analógico y líneas de escaneo: generados por shader/canvas en el proyecto.
- Partículas y visualizaciones de redes neuronales: código propio.

## 6. Recursos propios (Phase 6)

| Recurso | Ruta | Origen | Licencia |
|---|---|---|---|
| Imagen para compartir (1200×630) | `public/og-image.png` | Captura del hero propio (EN) generada con Playwright | Propia del proyecto |
| Favicon e icono táctil (180×180) | `public/favicon.svg`, `public/apple-touch-icon.png` | Diseño propio; el PNG se rasteriza del SVG con ImageMagick | Propia del proyecto |
| Página 404 | `public/404.html`, `public/404.js` | Propia, sin recursos externos | Propia del proyecto |
