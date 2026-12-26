'use strict';
const GLYPH = {
  logic: '<path d="M8 8h84v84z" fill="var(--ink)"/><path d="M8 8v84h84z" fill="var(--yellow)"/><circle cx="33" cy="67" r="11" fill="var(--ink)"/><circle cx="67" cy="33" r="11" fill="var(--yellow)"/>',
  sets: '<circle cx="36" cy="50" r="30" fill="var(--red)"/><circle cx="64" cy="50" r="30" fill="var(--blue)"/><path d="M50 23.5a30 30 0 0 1 0 53a30 30 0 0 1 0-53" fill="var(--yellow)"/>',
  comb: [0,1,2,3].flatMap(r => range(r + 1).map(k => `<circle cx="${50 - r * 12 + k * 24}" cy="${15 + r * 23}" r="10.5" fill="var(--${k === 0 || k === r ? 'ink' : r === 2 ? 'red' : 'yellow'})"/>`)).join(''),
  graph: '<path d="M18 24L80 16L86 72L40 86L18 24L86 72M80 16L40 86" stroke="var(--ink)" stroke-width="4" fill="none"/><circle cx="18" cy="24" r="11" fill="var(--red)"/><circle cx="80" cy="16" r="11" fill="var(--blue)"/><circle cx="86" cy="72" r="11" fill="var(--yellow)"/><circle cx="40" cy="86" r="11" fill="var(--red)"/>',
  num: (() => { const p = range(7).map(i => { const a = TAU * i * 3 / 7 - Math.PI / 2; return `${50 + 40 * Math.cos(a)} ${50 + 40 * Math.sin(a)}`; }); return `<circle cx="50" cy="50" r="40" fill="var(--yellow)"/><path d="M${p.join('L')}z" stroke="var(--ink)" stroke-width="4" fill="none" stroke-linejoin="round"/>`; })(),
  group: '<path d="M50 60L50 8L95 86z" fill="var(--red)"/><path d="M50 60L95 86L5 86z" fill="var(--blue)"/><path d="M50 60L5 86L50 8z" fill="var(--yellow)"/>',
  galois: '<path d="M50 14L16 50L50 86L84 50z M50 14V86" stroke="var(--ink)" stroke-width="4" fill="none"/><rect x="39" y="3" width="22" height="22" fill="var(--red)"/><rect x="5" y="39" width="22" height="22" fill="var(--blue)"/><rect x="39" y="39" width="22" height="22" fill="var(--yellow)"/><rect x="73" y="39" width="22" height="22" fill="var(--blue)"/><rect x="39" y="75" width="22" height="22" fill="var(--ink)"/>',
  gf: '<path d="M4 14H96M20 14V30M50 14V30M80 14V30" stroke="var(--ink)" stroke-width="4" fill="none"/><rect x="8" y="30" width="24" height="18" fill="var(--red)"/><rect x="38" y="30" width="24" height="36" fill="var(--yellow)"/><rect x="68" y="30" width="24" height="62" fill="var(--blue)"/>',
  zeta: '<rect x="26" y="5" width="48" height="90" fill="var(--yellow)"/><path d="M50 5V95" stroke="var(--ink)" stroke-width="4"/><path d="M4 74H96" stroke="var(--ink)" stroke-width="3"/><circle cx="50" cy="52" r="7" fill="var(--red)"/><circle cx="50" cy="32" r="7" fill="var(--red)"/><circle cx="50" cy="14" r="7" fill="var(--red)"/>',
  fourier: '<circle cx="29" cy="50" r="25" fill="var(--blue)"/><path d="M29 50L46 32" stroke="var(--yellow)" stroke-width="5"/><path d="M46 32C56 18 62 32 68 50S84 82 96 52" stroke="var(--red)" stroke-width="6" fill="none"/>'
};
const glyph = id => { const v = s('svg', {viewBox: '0 0 100 100', 'aria-hidden': 'true'}); v.innerHTML = GLYPH[id]; return v; };
const UC = {logic: 'ink', sets: 'red', comb: 'yellow', graph: 'blue', num: 'yellow', group: 'red', galois: 'blue', fourier: 'red', gf: 'blue', zeta: 'yellow'};
const MAP = {logic: [82, 62], sets: [247, 62], comb: [412, 62], graph: [577, 62], group: [130, 236], num: [330, 236], gf: [530, 236], galois: [110, 412], fourier: [330, 412], zeta: [550, 412]};
const LINKS = [['logic','sets'],['sets','comb'],['comb','graph'],['sets','num'],['sets','group'],['num','group'],['group','galois'],['num','fourier'],['group','fourier'],['comb','gf'],['gf','zeta'],['fourier','zeta']];

