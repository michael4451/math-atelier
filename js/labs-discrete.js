'use strict';
/* Labs: logic, sets, combinatorics, numbers */

/* Parse a propositional formula; returns {vars, f(env)}. Precedence: not, and, or, ->, <-> */
function parseLogic(src) {
  const t = src.replace(/<->|<=>|↔|⇔|\biff\b/gi, '=').replace(/->|=>|→|⇒|\bimplies\b/gi, '>').replace(/\bnot\b|!|~|¬/gi, '!').replace(/\band\b|&&?|∧/gi, '&').replace(/\bor\b|\|\|?|∨/gi, '|').replace(/\s+/g, '');
  let p = 0; const vars = new Set();
  const bin = (op, sub, f, right) => function me() { let a = sub(); while (t[p] === op) { p++; const b = right ? me() : sub(), a0 = a; a = e => f(a0(e), b(e)); } return a; };
  const atom = () => { const c = t[p++]; if (c === '!') { const a = atom(); return e => !a(e); } if (c === '(') { const a = iff(); if (t[p++] !== ')') throw new Error('a bracket is not closed'); return a; }
    if (/^[a-z]$/i.test(c || '')) { vars.add(c); return e => e[c]; } throw new Error(c ? `“${c}” is not expected there` : 'the formula stops too early'); };
  const and = bin('&', atom, (a, b) => a && b), or = bin('|', and, (a, b) => a || b), imp = bin('>', or, (a, b) => !a || b, true), iff = bin('=', imp, (a, b) => a === b);
  const f = iff(); if (p < t.length) throw new Error(`“${t[p]}” is not expected there`);
  if (vars.size > 4) throw new Error('use at most four letters');
  return {vars: [...vars].sort(), f};
}
lab('truth', 'Truth table machine', 'Type any formula with letters and **not, and, or, ->, <->**. The table tests every possible world. Try to write a formula that is true in every row.', (el, ui) => {
  const inp = ui.text('Formula', '(p -> q) <-> (not p or q)', () => run()); ui.row();
  [['Contrapositive', '(p -> q) <-> (not q -> not p)'], ['Converse', '(p -> q) <-> (q -> p)'], ['De Morgan', 'not (p and q) <-> (not p or not q)'], ['Contradiction', 'p and not p'], ['Modus ponens', '(p and (p -> q)) -> q']].forEach(([n, f]) => ui.btn(n, () => { inp.value = f; run(); }));
  const tb = ui.box('tbl'), out = ui.out();
  function run() {
    let r; try { r = parseLogic(inp.value); } catch (e) { tb.innerHTML = ''; return out.set('Cannot read that yet: ' + esc(e.message) + '.'); }
    const k = r.vars.length, rows = range(1 << k).map(i => { const e = {}; r.vars.forEach((v, j) => e[v] = !(i >> (k - 1 - j) & 1)); return [...r.vars.map(v => e[v]), r.f(e)]; });
    tb.innerHTML = `<table><tr>${r.vars.map(v => `<th>${v}</th>`).join('')}<th>result</th></tr>${rows.map(x => `<tr>${x.map((v, i) => `<td style="${i === k ? `background:var(--${v ? 'blue' : 'red'});color:var(--bg);font-weight:650` : ''}">${v ? 'true' : 'false'}</td>`).join('')}</tr>`).join('')}</table>`;
    const n = rows.filter(x => x[k]).length;
    out.set(n === rows.length ? '**Always true.** This is a tautology: a law of logic you may use in any proof.' : n === 0 ? '**Never true.** This is a contradiction. Reaching one is how proof by contradiction ends.' : `True in ${n} of ${rows.length} worlds. Any false row is a **counterexample**: one is enough to stop this being a law.`);
  }
  run();
});
lab('gnomon', 'Induction you can see', 'Each new L-shaped layer is the next odd number. Slide $n$ and ask: if the picture is a perfect square now, why must it still be one after the next layer?', (el, ui) => {
  const n = ui.slider('n, layers', 1, 12, 1, 4, () => up()), cv = ui.canvas(.6, (c, w, ht) => { const u = Math.min(ht / 12.6, w / 12.6), N = n.v; range(N).forEach(i => range(N).forEach(j => { const k = Math.max(i, j); c.fillStyle = COL.set[k % 3]; c.fillRect(j * u + (w - N * u) / 2, ht - (i + 1) * u, u - 2, u - 2); })); }, {max: 340}), out = ui.out();
  const up = () => { const N = n.v; cv.draw(); out.set(`${range(N).map(i => 2 * i + 1).join(' + ')} = ${N * N} = ${N}²\nThe next layer adds ${2 * N + 1} squares: ${N} along one side, ${N} along the other and 1 in the corner. ${N}² + ${2 * N + 1} = ${(N + 1) ** 2} = ${N + 1}².`); }; up();
});

