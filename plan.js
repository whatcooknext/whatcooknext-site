// Draws the weekly plans from plans.js. Pages say what they want with
// <body data-plan="teaser">, data-plan="full:dec-14-20" or data-plan="archive".
{
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = id => document.getElementById(id);
  const P = window.PLANS || [];
  const meal = (lab, m) => `<div class="meal"><small>${lab}${m[1] ? ' · ' + esc(m[1]) : ''}</small><div>${esc(m[0])}</div>${m[2] ? `<i>${esc(m[2])}</i>` : ''}</div>`;
  const dayCard = ([d, t, c, b, l]) => `<article class="day${c ? '' : ' off'}" style="--c:${c || '#3b2a20'}"><div class="top"><h3>${d}</h3><span class="tag">${esc(t)}</span></div>${meal('Breakfast', b)}${meal('Lunch + dinner', l)}</article>`;
  const teaseCard = ([d, t, c, b, l]) => `<article class="tday${c ? '' : ' off'}" style="--c:${c || '#3b2a20'}"><h3>${d.slice(0, 3)}</h3><span class="tag">${esc(t)}</span><b>${esc(l[0]).replace(/ \+ /g, ' +\u00a0')}</b></article>`;
  const mode = document.body.dataset.plan || '';

  if (mode === 'teaser' && P[0]) {
    const w = P[0];
    if ($('tlabel')) $('tlabel').textContent = w.label;
    if ($('tintro')) $('tintro').textContent = w.intro;
    if ($('tdays')) $('tdays').innerHTML = w.days.map(teaseCard).join('');
  }
  if (mode.startsWith('full:')) {
    const w = P.find(p => p.id === mode.slice(5));
    if (w) {
      if ($('plabel')) $('plabel').textContent = w.label;
      if ($('pintro')) $('pintro').textContent = w.intro;
      if ($('prep')) $('prep').innerHTML = w.prep.map(p => `<li>${esc(p)}</li>`).join('');
      if ($('days')) $('days').innerHTML = w.days.map(dayCard).join('');
      if ($('groc')) {
        if (w.grocery) {
          let n = 0;
          $('groc').innerHTML = w.grocery.map(([h, c, it]) => `<div class="gcol" style="--c:${c}"><h3>${esc(h)}</h3>${it.map(i => `<label><input type="checkbox" id="g${n++}"><span>${esc(i)}</span></label>`).join('')}</div>`).join('');
        } else { const g = $('grocery'); if (g) g.hidden = true; }
      }
    }
  }
  if (mode === 'archive' && $('arch')) {
    $('arch').innerHTML = P.slice(1).map(w => `<a class="acard" href="${w.file}"><span class="chip">Week of ${esc(w.label)}</span><h3>${esc(w.label)}</h3><p>${esc(w.intro)}</p><div class="adays">${w.days.map(d => `<span>${esc(d[0].slice(0, 3))}: ${esc(d[4][0])}</span>`).join('')}</div><em>See the full plan →</em></a>`).join('');
  }
}
