/**
 * Trabajo con agentes de IA: las tres herramientas de la línea de tiempo de `#agentes`, con sus cifras de GitHub
 * (commits y pull requests fusionados). Fuente única para la portada, el CV, la página de episteme y su tarjeta: al
 * actualizar las cifras, cambia `figuresDate` y los números de aquí.
 */
export interface TrailStep {
  /** Slug de la página del proyecto, si la tiene (tono e ícono) */
  slug?: string;
  name: string;
  period: string;
  text: string;
  commits: number;
  prs: number;
  href?: string;
  /** Estado breve cuando el hito no enlaza a página propia */
  note?: string;
}

/** Fecha de las cifras, tal como se cita en el sitio */
export const figuresDate = '22 de diciembre de 2026';

/**
 * Las cifras de fabrik son del 27 de noviembre: el repositorio pasó a llamarse episteme-agentic con un historial
 * nuevo (8 commits al 22 de diciembre) y su recuento anterior ya no se puede reproducir.
 */
export const fabrikFiguresDate = '27 de noviembre de 2026';

/**
 * episteme abrió su código en un repositorio nuevo (hoy `Bajmein/episteme-cli`): sus PR suman los del repositorio
 * anterior (privado, `episteme-archive`) y los fusionados del público; sus commits son los de la rama principal del
 * público, que conserva la historia. No cuenta los repositorios de los componentes, creados el 16 de diciembre.
 */
export const epistemePrs = { before: 124, public: 187 };

export const trail: TrailStep[] = [
  {
    slug: 'pulse',
    name: 'pulse',
    period: 'Mayo – julio de 2026',
    text: 'Punto de partida: un motor MCP con compuertas estrictas entre ocho fases y revisión automática, para que ningún agente pudiera saltarse un paso.',
    commits: 270,
    prs: 50,
    href: '/pulse/',
    note: 'Ciclo cerrado',
  },
  {
    name: 'fabrik',
    period: 'Octubre de 2026 – actualidad',
    text: 'Destiló esa disciplina sin servidor intermedio: cinco subagentes acotados y hooks en Claude Code que bloquean ediciones sin especificación. Hoy se llama episteme-agentic y es un componente de episteme.',
    commits: 72,
    prs: 46,
    note: 'En uso diario',
  },
  {
    slug: 'episteme',
    name: 'episteme',
    period: 'Octubre de 2026 – actualidad',
    text: 'Resolvió lo que seguía faltando entre cambios: una memoria curada, con normas por archivo, que comparten Claude Code, Gemini y Copilot CLI desde notas Markdown locales. Hoy es una CLI base con componentes opcionales.',
    commits: 526,
    prs: epistemePrs.before + epistemePrs.public,
    href: '/episteme/',
    note: 'En uso diario',
  },
];

export const totalCommits = trail.reduce((n, t) => n + t.commits, 0);
export const totalPrs = trail.reduce((n, t) => n + t.prs, 0);

export function getStep(name: string): TrailStep {
  const step = trail.find((t) => t.name === name);
  if (!step) throw new Error(`Paso de la línea de tiempo desconocido: ${name}`);
  return step;
}
