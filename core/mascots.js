/* Mascots. Each one has a single job, so students learn to read them at a glance:
   pip  (snake)    = guide / example
   owl             = "What do you think?" (questions)
   bug             = trap / common mistake
   ele  (elephant) = remember this
   Eyes blink and follow the pointer. */
(function () {
  const INK = '#1c2230';
  const eye = (x, y, r = 5.2, p = 2.4) =>
    '<g class="m-eye"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="1.4"/>' +
    '<circle class="m-pupil" cx="' + x + '" cy="' + y + '" r="' + p + '" fill="' + INK + '"/></g>';

  const ART = {
    pip: '<path d="M8 56c2-10 16-8 22-12s4-12-2-16" fill="none" stroke="#f2c230" stroke-width="10" stroke-linecap="round"/>' +
      '<path d="M8 56c2-10 16-8 22-12s4-12-2-16" fill="none" stroke="#d9a516" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round"/>' +
      '<ellipse cx="34" cy="20" rx="17" ry="14" fill="#3776ab"/>' +
      eye(28, 17) + eye(40, 17) +
      '<path d="M30 27q4 3 8 0" fill="none" stroke="' + INK + '" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path class="m-tongue" d="M34 33v5m0 0l-2.5 3m2.5-3l2.5 3" stroke="#d6453d" stroke-width="1.8" fill="none" stroke-linecap="round"/>',
    owl: '<path d="M14 14l6 8M50 14l-6 8" stroke="#7a5a3a" stroke-width="5" stroke-linecap="round"/>' +
      '<ellipse cx="32" cy="36" rx="20" ry="22" fill="#9b7350"/>' +
      '<ellipse cx="32" cy="44" rx="12" ry="12" fill="#e9d4b4"/>' +
      '<circle cx="24" cy="29" r="9" fill="#f4e7cf"/><circle cx="40" cy="29" r="9" fill="#f4e7cf"/>' +
      eye(24, 29, 5.5, 3) + eye(40, 29, 5.5, 3) +
      '<path d="M29 36l3 5 3-5z" fill="#e8962e"/>',
    bug: '<path d="M24 14l-5-8M40 14l5-8" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M12 34h-6M12 44l-6 4M52 34h6M52 44l6 4" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>' +
      '<circle cx="32" cy="38" r="20" fill="#d6453d"/>' +
      '<path d="M32 18v40" stroke="' + INK + '" stroke-width="2"/>' +
      '<circle cx="22" cy="44" r="3.5" fill="' + INK + '"/><circle cx="43" cy="46" r="3" fill="' + INK + '"/><circle cx="41" cy="34" r="2.6" fill="' + INK + '"/>' +
      '<ellipse cx="32" cy="20" rx="12" ry="9" fill="' + INK + '"/>' +
      eye(27, 19, 4.2, 2) + eye(37, 19, 4.2, 2),
    ele: '<circle cx="14" cy="30" r="12" fill="#b9c0cc"/><circle cx="50" cy="30" r="12" fill="#b9c0cc"/>' +
      '<circle cx="14" cy="30" r="7" fill="#e9b8c2"/><circle cx="50" cy="30" r="7" fill="#e9b8c2"/>' +
      '<ellipse cx="32" cy="30" rx="16" ry="17" fill="#9aa3b2"/>' +
      '<path d="M32 38c0 8 0 12-4 16" fill="none" stroke="#9aa3b2" stroke-width="8" stroke-linecap="round"/>' +
      eye(26, 26, 4.4, 2.1) + eye(38, 26, 4.4, 2.1) +
      '<path d="M26 40q-3 4-7 3M38 40q3 4 7 3" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
  };
  const T = window.I18N.t;
  const LABEL = {pip: T('m.pip'), owl: T('m.owl'), bug: T('m.bug'), ele: T('m.ele')};

  function mascot(name, size) {
    const n = ART[name] ? name : 'pip';
    return '<span class="mascot mascot-' + n + '"' + (size ? ' style="width:' + size + 'px;height:' + size + 'px"' : '') +
      ' aria-hidden="true"><svg viewBox="0 0 64 64">' + ART[n] + '</svg></span>';
  }

  // Pupils follow the pointer (cheap: one rAF per move, only mascots on screen).
  let raf = 0, px = 0, py = 0;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced) {
    addEventListener('pointermove', e => {
      px = e.clientX; py = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        document.querySelectorAll('.mascot').forEach(m => {
          const r = m.getBoundingClientRect();
          if (r.bottom < 0 || r.top > innerHeight) return;
          const dx = px - (r.left + r.width / 2), dy = py - (r.top + r.height / 2), d = Math.hypot(dx, dy) || 1;
          const k = Math.min(1.8, d / 60);
          m.querySelectorAll('.m-pupil').forEach(p => p.setAttribute('transform', 'translate(' + (dx / d * k).toFixed(2) + ' ' + (dy / d * k).toFixed(2) + ')'));
        });
      });
    }, {passive: true});
  }

  window.Mascots = {mascot, LABEL, names: Object.keys(ART)};
})();
