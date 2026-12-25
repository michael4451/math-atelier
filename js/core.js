'use strict';
/* Shared helpers: DOM, light markup, lab controls, storage. */
const R = String.raw;
const UNITS = [], LESSONS = [], LABS = {};
const unit = u => UNITS.push(u);
const L = l => { l.n = LESSONS.length; l.unit = UNITS[UNITS.length - 1].id; LESSONS.push(l); };
const lab = (name, title, hint, run) => { LABS[name] = {title, hint, run}; };

const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const mod = (a, n) => ((a % n) + n) % n;
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[rnd(0, a.length - 1)];
const fact = n => n < 2 ? 1 : n * fact(n - 1);
const choose = (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
const range = n => Array.from({length: n}, (_, i) => i);
const TAU = 2 * Math.PI;

function inline(s) {
  const keep = [];
  s = s.replace(/\$([^$]+)\$/g, (_, t) => { keep.push(texToMathML(t)); return `\u0001${keep.length - 1}\u0002`; });
  s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^\w*])\*([^*\s][^*]*?)\*/g, '$1<em>$2</em>');
  s = s.replace(/\[\[([\w-]+)\|([^\]]+)\]\]/g, '<a href="#/l/$1">$2</a>');
  // keep punctuation glued to the formula it follows
  return s.replace(/(\S*?)\u0001(\d+)\u0002([.,;:!?)]*)/g, (_, a, i, b) => (a || b) && !/[<>]/.test(a) ? `<span class="nb">${a}${keep[i]}${b}</span>` : a + keep[i] + b).replace(/\u0001(\d+)\u0002/g, (_, i) => keep[i]);
}
/* Block markup: blank-line separated. ## heading, - list, $$math$$, @lab, @def, @thm, @proof, @idea, @trap, @ex */
function blocks(src) {
  const box = (cls, label, body) => `<div class="${cls}"><p class="lbl">${label}</p>${body}</div>`;
  const paras = t => t.split('\n').map(x => `<p>${inline(x)}</p>`).join('');
  return src.trim().split(/\n\s*\n/).map(b => {
    b = b.trim(); let m;
    if (b.startsWith('## ')) return `<h2>${inline(b.slice(3))}</h2>`;
    if (b.startsWith('$$')) return `<div class="disp">${texToMathML(b.replace(/^\$\$|\$\$$/g, ''), true)}</div>`;
    if (b.startsWith('- ')) return `<ul>${b.split(/\n- /).map(x => `<li>${inline(x.replace(/^- /, ''))}</li>`).join('')}</ul>`;
    if ((m = b.match(/^@lab (\w+)/))) return `<section class="lab" data-lab="${m[1]}"></section>`;
    if ((m = b.match(/^@def ([^:]+): ([^]+)/))) return box('def', `Definition: ${inline(m[1])}`, paras(m[2]));
    if ((m = b.match(/^@thm ([^:]+): ([^]+)/))) return box('thm', inline(m[1]), paras(m[2]));
    if ((m = b.match(/^@idea ([^]+)/))) return box('idea', 'The idea to keep', paras(m[1]));
    if ((m = b.match(/^@trap ([^]+)/))) return box('trap', 'Common mistake', paras(m[1]));
    if ((m = b.match(/^@proof ([^]+)/))) return `<details class="proof"><summary>Why is this true?</summary>${paras(m[1])}</details>`;
    if ((m = b.match(/^@ex ([^\n]+)\n([^]+)/))) return `<div class="ex"><p class="lbl">Worked example</p><p><strong>${inline(m[1])}</strong></p><ol>${m[2].split('\n').map(x => `<li hidden>${inline(x)}</li>`).join('')}</ol><button class="next">Show the first step</button></div>`;
    if (b.startsWith('<')) return b.replace(/\$([^$]+)\$/g, (_, t) => texToMathML(t));
    return `<p>${inline(b.replace(/\n/g, ' '))}</p>`;
  }).join('\n');
}