const SETX = {
  'A ∪ B': b => b[0] || b[1], 'A ∩ B': b => b[0] && b[1], 'A ∖ B': b => b[0] && !b[1], 'A △ B (exactly one)': b => b[0] !== b[1], 'complement of A': b => !b[0],
  'A ∩ (B ∪ C)': b => b[0] && (b[1] || b[2]), '(A ∩ B) ∪ (A ∩ C)': b => (b[0] && b[1]) || (b[0] && b[2]), '(A ∪ B) ∖ C': b => (b[0] || b[1]) && !b[2], 'complement of (A ∪ B)': b => !(b[0] || b[1]), '(not A) ∩ (not B)': b => !b[0] && !b[1], 'A △ B △ C': b => (b[0] + b[1] + b[2]) % 2 === 1
};
lab('venn', 'Venn diagram workshop', 'Pick an expression to see it, or press **Challenge** and shade the right regions yourself by tapping them. Find two different expressions with the same picture: that is a set identity.', (el, ui) => {
  const names = Object.keys(SETX); let on = new Set(), quiz = null;
  const bits = m => [0, 1, 2].map(i => m >> i & 1), fill = nm => new Set(range(8).filter(m => SETX[nm](bits(m))));
  const sel = ui.choice('Expression', names, names[5], v => { quiz = null; on = fill(v); up(); });
  ui.btn('Challenge', () => { quiz = pick(names.filter(x => x !== quiz)); on = new Set(); up(); }); ui.btn('Clear', () => { on = new Set(); up(); });
  const geo = (w, ht) => { const r = ht * .29; return [[w / 2 - r * .62, ht * .37, r], [w / 2 + r * .62, ht * .37, r], [w / 2, ht * .64, r]]; };
  const cv = ui.canvas(.62, (c, w, ht) => {
    const g = geo(w, ht);
    on.forEach(m => { c.save(); g.forEach(([x, y, r], i) => { c.beginPath(); if (!(m >> i & 1)) c.rect(-1, -1, w + 2, ht + 2); c.arc(x, y, r, 0, TAU); c.clip('evenodd'); }); c.fillStyle = COL.yellow; c.fillRect(0, 0, w, ht); c.restore(); });
    g.forEach(([x, y, r], i) => { dot(c, x, y, r, null, null); c.strokeStyle = [COL.red, COL.blue, COL.ink][i]; c.lineWidth = 4; c.stroke(); });
    c.strokeStyle = COL.ink; c.lineWidth = 2; c.strokeRect(1, 1, w - 2, ht - 2);
    const f = '600 20px system-ui'; label(c, 'A', g[0][0] - g[0][2] * 1.12, g[0][1] - g[0][2] * .55, COL.ink, 'center', f); label(c, 'B', g[1][0] + g[1][2] * 1.12, g[1][1] - g[1][2] * .55, COL.ink, 'center', f); label(c, 'C', g[2][0] + g[2][2] * 1.1, g[2][1] + g[2][2] * .55, COL.ink, 'center', f);
  }, {max: 400});
  cv.drag((x, y) => { const m = geo(cv.w, cv.h).reduce((a, [X, Y, r], i) => a | (Math.hypot(x - X, y - Y) < r) << i, 0); on.has(m) ? on.delete(m) : on.add(m); up(); return false; });
  const out = ui.out();
  const up = () => { cv.draw(); const eq = names.filter(n => { const f = fill(n); return f.size === on.size && [...f].every(x => on.has(x)); });
    if (quiz) return out.set(eq.includes(quiz) ? `**Yes, that is ${quiz}.** Press Challenge for another.` : `Shade **${quiz}**. Tap a region to switch it on or off.`);
    out.set(eq.length > 1 ? `The same regions come from **${eq.join('** and **')}**. Equal pictures in every region prove the sets are always equal.` : eq.length ? `Shaded: **${eq[0]}**.` : `${on.size} of 8 regions shaded.`); };
  on = fill(sel.v); up();
});
lab('power', 'Subsets are switches', 'Every subset is a row of yes/no answers, one per element. Tap elements in and out and watch the binary number.', (el, ui) => {
  const E = ['a','b','c','d','e']; let m = 5; const n = ui.slider('Elements', 0, 5, 1, 3, () => { m &= (1 << n.v) - 1; up(); });
  const sw = ui.box('chips'), out = ui.out(), all = ui.box('chips scrolly');
  const nm = (x, k) => x ? '{' + range(k).filter(i => x >> i & 1).map(i => E[i]).join(', ') + '}' : '∅';
  const up = () => { const k = n.v; sw.replaceChildren(...range(k).map(i => h('button', {'aria-pressed': String(!!(m >> i & 1)), onclick() { m ^= 1 << i; up(); }}, `${E[i]}: ${m >> i & 1 ? 'in' : 'out'}`)));
    all.replaceChildren(...range(1 << k).map(x => h('span', {class: x === m ? 'hi' : ''}, nm(x, k))));
    out.set(`Your subset is **${nm(m, k)}**, switch code ${range(k).map(i => m >> i & 1).join('') || '(no switches)'}.\n${k} switches with 2 positions each give $2^{${k}} = ${1 << k}$ subsets, all listed below.`); }; up();
});
const RELS = {'same remainder mod 3': (a, b) => a % 3 === b % 3, 'same remainder mod 4': (a, b) => a % 4 === b % 4, 'same number of letters in English': (a, b) => { const w = [4,3,3,5,4,4,3,5,5,4,3,6]; return w[a] === w[b]; }, 'a ≤ b': (a, b) => a <= b, 'a and b differ by at most 1': (a, b) => Math.abs(a - b) <= 1, 'a divides b': (a, b) => a === 0 ? b === 0 : b % a === 0, 'a ≠ b': (a, b) => a !== b};
lab('relation', 'Is it an equivalence?', 'Row $a$, column $b$: a filled square means “$a$ is related to $b$”. An equivalence relation always sorts into solid blocks. Turn on sorting to see them.', (el, ui) => {
  const names = Object.keys(RELS), sel = ui.choice('Relation on 0 to 11', names, names[0], () => up()), srt = ui.check('Sort related numbers together', false, () => up());
  let ord = range(12), cls = null; const cv = ui.canvas(1, (c, w) => { const u = w / 13, f = RELS[sel.v]; ord.forEach((a, i) => { label(c, a, u / 2, (i + 1.5) * u); label(c, a, (i + 1.5) * u, u / 2); ord.forEach((b, j) => { c.fillStyle = f(a, b) ? (cls ? COL.set[cls.findIndex(k => k.includes(a)) % 6] : COL.ink) : COL.panel; c.fillRect((j + 1) * u + 1, (i + 1) * u + 1, u - 2, u - 2); }); }); }, {max: 420, label: 'Relation matrix'});
  cv.el.style.maxWidth = '420px'; const out = ui.out();
  const up = () => { const f = RELS[sel.v], N = range(12), bad = []; let x;
    if ((x = N.find(a => !f(a, a))) !== undefined) bad.push(`Not reflexive: ${x} is not related to itself.`);
    outer: for (const a of N) for (const b of N) if (f(a, b) && !f(b, a)) { bad.push(`Not symmetric: ${a} is related to ${b}, but ${b} is not related to ${a}.`); break outer; }
    outer2: for (const a of N) for (const b of N) for (const c of N) if (f(a, b) && f(b, c) && !f(a, c)) { bad.push(`Not transitive: ${a} to ${b} and ${b} to ${c}, but not ${a} to ${c}.`); break outer2; }
    cls = null; if (!bad.length) { cls = []; N.forEach(a => { const k = cls.find(c => f(c[0], a)); k ? k.push(a) : cls.push([a]); }); }
    ord = srt.v && cls ? cls.flat() : N; cv.draw();
    out.set(bad.length ? bad.join('\n') + '\nSo it is **not** an equivalence relation.' : `**An equivalence relation.** Its classes split the set with no overlaps and nothing left over: ${cls.map(k => '{' + k.join(', ') + '}').join('  ')}`); }; up();
});
lab('funcs', 'Build a function', 'Tap an input on the left, then the output it should go to. Try to make a **bijection**. Then change the sizes and find out when it becomes impossible.', (el, ui) => {
  let map = [0, 1, 1], cur = 0; const a = ui.slider('Inputs', 1, 6, 1, 3, () => fix()), b = ui.slider('Outputs', 1, 6, 1, 4, () => fix());
  const v = ui.svg(600, 330, 'Function diagram'), out = ui.out(); const y = (i, n) => 165 + (i - (n - 1) / 2) * 52;
  const fix = () => { map = range(a.v).map(i => Math.min(map[i] ?? 0, b.v - 1)); cur = Math.min(cur, a.v - 1); up(); };
  const tap = f => ({tabindex: 0, role: 'button', style: 'cursor:pointer', onclick: f, onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }});
  function up() { const A = a.v, B = b.v; v.replaceChildren(); map.forEach((t, i) => v.append(s('line', {x1: 146, y1: y(i, A), x2: 452, y2: y(t, B), stroke: i === cur ? 'var(--red)' : 'var(--ink)', 'stroke-width': i === cur ? 5 : 2.5})));
    range(A).forEach(i => v.append(s('g', {...tap(() => { cur = i; up(); }), 'aria-label': `Input ${i + 1}, goes to ${'abcdef'[map[i]]}`}, s('circle', {cx: 130, cy: y(i, A), r: 21, fill: i === cur ? 'var(--red)' : 'var(--panel)', stroke: 'var(--ink)', 'stroke-width': 2}), s('text', {x: 130, y: y(i, A) + 5, 'text-anchor': 'middle', style: i === cur ? 'fill:var(--bg)' : ''}, String(i + 1)))));
    range(B).forEach(j => { const hit = map.filter(t => t === j).length; v.append(s('g', {...tap(() => { map[cur] = j; cur = (cur + 1) % A; up(); }), 'aria-label': `Send input ${cur + 1} to ${'abcdef'[j]}`}, s('rect', {x: 450, y: y(j, B) - 20, width: 40, height: 40, fill: hit > 1 ? 'var(--yellow)' : hit ? 'var(--blue)' : 'var(--bg)', stroke: 'var(--ink)', 'stroke-width': 2}), s('text', {x: 470, y: y(j, B) + 5, 'text-anchor': 'middle', style: hit > 1 ? 'fill:#111' : hit ? 'fill:var(--bg)' : ''}, 'abcdef'[j]))); });
    const im = new Set(map).size, inj = im === A, sur = im === B, dup = map.findIndex((t, i) => map.indexOf(t) !== i), miss = range(B).find(j => !map.includes(j));
    out.set(`Injective (no shared outputs): **${inj ? 'yes' : 'no'}**${inj ? '' : `, inputs ${map.indexOf(map[dup]) + 1} and ${dup + 1} both go to ${'abcdef'[map[dup]]}`}.\nSurjective (every output reached): **${sur ? 'yes' : 'no'}**${sur ? '' : `, nothing reaches ${'abcdef'[miss]}`}.\n${inj && sur ? '**A bijection.** Follow the lines backwards and you have the inverse function.' : A !== B ? `With ${A} inputs and ${B} outputs no bijection can exist. ${A > B ? 'Some output must be shared.' : 'Some output must be missed.'}` : 'A bijection is possible here.'}`); }
  up();
});
lab('cantor', 'Cantor’s diagonal', 'Imagine this list contains **every** infinite 0/1 sequence. Tap any digit to change the list however you like. The machine still builds a sequence that is not on it.', (el, ui) => {
  const N = 8; let g = range(N).map(() => range(N).map(() => rnd(0, 1))); ui.btn('New random list', () => { g = g.map(r => r.map(() => rnd(0, 1))); up(); });
  const t = ui.box('tbl'), out = ui.out(); let last = 0;
  const up = () => { t.replaceChildren(h('table', {}, g.map((r, i) => h('tr', {}, h('th', {}, `#${i + 1}`), r.map((d, j) => h('td', {style: `padding:0;min-width:36px;${i === j ? 'background:var(--yellow);color:#111;font-weight:700' : ''}`}, h('button', {class: 'dig', 'aria-label': `Row ${i + 1}, digit ${j + 1}: ${d}`, onclick() { g[i][j] ^= 1; last = i; up(); }}, String(d)))), h('td', {}, '…'))), h('tr', {}, h('th', {}, 'new'), g.map((r, i) => h('td', {style: 'background:var(--red);color:var(--bg);font-weight:700'}, String(1 - r[i]))), h('td', {}, '…'))));
    out.set(`The new sequence differs from #1 at digit 1, from #2 at digit 2, and from #${last + 1} at digit ${last + 1}: the list has ${g[last][last]}, the new one has ${1 - g[last][last]}.\nSo it is nowhere on the list. Add it to the list and the same trick builds another.`); }; up();
});
lab('zigzag', 'Counting the fractions', 'Walk along the diagonals and number each fraction as you meet it, skipping ones already seen (like 2/2). Every positive fraction gets a whole number, so there are as many fractions as counting numbers.', (el, ui) => {
  const seq = []; for (let d = 2; d < 14; d++) for (let i = 1; i < d; i++) { const p = d % 2 ? i : d - i, q = d - p; seq.push([p, q, gcd(p, q) === 1]); }
  const n = ui.slider('Steps', 1, 45, 1, 14, () => { cv.draw(); say(); });
  const cv = ui.canvas(.72, (c, w, ht) => { const u = Math.min(w / 9.4, ht / 9.4), ox = (w - 9 * u) / 2, P = ([p, q]) => [ox + (q - .4) * u, (p - .4) * u]; const pts = seq.slice(0, n.v); line(c, pts.map(P), COL.line, 3); let k = 0;
    seq.forEach((f, i) => { const [x, y] = P(f); if (i >= n.v) { if (f[0] < 10 && f[1] < 10) label(c, f[0] + '/' + f[1], x, y, COL.mute, 'center', '13px system-ui'); return; } const col = f[2] ? (i === n.v - 1 ? COL.red : COL.blue) : COL.panel; dot(c, x, y, u * .4, col); label(c, f[0] + '/' + f[1], x, y - (f[2] ? u * .1 : 0), onFill(col), 'center', `600 ${Math.max(11, u * .26)}px system-ui`); if (f[2]) label(c, '#' + ++k, x, y + u * .2, onFill(col), 'center', `${Math.max(10, u * .2)}px system-ui`); }); }, {max: 470});
  const out = ui.out(), say = () => { const f = seq[n.v - 1], k = seq.slice(0, n.v).filter(x => x[2]).length; out.set(f[2] ? `Step ${n.v}: ${f[0]}/${f[1]} is new and becomes number **${k}**.` : `Step ${n.v}: ${f[0]}/${f[1]} equals ${f[0] / gcd(f[0], f[1])}/${f[1] / gcd(f[0], f[1])}, already counted, so it is skipped.`); }; say();
});

