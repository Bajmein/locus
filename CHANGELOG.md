# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- episteme al día con su ecosistema 0.43: una CLI base (`Bajmein/episteme-cli`, antes `Bajmein/episteme`) más
  componentes opcionales (memoria, documentación, mensajes y agentic). Cambian la metadescripción, el tagline, la
  ficha, la tarjeta, la portada («Ahora»), el CV, `llms.txt`, el diagrama, «La solución», «Cómo funciona», la sexta
  capacidad, «Instalación» (`uv tool install git+https://github.com/Bajmein/episteme-cli@v0.43.2`, `episteme init`,
  `episteme add memory`, con el aviso de que los repositorios de los componentes siguen privados y la versión
  autónoma `episteme-memory==0.42.0` en PyPI) y «Estado del proyecto» (v0.43). Ya no se dice «código abierto» de lo
  privado: solo la CLI es pública. fabrik aparece como «hoy episteme-agentic» en la línea de tiempo, el CV y pulse.
- Enlaces a `measure_semantic.py` y a `docs/desarrollo.md#resultado-15-11-2026` fijados al tag `v0.42.0` de
  `Bajmein/episteme-cli`, porque en `main` ya no existen. Las pruebas de la página de episteme piden el nuevo comando
  de instalación y el aviso de repositorios privados, y el `codeRepository` de `episteme-cli`.
- Cifras al 22 de diciembre de 2026: episteme con 526 commits y 311 pull requests (124 del repositorio anterior y 187
  del público; sin los repositorios de los componentes); 868 commits y 407 pull requests entre las tres herramientas.
  Las de fabrik (72 y 46) siguen siendo del 27 de noviembre: su repositorio pasó a llamarse episteme-agentic con un
  historial nuevo y no se pueden recontar. PDF del CV regenerado.
- (anterior) episteme al día con su v0.23.0: la comparten Claude Code, Gemini (con agy) y GitHub Copilot CLI. Cambian la
  metadescripción, el tagline, la tarjeta, el texto del riel, «La solución», las capacidades (cada memoria anota qué
  agente la guardó, las normas antes de editar son de Claude Code y cada plan aprobado queda copiado) e «Instalación»,
  que suma `/episteme:copilot`. La versión pasa a v0.23 en la página, la portada («Ahora») y el CV. La prueba de la
  página exige `/episteme:copilot` y ya no veta «Copilot» (sí «Codex»).

### Fixed

- Fragmento en los buscadores: el logo y la caja de detección llevan `data-nosnippet`, para que el resultado no empiece con «bc_ Benjamín Criado, inicio» ni «persona 0,99».
- Favicon en `/favicon.ico` (16, 32 y 48 px) y `apple-touch-icon.png`, para que Google y Brave muestren el logo
  en los resultados.
- Portada: sin scroll horizontal en escritorio. El punto que recorre el riel de «Cómo trabajo con agentes de IA»
  avanzaba con `translateX(100%)` sobre una caja del ancho del riel, que al terminar quedaba fuera de la página y la
  ensanchaba (de 1835 a 2711 px en una ventana de 1850). Ahora es una caja de ancho 0 que avanza con `left`.
- Portada: sin el espacio sobrante sobre «Conversemos» ni saltos al hacer scroll. Se quita la carga diferida
  (`content-visibility: auto` con `contain-intrinsic-size: 36rem`) de Trayectoria y Contacto, que reservaba una altura
  distinta de la real.

## [0.4.0] - 2026-11-24

### Added

