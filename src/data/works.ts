export interface WorkItem {
  id: string;
  title: string;
  category: 'Cursos interactivos' | 'Herramientas' | 'Repositorios';
  year: string;
  summary: string;
  tags: string[];
  accent: 'blue' | 'coral' | 'emerald';
  url?: string;
  repoUrl?: string;
  internalUrl?: string;
  status: string;
}

export const WORKS: WorkItem[] = [
  {
    id: 'cursomulti',
    title: 'CursoMulti — MAT203 Cálculo Multivariables',
    category: 'Cursos interactivos',
    year: '2025–2026',
    summary:
      'Libro digital interactivo en Jupyter Book con 6 unidades completas: funciones de varias variables, límites, diferenciabilidad, optimización con Lagrange, integración múltiple y cálculo vectorial (Green, Stokes y Divergencia).',
    tags: ['Jupyter Book', 'Python', 'LaTeX', 'Cálculo Multivariable'],
    accent: 'blue',
    url: 'https://denisosses.github.io/CursoMulti',
    repoUrl: 'https://github.com/DenisOsses/CursoMulti',
    internalUrl: '/cursos/calculo-varias-variables/',
    status: 'En línea · Integrado',
  },
  {
    id: 'cursoedo',
    title: 'CursoEdo — MAT208 Ecuaciones Diferenciales',
    category: 'Cursos interactivos',
    year: '2024–2026',
    summary:
      'Libro interactivo para Ecuaciones Diferenciales Ordinarias en ingeniería. Incluye modelación, campos direccionales, Euler y Runge-Kutta, masa-resorte, sistemas lineales, Laplace, Frobenius/Bessel, Fourier y glosario.',
    tags: ['Jupyter Book', 'Python', 'SciPy', 'SymPy', 'EDO'],
    accent: 'coral',
    url: 'https://denisosses.github.io/CursoEdo',
    repoUrl: 'https://github.com/DenisOsses/CursoEdo',
    internalUrl: '/cursos/ecuaciones-diferenciales/',
    status: 'En línea · Integrado',
  },
  {
    id: 'cursointegral',
    title: 'CursoIntegral — Recursos de Cálculo Integral',
    category: 'Repositorios',
    year: '2026',
    summary:
      'Repositorio abierto con materiales, notebooks y recursos complementarios para la enseñanza de Cálculo Integral en ingeniería.',
    tags: ['GitHub', 'Cálculo Integral', 'Docencia'],
    accent: 'blue',
    repoUrl: 'https://github.com/DenisOsses/CursoIntegral',
    internalUrl: '/cursos/calculo-integral/',
    status: 'Repositorio público',
  },
  {
    id: 'algebra-repo',
    title: 'Algebra — Recursos de Álgebra',
    category: 'Repositorios',
    year: '2026',
    summary:
      'Repositorio de apoyo para el curso de Álgebra con material web, ejemplos y ejercicios para estudiantes de primer año.',
    tags: ['GitHub', 'HTML', 'Álgebra'],
    accent: 'blue',
    repoUrl: 'https://github.com/DenisOsses/Algebra',
    internalUrl: '/cursos/algebra/',
    status: 'Repositorio público',
  },
  {
    id: 'lab-pyodide',
    title: 'Laboratorio Python en el Navegador (Pyodide + Sliders)',
    category: 'Herramientas',
    year: '2026',
    summary:
      'Arquitectura híbrida construida en Astro + MDX + KaTeX + Pyodide (WebAssembly) que combina la estética editorial moderna con celdas Python ejecutables y visualizadores matemáticos instantáneos sin requerir servidores externos.',
    tags: ['Astro', 'Pyodide', 'WebAssembly', 'Canvas 2D'],
    accent: 'emerald',
    internalUrl: '/cursos/',
    status: 'Activo en este sitio',
  },
];
