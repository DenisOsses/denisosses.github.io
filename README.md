# denisosses.github.io

Sitio web académico e interactivo de **Denis Osses** (Área de Matemáticas, Facultad de Ingeniería y Ciencias, Universidad Adolfo Ibáñez).

Construido con **Astro 5 + MDX + KaTeX + Pyodide (WebAssembly)** y visualizadores matemáticos en tiempo real en Canvas 2D. Inspirado en la estética editorial moderna de [formal-economics.github.io](https://formal-economics.github.io/).

## Características principales

- **Diseño editorial moderno** con modo claro/oscuro, tipografía `Geist` + `STIX Two Text` + `JetBrains Mono` y ecuaciones renderizadas con **KaTeX**.
- **Doble interactividad sin servidores:**
  - **Sliders instantáneos** (superficies 3D y gradiente, campos direccionales Euler vs. RK4, oscilador masa-resorte, transformaciones lineales $2\times 2$, derivada/secante, sumas de Riemann y polinomios).
  - **Python en vivo en el navegador** mediante **Pyodide** (`numpy`, `scipy`, `sympy`, `matplotlib`). Se descarga solo cuando el lector pulsa **Ejecutar**.
- **Buscador instantáneo (`⌘K` o `/`)** indexado en compilación (`/search-index.json`).
- **Integración directa de Jupyter Books existentes** sin sobrescribir sus rutas:
  - `https://denisosses.github.io/CursoMulti` (integrado en `/cursos/calculo-varias-variables/`).
  - `https://denisosses.github.io/CursoEdo` (integrado en `/cursos/ecuaciones-diferenciales/`).

## Desarrollo local

```bash
npm install
npm run dev      # Servidor local con recarga en vivo
npm run build    # Compila el sitio estático en dist/
npm run preview  # Previsualiza la compilación de producción
```

## Cómo agregar contenido nuevo

- **Nueva unidad de curso:** crea un archivo `.mdx` en `src/content/lessons/<curso>/` siguiendo el frontmatter de las unidades existentes.
- **Nuevo escrito o nota:** crea un archivo `.mdx` en `src/content/writings/`.
- **Trabajos y publicaciones:** edita `src/data/works.ts` y `src/data/publications.ts`.
- **Currículum:** edita `src/pages/cv/index.astro`.

Puedes usar dentro de cualquier `.mdx`:
- `<Callout type="definicion | teorema | ejemplo | intuicion | ejercicio" title="...">...</Callout>`
- `<PyodideRunner title="..." packages={['numpy', 'matplotlib']} code={`...`} />`
- `<MultivariableVisualizer />`, `<OdeSlopeField />`, `<HarmonicOscillator />`, `<LinearTransformLab />`, `<CalculusLab mode="derivative|integral|polynomial" />`

## Publicación en GitHub Pages (`denisosses.github.io`)

1. Crea un repositorio público llamado **`denisosses.github.io`** en tu cuenta `https://github.com/DenisOsses`.
2. Conecta este directorio y sube el código:
   ```bash
   git remote add origin https://github.com/DenisOsses/denisosses.github.io.git
   git push -u origin main
   ```
3. En GitHub → **Settings → Pages → Build and deployment**, selecciona **Source: GitHub Actions**.
4. Cada `git push` a `main` compilará y publicará automáticamente el sitio en `https://denisosses.github.io/`.

> **Nota sobre tus cursos existentes:** Este sitio nunca crea rutas `/CursoMulti` ni `/CursoEdo`, por lo que tus repositorios `CursoMulti` y `CursoEdo` seguirán publicados exactamente en sus URLs actuales (`https://denisosses.github.io/CursoMulti` y `https://denisosses.github.io/CursoEdo`).
