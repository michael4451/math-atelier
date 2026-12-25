'use strict';
unit({id: 'group', title: 'Group theory', short: 'Groups', about: 'The mathematics of symmetry. Take the moves that leave something looking the same, study how they combine, and you have an algebra that runs from crystals to equations.'});
L({id: 'symmetry', title: 'Symmetry as something you do', goal: 'Think of a symmetry as a move, and combine moves like numbers.',
body: R`Close your eyes while I turn an equilateral triangle by 120°. Open them: nothing seems to have changed. That is what a symmetry is, a **move that leaves the object looking the same**.

@lab symmetry

Look at what happened there:

- Doing one symmetry and then another is again a symmetry.
- Doing nothing is a symmetry (a dull one, but it is essential, like zero).
- Every symmetry can be undone by another.
- Order can matter: rotate then flip is not the same as flip then rotate.

@def Dihedral group: $D_n$ is the set of all symmetries of a regular $n$-gon. It has $2n$ elements: $n$ rotations and $n$ flips.

## Computing without pictures

Let $r$ be one rotation step and $s$ a flip. Three rules tell you everything:

$$ r^n = e, \qquad s^2 = e, \qquad s r = r^{-1} s $$

Here $e$ means “do nothing”, and we write products like functions: in $sr$, do $r$ first. The third rule says that you can move a flip past a rotation if you reverse the rotation.

@ex Simplify $s r^2 s r$ in $D_5$
Move the first flip to the right: $s r^2 = r^{-2} s$. So the word is $r^{-2} s \, s \, r$.
$s s = e$, leaving $r^{-2} r = r^{-1}$.
In $D_5$, $r^{-1} = r^4$. A string of four moves is one rotation, four steps forward or one step back.

Every word shrinks to $r^k$ or $r^k s$ in this way, which is another proof that there are exactly $2n$ symmetries.

@idea Symmetries are moves. They combine, they can be undone, and their order may matter. A group is precisely this, with the object left out.`,
quiz: [['How many symmetries does a square have, counting flips and “do nothing”?', ['8', '4', '16', '6'], '4 rotations (0°, 90°, 180°, 270°) and 4 flips.'],
[R`In $D_n$, what is $s r s$?`, [R`$r^{-1}$`, R`$r$`, R`$e$`, R`$s$`], R`$sr = r^{-1}s$, so $srs = r^{-1}ss = r^{-1}$. Seen in a mirror, a rotation turns the other way.`],
['Doing two different flips one after the other always gives…', ['a rotation', 'a flip', 'nothing at all'], 'Two flips put the front side up again, so the result is a rotation.']]});
L({id: 'groups', title: 'The definition of a group', goal: 'Four short rules, many examples, and how to read a multiplication table.',
body: R`@def Group: A set $G$ with an operation that combines any two elements $a, b$ into an element $ab$ of $G$ (**closure**), such that:
**Associativity:** $(ab)c = a(bc)$.
**Identity:** there is $e \in G$ with $ea = ae = a$ for all $a$.
**Inverses:** each $a$ has an $a^{-1}$ with $a a^{-1} = a^{-1} a = e$.

If also $ab = ba$ always, the group is **abelian** (commutative).

<div class="basic"><table><tr><th>Set and operation</th><th>Group?</th></tr><tr><td>Integers with +</td><td>Yes. Identity 0, inverse of a is −a.</td></tr><tr><td>Integers with ×</td><td>No. 2 has no inverse among the integers.</td></tr><tr><td>Non-zero fractions with ×</td><td>Yes. Leaving out 0 is essential.</td></tr><tr><td>Clock with n hours and +</td><td>Yes, the cyclic group $\mathbb{Z}_n$.</td></tr><tr><td>Symmetries of any object</td><td>Yes, always.</td></tr><tr><td>Integers with −</td><td>No. (5 − 3) − 1 is not 5 − (3 − 1).</td></tr></table></div>

@lab cayley

@thm Cancellation: In a group, if $ab = ac$ then $b = c$. So each row and column of the table contains every element exactly once.

@proof Multiply both sides on the left by $a^{-1}$. By associativity $a^{-1}(ab) = b$ and $a^{-1}(ac) = c$.
A row lists $ab$ for all $b$. By cancellation there are no repeats, so all elements appear.

@ex Show that the identity is unique, and that $(ab)^{-1} = b^{-1}a^{-1}$
Suppose $e$ and $f$ are both identities. Then $ef = f$ because $e$ is one, and $ef = e$ because $f$ is one. So $e = f$.
For the inverse, just test it: $(ab)(b^{-1}a^{-1}) = a(bb^{-1})a^{-1} = aa^{-1} = e$.
The order reverses, like socks and shoes: you put socks on first but take shoes off first.

## Same group, different clothes

@def Isomorphism: A bijection $\varphi : G \to H$ with $\varphi(ab) = \varphi(a)\varphi(b)$. If there is one, we write $G \cong H$ and treat the groups as the same.

The 4th roots of unity under multiplication and the 4-hour clock under addition are isomorphic. But $\mathbb{Z}_4$ and the Klein group $V_4$ are not: in $V_4$ every element is its own inverse. Compare their tables in the lab, coloured by order.

@trap Forgetting to check closure. The odd numbers under addition fail at once: odd plus odd is even.

@idea Closure, associativity, identity, inverses. Anything you prove from these four rules holds for every group at once.`,
quiz: [['Which is a group?', ['Positive real numbers with ×', 'Whole numbers 0, 1, 2, … with +', 'All real numbers with ×', 'Even numbers with ×'], 'The others lack inverses: −3 is missing, 0 has no reciprocal, and the even numbers do not even have an identity.'],
[R`Solve $axb = c$ for $x$ in a group.`, [R`$x = a^{-1} c b^{-1}$`, R`$x = c a^{-1} b^{-1}$`, R`$x = a^{-1} b^{-1} c$`], 'Undo each factor on its own side. In a non-abelian group you may not swap sides.'],
[R`Every element satisfies $x^2 = e$. Then the group is…`, ['abelian', 'of size 2', 'never abelian'], R`$ab = (ab)^{-1} = b^{-1}a^{-1} = ba$.`]]});
L({id: 'cyclic', title: 'Order, generators and cyclic groups', goal: 'What one element can build on its own.',
body: R`Take one element $g$ and keep multiplying: $g, g^2, g^3, \dots$ In a finite group you must eventually repeat, and the first repeat is always $e$.

@def Order: The **order of an element** $g$ is the smallest $k \ge 1$ with $g^k = e$. The **order of a group** is its number of elements.

@def Cyclic group: A group whose elements are all powers of a single element $g$, called a **generator**. We write $G = \langle g \rangle$.

Every cyclic group with $n$ elements is the $n$-hour clock $\mathbb{Z}_n$: match $g^k$ with $k$. You already know this picture. (On a clock the operation is $+$, so “powers” are multiples.)

@lab clock

@thm Order in a cyclic group: In $\mathbb{Z}_n$, the element $k$ has order $\frac{n}{\gcd(n, k)}$. So $k$ is a generator exactly when $\gcd(n, k) = 1$.

@def Euler’s totient: $\varphi(n)$ is the number of generators of $\mathbb{Z}_n$, that is, how many of $1, \dots, n$ are coprime to $n$.

@ex Find all generators of $\mathbb{Z}_{10}$, and the order of 4
Coprime to 10: the numbers 1, 3, 7, 9. So there are $\varphi(10) = 4$ generators.
For 4: $\gcd(10, 4) = 2$, so the order is $10 \div 2 = 5$.
Check: $4, 8, 2, 6, 0$. Five steps to get home.

@thm Subgroups of cyclic groups: $\mathbb{Z}_n$ has exactly one subgroup of size $d$ for each divisor $d$ of $n$, and no others. All of them are cyclic.

So the 12-hour clock contains copies of the clocks with 1, 2, 3, 4, 6 and 12 hours, and nothing else.

@trap A group can be abelian without being cyclic. $V_4$ has four elements but none of order 4.

@idea One element generates a clock. Its size is the element’s order. Generators are the steps that share no factor with the size of the clock.`,
practice: [() => { const n = rnd(6, 30), k = rnd(2, n - 1); return {q: `What is the order of ${k} in $\\mathbb{Z}_{${n}}$?`, a: n / gcd(n, k), why: `$${n} \\div \\gcd(${n}, ${k}) = ${n} \\div ${gcd(n, k)}$.`}; }, () => { const n = rnd(5, 24); return {q: `How many generators does $\\mathbb{Z}_{${n}}$ have?`, a: phi(n), why: `Those coprime to ${n}: ${range(n).filter(k => gcd(k, n) === 1).join(', ')}.`}; }],
quiz: [[R`$g$ has order 6. What is the order of $g^2$?`, ['3', '12', '6', '2'], R`$(g^2)^3 = g^6 = e$, and nothing smaller works.`],
[R`Which is a generator of $\mathbb{Z}_{12}$?`, ['7', '3', '8', '10'], R`Only 7 is coprime to 12.`],
[R`Why is $S_3$ not cyclic?`, ['It is not abelian, and cyclic groups always are', 'It has 6 elements', 'It has an element of order 3'], R`Powers of one element commute: $g^a g^b = g^{a+b} = g^b g^a$.`]]});
L({id: 'permutations', title: 'Permutations', goal: 'Cycle notation, even and odd, and why every finite group is hiding inside a permutation group.',
body: R`A **permutation** is a bijection from a set to itself: a reshuffle. All permutations of $\{1, \dots, n\}$ form the **symmetric group** $S_n$, with $n!$ elements.

@def Cycle notation: $(1 \; 3 \; 4)$ means $1 \to 3 \to 4 \to 1$, with everything else fixed. Every permutation is a product of cycles that share no numbers.

@lab perm

@ex Compute $(1\;2\;3) \circ (1\;2)$, doing the right one first
Follow 1: the right cycle sends $1 \to 2$, then the left sends $2 \to 3$. So $1 \to 3$.
Follow 3: the right leaves it alone, the left sends $3 \to 1$. So $3 \to 1$, closing the cycle $(1\;3)$.
Follow 2: right sends $2 \to 1$, left sends $1 \to 2$. So 2 is fixed.
The answer is $(1\;3)$. In the other order you would get $(2\;3)$.

@thm Order of a permutation: The order is the least common multiple of the lengths of its disjoint cycles.

## Even and odd

A swap of two elements, $(a\;b)$, is a **transposition**. Every permutation can be written as a product of transpositions, in many ways. But the number of them is always even or always odd for a given permutation.

@def Sign: A permutation is **even** or **odd** according to the number of transpositions needed. A cycle of length $k$ takes $k - 1$ of them, so cycles of odd length are even permutations. (A classic trap.)

@proof Count **inversions**: pairs that appear in the wrong order. Swapping two neighbours changes that count by exactly one. Any transposition is made of an odd number of neighbour swaps, so it always changes the count’s parity.
So the parity of the number of transpositions must match the parity of the number of inversions, which depends only on the permutation.

@def Alternating group: $A_n$ is the group of all even permutations. It is half of $S_n$, so it has $\frac{n!}{2}$ elements.

$A_5$, with 60 elements, will turn out to be the reason why there is no formula for the quintic. It is also the group of rotations of the dodecahedron.

@thm Cayley’s theorem: Every finite group $G$ is isomorphic to a group of permutations.

@proof Let each $g$ act on the elements of $G$ by $x \mapsto gx$. By cancellation this is a permutation of $G$: one row of the table.
Doing $h$ then $g$ gives $x \mapsto g(hx) = (gh)x$, so the operation is respected. Different $g$ move $e$ to different places, so nothing is lost.

@idea Permutations are the universal groups. Write them as cycles, compose from the right, and note whether they are even or odd.`,
practice: [() => { const n = rnd(4, 5), p = pick(perms(n).filter(x => cyc(x) !== 'e')); return {q: `What is the order of ${cyc(p)}?`, a: cycles(p).reduce((a, c) => a * c.length / gcd(a, c.length), 1), why: `The least common multiple of the cycle lengths ${cycles(p).map(c => c.length).join(' and ')}.`}; }, () => { const P = perms(4).filter(x => cycles(x).length === 1), p = pick(P), q = pick(P), i = rnd(1, 4); return {q: `Let $p$ = ${cyc(p)} and $q$ = ${cyc(q)}. Where does $p \\circ q$ send ${i}?`, a: p[q[i - 1]] + 1, why: `First $q$ sends ${i} to ${q[i - 1] + 1}, then $p$ sends that to ${p[q[i - 1]] + 1}.`}; }],
quiz: [[R`Is $(1\;2\;3\;4\;5)$ even or odd?`, ['Even', 'Odd'], 'A 5-cycle takes 4 transpositions.'],
[R`What is the order of $(1\;2)(3\;4\;5)$?`, ['6', '5', '3', '2'], 'The least common multiple of 2 and 3.'],
[R`How many elements does $A_4$ have?`, ['12', '24', '6', '4'], R`$4! \div 2$.`]]});
L({id: 'cosets', title: 'Subgroups, cosets and Lagrange', goal: 'Slice a group into equal pieces, and get the most useful theorem about finite groups.',
body: R`@def Subgroup: A subset $H$ of $G$ that is a group under the same operation. It is enough to check that $H$ is non-empty and that $a, b \in H$ implies $ab^{-1} \in H$.

The rotations inside $D_n$ are a subgroup. The flips are not: they do not even contain the identity.

@def Coset: For $g \in G$, the left coset $gH = \{ gh : h \in H \}$ is the subgroup shifted by $g$.

@lab coset

@thm Lagrange’s theorem: If $H$ is a subgroup of a finite group $G$, the size of $H$ divides the size of $G$.

@proof “$a^{-1}b \in H$” is an equivalence relation, and its classes are the left cosets. So the cosets cover $G$ without overlaps.
The map $h \mapsto gh$ is a bijection from $H$ to $gH$, by cancellation, so all cosets have size $|H|$.
$G$ is therefore made of a whole number of pieces of size $|H|$.

The number of cosets is the **index** $[G : H]$, so $|G| = [G : H] \cdot |H|$. Galois theory will turn this equation into a statement about number systems.

## What you get for free

- The order of every element divides $|G|$, because $\langle g \rangle$ is a subgroup.
- So $g^{|G|} = e$ for every $g$. Applied to the non-zero classes mod $p$, this *is* Fermat’s little theorem.
- A group with a prime number of elements is cyclic: any $g \ne e$ generates everything.

@ex Find all possible sizes of subgroups of a group with 10 elements
The size must divide 10, so it is 1, 2, 5 or 10.
Size 1 is $\{e\}$ and size 10 is everything. The others have prime size, so they are cyclic.
Without knowing anything else about the group, we know that every proper subgroup is just a small clock.

@trap Reading Lagrange backwards. A divisor need not occur: $A_4$ has 12 elements but **no** subgroup of size 6. Look for one in the lab.

@idea Cosets are shifted copies of a subgroup. They tile the group in equal pieces, so sizes must divide.`,
practice: [() => { const h2 = rnd(2, 9), k = rnd(2, 9); return {q: `A group has ${h2 * k} elements and a subgroup has ${h2}. How many cosets does the subgroup have?`, a: k, why: `$${h2 * k} \\div ${h2}$.`}; }],
quiz: [['A group has 15 elements. Which is **impossible** as an element’s order?', ['6', '3', '5', '15'], '6 does not divide 15.'],
[R`When is $aH = bH$?`, [R`When $a^{-1}b \in H$`, R`Only when $a = b$`, R`When $ab \in H$`], R`They are equal when one lands in the other: $b = ah$ means $a^{-1}b = h$.`],
['A group has 7 elements. Then it is…', ['cyclic', 'non-abelian', 'impossible'], '7 is prime, so any non-identity element generates the whole group.']]});
L({id: 'quotients', title: 'Normal subgroups, quotients and homomorphisms', goal: 'When can the slices themselves be multiplied? The answer is the central idea of the subject.',
body: R`A clock is what is left of the integers when multiples of 12 count as nothing. Can we do the same in any group, declaring that a subgroup $H$ counts as nothing?

We would want to multiply cosets by $(aH)(bH) = abH$. The trouble is that a coset has many names. If $aH = a'H$, the answer must not depend on which name we used.

@def Normal subgroup: $N$ is normal in $G$, written $N \trianglelefteq G$, if $gNg^{-1} = N$ for every $g$. Equivalently, left and right cosets agree: $gN = Ng$.

@thm Quotient group: The rule $(aN)(bN) = abN$ makes sense exactly when $N$ is normal. The cosets then form a group $G/N$ of size $|G| \div |N|$.

@proof Suppose $N$ is normal, and use other names $an$ and $bm$ with $n, m \in N$. Then $anbm = ab(b^{-1}nb)m$.
Normality says $b^{-1}nb \in N$, so the result is in $abN$. The name did not matter.

Go back to the coset lab and compare subgroups: clean blocks of colour mean that a quotient exists. In $S_3$ the rotations are normal and the two-element subgroups are not.

@ex What is $D_4 / \{e, r^2\}$?
$r^2$ commutes with everything in $D_4$, so $\{e, r^2\}$ is normal. The quotient has $8 \div 2 = 4$ elements.
Treat $r^2$ as nothing. Then $r$ becomes its own inverse, and so are $s$ and $rs$.
Every element squares to the identity, so the quotient is $V_4$ and not $\mathbb{Z}_4$.

## Homomorphisms

@def Homomorphism: A map $\varphi : G \to H$ with $\varphi(ab) = \varphi(a)\varphi(b)$. Its **kernel** is everything sent to the identity. Its **image** is everything reached.

@lab homo

You know several already. The sign of a permutation maps $S_n \to \{1, -1\}$ with kernel $A_n$. The exponential turns addition into multiplication. The remainder map goes $\mathbb{Z} \to \mathbb{Z}_n$.

@thm First isomorphism theorem: The kernel of a homomorphism is normal, and $G / \ker\varphi \cong \text{image of } \varphi$.

In words: divide out what the map cannot see, and what remains is an exact copy of what it reaches. So normal subgroups and kernels are the same thing.

@def Simple group: A group with more than one element whose only normal subgroups are $\{e\}$ and itself. It cannot be broken into a smaller subgroup and quotient, much as primes cannot be factored.

@idea Normal subgroups are exactly those you can divide by. They are the kernels, and quotients are the images.`,
quiz: [['In an abelian group, which subgroups are normal?', ['All of them', 'None', 'Only the trivial ones'], R`$gng^{-1} = n$ when everything commutes.`],
[R`What is $S_n / A_n$?`, [R`$\mathbb{Z}_2$`, R`$A_n$`, R`$S_{n-1}$`], 'Only even and odd remain: two elements.'],
['A homomorphism from a group of 12 elements has a kernel of size 3. How big is the image?', ['4', '3', '9', '36'], R`$12 \div 3$, by the first isomorphism theorem.`],
[R`If $\ker\varphi = \{e\}$ then $\varphi$ is…`, ['injective', 'surjective', 'constant'], R`$\varphi(a) = \varphi(b)$ gives $\varphi(ab^{-1}) = e$, so $ab^{-1} = e$.`]]});
L({id: 'actions', title: 'Groups in action: orbits and Burnside', goal: 'Let a group move things around, and use it to count designs that are really different.',
body: R`Groups earn their living by *doing* things: turning cubes, shuffling roots, moving beads.

@def Group action: A group $G$ acts on a set $X$ if each $g$ moves each $x$ to some $g \cdot x \in X$, with $e \cdot x = x$ and $g \cdot (h \cdot x) = (gh) \cdot x$.

@def Orbit and stabiliser: The **orbit** of $x$ is everywhere it can be moved. The **stabiliser** of $x$ is the subgroup of elements that leave it where it is.

@thm Orbit–stabiliser theorem: $|\text{orbit of } x| \times |\text{stabiliser of } x| = |G|$

@proof Two elements $g, h$ send $x$ to the same place exactly when $h^{-1}g$ fixes $x$, that is, when they lie in the same coset of the stabiliser.
So points of the orbit correspond one to one with cosets. Now apply Lagrange.

@ex How many rotational symmetries does a cube have?
Let the rotations act on the 6 faces. Any face can be moved to any other, so the orbit has size 6.
Fix one face: the cube can still spin about it in 4 ways. The stabiliser has size 4.
So there are $6 \times 4 = 24$ rotations. Check with corners: $8 \times 3 = 24$. With edges: $12 \times 2 = 24$.

## Counting up to symmetry

Colourings that can be turned into each other should count once. That means counting **orbits**.

@thm Burnside’s lemma: The number of orbits is the average number of points fixed: $\frac{1}{|G|} \sum_{g \in G} |\{ x : g \cdot x = x \}|$

@lab necklace

@proof Count the pairs $(g, x)$ with $g \cdot x = x$ in two ways. By $g$, you get the sum in the lemma.
By $x$, you get the sum of the stabiliser sizes, and each one equals $|G|$ divided by the size of the orbit of $x$.
Each orbit then contributes $|G|$ in total: it has as many points as the number you divide by. So the sum is $|G| \times$ (number of orbits).

@idea Orbit size times stabiliser size gives the size of the group. The number of different designs is the average number of designs each symmetry leaves alone.`,
practice: [() => { const p = pick([3, 5, 7]), c = rnd(2, 3); return {q: `How many necklaces are there with ${p} beads and ${c} colours available, counting rotations as the same (no flips)?`, a: (c ** p + (p - 1) * c) / p, why: `Doing nothing fixes $${c}^{${p}} = ${c ** p}$ colourings. As ${p} is prime, each of the other ${p - 1} rotations fixes only the ${c} single-coloured ones. The average is $(${c ** p} + ${(p - 1) * c}) \\div ${p}$.`}; }],
quiz: [['A regular tetrahedron has 4 faces, and 3 rotations keep a given face in place. How many rotations in all?', ['12', '7', '4', '24'], R`$4 \times 3$, by orbit–stabiliser. The group is $A_4$.`],
['Why can Burnside’s average never be a fraction?', ['It equals the number of orbits', 'Group sizes are even', 'Colourings come in pairs'], 'It counts something. If you get a fraction, you have made a mistake somewhere, which is a handy check.'],
['The stabiliser of a point is always…', ['a subgroup', 'a normal subgroup', 'an orbit'], R`If $g$ and $h$ fix $x$, so do $gh$ and $g^{-1}$. It need not be normal.`]]});

