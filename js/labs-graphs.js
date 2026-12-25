'use strict';
/* Labs: graph theory. A graph is {v: [[x,y]...], e: [[a,b,weight?]...]} on a 600 x 380 board. */
const ring = (n, r = 145, cx = 300, cy = 185) => range(n).map(i => [cx + r * Math.sin(TAU * i / n), cy - r * Math.cos(TAU * i / n)]);
const pairs = n => range(n).flatMap(i => range(n - i - 1).map(j => [i, i + j + 1]));
const GR = {
  'Triangle with a tail': {v: [[130, 80], [130, 290], [300, 185], [440, 185], [540, 90]], e: [[0,1],[1,2],[0,2],[2,3],[3,4]]},
  'Cycle of 6': {v: ring(6), e: range(6).map(i => [i, (i + 1) % 6])},
  'Complete graph K₅': {v: ring(5), e: pairs(5)},
  'Utilities K₃,₃': {v: [[130,80],[300,80],[470,80],[130,300],[300,300],[470,300]], e: range(9).map(i => [i % 3, 3 + (i / 3 | 0)])},
  'Cube': {v: [[180,60],[420,60],[420,310],[180,310],[250,130],[350,130],[350,240],[250,240]], e: [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]]},
  'Petersen graph': {v: [...ring(5, 165, 300, 200), ...ring(5, 80, 300, 200)], e: range(5).flatMap(i => [[i, (i + 1) % 5], [i, i + 5], [i + 5, (i + 2) % 5 + 5]])},
  'Two separate pieces': {v: [[100,100],[100,280],[230,190],[370,100],[370,280],[520,190]], e: [[0,1],[1,2],[0,2],[3,4],[4,5]]}
};
const copy = g => ({v: g.v.map(p => [...p]), e: g.e.map(e => [...e])});
const adj = g => { const a = g.v.map(() => []); g.e.forEach(([x, y], i) => { a[x].push([y, i]); a[y].push([x, i]); }); return a; };
function components(g) { const a = adj(g), c = g.v.map(() => -1); let k = 0; g.v.forEach((_, i) => { if (c[i] >= 0) return; const q = [i]; c[i] = k; while (q.length) for (const [y] of a[q.pop()]) if (c[y] < 0) { c[y] = k; q.push(y); } k++; }); return {c, k}; }
function bipartite(g) { const a = adj(g), s2 = g.v.map(() => -1); for (let i = 0; i < g.v.length; i++) { if (s2[i] >= 0) continue; const q = [i]; s2[i] = 0; while (q.length) { const x = q.shift(); for (const [y] of a[x]) { if (s2[y] < 0) { s2[y] = 1 - s2[x]; q.push(y); } else if (s2[y] === s2[x]) return null; } } } return s2; }
function chromatic(g) { const a = adj(g), c = g.v.map(() => -1); const go = (i, k) => { if (i === g.v.length) return true; for (let x = 0; x < k; x++) if (a[i].every(([y]) => c[y] !== x)) { c[i] = x; if (go(i + 1, k)) return true; c[i] = -1; } return false; }; for (let k = 1; ; k++) { c.fill(-1); if (go(0, k)) return k; } }
const crosses = (a, b, c, d) => { const o = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0; };
const crossings = g => { const out = new Set(); let n = 0; g.e.forEach((e, i) => g.e.slice(0, i).forEach((f, j) => { if (e.some(x => f.includes(x))) return; if (crosses(g.v[e[0]], g.v[e[1]], g.v[f[0]], g.v[f[1]])) { n++; out.add(i); out.add(j); } })); return {n, out}; };
const LET = i => 'ABCDEFGHIJKLMNOP'[i];