/* ---- Combinatorics ---- */
lab('tree', 'The multiplication principle', 'A choice in stages is a tree. Every path from the root to a leaf is one outcome, so counting outcomes means counting leaves.', (el, ui) => {
  const a = ui.slider('Shirts', 1, 5, 1, 3, () => up()), b = ui.slider('Trousers', 1, 4, 1, 2, () => up()), d = ui.slider('Shoes', 1, 4, 1, 2, () => up());
  const cv = ui.canvas(.5, (c, w, ht) => { const A = a.v, B = b.v, D = d.v, n = A * B * D, X = i => (i + .5) / n * (w - 16) + 8; range(A).forEach(i => { const x = X((i + .5) * B * D - .5), col = COL.set[i]; line(c, [[w / 2, 14], [x, ht * .34]], col, 3); range(B).forEach(j => { const y = X((i * B + j + .5) * D - .5); line(c, [[x, ht * .34], [y, ht * .66]], col, 2.5); range(D).forEach(k => { const z = X((i * B + j) * D + k); line(c, [[y, ht * .66], [z, ht - 12]], col, 1.5); dot(c, z, ht - 9, Math.min(6, w / n / 3), col); }); dot(c, y, ht * .66, 5, col); }); dot(c, x, ht * .34, 8, col); }); dot(c, w / 2, 14, 9, COL.ink); }, {max: 340, min: 220}), out = ui.out();
  const up = () => { cv.draw(); out.set(`$${a.v} \\times ${b.v} \\times ${d.v} = ${a.v * b.v * d.v}$ outfits, one per leaf. It works because the number of trousers does not depend on which shirt you took.`); }; up();
});
lab('arrange', 'Four ways to choose', 'Two questions decide every basic count: **does order matter?** and **may I repeat?** Flip them and watch which outcomes merge or vanish.', (el, ui) => {
  const n = ui.slider('n, letters available', 1, 6, 1, 4, () => up()), r = ui.slider('r, letters chosen', 1, 4, 1, 2, () => up()); ui.row();
  const o = ui.check('Order matters', false, () => up()), rep = ui.check('Repeats allowed', false, () => up()), out = ui.out(), list = ui.box('chips scrolly');
  const up = () => { const N = n.v, K = r.v, res = [], go = (w, st) => { if (w.length === K) return res.push(w); for (let i = o.v ? 0 : st; i < N; i++) if (rep.v || !w.includes('ABCDEF'[i])) go(w + 'ABCDEF'[i], rep.v ? i : i + 1); }; go('', 0);
    const f = o.v ? (rep.v ? `n^r = ${N}^{${K}}` : K > N ? '0' : `\\frac{n!}{(n-r)!} = \\frac{${N}!}{${N - K}!}`) : rep.v ? `\\binom{n+r-1}{r} = \\binom{${N + K - 1}}{${K}}` : `\\binom{n}{r} = \\binom{${N}}{${K}}`;
    out.set(`$${f}$ gives **${res.length}**.\n${!o.v && !rep.v && K <= N ? `With order there would be ${fact(N) / fact(N - K)}. Each selection was counted ${K}! = ${fact(K)} times, so divide by ${fact(K)}.` : !o.v && rep.v ? 'Think of stars and bars: r stars split by n − 1 bars.' : o.v && !rep.v ? (K > N ? 'You run out of letters before you finish.' : 'Each pick leaves one fewer option.') : 'Every pick has all n options.'}`);
    list.replaceChildren(...res.slice(0, 1300).map(w => h('span', {}, o.v ? w : '{' + [...w].join(',') + '}'))); }; up();
});
lab('pascal', 'Pascal’s triangle', 'Tap a number to see where it comes from. Then add rows and colour by remainder: with modulus 2 a famous fractal appears.', (el, ui) => {
  let sel = [6, 2]; const rows = ui.slider('Rows', 5, 64, 1, 10, () => up()), m = ui.slider('Colour by remainder mod', 2, 7, 1, 2, () => up());
  const geo = (w, ht) => { const N = rows.v, u = Math.min(w / N, ht / N * 1.12); return {u, v: u * .89, x: (n, k) => w / 2 + (k - n / 2) * u, y: n => u * .5 + n * u * .89}; };
  let tri = [];
  const cv = ui.canvas(.75, (c, w, ht) => { const g = geo(w, ht), N = rows.v; for (let n = 0; n < N; n++) for (let k = 0; k <= n; k++) { const v = tri[n][k], on = N <= 14 && ((n === sel[0] && k === sel[1]) || (n === sel[0] - 1 && (k === sel[1] || k === sel[1] - 1))), col = v ? COL.set[(v - 1) % 6] : COL.panel; dot(c, g.x(n, k), g.y(n), g.u * .47, col); if (on) { c.strokeStyle = COL.ink; c.lineWidth = 4; c.stroke(); } if (N <= 14) label(c, choose(n, k), g.x(n, k), g.y(n), v ? onFill(col) : COL.ink, 'center', `600 ${Math.min(17, g.u * .34)}px system-ui`); } }, {max: 480});
  cv.drag((x, y) => { const g = geo(cv.w, cv.h), n = Math.round((y - g.u * .5) / g.v), k = Math.round((x - cv.w / 2) / g.u + n / 2); if (n >= 0 && n < rows.v && k >= 0 && k <= n) { sel = [n, k]; up(); } return false; });
  const out = ui.out(), up = () => { tri = []; for (let n = 0; n < rows.v; n++) tri.push(range(n + 1).map(k => k === 0 || k === n ? 1 : (tri[n - 1][k - 1] + tri[n - 1][k]) % m.v)); cv.draw(); const [n, k] = sel, v = choose(n, k);
    out.set(`Row ${n}, position ${k}: $\\binom{${n}}{${k}}$ = **${v.toLocaleString('en')}**.\n${k > 0 && k < n ? `It is the sum of the two above: ${choose(n - 1, k - 1)} + ${choose(n - 1, k)}. Groups that include a chosen person, plus groups that leave them out.` : 'On the edge: there is only one way to take nothing, or everything.'}\nThe whole of row ${n} adds to $2^{${n}}$.`); }; up();
});
lab('incexc', 'Overcounting, corrected', 'Colour the numbers divisible by each prime. Simply adding the group sizes counts multi-coloured numbers more than once, so subtract the overlaps, then add back the triple overlap.', (el, ui) => {
  const n = ui.slider('Numbers 1 to', 10, 120, 1, 60, () => up()), P = [2, 3, 5]; ui.row(); const on = P.map(p => ui.check(`Multiples of ${p}`, true, () => up()));
  const cv = ui.canvas(.5, (c, w, ht) => { const col = w < 500 ? 12 : 20, u = w / col, act = P.filter((_, i) => on[i].v); range(n.v).forEach(i => { const x = i % col * u, y = Math.floor(i / col) * u, d = act.filter(p => (i + 1) % p === 0); if (!d.length) { c.fillStyle = COL.panel; c.fillRect(x + 1, y + 1, u - 2, u - 2); } d.forEach((p, j) => { c.fillStyle = COL.set[P.indexOf(p)]; c.fillRect(x + 1, y + 1 + j * (u - 2) / d.length, u - 2, (u - 2) / d.length); }); if (u > 24) label(c, i + 1, x + u / 2, y + u / 2, d.length === 1 ? onFill(COL.set[P.indexOf(d[0])]) : d.length ? '#fff' : COL.ink, 'center', `600 ${u * .36}px system-ui`); }); }, {min: 270, max: 270});
  const out = ui.out(), up = () => { cv.draw(); const a = P.filter((_, i) => on[i].v), N = n.v, f = d => Math.floor(N / d); if (!a.length) return out.set('Switch on at least one prime.'); const s1 = a.map(f), pr = a.flatMap((p, i) => a.slice(i + 1).map(q => p * q)), s2 = pr.map(f), s3 = a.length === 3 ? f(30) : 0, t = s1.reduce((x, y) => x + y) - s2.reduce((x, y) => x + y, 0) + s3;
    out.set(`Add singles: ${s1.join(' + ')} = ${s1.reduce((x, y) => x + y)}${pr.length ? `\nSubtract pairs (multiples of ${pr.join(', ')}): ${s2.join(' + ')} = ${s2.reduce((x, y) => x + y)}` : ''}${a.length === 3 ? `\nAdd back the triple (multiples of 30): ${s3}` : ''}\n**${t}** numbers are coloured and ${N - t} are not.`); }; up();
});
lab('tiling', 'Tilings and a recurrence', 'Fill a strip of length $n$ with squares (length 1) and dominoes (length 2). Group all tilings by their **last** tile and the recurrence writes itself.', (el, ui) => {
  const T = n => n < 0 ? [] : n === 0 ? [[]] : [...T(n - 1).map(t => [...t, 1]), ...T(n - 2).map(t => [...t, 2])];
  const n = ui.slider('Length n', 1, 9, 1, 5, () => up()), out = ui.out(), cv = ui.canvas(.6, (c, w, ht) => { const t = T(n.v), cols = t.length > 20 ? 5 : t.length > 6 ? 3 : 2, rw = Math.ceil(t.length / cols), cw = w / cols, u = Math.min((cw - 14) / n.v, ht / rw - 5, 30); t.forEach((x, i) => { let X = Math.floor(i / rw) * cw; const y = (i % rw) * (u + 5); x.forEach((k, j) => { c.fillStyle = j === x.length - 1 ? (k === 1 ? COL.yellow : COL.red) : k === 1 ? COL.line : COL.mute; c.fillRect(X + 1, y, k * u - 2, u); X += k * u; }); }); }, {min: 230, max: 320});
  const up = () => { const N = n.v, f = k => T(k).length; cv.draw(); out.set(N < 2 ? 'Length 1: only one square fits.' : `Ends in a square (yellow): ${f(N - 1)}, one for each tiling of length ${N - 1}.\nEnds in a domino (red): ${f(N - 2)}, one for each tiling of length ${N - 2}.\nTotal: $t_{${N}} = t_{${N - 1}} + t_{${N - 2}} = ${f(N)}$. These are the Fibonacci numbers.`); }; up();
});
lab('coins', 'Generating function machine', 'Each coin becomes a polynomial whose exponents are the amounts that coin alone can pay. Multiply them, and the coefficient of $x^n$ is the number of ways to pay $n$.', (el, ui) => {
  const C = [1, 2, 5, 10], on = C.map((c, i) => ui.check(`Coin ${c}`, i < 3, () => up())); const n = ui.slider('Amount n', 1, 30, 1, 10, () => up()); let co = [];
  const cv = ui.canvas(.42, (c, w, ht) => { const M = Math.max(...co, 1), u = w / 31; co.forEach((v, i) => { const H = v / M * (ht - 46); c.fillStyle = i === n.v ? COL.red : COL.blue; c.fillRect(i * u + 1, ht - 22 - H, u - 2, H); if (i % 5 === 0) label(c, i, (i + .5) * u, ht - 9); if (i === n.v) label(c, v, (i + .5) * u, ht - 34 - H, COL.ink, 'center', '600 15px system-ui'); }); }, {max: 260}), out = ui.out();
  const up = () => { const a = C.filter((_, i) => on[i].v); co = range(31).map(i => +(i === 0)); a.forEach(c => { for (let i = c; i <= 30; i++) co[i] += co[i - c]; }); cv.draw(); out.set(a.length ? `${a.map(c => `$(1 + x^{${c}} + x^{${2 * c}} + \\dots)$`).join(' ')}\n$= ${co.slice(0, 7).map((v, i) => v ? (v > 1 || !i ? v : '') + (i ? `x${i > 1 ? `^{${i}}` : ''}` : '') : '').filter(Boolean).join(' + ')} + \\dots$\nThe coefficient of $x^{${n.v}}$ is **${co[n.v]}**, so there ${co[n.v] === 1 ? 'is 1 way' : `are ${co[n.v]} ways`} to pay ${n.v}.` : 'Choose at least one coin.'); }; up();
});