/* ---- DOM (browser only below) ---- */
function h(tag, at = {}, ...kids) {
  const e = document.createElement(tag); set(e, at); add(e, kids); return e;
}
function s(tag, at = {}, ...kids) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag); set(e, at); add(e, kids); return e;
}
function set(e, at) { for (const k in at) { const v = at[k]; if (v == null || v === false) continue; if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'html') e.innerHTML = v; else e.setAttribute(k, v === true ? '' : v); } }
function add(e, kids) { kids.flat().forEach(k => k != null && e.append(k)); }

const store = {
  key: 'math-atelier:v1',
  data: {done: {}, cards: {}, theme: '', last: ''},
  load() { try { Object.assign(this.data, JSON.parse(localStorage.getItem(this.key) || '{}')); } catch (e) { /* private mode: progress lasts for this visit */ } },
  save() { try { localStorage.setItem(this.key, JSON.stringify(this.data)); } catch (e) { /* as above */ } }
};
const COL = {};
function readColours() {
  const c = getComputedStyle(document.documentElement);
  for (const k of ['bg','ink','mute','line','panel','red','blue','yellow','green','violet']) COL[k] = c.getPropertyValue('--' + k).trim();
  COL.set = [COL.red, COL.blue, COL.yellow, COL.green, COL.violet, COL.mute];
}
const REDUCED = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
let uid = 0;

