export interface Publication {
  id: string;
  year: string;
  type: 'Congreso' | 'Artículo' | 'Recurso docente';
  title: string;
  authors: string;
  venue: string;
  summary: string;
  url?: string;
  bibtex: string;
}

/*
 * Para agregar nuevas publicaciones, añade un objeto al arreglo PUBLICATIONS.
 * Cada entrada genera automáticamente una tarjeta con botón para copiar la cita BibTeX.
 */
export const PUBLICATIONS: Publication[] = [
  {
    id: 'sochedi-cursoedo',
    year: '2024',
    type: 'Congreso',
    title: 'Uso de libros web interactivos con Jupyter Book para la enseñanza de Ecuaciones Diferenciales Ordinarias en Ingeniería',
    authors: 'Denis Orlando Osses Johns',
    venue: 'SOCHEDI — Sociedad Chilena de Educación en Ingeniería',
    summary:
      'Presentación de la experiencia docente con CursoEdo (MAT208), integrando Markdown, LaTeX, Python y GitHub Pages para fomentar la exploración interactiva, simulación y ejecución de código en tiempo real en cursos de ingeniería.',
    url: 'https://denisosses.github.io/CursoEdo',
    bibtex: `@inproceedings{osses2024cursoedo,
  author    = {Osses Johns, Denis Orlando},
  title     = {Uso de libros web interactivos con Jupyter Book para la ense{\\~n}anza de Ecuaciones Diferenciales Ordinarias en Ingenier{\\'i}a},
  booktitle = {Congreso SOCHEDI},
  year      = {2024},
  url       = {https://denisosses.github.io/CursoEdo}
}`,
  },
  {
    id: 'oer-cursomulti-2025',
    year: '2025',
    type: 'Recurso docente',
    title: 'CursoMulti: Libro interactivo abierto de Cálculo Multivariables (MAT203)',
    authors: 'Denis Osses',
    venue: 'Área de Matemáticas, FIC — Universidad Adolfo Ibáñez',
    summary:
      'Texto guía digital abierto para Cálculo en Varias Variables en ingeniería, con 6 unidades estructuradas, visualizaciones de superficies y curvas de nivel, ejercicios y código Python reproducible.',
    url: 'https://denisosses.github.io/CursoMulti',
    bibtex: `@misc{osses2025cursomulti,
  author       = {Osses, Denis},
  title        = {CursoMulti: MAT203 C{\\'a}lculo Multivariables},
  howpublished = {\\url{https://denisosses.github.io/CursoMulti}},
  year         = {2025},
  note         = {{\\'A}rea de Matem{\\'a}ticas, FIC, Universidad Adolfo Ib{\\'a}{\\~n}ez}
}`,
  },
];
