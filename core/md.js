/* Tiny Markdown for lesson text. Each argument given to text() / note() is one line.
   Supported:  **bold**  *italic*  `code`  [link](url)
               "- item"  "1. item"  "### Heading"  "> quote"  "| a | b |" tables
               "```" … "```"  a block shown exactly as typed (spaces kept), e.g. a program's input or output
   Raw HTML is allowed too. */
(function () {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

  function inline(s) {
    const keep = [];
    const hold = html => '\u0000' + (keep.push(html) - 1) + '\u0000';
    s = String(s)
      .replace(/`([^`]+)`/g, (m, c) => hold('<code>' + esc(c) + '</code>'))
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, t, u) => hold('<a href="' + esc(u) + '" target="_blank" rel="noopener">' + t + '</a>'))
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*\w])\*(\S(?:[^*\n]*\S)?)\*(?!\w)/g, '$1<em>$2</em>');
    return s.replace(/\u0000(\d+)\u0000/g, (m, i) => keep[+i]);
  }

  function render(lines) {
    const out = [];
    let list = null, table = null, pre = null;
    const flush = () => {
      if (list) { out.push('<' + list.tag + '>' + list.items.map(i => '<li>' + inline(i) + '</li>').join('') + '</' + list.tag + '>'); list = null; }
      if (table) {
        const rows = table.filter(r => !/^\|?\s*:?-{2,}/.test(r)).map(r => r.replace(/^\||\|$/g, '').split('|').map(c => c.trim()));
        out.push('<div class="md-table"><table><thead><tr>' + rows[0].map(c => '<th>' + inline(c) + '</th>').join('') + '</tr></thead><tbody>' +
          rows.slice(1).map(r => '<tr>' + r.map(c => '<td>' + inline(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>');
        table = null;
      }
    };
    lines.flatMap(l => String(l).split('\n')).forEach(raw => {
      const l = raw.trimEnd();
      let m;
      if (pre) {
        if (/^\s*```\s*$/.test(l)) { out.push('<pre class="md-pre" dir="ltr">' + esc(pre.join('\n')) + '</pre>'); pre = null; }
        else pre.push(l);
        return;
      }
      if (/^\s*```/.test(l)) { flush(); pre = []; return; }
      if (/^\|/.test(l)) { if (list) flush(); (table = table || []).push(l); return; }
      if (table) flush();
      if ((m = l.match(/^\s*[-•]\s+(.*)$/))) { if (!list || list.tag !== 'ul') { flush(); list = {tag: 'ul', items: []}; } list.items.push(m[1]); return; }
      if ((m = l.match(/^\s*\d+[.)]\s+(.*)$/))) { if (!list || list.tag !== 'ol') { flush(); list = {tag: 'ol', items: []}; } list.items.push(m[1]); return; }
      flush();
      if (!l.trim()) return;
      if ((m = l.match(/^(#{2,4})\s+(.*)$/))) { out.push('<h' + (m[1].length + 1) + '>' + inline(m[2]) + '</h' + (m[1].length + 1) + '>'); return; }
      if ((m = l.match(/^>\s?(.*)$/))) { out.push('<blockquote>' + inline(m[1]) + '</blockquote>'); return; }
      out.push(/^\s*</.test(l) ? l : '<p>' + inline(l) + '</p>');
    });
    flush();
    if (pre) out.push('<pre class="md-pre" dir="ltr">' + esc(pre.join('\n')) + '</pre>');
    return out.join('');
  }

  window.MD = {render, inline, esc};
})();