const $ = q => document.querySelector(q);
const byId = id => LESSONS.find(l => l.id === id);
const inUnit = id => LESSONS.filter(l => l.unit === id);
const doneIn = id => inUnit(id).filter(l => store.data.done[l.id]).length;
const tick = l => h('span', {class: 'tick' + (store.data.done[l.id] ? ' on' : ''), title: store.data.done[l.id] ? 'Completed' : null});
const DAY = 864e5;
const card = k => { const [id, i] = k.split('#'), l = byId(id); return l && l.quiz[+i] && {k, l, q: l.quiz[+i]}; };
const due = () => Object.keys(store.data.cards).filter(k => store.data.cards[k].due <= Date.now()).map(card).filter(Boolean);

function sidebar(cur) {
  const side = $('#side'), top = side.scrollTop, n = due().length;
  const item = (href, t, on, pre) => h('a', {class: 'i', href, 'aria-current': on ? 'page' : null}, pre, t);
  side.replaceChildren(
    h('a', {class: 'home', href: '#/'}, 'Math Atelier'),
    h('div', {class: 'top'}, item('#/', 'Course map', cur === ''), item('#/review', n ? `Review (${n} due)` : 'Review', cur === 'review'), item('#/glossary', 'Definitions and search', cur === 'glossary')),
    ...UNITS.map(u => h('details', {open: byId(cur)?.unit === u.id}, h('summary', {}, glyph(u.id), h('span', {}, u.title), h('small', {}, `${doneIn(u.id)}/${inUnit(u.id).length}`)),
      inUnit(u.id).map(l => item('#/l/' + l.id, l.title, l.id === cur, tick(l))))),
    h('div', {class: 'foot'}, h('span', {id: 'offline'}, OFF.text), h('button', {onclick: flip}, 'Switch light or dark'),
      h('button', {onclick() { if (confirm('Erase your progress and review history on this device?')) { store.data.done = {}; store.data.cards = {}; store.save(); route(); } }}, 'Reset progress')));
  side.scrollTop = top;
}
function flip() {
  const r = document.documentElement, dark = r.dataset.theme ? r.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
  r.dataset.theme = store.data.theme = dark ? 'light' : 'dark'; store.save(); recolour();
}
function recolour() { readColours(); dispatchEvent(new Event('themechange')); }