/* Every lab receives (el, ui). Controls are appended in the order they are created. */
function makeUI(el) {
  let row = null;
  const ctl = () => row || (row = el.appendChild(h('div', {class: 'ctl'})));
  const ui = {
    row() { row = null; return ctl(); },
    btn(label, on, cls = '') { const b = h('button', {class: cls, type: 'button', onclick: on}, label); ctl().append(b); return b; },
    slider(label, min, max, step, val, on, fmt = v => v) {
      const id = 'c' + ++uid, o = h('output', {for: id}, String(fmt(val)));
      const i = h('input', {type: 'range', id, min, max, step, value: val, oninput() { o.textContent = fmt(+i.value); on && on(+i.value); }});
      ctl().append(h('div', {class: 'sl'}, h('label', {for: id}, label), i, o));
      return {get v() { return +i.value; }, set v(x) { i.value = x; o.textContent = fmt(+i.value); }, el: i, limit(m) { i.max = m; o.textContent = fmt(+i.value); }};
    },
    choice(label, opts, val, on) {
      const id = 'c' + ++uid;
      const sel = h('select', {id, onchange() { on(sel.value); }}, opts.map(o => { const [v, t] = Array.isArray(o) ? o : [o, o]; return h('option', {value: v, selected: String(v) === String(val)}, String(t)); }));
      ctl().append(h('div', {class: 'sel'}, h('label', {for: id}, label), sel));
      return {get v() { return sel.value; }, set v(x) { sel.value = x; }};
    },
    check(label, val, on) { const i = h('input', {type: 'checkbox', checked: val, onchange() { on(i.checked); }}); ctl().append(h('label', {class: 'chk'}, i, label)); return {get v() { return i.checked; }, set v(x) { i.checked = x; }}; },
    text(label, val, on) { const id = 'c' + ++uid, i = h('input', {type: 'text', id, value: val, autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', oninput() { on(i.value); }}); ctl().append(h('div', {class: 'sel wide'}, h('label', {for: id}, label), i)); return i; },
    out(cls = 'out') { row = null; const d = h('div', {class: cls, 'aria-live': 'polite'}); el.append(d); let last; return {el: d, set(t) { if (t !== last) { last = t; d.innerHTML = t.split('\n').map(x => `<p>${inline(x)}</p>`).join(''); } }}; },
    box(cls = '') { row = null; const d = h('div', {class: cls}); el.append(d); return d; },
    svg(w, ht, label) { row = null; const v = s('svg', {viewBox: `0 0 ${w} ${ht}`, role: 'group', 'aria-label': label || 'Interactive figure'}); el.append(h('div', {class: 'fig'}, v)); return v; },
    /* draw(ctx, w, h) is called on size, theme and manual changes */
    canvas(aspect, draw, o = {}) {
      row = null;
      const c = h('canvas', {role: 'img', 'aria-label': o.label || 'Figure for this lab; its state is described in the text below it'}), x = c.getContext('2d'), v = {el: c, w: 0, h: 0};
      (o.into || el).append(c);
      v.draw = () => { if (!v.w) return; x.setTransform(v.d, 0, 0, v.d, 0, 0); x.clearRect(0, 0, v.w, v.h); x.lineCap = x.lineJoin = 'round'; x.font = '14px system-ui, sans-serif'; draw(x, v.w, v.h); };
      const size = () => { const w = c.clientWidth; if (!w) return; v.w = w; v.h = Math.round(Math.min(Math.max(w * aspect, o.min || 0), o.max || 520)); v.d = Math.min(devicePixelRatio || 1, 2.5); c.width = v.w * v.d; c.height = v.h * v.d; c.style.height = v.h + 'px'; v.draw(); };
      const ro = new ResizeObserver(() => { if (c.clientWidth !== v.w) size(); }); ro.observe(c);
      const mq = () => c.isConnected ? v.draw() : removeEventListener('themechange', mq); addEventListener('themechange', mq);
      v.drag = (down, move, up) => { c.style.touchAction = 'none'; c.style.cursor = 'pointer'; let on = false;
        const xy = e => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
        c.addEventListener('pointerdown', e => { on = down(...xy(e)) !== false; if (on) { c.setPointerCapture(e.pointerId); e.preventDefault(); } });
        c.addEventListener('pointermove', e => on && move && move(...xy(e)));
        const end = e => { if (on) { on = false; up && up(...xy(e)); } }; c.addEventListener('pointerup', end); c.addEventListener('pointercancel', end); };
      return v;
    },
    /* Animation that stops with the page, pauses off-screen, and starts paused for reduced motion */
    loop(step, auto = true) {
      let run = auto && !REDUCED, vis = true, t0 = 0;
      const b = ui.btn(run ? 'Pause' : 'Play', () => { run = !run; b.textContent = run ? 'Pause' : 'Play'; });
      new IntersectionObserver(e => { vis = e[e.length - 1].isIntersecting; }).observe(el);
      const f = t => { if (!el.isConnected) return; if (run && vis) step(Math.min((t - t0) / 1000, .05)); t0 = t; requestAnimationFrame(f); };
      requestAnimationFrame(f);
      return {get on() { return run; }, set on(v) { run = v; b.textContent = run ? 'Pause' : 'Play'; }};
    }
  };
  return ui;
}
/* Canvas drawing shorthands */
const line = (c, pts, col, w = 2, close) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); if (close) c.closePath(); c.strokeStyle = col; c.lineWidth = w; c.stroke(); };
const dot = (c, x, y, r, col, ring) => { c.beginPath(); c.arc(x, y, r, 0, TAU); if (col) { c.fillStyle = col; c.fill(); } if (ring) { c.strokeStyle = ring; c.lineWidth = 2; c.stroke(); } };
const label = (c, t, x, y, col = COL.ink, al = 'center', font) => { c.fillStyle = col; c.textAlign = al; c.textBaseline = 'middle'; if (font) c.font = font; c.fillText(t, x, y); };
const arrow = (c, x0, y0, x1, y1, col, w = 2.5) => { const a = Math.atan2(y1 - y0, x1 - x0), l = Math.hypot(x1 - x0, y1 - y0), k = Math.min(9, l / 2); line(c, [[x0, y0], [x1, y1]], col, w); line(c, [[x1 - k * Math.cos(a - .5), y1 - k * Math.sin(a - .5)], [x1, y1], [x1 - k * Math.cos(a + .5), y1 - k * Math.sin(a + .5)]], col, w); };
const onFill = col => col === COL.yellow ? '#111' : (col === COL.panel ? COL.ink : COL.bg);