- Autoría como Kenno (Bajmein en GitHub): el pie de todas las páginas firma «© 2026 Kenno» y enlaza «GitHub · Bajmein», el nodo `Person` del JSON-LD se llama Kenno (con `alternateName` Bajmein y `description`) y `llms.txt` lo declara como autor; el hero y el CV siguen con el nombre real; `/cv/` se declara como `ProfilePage` de la persona. Con sus pruebas, y las de la página de episteme (gráfico, instalación y afirmaciones vetadas).
- Página de episteme: secciones «Búsqueda por palabras, no por embeddings», con el gráfico de barras de la medición del 15-11-2026 (`EmbeddingsChart.astro`, tabla semántica), «Instalación» y «Por qué lo construí».
- Páginas de proyecto: banda superior de tres indicadores clave verificables (`.metrics.glass`), enlace directo al repositorio vitrina en la ficha lateral `.meta` y matriz visual «Límite → Capa» en `Vigilia Edge`.
- Página de episteme: selector por pestañas («Evolución» / «Vista fija») e indicador interactivo de reproducción/pausa dentro de un único marco `.graph.glass`.
- Cabecera: resaltado dinámico de la sección visible al recorrer la portada (`IntersectionObserver` con `aria-current="location"`).
- Íconos lineales Phosphor (`terminal`, `code`, `flow`) en `src/assets/icons/` para las tarjetas de `#areas`.
- Página de episteme: su repositorio de código abierto (`Bajmein/episteme`, licencia MIT) en la ficha, con el ícono de GitHub, y como `codeRepository` en el JSON-LD; también en `llms.txt`, en el CV y en su test. Los textos que decían que su código era privado se corrigen.
- Página de episteme: sección «El vault en uso» con la historia del vault acelerada en la vista de grafo de Obsidian (video H.264 de 20 s y 2,6 MB, póster WebP, sin autoplay con movimiento reducido), con su test.
- Página de pulse (`/pulse/`), el motor de estados en Python que sucedió a Forge, con diagrama de sus ocho fases, ícono y tono propios, y enlace a su vitrina `pulse-showcase`.
- Test de privacidad que impide publicar procesos internos de la empresa.
- Portada: secciones «Qué hago» (tres fortalezas) y «A cargo del área de TI» (el trabajo actual, sin nombrar la empresa), con su test.
- Caja de detección en el título de cada página de proyecto (con la clase de su grupo y un rótulo encima) y, sin detección, en la 404.
- Contacto: «Conversemos» cierra con el cursor del logo y entra con un barrido ligado al scroll.
- Tests de los antetítulos de la portada y de la caja de detección en portada, proyectos y 404.
- Páginas de proyecto: tarjeta «Siguiente proyecto» al final, en orden cíclico y con el tono e ícono del proyecto siguiente.
- Contacto: botón «Copiar correo» (solo con JavaScript y portapapeles disponibles, con aviso accesible) y enlace para descargar el CV en PDF.
- Tests del enlace al proyecto siguiente, la sección activa y el logo de la cabecera, el método de `#agentes`, el contacto y los títulos en español.

### Changed