/* ---- Numbers ---- */
lab('clock', 'Star polygons on a clock', 'Start at 0 and keep jumping $k$ places round an $n$-hour clock. When do you visit every hour, and when are you trapped on a few?', (el, ui) => {
  const n = ui.slider('n, hours', 3, 24, 1, 12, () => up()), k = ui.slider('k, jump', 1, 23, 1, 5, () => up());
  const cv = ui.canvas(.8, (c, w, ht) => { const N = n.v, K = k.v % N, r = Math.min(w, ht) / 2 - 24, P = i => [w / 2 + r * Math.sin(TAU * i / N), ht / 2 - r * Math.cos(TAU * i / N)], o = N / gcd(N, K), vis = new Set(range(o).map(i => i * K % N)); dot(c, w / 2, ht / 2, r, null, COL.line); line(c, range(o + 1).map(i => P(i * K % N)), COL.red, 3); range(N).forEach(i => { const [x, y] = P(i), col = vis.has(i) ? COL.blue : COL.panel; dot(c, x, y, 15, col); label(c, i, x, y, onFill(col), 'center', '600 14px system-ui'); }); }, {max: 400}), out = ui.out();
  const up = () => { const N = n.v, K = k.v % N, g = gcd(N, K); cv.draw(); out.set(`gcd(${N}, ${K}) = ${g}, so you visit ${N / g} of ${N} hours${g === 1 ? `: **all of them**. ${K} generates the whole clock.` : `, those divisible by ${g}. ${K} is **not** a generator.`}\n${g === 1 ? `That also means ${K} has a multiplicative inverse mod ${N}: ${K} × ${range(N).find(x => x * K % N === 1 % N)} leaves remainder 1.` : `No multiple of ${K} leaves remainder 1, so ${K} has no inverse mod ${N}.`}`); }; up();
});
lab('euclid', 'Euclid’s algorithm as squares', 'Cut the largest squares you can from an $a \\times b$ rectangle, then repeat on what is left. The last square that fits exactly has side $\\gcd(a,b)$.', (el, ui) => {
  const a = ui.slider('a', 1, 90, 1, 63, () => up()), b = ui.slider('b', 1, 60, 1, 45, () => up());
  const cv = ui.canvas(.6, (c, w, ht) => { const u = Math.min((w - 4) / a.v, (ht - 4) / b.v); let x = 2, y = 2, W = a.v, H = b.v, i = 0; while (W && H) { const q = Math.min(W, H), col = COL.set[i++ % 5], wide = W >= H; for (let t = wide ? Math.floor(W / H) : Math.floor(H / W); t--;) { c.fillStyle = col; c.fillRect(x, y, q * u, q * u); c.strokeStyle = COL.bg; c.lineWidth = 1.5; c.strokeRect(x, y, q * u, q * u); if (q * u > 24) label(c, q, x + q * u / 2, y + q * u / 2, onFill(col), 'center', '600 14px system-ui'); if (wide) { x += q * u; W -= q; } else { y += q * u; H -= q; } } } }, {max: 360}), out = ui.out();
  const up = () => { cv.draw(); let x = Math.max(a.v, b.v), y = Math.min(a.v, b.v), L = []; while (y) { L.push(`${x} = ${Math.floor(x / y)} × ${y} + ${x % y}`); [x, y] = [y, x % y]; } out.set(L.join('\n') + `\nThe last non-zero remainder gives **gcd = ${x}**.`); }; up();
});
lab('cplane', 'Multiply by turning', 'Drag $z$ and $w$. Their product $zw$ always has **lengths multiplied and angles added**. Put $w$ on the unit circle and multiplying by it is a pure rotation.', (el, ui) => {
  let z = [1.2, .5], w = [.6, 1], hold; ui.btn('Set w = i', () => { w = [0, 1]; up(); }); ui.btn('Set w = −1', () => { w = [-1, 0]; up(); }); ui.btn('Set w = z (square it)', () => { w = [...z]; up(); });
  const S = 3.2, mul = () => [z[0] * w[0] - z[1] * w[1], z[0] * w[1] + z[1] * w[0]];
  const cv = ui.canvas(.85, (c, W, H) => { const u = Math.min(W, H) / 2 / S, P = p => [W / 2 + p[0] * u, H / 2 - p[1] * u]; for (let i = -6; i <= 6; i++) { line(c, [P([i, -9]), P([i, 9])], COL.line, i ? .7 : 2); line(c, [P([-9, i]), P([9, i])], COL.line, i ? .7 : 2); } dot(c, W / 2, H / 2, u, null, COL.mute); label(c, '1', ...P([1.12, -.17])); label(c, 'i', ...P([.12, 1.17]));
    [[mul(), COL.ink, 'zw'], [z, COL.red, 'z'], [w, COL.blue, 'w']].forEach(([p, col, t]) => { const [x, y] = P(p); arrow(c, W / 2, H / 2, x, y, col, 4); if (t !== 'zw') dot(c, x, y, 10, col); label(c, t, x + 18, y - 12, col, 'center', '600 18px system-ui'); }); }, {max: 460});
  const at = (x, y) => { const u = Math.min(cv.w, cv.h) / 2 / S; return [(x - cv.w / 2) / u, (cv.h / 2 - y) / u].map(v => Math.round(v * 20) / 20); };
  cv.drag((x, y) => { const p = at(x, y), dz = Math.hypot(p[0] - z[0], p[1] - z[1]), dw = Math.hypot(p[0] - w[0], p[1] - w[1]); if (Math.min(dz, dw) > .6) return false; hold = dz < dw ? 'z' : 'w'; }, (x, y) => { const p = at(x, y).map(v => Math.max(-2, Math.min(2, v))); hold === 'z' ? z = p : w = p; up(); });
  const f = p => `${p[0].toFixed(2)} ${p[1] < 0 ? '−' : '+'} ${Math.abs(p[1]).toFixed(2)}i`, d = p => Math.round(mod(Math.atan2(p[1], p[0]), TAU) * 360 / TAU) % 360, out = ui.out(), up = () => { cv.draw(); const p = mul(), l = q => Math.hypot(...q).toFixed(2); out.set(`z = ${f(z)}: length ${l(z)}, angle ${d(z)}°\nw = ${f(w)}: length ${l(w)}, angle ${d(w)}°\nzw = ${f(p)}: length ${l(p)}, angle ${d(p)}°`); }; up();
});
