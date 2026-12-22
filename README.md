# Locus | Portafolio de Ingeniería

**Benjamín Criado (Bajmein)** — ingeniero informático: software en Python y agentes de IA, automatización e integraciones.

Código fuente de [benjamincriado.dev](https://benjamincriado.dev): qué hago, proyectos, trabajo con agentes de IA, experiencia y currículum.

## Qué hago

Python y agentes de IA al frente. La portada muestra tres áreas («En qué puedo aportar»: agentes de IA con método, software en Python, y automatización e integraciones), cada una con la evidencia pública que la respalda. El cargo actual, Encargado de TI en un grupo de empresas, va en la trayectoria como experiencia, sin nombrar la empresa.

## Especialidad: trabajo con agentes

Desde mayo de 2026 construyo las herramientas con que trabajo con agentes de código: pulse, fabrik (hoy episteme-agentic) y episteme. Cada una resolvió lo que la anterior dejaba abierto, del motor de fases con compuertas a la memoria compartida entre agentes. Las tres y el método están en [benjamincriado.dev/#agentes](https://benjamincriado.dev/#agentes).

## Proyectos

Agentes de IA primero y visión por computador después, en el mismo orden que la portada.

### [episteme](https://benjamincriado.dev/episteme/)
Una memoria de proyecto curada que comparten Claude Code, Gemini y Copilot CLI, servida por MCP desde notas Markdown locales. En uso diario desde octubre de 2026; CLI base de código abierto con licencia MIT en [Bajmein/episteme-cli](https://github.com/Bajmein/episteme-cli); los componentes, en repositorios privados.

### [pulse](https://benjamincriado.dev/pulse/)
Motor en Python que lleva cada cambio de software por ocho fases con compuertas verificables y lo expone a los agentes de IA por MCP (FastMCP, Pydantic v2, arquitectura hexagonal). Ciclo cerrado (mayo a julio de 2026). Vitrina: [pulse-showcase](https://github.com/Bajmein/pulse-showcase).

### [Vigilia Reforged](https://benjamincriado.dev/vigilia/)
Segunda generación de Vigilia (2025) y proyecto de título: monitoreo con análisis de video en tiempo real, arquitectura híbrida Python-Rust, decodificación NVDEC por hardware, zonas de seguridad configurables y alertas multicanal. Vitrina: [vigilia-reforged-showcase](https://github.com/Bajmein/vigilia-reforged-showcase).

### [Vigilia Edge](https://benjamincriado.dev/vigilia-edge/)
Primera generación de Vigilia (2025): vigilancia de escritorio con inferencia local (YOLO y TensorRT), núcleo en Rust e interfaz PySide6, sin nube. Vitrina: [vigilia-edge-showcase](https://github.com/Bajmein/vigilia-edge-showcase).

## Stack

- **Sitio**: Astro (estático), GitHub Pages
- **Diseño**: tema oscuro «Vigilia nocturna» ([DESIGN.md](DESIGN.md)), Archivo, Geist y Geist Mono, un tono por proyecto, íconos y animaciones en CSS nativo y diagramas SVG en línea, sin librerías en el cliente
- **Validación**: `astro check` y `node:test` sobre `dist/` (páginas, SEO, JSON-LD, sitemap, `llms.txt`, imagen social, piso de 12 px en la tipografía, diagramas, orden y tono de los proyectos, cabecera, contacto, caja de detección, privacidad y enlaces)
- **CI/CD**: GitHub Actions valida cada PR a `main` y despliega a GitHub Pages al fusionar; Dependabot semanal para npm y las acciones
- **Tooling**: Node 24, npm

## Desarrollo local

```bash
npm install
npm run dev        # http://localhost:4321
npm run check      # tipos
npm run build && npm test
```

Los cambios se registran en [CHANGELOG.md](CHANGELOG.md).

## Contacto

[kenno13@proton.me](mailto:kenno13@proton.me)
