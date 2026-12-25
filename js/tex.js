'use strict';
/* A small TeX -> MathML converter covering the notation this course uses. Browsers render MathML natively, so no fonts or libraries are needed. */
const TEX_SYM = (() => {
  const mi = {alpha:'α',beta:'β',gamma:'γ',delta:'δ',epsilon:'ε',varepsilon:'ε',zeta:'ζ',eta:'η',theta:'θ',lambda:'λ',mu:'μ',nu:'ν',xi:'ξ',pi:'π',rho:'ρ',sigma:'σ',tau:'τ',phi:'φ',varphi:'φ',chi:'χ',psi:'ψ',omega:'ω',Gamma:'Γ',Delta:'Δ',Sigma:'Σ',Phi:'Φ',Omega:'Ω',infty:'∞',emptyset:'∅',aleph:'ℵ',dots:'…',ldots:'…',cdots:'⋯',top:'⊤',bot:'⊥',ell:'ℓ'};
  const mo = {in:'∈',notin:'∉',subset:'⊂',subseteq:'⊆',nsubseteq:'⊈',supseteq:'⊇',supset:'⊃',leftrightarrow:'↔',cup:'∪',cap:'∩',setminus:'∖',times:'×',cdot:'·',div:'÷',pm:'±',le:'≤',leq:'≤',ge:'≥',geq:'≥',ne:'≠',neq:'≠',approx:'≈',equiv:'≡',cong:'≅',sim:'∼',to:'→',mapsto:'↦',Rightarrow:'⇒',Leftrightarrow:'⇔',iff:'⇔',implies:'⇒',land:'∧',lor:'∨',lnot:'¬',forall:'∀',exists:'∃',circ:'∘',mid:'∣',nmid:'∤',trianglelefteq:'⊴',langle:'⟨',rangle:'⟩',lfloor:'⌊',rfloor:'⌋',ast:'∗',oplus:'⊕',colon:':',triangle:'△',hookrightarrow:'↪',longleftrightarrow:'⟷',partial:'∂'};
  return {mi, mo};
})();
const TEX_FN = new Set(['sin','cos','log','ln','exp','gcd','deg','ker','max','min','det','lim','arg','dim','Pr']);
const TEX_BIG = {sum:'∑',prod:'∏',int:'∫',bigcup:'⋃',bigcap:'⋂'};
const TEX_BB = {N:'ℕ',Z:'ℤ',Q:'ℚ',R:'ℝ',C:'ℂ',F:'𝔽',P:'ℙ'};
const texEsc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

