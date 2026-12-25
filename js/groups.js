'use strict';
/* Finite groups as multiplication tables: G = {name, n, names, m[a][b], inv[a]}; element 0 is always the identity. */
function mk(name, n, f, names) {
  const m = range(n).map(a => range(n).map(b => f(a, b)));
  return {name, n, names, m, inv: m.map(r => r.indexOf(0))};
}
const compose = (p, q) => q.map(i => p[i]);              // (p∘q)(i) = p(q(i)): do q first
const cycles = p => { const seen = {}, out = []; p.forEach((_, i) => { if (seen[i]) return; const c = []; for (let j = i; !seen[j]; j = p[j]) { seen[j] = 1; c.push(j); } if (c.length > 1) out.push(c); }); return out; };
const cyc = p => cycles(p).map(c => '(' + c.map(i => i + 1).join(' ') + ')').join('') || 'e';
const sign = p => cycles(p).reduce((a, c) => c.length % 2 ? a : -a, 1);
const perms = n => n ? perms(n - 1).flatMap(p => range(n).map(i => [...p.slice(0, n - 1 - i), n - 1, ...p.slice(n - 1 - i)])) : [[]];
function permGroup(name, ps) {
  ps = ps.slice().sort((a, b) => (cyc(b) === 'e') - (cyc(a) === 'e') || a.length - a.filter((x, i) => x === i).length * 2 - (b.length - b.filter((x, i) => x === i).length * 2) || (cyc(a) < cyc(b) ? -1 : 1));
  const ix = {}; ps.forEach((p, i) => ix[p] = i);
  const g = mk(name, ps.length, (a, b) => ix[compose(ps[a], ps[b])], ps.map(cyc)); g.perms = ps; return g;
}
const sup = k => String(k).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
const Zn = n => mk('ℤ' + String(n).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]), n, (a, b) => (a + b) % n, range(n).map(String));
const Dn = n => mk('D' + '₀₁₂₃₄₅₆₇₈₉'[n], 2 * n, (a, b) => { const fa = a >= n, fb = b >= n, i = a % n, j = b % n; return mod(i + (fa ? -j : j), n) + (fa !== fb ? n : 0); },
  range(2 * n).map(a => { const i = a % n, r = i ? (i > 1 ? 'r' + sup(i) : 'r') : ''; return a < n ? r || 'e' : r + 's'; }));
const V4 = () => mk('V₄ (Klein)', 4, (a, b) => a ^ b, ['e', 'a', 'b', 'c']);
const Q8 = () => { // index 2u+s : unit u in 1,i,j,k and sign s
  const T = [[[0,0],[1,0],[2,0],[3,0]],[[1,0],[0,1],[3,0],[2,1]],[[2,0],[3,1],[0,1],[1,0]],[[3,0],[2,0],[1,1],[0,1]]];
  return mk('Q₈ (quaternions)', 8, (a, b) => { const [u, t] = T[a >> 1][b >> 1]; return 2 * u + ((a ^ b ^ t) & 1); }, ['1','−1','i','−i','j','−j','k','−k']);
};
const Sn = n => permGroup('S' + '₀₁₂₃₄₅'[n], perms(n));
const An = n => permGroup('A' + '₀₁₂₃₄₅'[n], perms(n).filter(p => sign(p) === 1));
const GROUPS = {Z4: () => Zn(4), V4, Z5: () => Zn(5), Z6: () => Zn(6), S3: () => Sn(3), D4: () => Dn(4), Q8, Z8: () => Zn(8), D5: () => Dn(5), Z12: () => Zn(12), A4: () => An(4), D6: () => Dn(6), S4: () => Sn(4)};

function generated(G, gens) {
  const H = new Set([0]), q = [0];
  while (q.length) { const a = q.pop(); for (const g of gens) { const b = G.m[a][g]; if (!H.has(b)) { H.add(b); q.push(b); } } }
  return [...H].sort((a, b) => a - b);
}
const orderOf = (G, a) => generated(G, [a]).length;
const leftCosets = (G, H) => { const seen = new Set(), out = []; range(G.n).forEach(g => { if (seen.has(g)) return; const c = H.map(x => G.m[g][x]).sort((a, b) => a - b); c.forEach(x => seen.add(x)); out.push(c); }); return out; };
const isNormal = (G, H) => { const S = new Set(H); return range(G.n).every(g => H.every(x => S.has(G.m[G.m[g][x]][G.inv[g]]))); };
const isAbelian = G => range(G.n).every(a => range(a).every(b => G.m[a][b] === G.m[b][a]));
function subgroups(G) { // every subgroup of the groups used here needs at most two generators
  const m = new Map(); range(G.n).forEach(a => range(a + 1).forEach(b => { const H = generated(G, [a, b]); m.set(H.join(), H); }));
  return [...m.values()].sort((a, b) => a.length - b.length || a[1] - b[1]);
}
function derived(G, H) { // commutator subgroup of H
  const c = new Set(); H.forEach(a => H.forEach(b => c.add(G.m[G.m[G.m[a][b]][G.inv[a]]][G.inv[b]])));
  return generated(G, [...c]);
}