function home() {
  const total = LESSONS.length, done = LESSONS.filter(l => store.data.done[l.id]).length;
  const next = LESSONS.find(l => !store.data.done[l.id]) || LESSONS[0], last = byId(store.data.last), go = last && !store.data.done[last.id] ? last : next;
  const svg = s('svg', {viewBox: '0 0 660 500', class: 'map', role: 'group', 'aria-label': 'Map of the subjects. An arrow means: learn this first.'});
  LINKS.forEach(([a, b]) => { const [x, y] = MAP[a], [u, v] = MAP[b], d = Math.hypot(u - x, v - y), k = 58 / d, e = v > y ? 88 / d : k, [X, Y, U, V] = [x + (u - x) * e, y + (v - y) * e, u - (u - x) * k, v - (v - y) * k], t = Math.atan2(v - y, u - x);
    svg.append(s('path', {d: `M${X} ${Y}L${U} ${V}M${U - 10 * Math.cos(t - .5)} ${V - 10 * Math.sin(t - .5)}L${U} ${V}L${U - 10 * Math.cos(t + .5)} ${V - 10 * Math.sin(t + .5)}`, stroke: 'var(--ink)', 'stroke-width': 2.5, fill: 'none'})); });
  UNITS.forEach(u => { const [x, y] = MAP[u.id], g = glyph(u.id); set(g, {x: x - 42, y: y - 42, width: 84, height: 84});
    svg.append(s('a', {href: '#/l/' + (inUnit(u.id).find(l => !store.data.done[l.id]) || inUnit(u.id)[0]).id, 'aria-label': `${u.title}, ${doneIn(u.id)} of ${inUnit(u.id).length} lessons done`}, s('rect', {x: x - 70, y: y - 46, width: 140, height: 130, fill: 'transparent'}), g,
      s('text', {x, y: y + 62, 'text-anchor': 'middle'}, u.short), s('text', {x, y: y + 81, 'text-anchor': 'middle', class: 'sub'}, `${doneIn(u.id)} of ${inUnit(u.id).length}`))); });
  $('main').replaceChildren(
    h('section', {class: 'hero'}, h('div', {}, h('h1', {}, 'Learn abstract mathematics by moving it around'),
      h('p', {}, `${total} short lessons take you from “what is a proof?” to why no formula solves the quintic, how any signal is a sum of circles, and how zeta encodes the primes. Each has something to play with, a worked example and questions that check you understood.`),
      h('p', {}, done ? `You have finished ${done} of ${total} lessons.` : 'The arrows show what to learn first. No background beyond school algebra is needed.'),
      h('a', {class: 'pri', href: '#/l/' + go.id}, (done || last ? 'Continue: ' : 'Start: ') + go.title)), svg),
    h('section', {class: 'units'}, UNITS.map(u => h('div', {class: 'u'}, glyph(u.id), h('div', {}, h('h2', {}, u.title), h('p', {}, u.about)),
      h('ol', {}, inUnit(u.id).map(l => h('li', {}, h('a', {href: '#/l/' + l.id}, tick(l), l.title))))))));
}

function question([q, opts, why], done) { // the first option is the right one; the order is shuffled here
  const order = range(opts.length).sort(() => Math.random() - .5), w = h('p', {class: 'why', 'aria-live': 'polite'});
  const box = h('div', {class: 'q'}, h('p', {html: inline(q)}), h('div', {class: 'op'}, order.map(i => h('button', {html: inline(opts[i]), onclick(e) {
    const ok = i === 0; [...e.currentTarget.parentNode.children].forEach((b, j) => { b.disabled = true; if (order[j] === 0) b.classList.add('ok'); });
    if (!ok) e.currentTarget.classList.add('no'); w.innerHTML = inline((ok ? '**Correct.** ' : '**Not quite.** ') + why); done(ok); }}))), w);
  return box;
}
function grade(k, ok) { // spaced repetition: each success waits longer, a miss comes back at once
  const c = store.data.cards[k] || {box: 0}; c.box = ok ? Math.min(c.box + 1, 6) : 0;
  c.due = Date.now() + [0, 1, 3, 7, 16, 35, 90][c.box] * DAY; store.data.cards[k] = c; store.save();
}
const num = t => { t = t.replace(/[\s,]/g, '').replace(/−/g, '-'); const m = t.match(/^(-?[\d.]+)\/(\d+)$/); return m ? m[1] / m[2] : t !== '' && !isNaN(t) ? +t : null; };
const same = (a, b) => { const x = num(a), y = num(String(b)); return x !== null && y !== null ? Math.abs(x - y) < 1e-6 * Math.max(1, Math.abs(y)) + (String(b).includes('.') ? .006 : 0) : a.replace(/\s/g, '').toLowerCase() === String(b).replace(/\s/g, '').toLowerCase(); };
function practice(fns) {
  const box = h('div', {class: 'prac'}); let right = 0, tried = 0, turn = 0;
  const show = () => { const p = fns[turn++ % fns.length](), inp = h('input', {type: 'text', id: 'ans', autocomplete: 'off', inputmode: 'text'}), res = h('p', {class: 'ans', 'aria-live': 'polite'}); let first = true;
    const next = h('button', {type: 'button', onclick() { show(); $('#ans').focus({preventScroll: true}); }}, 'New problem');
    const reveal = h('button', {type: 'button', onclick() { if (first) { tried++; first = false; } res.innerHTML = inline(`The answer is **${p.a}**. ${p.why}`); reveal.disabled = true; }}, 'Show the answer');
    box.replaceChildren(h('p', {class: 'lbl'}, `Practice, new numbers each time${tried ? `. ${right} of ${tried} right first time` : ''}`), h('p', {html: inline(p.q)}),
      h('form', {onsubmit(e) { e.preventDefault(); if (!inp.value.trim()) return; const ok = same(inp.value, p.a); if (first) { tried++; if (ok) right++; first = false; } res.innerHTML = inline(ok ? `**Correct.** ${p.why}` : '**Not yet.** Try again, or show the answer.'); }}, h('label', {}, 'Your answer', inp), h('button', {class: 'pri'}, 'Check'), reveal, next), res); };
  show(); return box;
}