/* Board: draws a graph and reports taps on vertices, edges and empty space, plus drags. */
function board(ui, g, o) {
  const v = ui.svg(600, 380, 'Graph board'); v.style.touchAction = o.drag ? 'none' : 'manipulation'; let d = null;
  const pt = e => { const m = v.getScreenCTM().inverse(); return new DOMPoint(e.clientX, e.clientY).matrixTransform(m); };
  const clamp = p => [Math.max(22, Math.min(578, p.x)), Math.max(22, Math.min(358, p.y))];
  v.addEventListener('pointermove', e => { if (!d || !o.drag) return; const p = clamp(pt(e)); if (!d.moved && Math.hypot(p[0] - d.x, p[1] - d.y) < 8) return; d.moved = true; g().v[d.i] = p; b.draw(); o.moved && o.moved(); });
  v.addEventListener('pointerup', e => { const t = d; d = null; if (t && !t.moved && o.vertex) o.vertex(t.i); });
  v.addEventListener('pointercancel', () => d = null);
  v.addEventListener('click', e => { if (e.target === bg && o.empty) o.empty(clamp(pt(e))); });
  const bg = s('rect', {width: 600, height: 380, fill: 'var(--bg)'});
  const key = f => ({tabindex: 0, role: 'button', onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }});
  const b = {svg: v, draw() {
    const G = g(), st = o.style || (() => ({})), foc = document.activeElement?.dataset?.k; v.replaceChildren(bg);
    G.e.forEach((e, i) => { const [p, q] = [G.v[e[0]], G.v[e[1]]], t = st('e', i) || {}, f = o.edge && (() => o.edge(i)); const x = (p[0] + q[0]) / 2, y = (p[1] + q[1]) / 2, l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, bend = e.bend || 0, cx = x - (q[1] - p[1]) / l * bend, cy = y + (q[0] - p[0]) / l * bend, D = `M${p}Q${cx} ${cy} ${q}`;
      v.append(s('path', {d: D, fill: 'none', stroke: t.c || 'var(--ink)', 'stroke-width': t.w || 3, 'stroke-dasharray': t.dash}));
      if (f) v.append(s('path', {d: D, fill: 'none', stroke: 'transparent', 'stroke-width': 24, style: 'cursor:pointer', onclick: f, 'data-k': 'e' + i, 'aria-label': `Edge ${LET(e[0])}${LET(e[1])}${e[2] != null ? ', weight ' + e[2] : ''}`, ...key(f)}));
      if (e[2] != null) v.append(s('g', {'pointer-events': 'none'}, s('rect', {x: x - 14, y: y - 12, width: 28, height: 24, fill: 'var(--bg)'}), s('text', {x, y: y + 5, 'text-anchor': 'middle', style: 'font-weight:650'}, String(e[2])))); });
    G.v.forEach((p, i) => { const t = st('v', i) || {}, f = () => o.vertex && o.vertex(i);
      v.append(s('g', {transform: `translate(${p})`, style: 'cursor:pointer', 'data-k': 'v' + i, 'aria-label': `Vertex ${LET(i)}${t.sub ? ', ' + t.sub : ''}`, ...key(f), onpointerdown(e) { d = {i, x: p[0], y: p[1], moved: !1}; if (o.drag) v.setPointerCapture(e.pointerId); }}, s('circle', {r: 26, fill: 'transparent'}), s('circle', {r: 18, fill: t.c || 'var(--panel)', stroke: 'var(--ink)', 'stroke-width': t.ring ? 6 : 2.5}), s('text', {y: 5, 'text-anchor': 'middle', style: `font-weight:650;${t.t ? 'fill:' + t.t : ''}`}, t.label ?? LET(i)), t.sub != null ? s('text', {y: -25, 'text-anchor': 'middle', style: 'font-weight:650;paint-order:stroke;stroke:var(--bg);stroke-width:5px'}, String(t.sub)) : null)); });
    if (foc) v.querySelector(`[data-k="${foc}"]`)?.focus({preventScroll: true});
  }};
  return b;
}
const FILL = i => ({c: ['var(--red)', 'var(--blue)', 'var(--yellow)', 'var(--green)', 'var(--violet)'][i], t: i === 2 ? '#111' : 'var(--bg)'});

