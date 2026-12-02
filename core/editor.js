/* Code editor: a transparent <textarea> on top of a highlighted <pre>.
   Keys: Tab / Shift+Tab indent, Enter keeps indentation (+4 after ":"),
         Ctrl+Enter or Shift+Enter runs the cell. */
(function () {
  const esc = window.MD.esc;
  const KW = new Set(('False None True and as assert async await break class continue def del elif else except finally for from ' +
    'global if import in is lambda nonlocal not or pass raise return try while with yield match case').split(' '));
  const BI = new Set(('print input len range int float str bool list dict set tuple type sum min max abs round sorted ' +
    'enumerate zip open map filter isinstance any all reversed help divmod pow chr ord').split(' '));
  const RE = /(#[^\n]*)|((?:[rRbBuU]|[fF][rR]?|[rR][fF])?(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?))|(\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b)|([A-Za-z_]\w*)/g;

  function highlight(src) {
    let out = '', last = 0, prev = '', m;
    RE.lastIndex = 0;
    while ((m = RE.exec(src))) {
      out += esc(src.slice(last, m.index));
      const t = m[0];
      if (m[1]) out += '<span class="t-com">' + esc(t) + '</span>';
      else if (m[2]) out += '<span class="t-str">' + esc(t) + '</span>';
      else if (m[3]) out += '<span class="t-num">' + esc(t) + '</span>';
      else if (KW.has(t)) out += '<span class="t-kw">' + t + '</span>';
      else if (prev === 'def' || prev === 'class') out += '<span class="t-fn">' + t + '</span>';
      else if (BI.has(t) && src[m.index + t.length] === '(') out += '<span class="t-bi">' + t + '</span>';
      else out += t;
      if (m[4]) prev = t; else if (!/^\s*$/.test(t)) prev = '';
      last = m.index + t.length;
    }
    return out + esc(src.slice(last));
  }

  // Read-only highlighted block (used by "predict" questions).
  function view(code) {
    return '<pre class="code-view" dir="ltr"><code>' + highlight(code) + '</code></pre>';
  }

  function create(code, onRun) {
    const box = document.createElement('div');
    box.className = 'editor';
    box.dir = 'ltr';
    box.innerHTML = '<pre class="hl" aria-hidden="true"><code></code></pre><textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Python code"></textarea>';
    const ta = box.querySelector('textarea'), hl = box.querySelector('code');
    const sync = () => {
      hl.innerHTML = highlight(ta.value) + (ta.value.endsWith('\n') || !ta.value ? ' ' : '');
      ta.style.height = 'auto';
      ta.style.height = ta.scrollHeight + 'px';
    };
    const edit = (start, end, text, caret) => {
      ta.setRangeText(text, start, end, 'end');
      if (caret != null) ta.selectionStart = ta.selectionEnd = caret;
      sync();
    };
    ta.addEventListener('input', sync);
    ta.addEventListener('keydown', e => {
      const v = ta.value, s = ta.selectionStart, en = ta.selectionEnd;
      const lineStart = v.lastIndexOf('\n', s - 1) + 1;
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey || e.shiftKey)) { e.preventDefault(); onRun && onRun(); return; }
      if (e.key === 'Tab') {
        e.preventDefault();
        if (e.shiftKey) {
          const n = (v.slice(lineStart).match(/^ {1,4}/) || [''])[0].length;
          if (n) edit(lineStart, lineStart + n, '', Math.max(lineStart, s - n));
        } else if (s !== en && v.slice(s, en).includes('\n')) {
          const block = v.slice(lineStart, en).replace(/^/gm, '    ');
          edit(lineStart, en, block);
        } else edit(s, en, '    ');
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        const line = v.slice(lineStart, s), ind = line.match(/^\s*/)[0] + (/:\s*(#.*)?$/.test(line) ? '    ' : '');
        edit(s, en, '\n' + ind);
        return;
      }
      if (e.key === 'Backspace' && s === en && s > lineStart && /^ +$/.test(v.slice(lineStart, s)) && (s - lineStart) % 4 === 0) {
        e.preventDefault(); edit(s - 4, s, '');
      }
    });
    const api = {
      el: box,
      get value() { return ta.value; },
      set value(v) { ta.value = v; sync(); },
      focus: () => ta.focus(),
      refresh: sync
    };
    api.value = code;
    // Height is wrong while the element is hidden: recompute when it becomes visible.
    if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(x => x.isIntersecting && sync())).observe(box);
    return api;
  }

  window.Editor = {create, highlight, view};
})();