function lesson(l) {
  const u = UNITS.find(x => x.id === l.unit), uc = UC[u.id], ls = inUnit(u.id), prev = LESSONS[l.n - 1], next = LESSONS[l.n + 1];
  store.data.last = l.id; store.save();
  const art = h('article', {html: blocks(l.body)});
  const hit = {}, status = h('p', {class: 'ui', 'aria-live': 'polite'}), mark = h('button', {onclick() { if (store.data.done[l.id]) delete store.data.done[l.id]; else store.data.done[l.id] = 1; store.save(); upd(); }});
  const upd = () => { mark.textContent = store.data.done[l.id] ? 'Completed. Undo' : 'Mark as completed'; sidebar(l.id); };
  if (l.practice) art.append(h('h2', {}, 'Practise'), practice(l.practice));
  art.append(h('h2', {}, 'Check yourself'), ...l.quiz.map((q, i) => question(q, ok => { hit[i] = ok; grade(`${l.id}#${i}`, ok); const v = Object.values(hit);
    if (v.length === l.quiz.length) { const r = v.filter(Boolean).length; store.data.done[l.id] = 1; store.save(); status.textContent = `${r} of ${v.length} right. ${r === v.length ? 'These will come back in Review in a day or so, to make them stick.' : 'The ones you missed are waiting in Review.'}`; }
    upd(); })), status, mark,
    h('div', {class: 'pn'}, prev ? h('a', {href: '#/l/' + prev.id}, 'Previous: ' + prev.title) : h('span'), next ? h('a', {class: 'pri', href: '#/l/' + next.id}, 'Next: ' + next.title) : h('a', {class: 'pri', href: '#/review'}, 'You reached the end. Review')));
  $('main').replaceChildren(h('header', {class: 'head', style: `--uc:var(--${uc});--ut:${uc === 'yellow' ? '#16140f' : 'var(--bg)'}`}, h('div', {}, h('p', {class: 'ui'}, `${u.title}, lesson ${ls.indexOf(l) + 1} of ${ls.length}`), h('h1', {}, l.title), h('p', {html: inline(l.goal)})), glyph(u.id)), art);
  art.querySelectorAll('.ex').forEach(x => { const b = x.querySelector('.next'); b.onclick = () => { const li = x.querySelector('li[hidden]'); li.hidden = false; const more = x.querySelector('li[hidden]'); if (more) b.textContent = 'Next step'; else b.remove(); }; });
  art.querySelectorAll('[data-lab]').forEach(e => { const d = LABS[e.dataset.lab]; e.append(h('h3', {}, d.title), h('p', {class: 'hint', html: inline(d.hint)})); try { d.run(e, makeUI(e)); } catch (err) { console.error(e.dataset.lab, err); e.append(h('p', {}, 'This lab could not start in your browser: ' + err.message)); } });
  upd();
}

function review() {
  const m = h('div', {class: 'page'}); $('main').replaceChildren(m);
  const seen = Object.keys(store.data.cards).length, d = due().sort(() => Math.random() - .5);
  m.append(h('h1', {}, 'Review'), h('p', {}, 'Questions you have answered come back here after 1, 3, 7, 16, 35 and then 90 days. A miss brings one straight back. Recalling something just before you would forget it is what makes it last.'));
  if (!d.length) { const t = Object.values(store.data.cards).map(c => c.due).sort((a, b) => a - b)[0];
    m.append(h('p', {}, seen ? `Nothing is due now. The next question is due ${new Date(t).toLocaleDateString(undefined, {weekday: 'long', day: 'numeric', month: 'long'})}.` : 'Nothing here yet. Answer the questions at the end of any lesson and they will join this list.'), h('a', {class: 'pri', href: '#/'}, 'Go to the course map')); return; }
  const slot = h('div'); let i = 0; m.append(slot);
  const show = () => { if (i >= d.length) { slot.replaceChildren(h('p', {}, `Finished: ${d.length} reviewed.`), h('button', {onclick: review}, 'Check for more')); return; }
    const c = d[i++]; slot.replaceChildren(h('p', {class: 'ui'}, `${i} of ${d.length}, from `, h('a', {href: '#/l/' + c.l.id}, c.l.title)), question(c.q, ok => { grade(c.k, ok); sidebar('review'); const b = h('button', {class: 'pri', onclick: show}, 'Continue'); slot.append(b); b.focus({preventScroll: true}); })); };
  show();
}