lab('graph', 'Graph sketchpad', 'Tap empty space to add a vertex. Tap one vertex, then another, to add or remove the edge between them. Drag to move things: the drawing changes but the graph does not.', (el, ui) => {
  let g = copy(GR['Triangle with a tail']), sel = null; const names = Object.keys(GR);
  ui.choice('Start from', names, names[0], v => { g = copy(GR[v]); sel = null; up(); }); ui.btn('Remove selected vertex', () => { if (sel === null) return; g.v.splice(sel, 1); g.e = g.e.filter(e => !e.includes(sel)).map(e => e.map(x => x > sel ? x - 1 : x)); sel = null; up(); }); ui.btn('Clear', () => { g = {v: [], e: []}; sel = null; up(); });
  const b = board(ui, () => g, {drag: true, empty(p) { if (g.v.length < 16) { g.v.push(p); up(); } }, vertex(i) { if (sel === null) sel = i; else if (sel === i) sel = null; else { const k = g.e.findIndex(e => e.includes(i) && e.includes(sel)); k >= 0 ? g.e.splice(k, 1) : g.e.push([sel, i]); sel = null; } up(); },
    style(k, i) { if (k === 'v') { const s2 = bipartite(g); return {...(s2 ? FILL(s2[i]) : {}), ring: i === sel, sub: 'deg ' + adj(g)[i].length}; } }}), out = ui.out();
  const up = () => { b.draw(); if (!g.v.length) return out.set('An empty board. Tap to place a vertex.'); const d = adj(g).map(x => x.length), {k} = components(g), odd = d.filter(x => x % 2).length;
    out.set(`${g.v.length} vertices, ${g.e.length} edges. Degrees add to ${d.reduce((a, c) => a + c, 0)} = 2 × ${g.e.length}, and ${odd} vertices have odd degree (always an even count).\nConnected: **${k === 1 ? 'yes' : `no, ${k} pieces`}**. Has a cycle: **${g.e.length > g.v.length - k ? 'yes' : 'no'}**.\nBipartite: **${bipartite(g) ? 'yes** (the two colours show it: every edge joins red to blue)' : 'no** (it contains an odd cycle)'}.${k === 1 && g.e.length === g.v.length - 1 ? '\nThis graph is a **tree**.' : ''}`); }; up();
});
lab('euler', 'Draw without lifting your pen', 'Tap a vertex to start, then neighbours in turn, using **every edge exactly once**. Before you try, look at the degrees and predict which puzzles are possible.', (el, ui) => {
  const bend = (e, k) => { e.bend = k; return e; };
  const P = {'Envelope house': {v: [[180,330],[420,330],[420,160],[180,160],[300,50]], e: [[0,1],[1,2],[2,3],[3,0],[0,2],[1,3],[2,4],[3,4]]}, 'Bridges of Königsberg': {v: [[300,50],[300,185],[300,325],[500,185]], e: [bend([0,1],50),bend([0,1],-50),bend([1,2],50),bend([1,2],-50),[0,3],[1,3],[2,3]]}, 'Bow tie': {v: [[120,80],[120,300],[300,190],[480,80],[480,300]], e: [[0,1],[1,2],[0,2],[2,3],[3,4],[2,4]]}, 'Complete graph K₅': GR['Complete graph K₅'], 'Cube': GR.Cube};
  let g, path, used; const names = Object.keys(P), load = v => { g = P[v]; path = []; used = []; up(); };
  const sel = ui.choice('Puzzle', names, names[0], load); ui.btn('Undo', () => { path.pop(); used.pop(); up(); }); ui.btn('Start again', () => load(sel.v));
  const b = board(ui, () => g, {vertex(i) { if (!path.length) path = [i]; else { const e = adj(g)[path[path.length - 1]].find(([y, k]) => y === i && !used.includes(k)); if (!e) return; path.push(i); used.push(e[1]); } up(); }, style(k, i) { if (k === 'e') return used.includes(i) ? {c: 'var(--red)', w: 7} : {c: 'var(--mute)'}; const d = adj(g)[i].length; return {...(d % 2 ? FILL(2) : {}), ring: path[path.length - 1] === i, sub: 'deg ' + d}; }}), out = ui.out();
  const up = () => { b.draw(); const odd = adj(g).filter(x => x.length % 2).length, last = path[path.length - 1], stuck = path.length && used.length < g.e.length && !adj(g)[last].some(([, k]) => !used.includes(k));
    out.set((used.length === g.e.length ? `**Done!** ${path[0] === last ? 'You ended where you began: an Euler circuit.' : 'An Euler trail from one odd vertex to the other.'}` : stuck ? `**Stuck** with ${g.e.length - used.length} edges left. Undo a few steps or start elsewhere.` : `Used ${used.length} of ${g.e.length} edges.`) + `\nOdd-degree vertices (yellow): **${odd}**. ${odd === 0 ? 'A circuit exists from any start.' : odd === 2 ? 'A trail exists, but it must start at one yellow vertex and end at the other.' : 'More than two, so it is impossible. Every pass through a vertex uses edges in pairs, and only the two ends may be odd.'}`); }; load(names[0]);
});
const NET = {v: [[70,190],[200,70],[200,310],[340,190],[460,70],[460,310],[555,190]], e: [[0,1,4],[0,2,3],[1,2,6],[1,3,5],[2,3,7],[1,4,9],[3,4,4],[3,5,2],[2,5,8],[4,5,6],[4,6,3],[5,6,7]]};
const randNet = () => ({v: NET.v, e: NET.e.map(([a, b]) => [a, b, rnd(1, 12)])});
function kruskal(g) { const c = g.v.map((_, i) => i), f = x => c[x] === x ? x : f(c[x]), out = []; [...g.e.keys()].sort((a, b) => g.e[a][2] - g.e[b][2] || a - b).forEach(i => { const [a, b] = g.e[i], x = f(a), y = f(b); out.push([i, x !== y]); if (x !== y) c[x] = y; }); return out; }
lab('mst', 'Cheapest network', 'Kruskal’s rule: look at edges from cheapest to dearest and take each one unless it closes a cycle. Step through it, and say what will happen before each press.', (el, ui) => {
  let g = NET, k = 0, st; const nx = ui.btn('Next edge', () => { k++; up(); }, 'pri'); ui.btn('Restart', () => { k = 0; up(); }); ui.btn('New costs', () => { g = randNet(); k = 0; st = kruskal(g); up(); });
  const b = board(ui, () => g, {style(t, i) { if (t === 'v') return {}; const j = st.findIndex(x => x[0] === i); return j >= k ? {c: 'var(--line)', w: 3} : st[j][1] ? {c: 'var(--blue)', w: 8} : {c: 'var(--red)', w: 3, dash: '6 7'}; }}), out = ui.out(); st = kruskal(g);
  const up = () => { b.draw(); const T = st.slice(0, k).filter(x => x[1]), cost = T.reduce((a, [i]) => a + g.e[i][2], 0), done = T.length === g.v.length - 1; nx.disabled = done; const l = k && st[k - 1], nm = l && LET(g.e[l[0]][0]) + LET(g.e[l[0]][1]);
    out.set((k ? `${nm} (cost ${g.e[l[0]][2]}): ${l[1] ? '**take it**. It joins two separate pieces.' : '**skip it**. Its ends are already connected, so it would close a cycle.'}` : 'Nothing chosen yet. Which edge will be first?') + `\n${T.length} of ${g.v.length - 1} edges, total cost ${cost}.${done ? ' **Every vertex is connected: this is a minimum spanning tree.**' : ''}`); }; up();
});
function dijkstra(g, from) { const D = g.v.map(() => Infinity), prev = g.v.map(() => -1), done = [], steps = []; D[from] = 0; const a = adj(g); while (done.length < g.v.length) { const u = range(g.v.length).filter(i => !done.includes(i)).reduce((p, q) => D[q] < D[p] ? q : p); done.push(u); const ch = []; a[u].forEach(([y, i]) => { const d = D[u] + g.e[i][2]; if (!done.includes(y) && d < D[y]) { ch.push([y, D[y], d]); D[y] = d; prev[y] = i; } }); steps.push({u, D: [...D], prev: [...prev], done: [...done], ch}); } return steps; }
lab('dijkstra', 'Shortest path, one certainty at a time', 'The number above each vertex is the best distance from A found so far. Each step locks in the smallest unlocked one (blue), then checks whether going through it improves its neighbours.', (el, ui) => {
  let g = NET, k = 0, st = dijkstra(g, 0); const nx = ui.btn('Next step', () => { k++; up(); }, 'pri'); ui.btn('Restart', () => { k = 0; up(); }); ui.btn('New lengths', () => { g = randNet(); k = 0; st = dijkstra(g, 0); up(); });
  const b = board(ui, () => g, {style(t, i) { const q = st[k - 1]; if (t === 'v') return {...(q?.done.includes(i) ? FILL(1) : {}), ring: q?.u === i, sub: q ? (q.D[i] === Infinity ? '∞' : q.D[i]) : i ? '∞' : 0}; return q?.prev.includes(i) ? {c: 'var(--blue)', w: 7} : {c: 'var(--mute)', w: 2.5}; }}), out = ui.out();
  const up = () => { b.draw(); nx.disabled = k === st.length; const q = st[k - 1]; out.set(!q ? 'A is at distance 0 and everything else is unknown (∞).' : `Lock **${LET(q.u)}** at distance ${q.D[q.u]}. No shorter route can turn up later, because it would have to leave through a vertex that is already further away.\n${q.ch.length ? 'Improved: ' + q.ch.map(([y, o, n]) => `${LET(y)} from ${o === Infinity ? '∞' : o} to ${n}`).join(', ') + '.' : 'No neighbour improves.'}${k === st.length ? '\n**Finished.** The blue edges form a tree of shortest paths from A.' : ''}`); }; up();
});
lab('planar', 'Untangle it', 'Drag vertices until no edges cross. Some graphs can be untangled and some never can. Which are which?', (el, ui) => {
  const P = {'Tangled cube': GR.Cube, 'K₄': {v: ring(4), e: pairs(4)}, 'Octahedron': {v: ring(6), e: pairs(6).filter(([a, b]) => b - a !== 3)}, 'K₅ (all 5 joined)': GR['Complete graph K₅'], 'K₃,₃ (3 houses, 3 utilities)': GR['Utilities K₃,₃'], 'K₅ minus one edge': {v: ring(5), e: pairs(5).slice(1)}};
  let g; const names = Object.keys(P), load = v => { g = copy(P[v]); const r = ring(g.v.length, 155, 300, 190), o = g.v.length === 8 ? [0, 3, 6, 1, 4, 7, 2, 5] : range(g.v.length); g.v = o.map(i => r[i]); up(); };
  const sel = ui.choice('Graph', names, names[0], load); ui.btn('Reset', () => load(sel.v)); let X;
  const b = board(ui, () => g, {drag: true, moved: () => up(), style(t, i) { return t === 'e' ? {c: X.out.has(i) ? 'var(--red)' : 'var(--blue)', w: 4} : {}; }}), out = ui.out();
  const up = () => { X = crossings(g); b.draw(); const V = g.v.length, E = g.e.length, no = /^K₅ \(|K₃/.test(sel?.v || names[0]); out.set(X.n ? `**${X.n} crossing${X.n > 1 ? 's' : ''}** (red edges). ${no && X.n === 1 ? 'One is the best anyone can ever do with this graph: it is not planar.' : ''}` : `**No crossings.** V − E + F = ${V} − ${E} + F = 2, so there must be F = ${2 - V + E} regions, counting the outside. Count them.`); }; load(names[0]);
});
lab('colour', 'Colour with as few as possible', 'Tap a vertex to change its colour. Neighbours must differ. Can you reach the smallest possible number?', (el, ui) => {
  const P = {'Exam timetable': {v: [[120,90],[300,50],[480,90],[120,290],[300,330],[480,290],[300,190]], e: [[0,1],[1,2],[0,3],[3,4],[4,5],[2,5],[1,6],[4,6],[0,6],[2,6],[3,6]]}, 'Wheel with 5 spokes': {v: [...ring(5), [300,185]], e: range(5).flatMap(i => [[i, (i + 1) % 5], [i, 5]])}, 'Cycle of 6': GR['Cycle of 6'], 'Cycle of 7': {v: ring(7), e: range(7).map(i => [i, (i + 1) % 7])}, 'Petersen graph': GR['Petersen graph'], 'Cube': GR.Cube, 'Complete graph K₅': GR['Complete graph K₅']};
  let g, c; const names = Object.keys(P), load = v => { g = P[v]; c = g.v.map(() => -1); up(); }; const sel = ui.choice('Graph', names, names[0], load); ui.btn('Clear colours', () => load(sel.v));
  const clash = ([a, b2]) => c[a] >= 0 && c[a] === c[b2], b = board(ui, () => g, {vertex(i) { c[i] = (c[i] + 2) % 6 - 1; up(); }, style(t, i) { return t === 'e' ? (clash(g.e[i]) ? {c: 'var(--red)', w: 8} : {}) : c[i] >= 0 ? FILL(c[i]) : {}; }}), out = ui.out();
  const up = () => { b.draw(); const bad = g.e.filter(clash).length, left = c.filter(x => x < 0).length, k = new Set(c.filter(x => x >= 0)).size, best = chromatic(g); out.set(bad ? `**${bad} clash${bad > 1 ? 'es' : ''}** (thick red edges).` : left ? `${left} still uncoloured, ${k} colours used.` : k === best ? `**Perfect: ${k} colours, and no colouring uses fewer.** The chromatic number is ${best}.` : `Valid with ${k} colours, but it can be done with fewer.`); }; load(names[0]);
});
function augment(n, m, e, M) { // one augmenting path; M maps right -> left
  const seen = new Set(), go = u => { for (const [a, b] of e) if (a === u && !seen.has(b)) { seen.add(b); if (M[b] === undefined) { M[b] = u; return [[u, b]]; } const p = go(M[b]); if (p) { M[b] = u; return [[u, b], ...p]; } } return null; };
  const used = new Set(Object.values(M)); for (let u = 0; u < n; u++) if (!used.has(u)) { const p = go(u); if (p) return p; } return null;
}
lab('match', 'Matching people to jobs', 'Lines show who can do what. Tap a line to assign that person. Each person takes one job and each job one person. When you get stuck, ask for an **augmenting path** and watch assignments shuffle along it.', (el, ui) => {
  const S = [[[0,0],[0,1],[1,0],[2,1],[2,2],[3,2],[3,3]], [[0,0],[0,1],[1,0],[1,1],[2,0],[2,1],[3,2],[3,3]]], N = ['Ada','Bo','Cy','Di'], J = ['Cook','Drive','Paint','Teach']; let q = 0, M = {}, hot = [];
  ui.choice('Situation', [[0, 'A solvable team'], [1, 'A blocked team']], 0, v => { q = +v; M = {}; hot = []; up(); });
  ui.btn('Find an augmenting path', () => { const p = augment(4, 4, S[q], M); hot = p || []; up(p ? null : 1); }, 'pri'); ui.btn('Clear', () => { M = {}; hot = []; up(); });
  const v = ui.svg(600, 300, 'People and jobs'), out = ui.out(), y = i => 45 + i * 70;
  const up = max => { v.replaceChildren(); S[q].forEach(([a, b]) => { const on = M[b] === a, f = () => { if (on) delete M[b]; else { for (const k in M) if (M[k] === a) delete M[k]; M[b] = a; } hot = []; up(); }; const at = {x1: 170, y1: y(a), x2: 430, y2: y(b)}; v.append(s('line', {...at, stroke: on ? 'var(--blue)' : 'var(--mute)', 'stroke-width': on ? 8 : 2.5, 'stroke-dasharray': on ? null : '4 6'}), s('line', {...at, stroke: 'transparent', 'stroke-width': 26, style: 'cursor:pointer', tabindex: 0, role: 'button', 'aria-label': `${N[a]} does ${J[b]}: ${on ? 'assigned' : 'not assigned'}`, onclick: f, onkeydown: e => e.key === 'Enter' && f()})); });
    range(4).forEach(i => { const p = Object.values(M).includes(i), j = M[i] !== undefined; v.append(s('rect', {x: 80, y: y(i) - 21, width: 90, height: 42, fill: p ? 'var(--blue)' : 'var(--panel)', stroke: 'var(--ink)', 'stroke-width': 2}), s('text', {x: 125, y: y(i) + 5, 'text-anchor': 'middle', style: p ? 'fill:var(--bg)' : ''}, N[i]), s('rect', {x: 430, y: y(i) - 21, width: 90, height: 42, fill: j ? 'var(--yellow)' : 'var(--panel)', stroke: 'var(--ink)', 'stroke-width': 2}), s('text', {x: 475, y: y(i) + 5, 'text-anchor': 'middle', style: j ? 'fill:#111' : ''}, J[i])); });
    const n = Object.keys(M).length; out.set(`${n} of 4 people have a job.${n === 4 ? ' **A perfect matching.**' : ''}${hot.length ? '\nNew assignments: ' + hot.map(([a, b]) => `${N[a]} takes ${J[b]}`).join(', ') + `.${hot.length > 1 ? ' Everyone on the path shifted, and one more person now has work.' : ''}` : ''}${max && n < 4 ? '\n**No augmenting path exists, so this is the maximum.** Hall’s condition explains it: Ada, Bo and Cy are three people who between them can do only Cook and Drive, two jobs.' : ''}`); }; up();
});
