/* Lesson building blocks. Session files use these helpers:

   text('line', 'line', …)                    paragraphs, lists, tables (see md.js)
   code(py`…`, {title, note, inputs, expectError})   runnable, editable example cell
   quiz({q, options: [{t, ok, why}], mono})   multiple choice, one explanation per option
   predict({code, options, q})                "What will this print?" then run it
   exercise({title, level, task, starter, check, hint, solution, inputs, homework, explain})
   note('pip' | 'owl' | 'bug' | 'ele', 'line', …)   mascot callout
   teacher('line', …)                         only visible with ?prof in the URL
   html('<raw html>')

   Steps: {title, blocks: [...]}. A step with review: true is shown as
   "Check your understanding": put the quizzes of a part there, at its end.

   py`…` is a template tag: keeps backslashes (\n stays \n) and removes the
   common indentation, so Python code can be indented like the JS around it. */
(function () {
  const M = window.Mascots, MD = window.MD, E = window.Editor, T = window.I18N.t;
  const PROF = /(^|[?&])prof\b/.test(location.search);
  const KEYS = 'ABCDEFGH';

  function py(strings, ...vals) {
    const s = String.raw({raw: strings.raw}, ...vals).replace(/^\n/, '').replace(/\n[ \t]*$/, '');
    const ind = Math.min(...s.split('\n').filter(l => l.trim()).map(l => l.match(/^ */)[0].length)) || 0;
    return s.split('\n').map(l => l.slice(ind)).join('\n');
  }

  const B = {
    py,
    text: (...lines) => ({type: 'text', lines}),
    html: h => ({type: 'html', html: h}),
    code: (src, o = {}) => Object.assign({type: 'code', src}, o),
    quiz: o => Object.assign({type: 'quiz'}, o),
    predict: o => Object.assign({type: 'predict'}, o),
    exercise: o => Object.assign({type: 'exercise'}, o),
    note: (kind, ...lines) => ({type: 'note', kind, lines}),
    teacher: (...lines) => ({type: 'teacher', lines})
  };

  /* ---------------- helpers ---------------- */
  const el = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const esc = MD.esc;
  const md = lines => MD.render([].concat(lines));

  function confetti(host) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = ['#f2c230', '#3776ab', '#2e7d4f', '#d6453d', '#9b7350'];
    for (let i = 0; i < 28; i++) {
      const c = document.createElement('i');
      c.className = 'confetti';
      c.style.left = (20 + Math.random() * 40) + '%';
      c.style.background = colors[i % colors.length];
      c.style.setProperty('--dx', (Math.random() * 260 - 130) + 'px');
      c.style.setProperty('--dy', (Math.random() * -120 - 20) + 'px');
      c.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg');
      host.appendChild(c);
      setTimeout(() => c.remove(), 1100);
    }
  }

  // Output panel shared by code cells and exercises.
  function showResult(box, r) {
    box.hidden = false;
    let h = '';
    if (r.stdout) h += '<pre class="out-text" dir="auto">' + esc(r.stdout) + '</pre>';
    if (r.stderr && !r.error) h += '<pre class="out-warn">' + esc(r.stderr) + '</pre>';
    if (r.display) h += r.display[0] === 'html' ? '<div class="out-html">' + r.display[1] + '</div>' : '<pre class="out-value" dir="auto">' + esc(r.display[1]) + '</pre>';
    (r.figs || []).forEach(b64 => { h += '<img class="out-fig" alt="' + esc(T('cell.chart')) + '" src="data:image/png;base64,' + b64 + '">'; });
    if (r.error) {
      h += '<div class="out-error">' + M.mascot('bug', 40) + '<div><b dir="ltr">' + esc(r.error.last) + '</b>' +
        (r.error.hint ? '<p>' + esc(r.error.hint) + '</p>' : '') +
        (r.error.text && r.error.text !== r.error.last ? '<details><summary>' + T('cell.full') + '</summary><pre dir="ltr">' + esc(r.error.text) + '</pre></details>' : '') + '</div></div>';
    }
    if (!h) h = '<pre class="out-empty">' + T('cell.empty') + '</pre>';
    box.innerHTML = h;
  }

  function loadingNote(box) {
    if (PY.state === 'ready') return;
    box.hidden = false;
    box.innerHTML = '<div class="out-loading"><span class="spinner"></span> ' + T('cell.loading') + '</div>';
  }

  /* ---------------- renderers ---------------- */
  const R = {};

  R.text = b => el('<div class="b-text">' + md(b.lines) + '</div>');
  R.html = b => el('<div class="b-html">' + b.html + '</div>');

  R.note = b => {
    const kind = M.LABEL[b.kind] ? b.kind : 'pip';
    return el('<aside class="note note-' + kind + '">' + M.mascot(kind, 52) + '<div><div class="note-label">' + (b.label || M.LABEL[kind]) + '</div>' + md(b.lines) + '</div></aside>');
  };

  R.teacher = b => PROF ? el('<aside class="teacher"><div class="note-label">' + T('m.teacher') + '</div>' + md(b.lines) + '</aside>') : el('<span hidden></span>');

  R.code = (b, ctx) => {
    const box = el('<div class="cell">' +
      '<div class="cell-bar"><span class="cell-label">' + esc(b.title || T('cell.python')) + '</span><span class="spacer"></span>' +
      '<button type="button" class="btn btn-run">' + T('cell.run') + '</button><button type="button" class="btn btn-icon btn-reset" title="' + esc(T('cell.reset')) + '">↺</button></div>' +
      '<div class="cell-out" hidden></div>' + (b.note ? '<div class="cell-note">' + MD.inline(b.note) + '</div>' : '') + '</div>');
    const out = box.querySelector('.cell-out'), runBtn = box.querySelector('.btn-run');
    const go = async () => {
      runBtn.disabled = true; runBtn.textContent = T('cell.running');
      loadingNote(out);
      try { showResult(out, await PY.run(ed.value, {ns: await ctx.ns(), inputs: b.inputs})); }
      catch (e) { showResult(out, {error: {last: e.message, text: '', hint: ''}}); }
      runBtn.disabled = false; runBtn.textContent = T('cell.run');
    };
    const ed = E.create(b.src, go);
    box.insertBefore(ed.el, out);
    runBtn.addEventListener('click', go);
    box.querySelector('.btn-reset').addEventListener('click', () => { ed.value = b.src; out.hidden = true; });
    return box;
  };

  // Multiple choice. options: [{t, ok, why}] — "why" explains THAT option.
  function choice(host, b, ctx, onDone) {
    const mono = b.mono ? ' mono' : '';
    const box = el('<div class="q"><div class="q-options' + (b.cols === 2 ? ' cols-2' : '') + '">' +
      b.options.map((o, i) => '<button type="button" class="q-option' + mono + '" data-i="' + i + '"><span class="q-key">' + KEYS[i] + '</span><span class="q-t"' + (b.mono ? ' dir="ltr"' : '') + '>' +
        (b.mono ? '<code>' + esc(o.t).replace(/\n/g, '<br>') + '</code>' : MD.inline(o.t)) + '</span></button>').join('') +
      '</div><div class="q-actions"><button type="button" class="btn btn-primary q-check" disabled>' + T('q.check') + '</button>' +
      '<button type="button" class="btn btn-ghost q-show">' + T('q.show') + '</button></div><div class="q-fb"></div></div>');
    host.appendChild(box);
    const btns = [...box.querySelectorAll('.q-option')], fb = box.querySelector('.q-fb'), checkBtn = box.querySelector('.q-check');
    const right = b.options.findIndex(o => o.ok);
    let pick = -1, solved = false, tries = 0;
    btns.forEach(x => x.addEventListener('click', () => {
      if (solved) return;
      pick = +x.dataset.i;
      btns.forEach(y => y.classList.toggle('picked', y === x));
      btns.forEach(y => y.classList.remove('wrong'));
      checkBtn.disabled = false; fb.innerHTML = '';
    }));
    const finish = (ok, i) => {
      solved = true;
      btns.forEach((y, k) => { y.disabled = true; y.classList.toggle('right', k === right); y.classList.toggle('wrong', k === i && !ok); });
      const o = b.options[right];
      fb.innerHTML = '<div class="fb fb-ok">' + M.mascot('pip', 44) + '<div><b>' + (ok ? (b.praise || T('q.exactly')) : T('q.answerIs') + ' ' + KEYS[right] + '.') + '</b>' +
        (o.why ? '<p>' + MD.inline(o.why) + '</p>' : '') + (b.explain ? md(b.explain) : '') + '</div></div>';
      box.querySelector('.q-actions').hidden = true;
      if (ok) confetti(box);
      onDone && onDone(ok);
      ctx.quizDone && ctx.quizDone(ok && tries === 0);
    };
    checkBtn.addEventListener('click', () => {
      if (pick < 0) return;
      const o = b.options[pick];
      if (o.ok) return finish(true, pick);
      tries++;
      btns[pick].classList.add('wrong');
      fb.innerHTML = '<div class="fb fb-no">' + M.mascot('bug', 44) + '<div><b>' + T('q.notQuite') + '</b>' + (o.why ? '<p>' + MD.inline(o.why) + '</p>' : '') + '<p class="muted">' + T('q.again') + '</p></div></div>';
      checkBtn.disabled = true;
    });
    box.querySelector('.q-show').addEventListener('click', () => finish(false, -1));
    return box;
  }

  R.quiz = (b, ctx) => {
    const box = el('<div class="b-quiz"><div class="q-head">' + M.mascot('owl', 52) + '<div class="q-prompt">' + md(b.q) + '</div></div></div>');
    if (b.code) box.appendChild(el(E.view(b.code)));
    choice(box, b, ctx);
    return box;
  };

  // "What will this print?" — choose, then run the real code to confirm.
  R.predict = (b, ctx) => {
    const box = el('<div class="b-quiz b-predict"><div class="q-head">' + M.mascot('owl', 52) + '<div class="q-prompt">' + md(b.q || T('q.predict')) + '</div></div></div>');
    box.appendChild(el(E.view(b.code)));
    const runRow = el('<div class="predict-run" hidden><button type="button" class="btn">' + T('q.runIt') + '</button><div class="cell-out" hidden></div></div>');
    choice(box, Object.assign({mono: b.mono !== false}, b), ctx, () => { runRow.hidden = false; });
    box.appendChild(runRow);
    const out = runRow.querySelector('.cell-out');
    runRow.querySelector('button').addEventListener('click', async () => {
      loadingNote(out);
      showResult(out, await PY.run(b.code, {ns: await ctx.ns(), inputs: b.inputs}));
    });
    return box;
  };

  R.exercise = (b, ctx) => {
    const id = ctx.exId();
    const label = b.homework ? T('ex.homework') : T('ex.exercise') + ' ' + ctx.exNumber();
    const stars = b.level ? '<span class="ex-level" title="' + esc(T('ex.level')) + '">' + '★★★'.slice(0, b.level) + '<span>' + '★★★'.slice(b.level) + '</span></span>' : '';
    const box = el('<section class="exercise' + (b.homework ? ' homework' : '') + '">' +
      '<div class="ex-head"><span class="ex-tag">' + label + '</span>' + stars + '<span class="ex-done" hidden>' + T('ex.solved') + '</span><h4>' + MD.inline(b.title || '') + '</h4></div>' +
      '<div class="ex-task">' + md(b.task) + '</div>' +
      '<div class="cell-bar"><span class="cell-label">' + T('ex.code') + '</span><span class="spacer"></span>' +
      '<button type="button" class="btn btn-run">' + T('cell.run') + '</button>' + (b.check ? '<button type="button" class="btn btn-primary btn-check">' + T('ex.check') + '</button>' : '') +
      '<button type="button" class="btn btn-icon btn-reset" title="' + esc(T('ex.again')) + '">↺</button></div>' +
      '<div class="cell-out" hidden></div><ul class="ex-results" hidden></ul>' +
      '<div class="ex-help">' + (b.hint ? '<button type="button" class="btn btn-ghost btn-hint">' + T('ex.hint') + '</button>' : '') +
      (b.solution ? '<button type="button" class="btn btn-ghost btn-sol"' + (PROF ? '' : ' hidden') + '>' + T('ex.showSol') + '</button>' : '') + '</div>' +
      '<div class="ex-hint" hidden></div><div class="ex-sol" hidden></div></section>');
    const saved = ctx.getCode(id);
    const ed = E.create(saved != null ? saved : (b.starter || ''), () => (b.check ? doCheck() : doRun()));
    box.insertBefore(ed.el, box.querySelector('.cell-out'));
    const out = box.querySelector('.cell-out'), res = box.querySelector('.ex-results');
    const runBtn = box.querySelector('.btn-run'), chkBtn = box.querySelector('.btn-check'), solBtn = box.querySelector('.btn-sol');
    let fails = 0, timer = 0;
    ed.el.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => ctx.setCode(id, ed.value), 400); });
    const markDone = () => { box.classList.add('solved'); box.querySelector('.ex-done').hidden = false; };
    if (ctx.isDone(id)) markDone();
    const busy = on => { [runBtn, chkBtn].forEach(x => x && (x.disabled = on)); };

    async function doRun() {
      busy(true); loadingNote(out); res.hidden = true;
      showResult(out, await PY.run(ed.value, {inputs: b.inputs}));
      busy(false);
    }
    async function doCheck() {
      busy(true); loadingNote(out);
      const r = await PY.check(ed.value, b.check, {inputs: b.inputs});
      showResult(out, r.run);
      res.hidden = false;
      if (!r.results) { res.innerHTML = '<li class="bad">' + T('ex.fix') + '</li>'; fails++; }
      else {
        const ok = r.results.length > 0 && r.results.every(x => x[0]);
        res.innerHTML = r.results.map(x => '<li class="' + (x[0] ? 'good' : 'bad') + '">' + MD.inline(x[1]) + '</li>').join('') +
          (ok ? '<li class="win">' + M.mascot('pip', 40) + '<span><b>' + (b.praise || T('ex.well')) + '</b></span></li>' : '');
        if (ok) { markDone(); ctx.setDone(id); confetti(box); } else fails++;
      }
      if (fails >= 2 && solBtn) solBtn.hidden = false;
      busy(false);
    }
    runBtn.addEventListener('click', doRun);
    chkBtn && chkBtn.addEventListener('click', doCheck);
    box.querySelector('.btn-reset').addEventListener('click', () => { ed.value = b.starter || ''; ctx.setCode(id, null); out.hidden = true; res.hidden = true; });
    const hintBtn = box.querySelector('.btn-hint');
    hintBtn && hintBtn.addEventListener('click', () => {
      const h = box.querySelector('.ex-hint');
      h.hidden = !h.hidden;
      h.innerHTML = '<aside class="note note-pip">' + M.mascot('pip', 44) + '<div><div class="note-label">' + T('ex.hintLabel') + '</div>' + md(b.hint) + '</div></aside>';
    });
    solBtn && solBtn.addEventListener('click', () => {
      const s = box.querySelector('.ex-sol');
      s.hidden = !s.hidden;
      s.innerHTML = '<div class="sol-head">' + T('ex.solution') + ' <button type="button" class="btn btn-ghost btn-copy">' + T('ex.copy') + '</button></div>' + E.view(b.solution) +
        (b.explain ? '<div class="sol-explain">' + md(b.explain) + '</div>' : '');
      s.querySelector('.btn-copy').addEventListener('click', () => { ed.value = b.solution; });
    });
    return box;
  };

  function render(block, ctx) {
    const f = R[block.type];
    if (!f) return el('<div class="b-error">Unknown block type: ' + esc(block.type) + '</div>');
    try { return f(block, ctx); } catch (e) { console.error(e); return el('<div class="b-error">' + esc(e.message) + '</div>'); }
  }

  window.B = B;
  window.Blocks = {render, confetti, PROF};
})();
