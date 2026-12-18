/* Router and pages.
   #/        home (course plan)
   #/s01     a session: steps revealed one by one ("Continue") or all at once
   #/data    the datasets used in the course
   ?prof     teacher mode (solutions + teacher notes):  index.html?prof#/s01
   ?lang=fr  force a language (en, fr, ar); otherwise the header menu decides.
   Session files: sessions/<lang>/<file>. If a translation is missing, English is used.
   "Present": one step per screen, arrow keys to move, Esc to leave. */
(function () {
  const C = window.COURSE, M = window.Mascots, MD = window.MD, esc = MD.esc;
  const {t: T, pick: P, lang: LANG, langs: LANGS} = window.I18N;
  const app = document.getElementById('app'), bar = document.querySelector('.progress span');
  const SESSIONS = {};
  let loadingKey = null;
  window.Course = {session: def => { SESSIONS[loadingKey || def.id] = def; }};

  /* ---------------- header ---------------- */
  document.querySelector('[data-t="nav.plan"]').textContent = T('nav.plan');
  document.querySelector('[data-t="nav.data"]').textContent = T('nav.data');
  document.querySelector('[data-t="nav.tp"]').textContent = T('nav.tp');
  document.querySelector('.brand-name').textContent = P(C.title);
  const sel = document.querySelector('.lang-select');
  sel.setAttribute('aria-label', T('nav.lang'));
  sel.innerHTML = Object.keys(LANGS).map(k => '<option value="' + k + '"' + (k === LANG ? ' selected' : '') + ' lang="' + k + '">' + LANGS[k].name + '</option>').join('');
  sel.addEventListener('change', () => window.I18N.setLang(sel.value));

  /* ---------------- progress (per browser) ---------------- */
  const KEY = 'pycourse:v1';
  let store = {};
  try { store = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { store = {}; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* private mode */ } };
  // Progress and code are kept per language (the exercises differ slightly between languages).
  const pkey = id => LANG + ':' + id;
  // Class number = position in course.js (the first class is 1). The file names (s00, s01…) never change.
  const numOf = s => C.sessions.indexOf(s) + 1;
  // Practical work (TP) has its own list and numbering: TP 1, TP 2…
  const TPS = C.tps || [];
  const isTP = s => TPS.includes(s);
  const listOf = s => isTP(s) ? TPS : C.sessions;
  const labelOf = s => isTP(s) ? 'TP ' + (TPS.indexOf(s) + 1) : T('lesson.session') + ' ' + numOf(s);
  const findAny = id => C.sessions.find(x => x.id === id) || TPS.find(x => x.id === id);
  const prog = id => (store[pkey(id)] = store[pkey(id)] || {seen: 0, total: 0, done: {}, code: {}, exTotal: 0});

  /* ---------------- loading session files ---------------- */
  const inject = (src, key) => new Promise((res, rej) => {
    const t = document.createElement('script');
    t.src = src + '?v=' + Date.now();
    t.onload = () => { loadingKey = null; SESSIONS[key] ? res(SESSIONS[key]) : rej(new Error(src + ' loaded but did not call Course.session({…}).')); };
    t.onerror = () => { loadingKey = null; rej(new Error('missing: ' + src)); };
    loadingKey = key;
    document.head.appendChild(t);
  });
  const loading = {};
  function loadSession(s) {
    const key = LANG + ':' + s.id;
    if (!loading[key]) {
      loading[key] = inject('sessions/' + LANG + '/' + s.file, key)
        .then(d => ({def: d, fallback: false}),
          e => LANG === 'en' ? Promise.reject(e) : inject('sessions/en/' + s.file, key).then(d => ({def: d, fallback: true})));
      loading[key].catch(() => { delete loading[key]; });
    }
    return loading[key];
  }

  /* ---------------- home ---------------- */
  function home() {
    document.title = P(C.title);
    bar.style.width = '0';
    const phase = (p, list) => {
      list = list || C.sessions.filter(s => s.phase === p.id);
      return '<section class="phase' + (p.id === 'tp' ? ' phase-tp' : '') + '" id="phase-' + p.id + '"><h2>' + esc(P(p.title)) + '</h2><p class="phase-gist">' + esc(P(p.gist)) + '</p><ol class="plan">' +
        list.map(s => {
          const n = isTP(s) ? 'TP' + (TPS.indexOf(s) + 1) : numOf(s), pg = store[pkey(s.id)], pct = pg && pg.total ? Math.round(100 * pg.seen / pg.total) : 0;
          const exd = pg ? Object.keys(pg.done || {}).length : 0;
          const inner = '<span class="plan-num">' + n + '</span>' +
            '<span class="plan-body"><span class="plan-title">' + esc(P(s.title)) + '</span><span class="plan-gist">' + esc(P(s.gist)) + '</span>' +
            (pct ? '<span class="plan-prog"><span style="width:' + pct + '%"></span></span>' : '') + '</span>' +
            '<span class="plan-meta">' +
            (exd ? '<span class="plan-ex">✓ ' + exd + (pg.exTotal ? ' / ' + pg.exTotal : '') + '</span>' : '') +
            '<span class="plan-status">' + (s.status === 'ready' ? T('open') : T('soon')) + '</span></span>';
          return '<li class="' + s.status + '">' + (s.status === 'ready' ? '<a href="#/' + s.id + '">' + inner + '</a>' : '<div class="plan-row">' + inner + '</div>') + '</li>';
        }).join('') + '</ol></section>';
    };
    app.innerHTML = '<main class="home">' +
      '<section class="hero"><div class="hero-art">' + M.mascot('pip', 96) + '</div><div>' +
      '<h1>' + esc(P(C.title)) + '</h1><p class="hero-sub">' + esc(P(C.subtitle)) + '</p>' +
      '<p class="hero-meta">' + esc(P(C.teacher)) + ' · ' + esc(P(C.program)) + ' · ' + esc(C.edition) + ' · ' + C.sessions.length + ' ' + T('home.sessionsOf') + ' ' + esc(C.sessionLength) + '</p></div></section>' +
      '<section class="how"><h2>' + T('home.how') + '</h2><div class="how-grid">' +
      '<div>' + M.mascot('owl', 48) + '<p>' + T('home.predict') + '</p></div>' +
      '<div>' + M.mascot('pip', 48) + '<p>' + T('home.run') + '</p></div>' +
      '<div>' + M.mascot('bug', 48) + '<p>' + T('home.bug') + '</p></div>' +
      '<div>' + M.mascot('ele', 48) + '<p>' + T('home.ele') + '</p></div>' +
      '</div><p class="how-foot">' + T('home.foot') + ' <a href="#/data">' + T('home.datasets') + '</a></p></section>' +
      C.phases.map(p => phase(p)).join('') +
      (TPS.length ? phase(Object.assign({id: 'tp'}, C.tpSection), TPS) : '') + '</main>';
    scrollTo(0, 0);
  }

  /* ---------------- datasets ---------------- */
  function data() {
    document.title = T('data.title') + ' · ' + P(C.short);
    bar.style.width = '0';
    const D = window.DATASETS || {};
    app.innerHTML = '<main class="lesson"><div class="lesson-head"><span class="badge">' + T('nav.data') + '</span><h1>' + T('data.title') + '</h1>' +
      '<p class="lesson-intro">' + T('data.intro') + '</p></div>' +
      Object.keys(D).map(name => {
        const d = D[name], rows = d.csv.trim().split('\n');
        return '<section class="dataset"><h3><code>' + esc(name) + '</code> <span class="muted">' + (rows.length - 1) + ' ' + T('data.rows') + '</span>' +
          (d.fictional ? '<span class="tag tag-fake">' + T('data.fake') + '</span>' : '<span class="tag tag-real">' + T('data.real') + '</span>') + '</h3>' +
          '<p>' + MD.inline(P(d.about)) + '</p>' + (d.source ? '<p class="muted small">' + T('data.source') + ': ' + MD.inline(P(d.source)) + '</p>' : '') +
          '<pre class="csv-preview" dir="ltr">' + esc(rows.slice(0, 6).join('\n')) + (rows.length > 6 ? '\n…' : '') + '</pre>' +
          '<button type="button" class="btn" data-dl="' + esc(name) + '">' + T('data.download') + '</button></section>';
      }).join('') + '<p><a href="#/">' + T('lesson.back') + '</a></p></main>';
    app.querySelectorAll('[data-dl]').forEach(b => b.addEventListener('click', () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([D[b.dataset.dl].csv], {type: 'text/csv'}));
      a.download = b.dataset.dl; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }));
    scrollTo(0, 0);
  }

  /* ---------------- session page ---------------- */
  let current = null;
  async function session(id, start) {
    const s = findAny(id);
    if (!s) return home();
    app.innerHTML = '<main class="lesson"><p class="muted">' + T('lesson.loading') + '</p></main>';
    let got;
    try { got = await loadSession(s); }
    catch (e) { app.innerHTML = '<main class="lesson"><div class="b-error">' + esc(e.message) + '</div><p><a href="#/">' + T('lesson.back') + '</a></p></main>'; return; }
    if (location.hash.replace(/^#\/?/, '').split('/')[0] !== id) return;   // user navigated away meanwhile
    render(s, got.def, got.fallback, start);
  }

  const plain = t => String(t).replace(/[`*_]/g, '');
  // Keep the step in the address (#/s01/9): reload or share the link to land on that step.
  const setHash = (id, n) => { try { history.replaceState(null, '', '#/' + id + '/' + n); } catch (e) {} };

  function render(s, def, fallback, start) {
    const pg = prog(s.id);
    document.title = labelOf(s) + ' · ' + P(s.title) + ' · ' + P(C.short);
    PY.preload();
    let nsPromise = null;
    current = {id: s.id};
    const quiz = {answered: 0, first: 0};
    const ctx = {
      ns: () => (nsPromise = nsPromise || PY.newNamespace()),
      exId: (() => { let k = 0; return () => 'ex' + (++k); })(),
      exNumber: (() => { let k = 0; return () => ++k; })(),
      isDone: x => !!pg.done[x],
      setDone: x => { pg.done[x] = 1; save(); updateBar(); },
      getCode: x => (pg.code && x in pg.code ? pg.code[x] : null),
      setCode: (x, v) => { pg.code = pg.code || {}; if (v == null) delete pg.code[x]; else pg.code[x] = v; save(); },
      quizDone: first => { quiz.answered++; if (first) quiz.first++; updateBar(); }
    };
    const steps = [];
    def.parts.forEach((p, pi) => p.steps.forEach((st, si) => steps.push({part: pi, first: si === 0, st})));
    const total = steps.length;
    pg.total = total;
    let seen = Math.min(Math.max(start || pg.seen || 1, 1), total);

    app.innerHTML = '<main class="lesson">' +
      (fallback ? '<p class="fallback-note">' + T('lesson.fallback') + '</p>' : '') +
      '<div class="lesson-head"><span class="badge' + (isTP(s) ? ' badge-tp' : '') + '">' + esc(labelOf(s)) + '</span><span class="muted">' + esc(C.sessionLength) + '</span>' +
      '<h1>' + esc(P(s.title)) + '</h1>' + (def.intro ? '<p class="lesson-intro">' + MD.inline(def.intro) + '</p>' : '') +
      (s.bridge ? '<div class="bridge">' + MD.inline(P(s.bridge)) + '</div>' : '') +
      (def.goals ? '<div class="goals"><b>' + T('lesson.byEnd') + '</b><ul>' + def.goals.map(g => '<li>' + MD.inline(g) + '</li>').join('') + '</ul></div>' : '') +
      '<div class="lesson-tools"><button type="button" class="btn" data-act="all">' + T('lesson.all') + '</button><button type="button" class="btn" data-act="present">' + T('lesson.present') + '</button>' +
      '<button type="button" class="btn btn-ghost" data-act="restart" title="' + esc(T('lesson.restartTitle')) + '">' + T('lesson.restart') + '</button>' +
      '<button type="button" class="btn btn-ghost" data-act="reset">' + T('lesson.reset') + '</button></div>' +
      '<nav class="toc"><ol>' + def.parts.map((p, k) => '<li><a href="#" data-part="' + k + '"><span>' + (k + 1) + '</span>' + esc(p.title) + '</a></li>').join('') + '</ol></nav></div>' +
      '<div class="steps"></div>' +
      '<div class="continue"><select class="step-jump" aria-label="' + esc(T('lesson.goto')) + '" title="' + esc(T('lesson.goto')) + '">' +
        steps.map((x, i) => '<option value="' + i + '">' + (i + 1) + ' / ' + total + ' · ' + (I18N.rtl ? '\u2067' : '\u2068') + esc(plain(x.st.title || T('lesson.review'))) + '\u2069</option>').join('') + '</select>' +
        '<button type="button" class="btn btn-primary btn-big" data-act="next" title="' + esc(T('lesson.enterHint')) + '">' + T('lesson.continue') + ' <kbd>↵</kbd></button></div>' +
      '<footer class="lesson-foot" hidden></footer>' +
      '<div class="present-bar"><button type="button" class="btn" data-act="prev">' + (I18N.rtl ? '→' : '←') + '</button><span class="present-count"></span><button type="button" class="btn" data-act="pnext">' + (I18N.rtl ? '←' : '→') + '</button><button type="button" class="btn btn-ghost" data-act="exit">' + T('lesson.leave') + '</button></div>' +
      '</main>';
    const host = app.querySelector('.steps'), cont = app.querySelector('.continue'), foot = app.querySelector('.lesson-foot');
    const jump = cont.querySelector('.step-jump'), nextBtn = cont.querySelector('[data-act="next"]');

    const nodes = steps.map((x, i) => {
      const sec = document.createElement('section');
      sec.className = 'step' + (x.st.review ? ' review' : '');
      sec.dataset.i = i;
      sec.hidden = true;
      sec.innerHTML = (x.first ? '<div class="part-title"><span>' + T('lesson.part') + ' ' + (x.part + 1) + '</span>' + esc(def.parts[x.part].title) + '</div>' : '') +
        '<div class="step-head">' + (x.st.review ? M.mascot('owl', 34) : '') + '<span class="step-num">' + (i + 1) + ' / ' + total + '</span><h2>' + MD.inline(x.st.title || T('lesson.review')) + '</h2></div>';
      (x.st.blocks || []).forEach(b => sec.appendChild(Blocks.render(b, ctx)));
      host.appendChild(sec);
      return sec;
    });
    pg.exTotal = ctx.exNumber() - 1 + host.querySelectorAll('.exercise.homework').length;
    save();

    const L = listOf(s), k = L.indexOf(s), prev = L[k - 1], next = L[k + 1];
    const card = (x, dir) => !x ? '<span></span>' : '<a class="nav-card ' + dir + '" href="#/' + x.id + '"><small>' + (dir === 'next' ? T('lesson.next') : T('lesson.prev')) + '</small><b>' + esc(P(x.title)) + '</b></a>';
    foot.innerHTML = '<div class="end">' + M.mascot('pip', 64) + '<div><h3>' + T('lesson.end') + '</h3><p>' + T('lesson.endEx') + ': <b class="end-ex"></b>. ' +
      T('lesson.endQ') + ': <b class="end-q"></b>. ' + T('lesson.saved') + '</p></div></div>' +
      '<div class="nav-cards">' + card(prev, 'prev') + card(next, 'next') + '</div>';

    function updateBar() {
      foot.querySelector('.end-ex').textContent = Object.keys(pg.done).length + ' / ' + pg.exTotal;
      foot.querySelector('.end-q').textContent = quiz.first + ' / ' + quiz.answered;
      bar.style.width = (100 * seen / total) + '%';
    }
    function show(upto, target) {
      seen = Math.min(Math.max(upto, 1), total);
      pg.seen = Math.max(pg.seen || 0, seen); save();
      nodes.forEach((x, i) => { x.hidden = i >= seen; });
      nextBtn.hidden = seen >= total;
      foot.hidden = seen < total;
      jump.value = String(seen - 1);
      setHash(s.id, seen);
      updateBar();
      if (target != null) nodes[target].scrollIntoView({behavior: 'smooth', block: 'start'});
    }
    show(seen);
    // The step menu: jump straight to any step (the steps before it are shown, the ones after are hidden).
    jump.addEventListener('change', () => { const i = +jump.value; show(i + 1, i); jump.blur(); });

    // Presentation mode
    let pIndex = 0;
    const present = i => {
      pIndex = Math.min(Math.max(i, 0), total - 1);
      nodes.forEach((x, k2) => { x.hidden = false; x.classList.toggle('current', k2 === pIndex); });
      app.querySelector('.present-count').textContent = (pIndex + 1) + ' / ' + total;
      pg.seen = Math.max(pg.seen || 0, pIndex + 1); save();
      setHash(s.id, pIndex + 1);
      scrollTo(0, 0);
    };
    const enterPresent = () => { document.body.classList.add('presenting'); present(Math.max(0, seen - 1)); };
    const exitPresent = () => {
      document.body.classList.remove('presenting');
      nodes.forEach(x => x.classList.remove('current'));
      show(Math.max(seen, pIndex + 1), pIndex);
    };
    const fwd = I18N.rtl ? 'ArrowLeft' : 'ArrowRight', back = I18N.rtl ? 'ArrowRight' : 'ArrowLeft';
    current.key = e => {
      if (!document.body.classList.contains('presenting')) {
        // Enter = Continue, unless the student is typing code or using a button, link or menu.
        if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey && !nextBtn.hidden &&
            !e.target.closest('textarea, input, select, button, a, [contenteditable]')) {
          e.preventDefault(); show(seen + 1, seen);
        }
        return;
      }
      if (/^(TEXTAREA|INPUT|SELECT)$/.test(e.target.tagName)) { if (e.key === 'Escape') e.target.blur(); return; }
      if (e.key === fwd || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); present(pIndex + 1); }
      else if (e.key === back || e.key === 'PageUp') { e.preventDefault(); present(pIndex - 1); }
      else if (e.key === 'Escape') exitPresent();
    };

    app.querySelector('.lesson').addEventListener('click', e => {
      const a = e.target.closest('[data-act],[data-part]');
      if (!a) return;
      if (a.dataset.part != null) {
        e.preventDefault();
        const i = steps.findIndex(x => x.part === +a.dataset.part);
        if (document.body.classList.contains('presenting')) present(i); else show(Math.max(seen, i + 1), i);
        return;
      }
      const act = a.dataset.act;
      if (act === 'next') show(seen + 1, seen);
      else if (act === 'all') show(total);
      else if (act === 'present') enterPresent();
      else if (act === 'exit') exitPresent();
      else if (act === 'prev') present(pIndex - 1);
      else if (act === 'pnext') present(pIndex + 1);
      else if (act === 'restart') { nsPromise = null; a.textContent = T('lesson.restarted'); setTimeout(() => { a.textContent = T('lesson.restart'); }, 1500); }
      else if (act === 'reset') {
        if (a.dataset.sure) { delete store[pkey(s.id)]; save(); render(s, def, fallback); return; }
        a.dataset.sure = 1; a.textContent = T('lesson.resetSure');
        setTimeout(() => { delete a.dataset.sure; a.textContent = T('lesson.reset'); }, 3000);
      }
    });
    if (start) nodes[seen - 1].scrollIntoView({block: 'start'}); else scrollTo(0, 0);
  }

  addEventListener('keydown', e => current && current.key && current.key(e));

  /* ---------------- Python status pill ---------------- */
  const pill = document.querySelector('.py-status');
  PY.onState((st, msg) => {
    pill.dataset.state = st;
    pill.textContent = T('py.' + st);
    pill.title = msg || '';
  });

  /* ---------------- router ---------------- */
  function route() {
    document.body.classList.remove('presenting');
    current = null;
    const h = location.hash.replace(/^#\/?/, '');
    if (!h) home();
    else if (h === 'data') data();
    else if (h === 'tp') { home(); const t = document.getElementById('phase-tp'); t && t.scrollIntoView(); }
    else { const [id, n] = h.split('/'); session(id, parseInt(n, 10) || 0); }
  }
  addEventListener('hashchange', route);
  if (Blocks.PROF) document.body.classList.add('prof');
  route();
})();
