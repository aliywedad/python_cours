/* Python in the browser (Pyodide).
   - Loaded once, on demand (about 10–20 s the first time; it needs internet).
   - The course datasets (data/datasets.js) are written as real files, so
     pd.read_csv("bac.csv") works like on a computer.
   - Each session has its own "namespace": variables survive from one cell to
     the next, like in Jupyter. Exercises run in a fresh, empty namespace.
   - input() asks with a small dialog, unless an exercise gives fake inputs. */
(function () {
  const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/';
  let ready = null, tail = Promise.resolve(), seaborn = false;
  const listeners = new Set();
  let state = 'idle';
  const setState = (s, msg) => { state = s; listeners.forEach(f => f(s, msg)); };

  // One job at a time: cells never run in parallel.
  const job = f => { const r = tail.then(f); tail = r.catch(() => {}); return r; };

  const SETUP = [
    'import os, sys, io, base64, builtins, warnings, contextlib',
    "os.environ['MPLBACKEND'] = 'agg'",
    "warnings.filterwarnings('ignore')",
    'import js',
    '_ds_inputs = []',
    'def _ds_input(prompt=""):',
    '    if _ds_inputs:',
    '        v = _ds_inputs.pop(0)',
    '    else:',
    '        v = js.prompt(str(prompt))',
    '        v = "" if v is None else str(v)',
    '    print(str(prompt) + str(v))',
    '    return str(v)',
    'builtins.input = _ds_input',
    'def _ds_set_inputs(xs):',
    '    _ds_inputs.clear()',
    '    _ds_inputs.extend([str(x) for x in xs])',
    'def _ds_figs():',
    '    out = []',
    '    if "matplotlib.pyplot" in sys.modules:',
    '        plt = sys.modules["matplotlib.pyplot"]',
    '        for n in plt.get_fignums():',
    '            b = io.BytesIO()',
    '            plt.figure(n).savefig(b, format="png", dpi=110, bbox_inches="tight")',
    '            out.append(base64.b64encode(b.getvalue()).decode())',
    '        plt.close("all")',
    '    return out',
    'def _ds_display(v):',
    '    if v is None: return None',
    '    m = type(v).__module__ or ""',
    '    if m.startswith("matplotlib") or m.startswith("seaborn"): return None',
    '    if hasattr(v, "_repr_html_") and not isinstance(v, type):',
    '        try:',
    '            h = v._repr_html_()',
    '            if h: return ["html", h]',
    '        except Exception: pass',
    '    return ["text", repr(v)]',
    'def _ds_new_ns():',
    '    return {"__name__": "__main__", "__builtins__": builtins}',
    // Judge-style tests: run the student's code again with other inputs, in a fresh namespace.
    'def _ds_run_code(code, inputs):',
    '    feed = [str(x) for x in inputs]',
    '    def _inp(prompt=""):',
    '        if not feed: raise EOFError("input() was called more times than there are input lines")',
    '        return feed.pop(0)',
    '    g = _ds_new_ns()',
    '    g["input"] = _inp',
    '    buf = io.StringIO()',
    '    err = None',
    '    with contextlib.redirect_stdout(buf):',
    '        try:',
    '            exec(code, g)',
    '        except Exception as e:',
    '            err = type(e).__name__ + ": " + str(e)',
    '    return buf.getvalue(), err',
    'def _ds_norm(s):',
    '    return "\\n".join(l.rstrip() for l in str(s).strip("\\n").split("\\n"))',
    'def _ds_show(s):',
    '    lines = _ds_norm(s).split("\\n")',
    '    if len(lines) > 12: lines = lines[:12] + ["…"]',
    '    s = "\\n".join(lines).replace("`", "\'")',
    '    return "`" + s + "`" if s.strip() else js.I18N.t("ex.testNothing")',
    'def _ds_check_setup(ns, output, code):',
    '    ns["OUTPUT"] = output',
    '    ns["CODE"] = code',
    '    ns["LANG"] = js.I18N.lang',
    '    ns["_ds_results"] = []',
    '    def check(cond, message):',
    '        ns["_ds_results"].append([bool(cond), str(message)])',
    '    ns["check"] = check',
    '    count = [0]',
    '    def TEST(inputs, expected):',
    '        count[0] += 1',
    '        out, err = _ds_run_code(code, inputs)',
    '        shown = "`" + ", ".join(str(x) for x in inputs) + "`" if inputs else "—"',
    '        ok = err is None and _ds_norm(out) == _ds_norm(expected)',
    '        if ok: msg = js.I18N.t("ex.testOk", count[0], shown)',
    '        elif err: msg = js.I18N.t("ex.testErr", count[0], shown, err)',
    '        else: msg = js.I18N.t("ex.testBad", count[0], shown, _ds_show(expected), _ds_show(out))',
    '        check(ok, msg)',
    '        return ok',
    '    ns["TEST"] = TEST',
    '    ns["RUN"] = lambda *inputs: _ds_run_code(code, inputs)[0]',
    'def _ds_results(ns):',
    '    return [list(r) for r in ns.get("_ds_results", [])]'
  ].join('\n');

  const script = src => new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = src; s.onload = res;
    s.onerror = () => rej(new Error(window.I18N.t('py.downloadFail')));
    document.head.appendChild(s);
  });

  function load() {
    if (ready) return ready;
    ready = (async () => {
      setState('loading', window.I18N.t('py.loadingMsg'));
      if (!window.loadPyodide) await script(PYODIDE + 'pyodide.js');
      const py = await window.loadPyodide({indexURL: PYODIDE});
      py.runPython(SETUP);
      const files = window.DATASETS || {};
      Object.keys(files).forEach(name => py.FS.writeFile('/home/pyodide/' + name, files[name].csv));
      setState('ready', window.I18N.t('py.ready'));
      return py;
    })();
    ready.catch(e => { ready = null; setState('error', e.message); });
    return ready;
  }

  async function packages(py, code) {
    const needs = /\b(import|from)\s+(numpy|pandas|matplotlib|seaborn)/.test(code);
    if (needs) setState('loading', window.I18N.t('py.libs'));
    await py.loadPackagesFromImports(code);
    if (/\b(import|from)\s+seaborn\b/.test(code) && !seaborn) {
      await py.loadPackage(['micropip', 'numpy', 'pandas', 'matplotlib']);
      const micropip = py.pyimport('micropip');
      await micropip.install('seaborn');
      micropip.destroy && micropip.destroy();
      seaborn = true;
    }
    if (needs) setState('ready', window.I18N.t('py.ready'));
  }

  // Keep only the useful part of a traceback, and name the user's code.
  function cleanError(msg) {
    const lines = String(msg).split('\n');
    let start = lines.findIndex(l => /File "<exec>"/.test(l));
    if (start < 0) start = Math.max(0, lines.findIndex(l => /^\s*File "<string>"/.test(l)));
    const kept = lines.slice(start).filter(l => !/^Traceback/.test(l));
    const text = kept.join('\n').replace(/File "<exec>", line (\d+)(, in <module>)?/g, 'Line $1').trim();
    const last = kept.filter(l => l.trim()).pop() || String(msg);
    const type = (last.match(/^(\w+(?:Error|Exception|Interrupt)|StopIteration)/) || [])[1] || 'Error';
    return {text, last: last.trim(), type};
  }

  const HINT_TYPES = ['NameError', 'SyntaxError', 'IndentationError', 'TypeError', 'ValueError', 'ZeroDivisionError', 'IndexError',
    'KeyError', 'AttributeError', 'FileNotFoundError', 'ModuleNotFoundError'];
  const hintFor = type => HINT_TYPES.includes(type) ? window.I18N.t('err.' + type) : '';

  function figs(py) {
    try { const f = py.globals.get('_ds_figs')(); const v = f.toJs(); f.destroy(); return v; } catch (e) { return []; }
  }

  async function newNamespace() {
    const py = await load();
    return py.globals.get('_ds_new_ns')();
  }

  /* run(code, {ns, inputs}) → {stdout, stderr, display, figs, error}
     display = ['html', '<table…>'] | ['text', 'repr'] | null */
  function run(code, opts = {}) {
    return job(async () => {
      const py = await load();
      const res = {stdout: '', stderr: '', display: null, figs: [], error: null};
      try { await packages(py, code); }
      catch (e) { res.error = {text: String(e.message || e), last: window.I18N.t('py.libFail'), type: 'Error'}; return res; }
      const out = [], err = [];
      py.setStdout({batched: s => out.push(s)});
      py.setStderr({batched: s => err.push(s)});
      py.globals.get('_ds_set_inputs')(py.toPy(opts.inputs || []));
      const ns = opts.ns || py.globals.get('_ds_new_ns')();
      try {
        const v = await py.runPythonAsync(code, {globals: ns});
        const d = py.globals.get('_ds_display')(v);
        if (d) { res.display = d.toJs(); d.destroy(); }
        if (v && v.destroy) v.destroy();
      } catch (e) {
        res.error = cleanError(e.message || e);
        res.error.hint = hintFor(res.error.type);
      }
      if (!opts.keepFigs) res.figs = figs(py);
      res.stdout = out.join('\n');
      res.stderr = err.join('\n');
      res.ns = ns;
      return res;
    });
  }

  /* Exercise check: run the student's code in a fresh namespace, then the
     teacher's checks. Checks call check(condition, "message") and can read
     OUTPUT (everything the code printed) and CODE (the student's code).
     TEST([inputs], "expected output") runs the code again with other inputs
     and compares what it prints (spaces at the end of a line are ignored). */
  async function check(code, checks, opts = {}) {
    const py = await load();
    const ns = py.globals.get('_ds_new_ns')();
    // keepFigs: chart exercises inspect the figure (plt.gca()) in their checks.
    const r = await run(code, {ns, inputs: opts.inputs, keepFigs: true});
    if (r.error) { r.figs = await job(async () => figs(py)); return {run: r, results: null}; }
    return job(async () => {
      py.globals.get('_ds_check_setup')(ns, r.stdout, code);
      const out = [];
      py.setStdout({batched: s => out.push(s)});
      let results = [], error = null;
      try {
        await packages(py, checks);
        await py.runPythonAsync(checks, {globals: ns});
        const x = py.globals.get('_ds_results')(ns); results = x.toJs(); x.destroy();
      } catch (e) {
        error = cleanError(e.message || e);
        const x = py.globals.get('_ds_results')(ns); results = x.toJs(); x.destroy();
        const miss = /name '(\w+)' is not defined/.exec(error.last);
        results.push([false, miss ? window.I18N.t('ex.missing', miss[1]) : window.I18N.t('ex.cantRun', error.last)]);
      }
      r.figs = figs(py);
      return {run: r, results, error};
    });
  }

  window.PY = {
    load, run, check, newNamespace,
    get state() { return state; },
    onState(f) { listeners.add(f); f(state); return () => listeners.delete(f); },
    preload() { if (!ready) setTimeout(() => load().catch(() => {}), 600); }
  };
})();