- El PDF del CV se regenera con las tres herramientas y sus totales; `DESIGN.md` documenta el gráfico de barras y el pie con los alias.
- episteme se presenta como una memoria de proyecto curada que comparten Claude Code y Gemini: metadescripción, tagline, tarjeta, indicador de búsqueda, texto del riel, «El problema», «La solución», seis capacidades y README.
- Portada y sistema visual: tira «Ahora» equilibrada en dos columnas con divisor; disponibilidad en pastillas `.facts`, métricas destacadas en el hero y pasos de la consola numerados en una sola línea en móvil; `#areas` transformada en tres tarjetas `.glass` con ícono, índice y chips de evidencia; tarjetas de proyecto con resplandor tonal en reposo, pie en una sola fila e insignia + vista previa del grafo en `episteme`; contacto dividido en dos tarjetas por audiencia.
- Activos de marca (`public/og.png`, `tools/og.html` y `public/favicon.svg`) rediseñados bajo la dirección «Vigilia nocturna» (`#0c1220`, Archivo Variable, grilla de sensor y caja `persona 0,99`).
- Páginas de proyecto: etiquetas técnicas propias en `.bbox` (`mcp · memoria local`, `fsm · 8 fases`, `gpu · tiempo real`, `edge · < 80 ms`) para no repetir el antetítulo del grupo, e inicio unificado en `Vigilia Reforged` y `Vigilia Edge` sin párrafos duplicados.
- Redacción y CV: textos del hero y «Ahora» sin repeticiones, hilo causal explícito entre Forge, pulse, fabrik y episteme en `#agentes` y «Pruebas» en la consola del hero.
- Redacción de todo el sitio en registro profesional, con tuteo: sin giros coloquiales, anglicismos evitables ni frases de folleto; «ingeniero informático» en minúscula, rangos de fecha con semirraya y «actualidad», y las capacidades de episteme nombradas como sustantivos.
- Vigilia Reforged, el proyecto de título, se fecha en 2025; su página cuenta que el desarrollo siguió con Forge después de la titulación (Forge es de 2026).
- Cifras del trabajo con agentes al 24 de noviembre de 2026: episteme en v0.21, con 390 commits y 176 pull requests (124 del repositorio anterior y 52 del público); 1036 commits y 310 pull requests entre las cuatro herramientas. Las cifras y la línea de tiempo de `#agentes` pasan a `src/data/trail.ts`, la fuente única de la portada, el CV, la página de episteme y su tarjeta.
- «pruebas» en lugar de «tests» en los textos del sitio y del CV, y «ingeniero informático» en minúscula también tras raya o dos puntos (título de la portada, `og:image:alt` y `llms.txt`).
- CV alineado con la portada: el perfil nombra las cuatro herramientas, cada proyecto lleva su período, suma Vigilia Edge, el stack separa visión por computador y la formación cita el proyecto de título. Las secciones con varias entradas pueden seguir en la página siguiente para que el PDF quede en dos páginas.
- Posicionamiento Python y agentes de IA en el hero, el título de la portada, la metadescripción, el JSON-LD (`knowsAbout`) y la imagen social, para dos audiencias: equipos que contratan y empresas con un proyecto. El hero suma la disponibilidad (trabajo remoto, inglés avanzado, autorización de trabajo en la UE) y la cifra del trabajo con agentes.
- «Qué hago» (`#areas`) pasa a «En qué puedo aportar»: agentes de IA con método, software en Python y automatización e integraciones, cada una con su evidencia enlazada. El menú sigue el orden de la página.
- Tarjetas de proyecto con una prueba breve y verificable; textos de las tarjetas centrados en lo que logra cada proyecto.
- `#agentes` se titula «Cómo trabajo con agentes de IA».
- Vigilia Edge cuenta su ingeniería (el problema del GIL y del hilo de Qt, las cuatro capas y el resultado de menos de dos cuadros de latencia) y pasa a v1.1.0; Vigilia suma sus decisiones técnicas y deja las frases sin respaldo. Ambas con datos de sus vitrinas.
- episteme suma el estado del proyecto con sus cifras; el pie de las páginas de proyecto invita a escribir por un proyecto parecido.
- Contacto con un texto para cada audiencia; la trayectoria fecha el cargo actual desde octubre de 2026.
- CV con el perfil nuevo, los proyectos en el orden de la portada y la certificación PCEP; PDF regenerado.
- «Ahora» pone a episteme como el foco del tiempo libre y deja a fabrik como la herramienta en uso; sale la tercera versión de Vigilia.
- pulse reemplaza a Forge en las tarjetas de la portada y en el CV; Forge queda en la línea de tiempo de `#agentes`, sin página propia. El período de pulse se corrige a mayo — julio de 2026.
- El trabajo actual se describe en términos generales, sin procesos internos ni datos comerciales de la empresa; la consola del hero vuelve al ciclo de un cambio.
- Perfil general de Encargado de TI en el hero, la metadescripción, el JSON-LD (`knowsAbout`) y el CV, con Python como lenguaje principal.
- `#agentes` pasa a rotularse «Especialidad» y sale del menú, que ahora dice «Qué hago»; los proyectos se presentan como personales.
- Tecnologías de la portada y del CV reagrupadas (Python, otros lenguajes, web, nube, datos, integraciones, IA aplicada y visión).
- PDF del CV regenerado; viñetas de proyectos más cortas para que siga en dos páginas.
- Rediseño «Vigilia nocturna» (azul noche, titular ancho en Archivo, caja de detección sobre el nombre, consola del ciclo de un cambio y tarjetas en mosaico con marca de agua), integrado con la voz técnica del diseño anterior.
- Tipografía: Archivo solo en display y títulos; vuelve Geist para el texto y la interfaz; rótulos en Geist Mono y en mayúsculas.
- Títulos de sección con antetítulo y una barra del acento que crece al entrar en pantalla; el de `#agentes` vuelve a «De la especificación a la memoria».
- Paneles glass translúcidos (consola, «Ahora», ficha de proyecto, diagramas, 404) con respaldo sólido, cabecera glass al 85 % y grilla fina en el hero.
- Tarjetas que aparecen al hacer scroll, se elevan al pasar el cursor y muestran «Ver proyecto →» con la flecha que avanza; marca de agua más chica y tenue.
- Páginas de proyecto: `h2` del cuerpo en el tipo de los titulares, con la barra del tono.
- CV en PDF regenerado con la nueva tipografía.
- Portada: la sección «Cómo decido» se integra en el método de `#agentes`, que pasa a seis ítems en tres columnas; las cifras de la línea de tiempo quedan alineadas al pie.
- Hero con jerarquía en dos párrafos (titular en el color del texto y bajada atenuada); tarjetas de proyecto con íconos más grandes, «Ver proyecto» en lugar de la flecha sola y más aire en las de agentes.
- Páginas de proyecto: la ficha lateral muestra el período en vez de repetir el stack.
- Contacto sin los enlaces a GitHub y LinkedIn, que ya están en el pie.
- README: proyectos con enlace a su página y a su vitrina, descripciones alineadas con el sitio, validación y CI/CD al día.