function texToMathML(src, display = false) {
  const tk = src.match(/\\[a-zA-Z]+|\\.|\d+(?:\.\d+)?|\s+|[^\s]/g) || [];
  let p = 0;
  const skip = () => { while (p < tk.length && /^\s/.test(tk[p])) p++; };
  const bad = m => { throw new Error(m + ' in: ' + src); };
  const row = a => a.length === 1 ? a[0] : `<mrow>${a.join('')}</mrow>`;
  const rawGroup = () => { skip(); if (tk[p++] !== '{') bad('expected {'); let s = '', d = 1;
    while (p < tk.length) { const t = tk[p++]; if (t === '{') d++; if (t === '}' && !--d) return s; s += t; } bad('unclosed {'); };
  const arg = () => { skip(); if (tk[p] === '{') { p++; const r = list(['}']); p++; return row(r); } if (/^\d\d/.test(tk[p])) { const d = tk[p][0]; tk[p] = tk[p].slice(1); return `<mn>${d}</mn>`; } const a = atom(); return a.x; }; // \frac12 means 1/2, as in TeX
  const OPEN = '([{⟨⌊';
  const op = (c, form) => `<mo${'()[]{}|⟨⟩⌊⌋'.includes(c) ? ' stretchy="false"' : ''}${c === '|' ? ' lspace="0.1em" rspace="0.1em"' : ''}${form ? ' form="prefix"' : ''}>${texEsc(c)}</mo>`;
  let prevOp = true;
  function atom() {
    skip(); const t = tk[p++];
    if (t === undefined) bad('unexpected end');
    if (t === '{') { const save = prevOp; prevOp = true; const r = list(['}']); p++; prevOp = save; return {x: row(r), k: 'i'}; }
    if (/^\d/.test(t)) return {x: `<mn>${t}</mn>`, k: 'i'};
    if (/^[a-zA-Z]$/.test(t)) return {x: `<mi>${t}</mi>`, k: 'i'};
    if (t[0] !== '\\' || t.length === 1) {
      if (t === '-') return {x: op('−', prevOp), k: 'o'};
      if (t === '*') return {x: op('∗'), k: 'o'};
      if (/[α-ωℚℝℂℤℕ∅ℵ]/.test(t)) return {x: `<mi>${t}</mi>`, k: 'i'};
      return {x: op(t), k: ')]|!'.includes(t) ? 'c' : 'o'};
    }
    const c = t.slice(1);
    if (c === '{' || c === '}') return {x: op(c), k: c === '{' ? 'o' : 'c'};
    if (c === ',' || c === ';' || c === ' ' || c === 'quad' || c === 'qquad') return {x: `<mspace width="${{',':'0.17em',';':'0.28em',' ':'0.33em',quad:'1em',qquad:'2em'}[c]}"/>`, k: 'o'};
    if (TEX_SYM.mi[c]) return {x: `<mi>${TEX_SYM.mi[c]}</mi>`, k: 'i'};
    if (TEX_SYM.mo[c]) return {x: op(TEX_SYM.mo[c], c === 'lnot'), k: c === 'rangle' || c === 'rfloor' ? 'c' : 'o'};
    if (TEX_FN.has(c)) return {x: `<mi>${c}</mi>`, k: 'i', lim: ['lim','max','min'].includes(c), fn: true};
    if (TEX_BIG[c]) return {x: `<mo${display ? ' largeop="true"' : ''}>${TEX_BIG[c]}</mo>`, k: 'o', lim: c !== 'int'};
    if (c === 'frac') { const a = arg(), b = arg(); return {x: `<mfrac>${a}${b}</mfrac>`, k: 'i'}; }
    if (c === 'binom') { const a = arg(), b = arg(); return {x: `<mrow><mo>(</mo><mfrac linethickness="0">${a}${b}</mfrac><mo>)</mo></mrow>`, k: 'i'}; }
    if (c === 'sqrt') { skip(); if (tk[p] === '[') { p++; const n = row(list([']'])); p++; return {x: `<mroot>${arg()}${n}</mroot>`, k: 'i'}; } return {x: `<msqrt>${arg()}</msqrt>`, k: 'i'}; }
    if (c === 'text' || c === 'operatorname' || c === 'mathrm') { const s = rawGroup(); return c === 'text' ? {x: `<mtext>${texEsc(s).replace(/^ | $/g, '\u00a0')}</mtext>`, k: 'i'} : {x: `<mi mathvariant="normal">${texEsc(s)}</mi>`, k: 'i', fn: true}; }
    if (c === 'mathbb') { const s = rawGroup(); return {x: `<mi>${TEX_BB[s] || bad('mathbb ' + s)}</mi>`, k: 'i'}; }
    if (c === 'mathcal') { rawGroup(); return {x: '<mi>𝒫</mi>', k: 'i'}; }
    if (c === 'hat' || c === 'bar' || c === 'overline') return {x: `<mover accent="true">${arg()}<mo stretchy="${c === 'overline'}">${c === 'hat' ? '^' : '¯'}</mo></mover>`, k: 'i'};
    if (c === 'left') { skip(); const o = delim(), save = prevOp; prevOp = true; const r = list(['\\right']); p++; skip(); const e = delim(); prevOp = save;
      return {x: `<mrow>${o}${r.join('')}${e}</mrow>`, k: 'c'}; }
    if (c === 'begin') { const env = rawGroup(); return {x: matrix(env), k: 'c'}; }
    bad('unknown \\' + c);
  }
  function delim() { let d = tk[p++]; if (d === '.') return ''; if (d[0] === '\\') d = TEX_SYM.mo[d.slice(1)] || d.slice(1); return `<mo stretchy="true">${texEsc(d)}</mo>`; }
  function matrix(env) {
    const rows = [[]];
    for (;;) { prevOp = true; rows[rows.length - 1].push(row(list(['&', '\\\\', '\\end']))); const t = tk[p++];
      if (t === '\\\\') rows.push([]); else if (t === '\\end') { rawGroup(); break; } }
    const [o, e] = {pmatrix: ['(', ')'], cases: ['{', '']}[env] || ['', ''];
    return `<mrow>${o && `<mo stretchy="true">${o}</mo>`}<mtable${env === 'cases' ? ' columnalign="left"' : ''}>${rows.map(r => `<mtr>${r.map(x => `<mtd>${x}</mtd>`).join('')}</mtr>`).join('')}</mtable>${e && `<mo stretchy="true">${e}</mo>`}</mrow>`;
  }
  function list(stop) {
    const out = [];
    for (;;) {
      skip();
      if (p >= tk.length) { if (stop.length) bad('missing ' + stop); return out; }
      if (stop.includes(tk[p])) return out;
      const a = atom(); let sub, sup;
      for (;;) { skip();
        if (tk[p] === '_') { p++; const s = prevOp; prevOp = true; sub = arg(); prevOp = s; }
        else if (tk[p] === '^') { p++; const s = prevOp; prevOp = true; sup = (sup || '') + arg(); prevOp = s; }
        else if (tk[p] === "'") { p++; sup = (sup || '') + '<mo>′</mo>'; }
        else break; }
      if (sup) sup = `<mrow>${sup}</mrow>`;
      const under = a.lim && display;
      let x = a.x;
      if (sub && sup) x = under ? `<munderover>${x}${sub}${sup}</munderover>` : `<msubsup>${x}${sub}${sup}</msubsup>`;
      else if (sub) x = under ? `<munder>${x}${sub}</munder>` : `<msub>${x}${sub}</msub>`;
      else if (sup) x = under ? `<mover>${x}${sup}</mover>` : `<msup>${x}${sup}</msup>`;
      out.push(x);
      if (a.fn) { skip(); if (tk[p] && !'({_^)},'.includes(tk[p][0]) ) out.push('<mspace width="0.17em"/>'); }
      prevOp = a.k === 'o';
    }
  }
  const body = list([]).join('');
  return `<math${display ? ' display="block"' : ''}><mrow>${body}</mrow></math>`;
}