unit({id: 'galois', title: 'Fields and Galois theory', short: 'Galois', about: 'Why is there a formula for quadratics but none for quintics? Galois answered at twenty by attaching a group to each equation. This is where the algebra comes together.'});
L({id: 'fields', title: 'Rings, fields and polynomials', goal: 'Places where you can calculate, and polynomials that behave like whole numbers.',
body: R`@def Ring and field: A (commutative) **ring** has $+$, $-$ and $\times$ obeying the usual rules. A **field** is a ring in which you can also divide by anything except 0, and in which $0 \ne 1$.

The integers $\mathbb{Z}$ are a ring but not a field. $\mathbb{Q}$, $\mathbb{R}$ and $\mathbb{C}$ are fields. So is any clock with a prime number of hours.

@lab finite

@thm Finite fields: There is a field with $q$ elements exactly when $q$ is a power of a prime, and it is unique up to isomorphism.

## Polynomials are like integers

Let $F$ be a field and $F[x]$ all polynomials with coefficients in $F$. Just as for whole numbers, you can divide with a remainder, run Euclid’s algorithm, and factor uniquely.

@def Irreducible polynomial: A non-constant polynomial that cannot be written as a product of two polynomials of smaller degree over the given field. It plays the part of a prime.

The field matters. $x^2 - 2$ is irreducible over $\mathbb{Q}$, but over $\mathbb{R}$ it splits as $(x - \sqrt2)(x + \sqrt2)$.

@thm Factor theorem: $a$ is a root of $f(x)$ exactly when $(x - a)$ divides $f(x)$. So a polynomial of degree $n$ has at most $n$ roots in a field.

## Testing irreducibility over ℚ

- Degree 2 or 3: irreducible exactly when there is no rational root. Any rational root $\frac{p}{q}$ in lowest terms has $p$ dividing the constant term and $q$ dividing the leading coefficient.
- **Eisenstein:** if a prime $p$ divides every coefficient except the leading one, and $p^2$ does not divide the constant term, the polynomial is irreducible.

@ex Is $x^3 - 2$ irreducible over $\mathbb{Q}$?
By Eisenstein with $p = 2$: 2 divides the coefficients 0, 0, −2. It does not divide 1, and 4 does not divide 2. So yes.
Alternatively: a rational root would have to be $\pm1$ or $\pm2$. The cubes are $\pm1$ and $\pm8$, never 2. A cubic with no root in $\mathbb{Q}$ cannot factor.

@trap “No roots” proves irreducibility only up to degree 3. $x^4 + 4$ has no rational roots, yet it equals $(x^2 + 2x + 2)(x^2 - 2x + 2)$.

@idea A field is a place where you can divide. Over a field, polynomials factor uniquely into irreducibles, just as numbers factor into primes.`,
quiz: [[R`Why is $\mathbb{Z}/6$ not a field?`, ['2 × 3 = 0 with neither factor 0', 'It is finite', '6 is even'], 'If 2 had an inverse you could cancel it and get 3 = 0.'],
[R`Is $x^2 + 1$ irreducible?`, [R`Over $\mathbb{R}$ yes, over $\mathbb{C}$ no`, 'Always', 'Never'], R`Over $\mathbb{C}$ it is $(x - i)(x + i)$. Always ask “over which field?”`],
['Which of these cannot be the size of a field?', ['12', '9', '16', '13'], R`$12 = 2^2 \times 3$ is not a power of one prime.`],
[R`Which prime shows by Eisenstein that $x^5 - 4x + 2$ is irreducible over $\mathbb{Q}$?`, ['2', '5', '3', 'none'], '2 divides 0, 0, 0, −4 and 2, but 4 does not divide 2.']]});
L({id: 'extensions', title: 'Field extensions', goal: 'Add a new number to a field and measure how much bigger the field becomes.',
body: R`$\sqrt2$ is not rational. What is the smallest field that contains $\mathbb{Q}$ and $\sqrt2$? Since a field is closed under arithmetic, it must contain all $a + b\sqrt2$. Remarkably, that is already enough.

@lab adjoin

@def Field extension: If $K$ is a field inside a bigger field $L$, we call $L$ an extension of $K$, written $L/K$. $K(\alpha)$ is the smallest field containing $K$ and $\alpha$.

@def Degree: $[L : K]$ is the number of coordinates from $K$ needed to describe an element of $L$: the dimension of $L$ as a vector space over $K$.

@def Minimal polynomial: The minimal polynomial of $\alpha$ over $K$ is the monic polynomial of smallest degree over $K$ that has $\alpha$ as a root. (Monic means that the leading coefficient is 1.) It is always irreducible.

@thm Degree equals degree: If the minimal polynomial of $\alpha$ has degree $n$, then $[K(\alpha) : K] = n$, with basis $1, \alpha, \alpha^2, \dots, \alpha^{n-1}$.

@proof The minimal polynomial expresses $\alpha^n$ through lower powers, so higher powers are never needed.
If a combination of $1, \dots, \alpha^{n-1}$ were zero, $\alpha$ would be a root of a polynomial of smaller degree. So the powers are independent.
Division works because an irreducible polynomial shares no factor with a smaller one: Bézout for polynomials then supplies the inverse.

For $\sqrt[3]{2}$ the minimal polynomial is $x^3 - 2$, so elements look like $a + b\sqrt[3]{2} + c\sqrt[3]{4}$ and the degree is 3.

@thm Tower law: If $K \subseteq M \subseteq L$, then $[L : K] = [L : M] \times [M : K]$.

@ex Find $[\mathbb{Q}(\sqrt2, \sqrt3) : \mathbb{Q}]$
Go up in two steps. First $\mathbb{Q}(\sqrt2)$ has degree 2.
Is $\sqrt3$ already there? If $\sqrt3 = a + b\sqrt2$, squaring gives $3 = a^2 + 2b^2 + 2ab\sqrt2$. Since $\sqrt2$ is irrational, $ab = 0$. Then $3 = a^2$ or $3 = 2b^2$, impossible for rational numbers.
So the second step has degree 2 as well, and the total is $2 \times 2 = 4$. A basis is $1, \sqrt2, \sqrt3, \sqrt6$.

## A 2000-year-old puzzle solved in two lines

Ruler and compass constructions only ever solve linear and quadratic equations. So every constructible length lies in a tower of steps of degree 2, and its degree is a power of 2.

Doubling a cube needs $\sqrt[3]{2}$, which has degree 3. Not a power of 2, so it is **impossible**. Trisecting a 60° angle fails in the same way, since $\cos 20°$ has degree 3.

@idea Adding a root of an irreducible polynomial of degree $n$ makes the field $n$ times bigger, and in towers the degrees multiply.`,
practice: [() => { const [t, a, w] = pick([['\\sqrt5', 2, 'x^2 - 5'], ['\\sqrt[3]{5}', 3, 'x^3 - 5'], ['\\sqrt[4]{2}', 4, 'x^4 - 2'], ['i', 2, 'x^2 + 1'], ['\\sqrt[5]{3}', 5, 'x^5 - 3']]); return {q: `What is $[\\mathbb{Q}(${t}) : \\mathbb{Q}]$?`, a, why: `The minimal polynomial is $${w}$.`}; }, () => { const a = rnd(2, 6), b = rnd(2, 6); return {q: `$[L : M] = ${a}$ and $[M : K] = ${b}$. What is $[L : K]$?`, a: a * b, why: 'Degrees multiply in towers.'}; }],
quiz: [[R`Can $\mathbb{Q}(\sqrt[3]{2})$ contain $\sqrt2$?`, ['No, 2 does not divide 3', 'Yes', 'Only as an approximation'], R`By the tower law the degree of $\mathbb{Q}(\sqrt2)$, which is 2, would have to divide 3.`],
[R`What is the minimal polynomial of $1 + \sqrt2$ over $\mathbb{Q}$?`, [R`$x^2 - 2x - 1$`, R`$x^2 - 2$`, R`$x - 1 - \sqrt2$`], R`From $x - 1 = \sqrt2$ square both sides. The third has coefficients outside $\mathbb{Q}$.`],
[R`$\pi$ is not a root of any rational polynomial. So $[\mathbb{Q}(\pi) : \mathbb{Q}]$ is…`, ['infinite', '1', '2'], R`Such numbers are called **transcendental**. This is also why the circle cannot be squared.`]]});
L({id: 'autos', title: 'Symmetries of a field', goal: 'The key idea of Galois: roots that no equation can tell apart may be swapped.',
body: R`Suppose someone hands you $\mathbb{Q}(\sqrt2)$ but tells you only that it contains a number $t$ with $t^2 = 2$. Is it $1.414\dots$ or $-1.414\dots$? Using only arithmetic and rational numbers, **you cannot tell**. Every rational equation true for one is true for the other.

That kind of undetectable swap is a symmetry.

@def Field automorphism: A bijection $\sigma : L \to L$ that respects arithmetic: $\sigma(a + b) = \sigma(a) + \sigma(b)$ and $\sigma(ab) = \sigma(a)\sigma(b)$.

@def Galois group: $\text{Gal}(L/K)$ is the group of all automorphisms of $L$ that leave every element of $K$ fixed.

@thm Roots go to roots: If $f$ has coefficients in $K$ and $f(\alpha) = 0$, then $f(\sigma(\alpha)) = 0$ for every $\sigma \in \text{Gal}(L/K)$.

@proof Apply $\sigma$ to the equation $f(\alpha) = 0$. It passes through sums and products and leaves the coefficients alone.
So $0 = \sigma(0) = \sigma(f(\alpha)) = f(\sigma(\alpha))$.

So an automorphism **permutes the roots**, and if $L$ is generated by the roots, it is determined by that permutation. This turns algebra into finite combinatorics.

Complex conjugation is the best-known example: it is the non-trivial element of $\text{Gal}(\mathbb{C}/\mathbb{R})$. It explains why the non-real roots of real polynomials come in conjugate pairs.

@lab autos

@ex Find $\text{Gal}(\mathbb{Q}(\sqrt2, \sqrt3)/\mathbb{Q})$
$\sigma(\sqrt2)$ must be a root of $x^2 - 2$, so $\pm\sqrt2$. Likewise $\sigma(\sqrt3) = \pm\sqrt3$.
That gives at most $2 \times 2 = 4$ automorphisms, and all four exist because the extension has degree 4.
Each is its own inverse, so the group is $V_4$, not $\mathbb{Z}_4$.
$\sqrt6$ gets no choice of its own: $\sigma(\sqrt6) = \sigma(\sqrt2)\sigma(\sqrt3)$.

@trap Not every permutation of the roots is allowed. $(x^2-2)(x^2-3)$ has four roots, but swapping $\sqrt2$ with $\sqrt3$ is impossible: one squares to 2 and the other to 3. The Galois group contains only permutations that respect every rational relation between the roots.

@idea The Galois group is the set of ways to rearrange the roots that ordinary arithmetic cannot detect. The larger the group, the harder the roots are to tell apart.`,
quiz: [[R`An automorphism of $\mathbb{Q}(\sqrt2)$ sends $\sqrt2$ to $-\sqrt2$. Where does it send $3 + 5\sqrt2$?`, [R`$3 - 5\sqrt2$`, R`$-3 - 5\sqrt2$`, R`$-3 + 5\sqrt2$`], 'Rational numbers stay fixed.'],
[R`Why can no automorphism send $\sqrt2$ to $\sqrt3$?`, [R`It would send 2 to 3, but 2 must stay fixed`, 'They have different sizes', R`$\sqrt3$ is larger`], R`$\sigma(2) = \sigma(\sqrt2)^2 = 3$ is a contradiction.`],
[R`How many automorphisms does $\mathbb{Q}(\sqrt[3]{2})$ have, as a field of real numbers?`, ['1', '3', '2', '6'], R`The other two cube roots of 2 are not real, so they are not in the field, and $\sqrt[3]{2}$ has nowhere else to go. The field is missing roots, and the next lesson repairs that.`]]});
L({id: 'splitting', title: 'Splitting fields and the Galois group of an equation', goal: 'Put all the roots in one field, and the symmetry group reaches its full size.',
body: R`$\mathbb{Q}(\sqrt[3]{2})$ has degree 3 but only one automorphism, because two roots of $x^3 - 2$ are missing. Include them.

@def Splitting field: The splitting field of $f$ over $K$ is the smallest extension of $K$ in which $f$ factors completely into linear factors. In other words, $K$ with all the roots of $f$ added.

@def Galois extension: Over $\mathbb{Q}$ (and other fields of characteristic 0), $L/K$ is Galois exactly when $L$ is the splitting field of some polynomial over $K$. Another test: whenever an irreducible polynomial over $K$ has one root in $L$, all of its roots are in $L$.

@thm Full symmetry: If $L/K$ is a finite Galois extension, then $|\text{Gal}(L/K)| = [L : K]$. In every other case it is smaller.

@ex Find the Galois group of $x^3 - 2$
The roots are $\alpha = \sqrt[3]{2}$, $\omega\alpha$ and $\omega^2\alpha$, where $\omega = e^{2\pi i/3}$. The splitting field is $\mathbb{Q}(\alpha, \omega)$.
$[\mathbb{Q}(\alpha) : \mathbb{Q}] = 3$. This field is real, so it does not contain $\omega$, which satisfies $x^2 + x + 1 = 0$. That adds a factor 2, giving degree 6.
So the Galois group has 6 elements, and it permutes 3 roots. There are only $3! = 6$ permutations of 3 things.
So it is all of $S_3$: every rearrangement of the three roots is undetectable by rational arithmetic.

## Reading the group from the equation

- For a cubic irreducible over $\mathbb{Q}$, the group is $A_3$ if the discriminant is a square in $\mathbb{Q}$, and $S_3$ otherwise. For $x^3 + px + q$ the discriminant is $-4p^3 - 27q^2$.
- For $x^n - 1$, an automorphism sends $\zeta \mapsto \zeta^k$ with $\gcd(k, n) = 1$. The group is the multiplicative group of invertible classes mod $n$, which is abelian and has $\varphi(n)$ elements.
- A “random” polynomial of degree $n$ almost always has the full group $S_n$. Special relations between the roots make the group smaller.

@lab cyclo

Notice the link: a regular polygon can be constructed when its Galois group can be climbed in steps of 2.

@idea Add all the roots and the number of symmetries equals the degree of the extension. The Galois group of an equation is a group of permutations of its roots.`,
practice: [() => { const p = -rnd(1, 7), q = rnd(1, 5), d = -4 * p ** 3 - 27 * q * q; return {q: `What is the discriminant of $x^3 - ${-p}x + ${q}$?`, a: d, why: `$-4(${p})^3 - 27(${q})^2 = ${-4 * p ** 3} - ${27 * q * q}$.`}; }, () => { const n = rnd(5, 20); return {q: `What is the degree over $\\mathbb{Q}$ of the splitting field of $x^{${n}} - 1$?`, a: phi(n), why: `It is $\\varphi(${n})$, the count of numbers up to ${n} that are coprime to ${n}.`}; }],
quiz: [[R`Is $\mathbb{Q}(\sqrt[4]{2})/\mathbb{Q}$ a Galois extension?`, [R`No, it lacks the roots $\pm i\sqrt[4]{2}$`, 'Yes, its degree is 4', 'Yes, every extension is'], 'It is a real field, and two of the four roots are not real.'],
[R`$x^3 - 3x + 1$ is irreducible with discriminant $81 = 9^2$. Its Galois group has…`, ['3 elements', '6 elements', '2 elements'], R`A square discriminant means $A_3$. All three roots lie in $\mathbb{Q}(\alpha)$ for any one root $\alpha$.`],
['The Galois group of an irreducible polynomial can move any root to any other root. In the language of actions there is…', ['a single orbit', 'one orbit per root', 'no stabiliser'], 'Such an action is called **transitive**.']]});
L({id: 'correspondence', title: 'The Galois correspondence', goal: 'The fundamental theorem: fields and subgroups are mirror images of each other.',
body: R`Between $\mathbb{Q}$ and a splitting field $L$ there may be many intermediate fields. Finding them all directly looks hopeless: there are infinitely many elements to consider. But a finite group has finitely many subgroups. Galois saw that they are the same list.

Two natural maps connect the sides:

- Given a subgroup $H$, take its **fixed field** $L^H$: all numbers that no element of $H$ moves.
- Given an intermediate field $M$, take $\text{Gal}(L/M)$: all symmetries that leave every element of $M$ alone.

@thm Fundamental theorem of Galois theory: Let $L/K$ be a finite Galois extension with group $G$. The two maps above undo each other. They give a bijection between subgroups of $G$ and fields between $K$ and $L$, and it reverses inclusion: a bigger group fixes a smaller field.
Moreover $[L : L^H] = |H|$ and $[L^H : K] = [G : H]$.
And $H$ is normal in $G$ exactly when $L^H/K$ is itself a Galois extension, in which case its group is $G/H$.

@lab corr

Spend time in that lab. Things to check:

- Pick $x^3 - 2$ and tap $\mathbb{Q}(\alpha)$. Its subgroup is not normal, and the field contains one root but not the others.
- Tap $\mathbb{Q}(\omega)$. The subgroup $\{e, r, r^2\}$ is normal, and $\mathbb{Q}(\omega)$ is the splitting field of $x^2 + x + 1$.
- Pick $x^4 - 2$. It has ten subgroups, so exactly ten fields. Would you have found $\mathbb{Q}((1+i)\alpha)$ by hand?

@ex Why does a bigger subgroup give a smaller field?
Being in $L^H$ means passing a test for each $\sigma \in H$: “does $\sigma$ leave you alone?”
Adding more elements to $H$ adds more tests, and fewer numbers pass.
At the extremes: $\{e\}$ tests nothing, so everything passes, and $L^{\{e\}} = L$. All of $G$ tests the most, and only $K$ passes.

@ex Show that $\mathbb{Q}(\sqrt2, \sqrt3) = \mathbb{Q}(\sqrt2 + \sqrt3)$ with almost no computation
Which symmetries fix $\sqrt2 + \sqrt3$? Flipping either sign, or both, changes it.
So only the identity fixes it, and $\mathbb{Q}(\sqrt2 + \sqrt3)$ corresponds to the subgroup $\{e\}$.
By the correspondence, the field belonging to $\{e\}$ is everything: $\mathbb{Q}(\sqrt2, \sqrt3)$.

@idea Subgroups and intermediate fields are the same diagram, upside down. Questions about infinite fields become questions about a finite group.`,
quiz: [[R`$L/\mathbb{Q}$ is Galois with group $\mathbb{Z}_6$. How many intermediate fields are there, counting $\mathbb{Q}$ and $L$?`, ['4', '6', '2', '3'], R`One for each subgroup of $\mathbb{Z}_6$, that is for each divisor 1, 2, 3, 6.`],
[R`$|G| = 12$ and $|H| = 3$. What is $[L^H : K]$?`, ['4', '3', '12', '36'], R`It is the index $[G : H] = 12 \div 3$.`],
['A normal subgroup corresponds to…', ['an intermediate field that is Galois over the base', 'the whole field', 'a field of prime degree'], R`And its Galois group is the quotient $G/H$.`],
[R`Two subgroups satisfy $H_1 \subset H_2$. Their fixed fields satisfy…`, [R`$L^{H_1} \supset L^{H_2}$`, R`$L^{H_1} \subset L^{H_2}$`, 'no relation'], 'More symmetries, more conditions, fewer fixed numbers.']]});
L({id: 'quintic', title: 'Why the quintic has no formula', goal: 'The finale: solving by radicals means dismantling a group, and one group refuses.',
body: R`Quadratics were solved in ancient Babylon, cubics and quartics in 16th-century Italy, all by formulas using $+, -, \times, \div$ and roots. For almost 300 years people searched for a quintic formula. In 1824 Abel proved that no general formula exists. Galois then explained exactly which equations can be solved.

## See the obstacle first

In this lab the coefficient $c$ goes for a walk and returns home. The *equation* is then exactly as before. The *roots* need not be.

@lab loops

Now think about what a formula could do. A formula made only of $+, -, \times, \div$ in the coefficients gives one value for each $c$, so it can never tell apart roots that trade places. You need radicals, because $\sqrt{c}$ is itself changed by a loop around 0.

But radicals have a weakness. Send $c$ along loop 1, loop 2, loop 1 backwards, loop 2 backwards. This is a **commutator**. Whatever loop 1 did to $\sqrt[n]{\cdot}$ was multiplication by a root of unity, and so was loop 2. Those commute, so everything cancels: a single layer of radicals returns to where it started. To move two nested layers you need commutators of commutators, and so on.

For five roots, commutators of commutators of commutators *never stop* permuting the roots. So no finite nesting of radicals can keep up with them.

## The same argument in Galois’s language

@def Solvable group: $G$ is solvable if there is a chain $\{e\} = G_0 \trianglelefteq G_1 \trianglelefteq \dots \trianglelefteq G_k = G$ in which every quotient $G_{i+1}/G_i$ is abelian.

@thm Galois’s criterion: Over a field of characteristic 0, the equation $f(x) = 0$ is solvable by radicals exactly when its Galois group is solvable.

@proof Sketch. First add the roots of unity you need, which is an abelian step.
Then adding $\sqrt[n]{a}$ only allows $\sqrt[n]{a} \mapsto \zeta^k \sqrt[n]{a}$. Those symmetries form a cyclic group, so each radical contributes an abelian layer.
A tower of radicals thus corresponds, through the Galois correspondence, to a chain of normal subgroups with abelian quotients. The converse builds radicals from such a chain.

@lab derived

@thm The alternating group A₅ is simple: $A_5$ has no normal subgroups except $\{e\}$ and itself. It is not abelian either, so $A_5$ and $S_5$ are not solvable.

@proof A normal subgroup is a union of conjugacy classes. In $A_5$ these have sizes 1, 12, 12, 15 and 20.
It must contain the class of size 1 and, by Lagrange, its total size must divide 60.
Try the sums of 1 with some of 12, 12, 15, 20: apart from 1 and 60 themselves, none divides 60. So there are no others.

@ex Show that $x^5 - 4x + 2 = 0$ cannot be solved by radicals
It is irreducible by Eisenstein with $p = 2$. So its group acts transitively on 5 roots, 5 divides the group’s size, and the group contains a 5-cycle.
Sketch the graph. The values at $-2, 0, 1, 2$ are $-22, 2, -1, 26$, so there are at least three real roots. The derivative $5x^4 - 4$ has only two real zeros, so there are exactly three.
The other two roots are complex conjugates, and conjugation swaps them while fixing the rest: a transposition.
A 5-cycle and a transposition generate all of $S_5$. That is not solvable, so no expression in radicals gives the roots.

## What it does not say

@trap The roots exist, and a computer finds them to any accuracy. Some quintics, such as $x^5 - 2 = 0$, are easily solved by radicals. The theorem says that no formula *in radicals* covers all quintics, and that some individual quintics have roots no radical expression can reach.

Degrees 2, 3 and 4 have formulas because $S_2$, $S_3$ and $S_4$ are solvable. The chain for $S_4$ is $\{e\} \subset V_4 \subset A_4 \subset S_4$, and its layers of size 4, 3 and 2 are the square and cube roots in the quartic formula.

@idea Each radical can undo one abelian layer of symmetry. $S_5$ contains $A_5$, a block with no layers at all.`,
quiz: [['Abel’s and Galois’s results say that general quintic equations…', ['have no solution formula using radicals', 'have no solutions', 'cannot be solved numerically'], 'The five complex roots always exist.'],
[R`Why is $S_4$ solvable?`, [R`It has a chain with abelian quotients of sizes 2, 3 and 4`, 'It is abelian', 'It has fewer than 100 elements'], R`$S_4 \supset A_4 \supset V_4 \supset \{e\}$.`],
[R`$x^5 - 2 = 0$ is solvable by radicals because its Galois group…`, ['is solvable, with 20 elements', R`is $S_5$`, 'is trivial'], R`The field is $\mathbb{Q}(\sqrt[5]{2}, \zeta)$, of degree $5 \times 4 = 20$. The quotient by the 5-element normal subgroup is cyclic.`],
['In the loop experiment, why does one unnested radical return to its value after a commutator of loops?', ['Its changes are multiplications by roots of unity, which commute', 'Radicals never change', 'The loops do not enclose anything'], 'Commuting changes cancel in “do A, do B, undo A, undo B”.']]});