### Removed

- Forge sale del sitio: la línea de tiempo de `#agentes` queda con tres pasos (pulse, fabrik y episteme) y los totales del hero y del CV cuentan solo esas tres herramientas, desde mayo de 2026. pulse, Vigilia y el README dejan de citarlo.
- Sección «A cargo del área de TI» (`#ti`) de la portada: sus funciones pasan a la trayectoria.
- La práctica profesional sale de la portada; sigue en el CV.
- Página `/forge/` y su diagrama; Forge sigue en la línea de tiempo de `#agentes` y en la página de Vigilia.

### Fixed

- El comentario de `Diagram.astro` ya no se publica en el HTML (comentario de JSX en vez de HTML).
- Portada: la consola «Ciclo de un cambio» se alinea arriba con el antetítulo y el nombre; en escritorio, el relleno del riel de `#agentes` recorre la línea en 2,8 s al entrar en pantalla en lugar de completarse con unos pocos giros de rueda, y en móvil baja a la altura del centro de la pantalla.
- Revisión del rediseño: textos sin respaldo corregidos en el hero (cargo y herramientas propias), la introducción de «Proyectos» y los indicadores de episteme, Vigilia y Vigilia Edge (sin «trackers»); el problema de Vigilia Edge nombra los cuatro límites de su matriz, que pasa a ser una lista ordenada; los cuatro pasos de `#agentes` muestran su estado; el visor del grafo de episteme tiene HTML válido (cada pie en su `figure`), un botón de pausa nombrado por su texto visible y las dos vistas visibles sin JavaScript; los indicadores usan `dt` para la descripción y `dd` para la cifra; la insignia de episteme se alinea a la izquierda en móvil; la práctica profesional del CV queda sin la descripción que no tenía fuente (PDF regenerado en dos páginas), y se quita la regla `pre.flow` sin uso. Tests del visor y del estado de cada paso.
- Diagramas en su composición ancha en escritorio: la columna de prosa mide 46rem y ya no depende de la fuente.
- Móvil: el riel de `#agentes` sin huecos y con su relleno vertical, la caja de detección dentro del margen lateral y «fabrik + episteme» en una sola línea en la consola.
- Marca de agua de las tarjetas fuera del texto y más tenue al pasar el cursor.
- Cabecera: enlaces con 44 px de alto como objetivo táctil, «Proyectos» marcado como sección activa en las páginas de proyecto y logo con nombre accesible que incluye su texto visible.
- Títulos de las páginas de proyecto con mayúsculas en español («El problema», «La solución», «El ciclo de vida», «Estado del proyecto», «Stack técnico»).

## [0.3.0] - 2026-11-16

### Added

- Sección «Trabajo con agentes» (`/#agentes`) en la portada: línea de tiempo Forge, pulse, fabrik y episteme con sus cifras de GitHub, y cuatro principios de método.
- Íconos SVG en línea por proyecto (`ProjectIcon.astro`), animados por partes al pasar el cursor por la tarjeta y siempre en la página del proyecto; estáticos con `prefers-reduced-motion`.
- Tono por proyecto (`--tone-forge`, `--tone-episteme`, `--tone-vigilia`, `--tone-vigilia-edge`): reemplaza al acento en la tarjeta y en la página de cada proyecto.
- Carga diferida de las secciones bajo el pliegue con `content-visibility: auto`.
- Íconos de línea (Phosphor Icons) para correo, GitHub y LinkedIn en el contacto y el pie, como SVG en `src/assets/icons/` que heredan el color del enlace.
- `llms.txt` generado en el build desde los mismos datos que el SEO de cada página (`src/pages/llms.txt.ts`).
- Precarga de la fuente del titular (Geist, subconjunto latino).
- JSON-LD con `@graph`: `Person`, `WebSite` y `SoftwareSourceCode` en las páginas de proyecto.
- Tests de metadescripciones (50 a 160 caracteres), canonical, `noindex` de la 404, imagen social, JSON-LD, `llms.txt`, piso de 12 px en la tipografía, orden y tono de las tarjetas, línea de tiempo de agentes y tono por página; la prueba de privacidad cubre más cadenas prohibidas.

### Changed

