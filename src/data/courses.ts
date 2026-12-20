export interface IntegratedBook {
  name: string;
  url: string;
  repo: string;
  badge: string;
  term: string;
  chaptersCount: string;
  summary: string;
}

export interface CourseInfo {
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  symbol: string;
  accent: 'blue' | 'coral';
  level: 'Fundamentos' | 'Intermedio' | 'Avanzado';
  description: string;
  prerequisites: string[];
  topics: string[];
  repoUrl?: string;
  repoLabel?: string;
  integratedBook?: IntegratedBook;
}

export const AUTHOR = {
  name: 'Denis Osses',
  fullName: 'Denis Osses',
  role: 'Académico · Área de Matemáticas',
  department: 'Área de Matemáticas',
  school: 'Facultad de Ingeniería y Ciencias (FIC)',
  institution: 'Universidad Adolfo Ibáñez (UAI)',
  email: 'denis.osses@uai.cl',
  github: 'https://github.com/DenisOsses',
  siteUrl: 'https://denisosses.github.io',
};

export const COURSES: CourseInfo[] = [
  {
    slug: 'algebra',
    code: 'MAT101',
    title: 'Álgebra',
    shortTitle: 'Álgebra',
    symbol: 'x²',
    accent: 'blue',
    level: 'Fundamentos',
    description:
      'Bases algebraicas para ingeniería: polinomios, raíces reales y complejas, funciones elementales, trigonometría y estructuras de razonamiento matemático.',
    prerequisites: [],
    topics: ['Polinomios y factorización', 'Funciones y gráficos', 'Trigonometría', 'Números complejos'],
    repoUrl: 'https://github.com/DenisOsses/Algebra',
    repoLabel: 'DenisOsses/Algebra',
  },
  {
    slug: 'calculo-diferencial',
    code: 'MAT103',
    title: 'Cálculo Diferencial',
    shortTitle: 'Cálculo Diferencial',
    symbol: "f'",
    accent: 'blue',
    level: 'Fundamentos',
    description:
      'Estudio de límites, continuidad, derivada y sus interpretaciones geométrica y física, con énfasis en aproximación lineal y optimización en una variable.',
    prerequisites: ['algebra'],
    topics: ['Límites y continuidad', 'Derivada y reglas', 'Recta tangente', 'Optimización'],
  },
  {
    slug: 'algebra-lineal',
    code: 'MAT105',
    title: 'Álgebra Lineal',
    shortTitle: 'Álgebra Lineal',
    symbol: 'λv',
    accent: 'coral',
    level: 'Intermedio',
    description:
      'Sistemas lineales, matrices, espacios vectoriales, transformaciones lineales, determinantes, valores y vectores propios aplicados a modelación y sistemas dinámicos.',
    prerequisites: ['algebra'],
    topics: ['Matrices y determinantes', 'Espacios vectoriales', 'Transformaciones lineales', 'Valores propios'],
  },
  {
    slug: 'calculo-integral',
    code: 'MAT107',
    title: 'Cálculo Integral',
    shortTitle: 'Cálculo Integral',
    symbol: '∫',
    accent: 'blue',
    level: 'Intermedio',
    description:
      'Construcción de la integral definida mediante sumas de Riemann, Teorema Fundamental del Cálculo, técnicas de integración, aplicaciones geométricas y series.',
    prerequisites: ['calculo-diferencial'],
    topics: ['Sumas de Riemann', 'Teorema Fundamental', 'Técnicas de integración', 'Integrales impropias'],
    repoUrl: 'https://github.com/DenisOsses/CursoIntegral',
    repoLabel: 'DenisOsses/CursoIntegral',
  },
  {
    slug: 'calculo-varias-variables',
    code: 'MAT203',
    title: 'Cálculo en Varias Variables',
    shortTitle: 'Varias Variables',
    symbol: '∇f',
    accent: 'blue',
    level: 'Avanzado',
    description:
      'Cálculo multivariable para ingeniería: funciones de varias variables, superficies, diferenciabilidad, gradiente, optimización con restricciones, integrales múltiples y teoremas vectoriales.',
    prerequisites: ['algebra-lineal', 'calculo-integral'],
    topics: [
      'Curvas de nivel y superficies',
      'Límites y continuidad',
      'Derivadas parciales y gradiente',
      'Optimización y Lagrange',
      'Integración múltiple',
      'Green, Stokes y Divergencia',
    ],
    repoUrl: 'https://github.com/DenisOsses/CursoMulti',
    repoLabel: 'DenisOsses/CursoMulti',
    integratedBook: {
      name: 'CursoMulti',
      url: 'https://denisosses.github.io/CursoMulti',
      repo: 'https://github.com/DenisOsses/CursoMulti',
      badge: 'Integrado · CursoMulti',
      term: 'MAT203 · 2025-1 / 2026-1',
      chaptersCount: '6 Unidades',
      summary:
        'Libro web interactivo original desarrollado en Jupyter Book para MAT203 Cálculo Multivariables. Todas sus unidades están integradas con visualización moderna, sliders y Python en vivo.',
    },
  },
  {
    slug: 'ecuaciones-diferenciales',
    code: 'MAT208',
    title: 'Ecuaciones Diferenciales',
    shortTitle: 'Ecuaciones Dif.',
    symbol: "y'",
    accent: 'coral',
    level: 'Avanzado',
    description:
      'Modelación matemática, análisis cualitativo y numérico de EDO de primer orden, ecuaciones de orden superior, sistemas dinámicos, Transformada de Laplace, series de potencias y Fourier.',
    prerequisites: ['algebra-lineal', 'calculo-integral'],
    topics: [
      'EDO de primer orden y RK4',
      'Orden superior y masa-resorte',
      'Sistemas y retrato de fase',
      'Transformada de Laplace',
      'Frobenius y Bessel',
      'Series de Fourier',
    ],
    repoUrl: 'https://github.com/DenisOsses/CursoEdo',
    repoLabel: 'DenisOsses/CursoEdo',
    integratedBook: {
      name: 'CursoEdo',
      url: 'https://denisosses.github.io/CursoEdo',
      repo: 'https://github.com/DenisOsses/CursoEdo',
      badge: 'Integrado · CursoEdo',
      term: 'MAT208 · 2024-2',
      chaptersCount: '6 Unidades + Glosario',
      summary:
        'Libro web interactivo original desarrollado en Jupyter Book para MAT208 Ecuaciones Diferenciales. Integrado capítulo a capítulo con campos direccionales interactivos, osciladores y código Python ejecutable.',
    },
  },
];

export function getCourseBySlug(slug: string): CourseInfo | undefined {
  return COURSES.find((c) => c.slug === slug);
}