function glossary() {
  const items = LESSONS.flatMap(l => [...l.body.matchAll(/@(def|thm) ([^:\n]+): ([^]+?)(?=\n\s*\n|$)/g)].map(m => ({l, t: m[2], b: m[3], k: m[1]}))).sort((a, b) => a.t.replace(/[^a-z]/gi, '').localeCompare(b.t.replace(/[^a-z]/gi, '')));
  const list = h('dl', {class: 'gl'}), count = h('p', {class: 'ui', 'aria-live': 'polite'});
  const inp = h('input', {type: 'text', id: 'find', placeholder: 'coset, tree, spectrum…', oninput: () => show(inp.value)});
  const show = q => { q = q.trim().toLowerCase(); const hit = items.filter(x => !q || (x.t + x.b).toLowerCase().includes(q)), ls = q ? LESSONS.filter(l => (l.title + l.goal + l.body).toLowerCase().includes(q)) : [];
    count.textContent = `${hit.length} definitions and theorems${q ? `, found in ${ls.length} lessons` : ''}`;
    list.replaceChildren(...(ls.length ? [h('div', {}, h('dt', {}, 'Lessons that mention it'), h('dd', {}, ls.flatMap((l, i) => [i ? ', ' : '', h('a', {href: '#/l/' + l.id}, l.title)])))] : []), ...hit.map(x => h('div', {}, h('dt', {html: inline(x.t)}), h('dd', {}, h('span', {html: inline(x.b.replace(/\n/g, ' '))}), ' ', h('a', {href: '#/l/' + x.l.id}, 'See ' + x.l.title))))); };
  $('main').replaceChildren(h('div', {class: 'page'}, h('h1', {}, 'Definitions and search'), h('label', {class: 'ui', for: 'find'}, 'Find a term or topic '), inp, count, list)); show('');
}

function route() {
  const p = location.hash.replace(/^#\/?/, '').split('/'), l = p[0] === 'l' && byId(p[1]);
  document.body.classList.remove('nav');
  document.title = (l ? l.title : {review: 'Review', glossary: 'Definitions'}[p[0]] || 'Course map') + ' | Math Atelier';
  if (l) lesson(l); else { const cur = p[0] === 'review' || p[0] === 'glossary' ? p[0] : ''; ({review, glossary})[cur]?.() ?? (cur || home()); sidebar(cur); }
  scrollTo(0, 0);
}

/* Offline status */
const OFF = {text: location.protocol === 'file:' ? 'Running from your disk. No connection needed.' : 'Saving a copy for offline use…', set(t) { this.text = t; const e = $('#offline'); if (e) e.textContent = t; }};
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(() => OFF.set('Saved on this device. Works offline.')).catch(() => OFF.set('Offline copy could not be saved in this browser.'));
} else if (location.protocol !== 'file:') OFF.set('This browser cannot save an offline copy here.');

store.load();
if (store.data.theme) document.documentElement.dataset.theme = store.data.theme;
readColours();
matchMedia('(prefers-color-scheme:dark)').addEventListener('change', recolour);
$('#menu').onclick = () => { document.body.classList.toggle('nav'); $('#side a')?.focus(); };
$('#shade').onclick = () => document.body.classList.remove('nav');
addEventListener('keydown', e => { if (e.key === 'Escape') document.body.classList.remove('nav'); });
$('#side').addEventListener('click', e => { if (e.target.closest('a')) document.body.classList.remove('nav'); });
addEventListener('hashchange', route);
route();