- Foco en el trabajo con agentes de IA: proyectos ordenados con los de agentes primero (episteme, Forge, Vigilia, Vigilia Edge), con tarjetas más altas y los campos `group` y `period` en `src/data/projects.ts`.
- Hero, navegación («Agentes» reemplaza a «Experiencia» para que la cabecera quepa en 360 px) y metadescripción del sitio actualizados; títulos de sección con antetítulo y barra de acento animada con el scroll; transición entre páginas más suave.
- Versión de episteme actualizada a v0.13.
- Fondo con resplandor tenue del acento y grilla fina; paneles translúcidos («glass») en cabecera, contacto, diagramas y página 404.
- Portada: el hero pasa a dos columnas con el panel «Ahora» a la derecha; se quita la numeración de las secciones.
- Proyectos en tarjetas con el stack en etiquetas y un foco de luz que sigue al cursor.
- Experiencia con riel vertical en la línea de tiempo.
- Páginas de proyecto: estado y stack pasan a una ficha lateral fija.
- Transiciones nativas entre páginas, animaciones de entrada al hacer scroll y línea de progreso de lectura en la cabecera; todo se desactiva con `prefers-reduced-motion`.
- Diagramas de Vigilia, Forge y episteme redibujados como SVG en línea, con un punto que recorre el flujo principal. Cada uno trae una composición ancha y otra vertical para móvil, elegida con una container query, con texto de 12 px reales como mínimo y sin desplazamiento horizontal.
- Imagen social con el contenido en una columna cuadrada centrada, legible en el recorte 1:1 de las miniaturas.
- La página 404 lleva `noindex, follow` y no declara canonical ni `og:url`.
- Metadescripciones del sitio y de Forge acortadas a 160 caracteres o menos; los datos de los proyectos pasan a `src/data/projects.ts`.
- Acciones de GitHub en Node 24: `actions/checkout` v7, `actions/setup-node` v7, `actions/upload-pages-artifact` v5 y `actions/deploy-pages` v5. TypeScript se queda en 6, porque `@astrojs/check` aún no acepta la 7.

### Fixed

- Correo de contacto de la portada más chico: pesaba más que el título de su sección.
- Etiquetas de stack de las tarjetas de proyecto a 12 px.

### Removed

- Mermaid y su JavaScript en el cliente.

## [0.2.0] - 2026-11-16

### Changed

- Migración de MkDocs Material a Astro: sitio estático de diseño propio, oscuro y técnico, con fuentes Geist autoalojadas.
- Rediseño completo de la portada: presentación, «Ahora», proyectos, experiencia, enfoque, tecnologías y contacto.
- El CV pasa de un `iframe` con PDF a una página HTML (`/cv/`); el PDF se genera desde ella y conserva su URL.
- Contenido al día: cargo actual, estado de Vigilia como versión de titulación y de Forge como ciclo cerrado.
- Diagramas Mermaid con los colores del sitio, cargados solo en las páginas que los usan.
- CI con `astro check`, build y tests de `node:test`; despliegue a GitHub Pages desde `dist/`.
- Normalización de identidad y sincronización de arquitectura del pipeline Vigilia Reforged (content, 011-vigilia-reforged-arch-sync).
- Sincronización de la documentación pública de Vigilia Edge con la arquitectura real de cuatro capas (content, 012-vigilia-edge-arch-sync).
- Reescritura de la página de Forge y README de showcase para establecer arquitectura industrial SDD y postura zero-trust (forge, 013-forge-industrial-narrative).
- Refactored `README.md` for public portfolio visibility, removing internal architecture details and agentic-specific terminology.

### Added

- Página de episteme (`/episteme/`).
- SEO: `canonical`, Open Graph y Twitter card con imagen social, JSON-LD `Person`, `sitemap-index.xml` y `robots.txt`.
- Página 404 propia y Dependabot para npm y GitHub Actions.

### Removed

- MkDocs, Python, pytest y `uv.lock`.
- Teléfono y correo sin buzón (`vigilia-security.tech`) del sitio y del CV.

## [0.1.2] - 2026-04-07

### Added

- Configured MkDocs Material theme identity (Dark Mode), advanced navigation UX, technical SEO metadata, and social profile integrations (web-infrastructure, 002-portafolio-identidad-ux).

## [0.1.1] - 2026-04-07

### Added

- Scaffolded MkDocs static site generator with Material theme, declarative navigation tree, and initial placeholders for "Vigilia", "Forge", and "Laboratorio" sections (web-infrastructure, 001).
- Added `.gitignore` rules to exclude internal Locus/Forge architecture from the public repository.
