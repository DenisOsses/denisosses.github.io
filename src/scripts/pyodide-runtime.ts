// Singleton lazy loader for Pyodide (Python 3 via WebAssembly).
// Downloaded only when the user clicks "Ejecutar", keeping initial page loads instant.

const PYODIDE_INDEX_URL = 'https://cdn.jsdelivr.net/pyodide/v0.27.5/full/';
const PYODIDE_SCRIPT_URL = `${PYODIDE_INDEX_URL}pyodide.js`;

export interface PyRunResult {
  stdout: string;
  images: string[];
  error?: string;
}

interface PyodideGlobalState {
  promise?: Promise<any>;
  instance?: any;
  loadedPackages: Set<string>;
}

declare global {
  interface Window {
    loadPyodide?: (config: { indexURL: string }) => Promise<any>;
    __pyodideState?: PyodideGlobalState;
  }
}

function getState(): PyodideGlobalState {
  if (!window.__pyodideState) {
    window.__pyodideState = { loadedPackages: new Set() };
  }
  return window.__pyodideState;
}

function loadScriptOnce(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
    if (existing) {
      if (window.loadPyodide) {
        resolve();
        return;
      }
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error('No se pudo cargar Pyodide desde CDN.')), { once: true });
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.addEventListener('load', () => resolve(), { once: true });
    script.addEventListener('error', () => reject(new Error('No se pudo descargar Pyodide desde jsDelivr.')), { once: true });
    document.head.appendChild(script);
  });
}

export async function ensurePyodide(
  packages: string[] = [],
  onStatus?: (msg: string) => void
): Promise<any> {
  const state = getState();

  if (!state.promise) {
    onStatus?.('Descargando motor Python (Pyodide)...');
    state.promise = (async () => {
      await loadScriptOnce(PYODIDE_SCRIPT_URL);
      if (!window.loadPyodide) throw new Error('loadPyodide no está disponible tras cargar el script.');
      const py = await window.loadPyodide({ indexURL: PYODIDE_INDEX_URL });
      state.instance = py;
      return py;
    })().catch((err) => {
      state.promise = undefined;
      throw err;
    });
  }

  const py = await state.promise;
  const missing = packages.filter((p) => !state.loadedPackages.has(p));
  if (missing.length > 0) {
    onStatus?.(`Cargando librerías: ${missing.join(', ')}...`);
    await py.loadPackage(missing);
    missing.forEach((p) => state.loadedPackages.add(p));
  }
  return py;
}

export async function runPythonCode(
  code: string,
  packages: string[] = ['numpy', 'matplotlib'],
  onStatus?: (msg: string) => void
): Promise<PyRunResult> {
  try {
    const py = await ensurePyodide(packages, onStatus);
    onStatus?.('Ejecutando código...');

    const usesMatplotlib = packages.includes('matplotlib') || code.includes('matplotlib') || code.includes('plt.');
    const wrapper = `
import sys, io, json, traceback
_stdout_buf = io.StringIO()
_old_stdout, _old_stderr = sys.stdout, sys.stderr
sys.stdout = _stdout_buf
sys.stderr = _stdout_buf
_images = []
_error = None
try:
${usesMatplotlib ? `    import matplotlib
    matplotlib.use('Agg')
    import matplotlib.pyplot as plt
    plt.close('all')
    plt.show = lambda *a, **kw: None
` : ''}    _user_ns = {"__name__": "__main__"}
    exec(${JSON.stringify(code)}, _user_ns)
${usesMatplotlib ? `    import base64
    for _num in plt.get_fignums():
        _fig = plt.figure(_num)
        _buf = io.BytesIO()
        _fig.savefig(_buf, format='png', dpi=150, bbox_inches='tight', facecolor='white')
        _images.append(base64.b64encode(_buf.getvalue()).decode('ascii'))
    plt.close('all')
` : ''}except Exception:
    _error = traceback.format_exc()
finally:
    sys.stdout = _old_stdout
    sys.stderr = _old_stderr

json.dumps({"stdout": _stdout_buf.getvalue(), "images": _images, "error": _error})
`;
    const raw = await py.runPythonAsync(wrapper);
    const parsed = JSON.parse(String(raw));
    return {
      stdout: parsed.stdout ?? '',
      images: Array.isArray(parsed.images) ? parsed.images : [],
      error: parsed.error ?? undefined,
    };
  } catch (err) {
    return {
      stdout: '',
      images: [],
      error: err instanceof Error ? err.message : String(err),
    };
  }
}
