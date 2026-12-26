'use strict';
/* First answer in each quiz question is the correct one; the app shuffles them. */
unit({id: 'logic', title: 'Logic and proof', short: 'Logic', about: 'The language every later page is written in. Learn what counts as a proof and you can check any claim yourself, including the ones here.'});
L({id: 'logic', title: 'Statements that are true or false', goal: 'Read “if”, “and”, “or” and “for all” the way a mathematician does, and know exactly what would prove them wrong.',
body: R`A **statement** is a sentence that is either true or false. “7 is prime” is one. “Is 7 nice?” is not. Logic studies how the truth of big statements depends only on the truth of their parts.

@def Connectives: **Not** $P$ flips the truth. **$P$ and $Q$** needs both. **$P$ or $Q$** needs at least one, and both is fine. **If $P$ then $Q$**, written $P \Rightarrow Q$, is false in exactly one case: $P$ is true and $Q$ is false.

The last one surprises people. “If it rains, I take an umbrella” is a promise. On a dry day I have not broken it, whatever I carry. So an implication with a false “if” part counts as true.

@lab truth

## Turning an implication around

From $P \Rightarrow Q$ you can build two relatives, and they behave very differently.

- The **contrapositive** “if not $Q$ then not $P$” always has the same truth value as the original.
- The **converse** “if $Q$ then $P$” is a separate claim that needs its own proof.

“If it is a dog, it is an animal” is true. Its contrapositive “not an animal, so not a dog” is true too. Its converse “an animal, so a dog” is false.

@trap Proving $Q \Rightarrow P$ when asked for $P \Rightarrow Q$. Before starting a proof, write down what you may assume and what you must reach.

## For all, there exists

@def Quantifiers: $\forall x$ means “for every $x$”. $\exists x$ means “there is at least one $x$”.

To **disprove** a “for all” claim you need just one counterexample. To disprove a “there exists” claim you must rule out every case. Negating swaps them: not (every swan is white) means some swan is not white.

Order matters as well. “Every person has a mother” is $\forall p \, \exists m$. Swap the quantifiers and you claim one woman is everybody’s mother.

@ex Negate: “for every number $n$ there is a prime larger than $n$”
Push “not” inwards. “For every $n$” becomes “for some $n$”.
“There is a prime larger than $n$” becomes “no prime is larger than $n$”.
Result: “there is a number $n$ such that no prime is larger than $n$”. In other words, primes run out. The next lesson shows they do not.

@idea An implication is broken only by a true start with a false end. A “for all” is broken by a single counterexample.`,
quiz: [[R`“If $n$ is a multiple of 6 then $n$ is even.” Which statement is **logically the same**?`, ['If $n$ is odd then it is not a multiple of 6', 'If $n$ is even then it is a multiple of 6', 'If $n$ is not a multiple of 6 then it is odd'], 'It is the contrapositive: negate both parts and swap them. The second option is the converse, and 4 breaks it.'],
['“If the moon is cheese, then 2 + 2 = 5.” As a logical implication this is…', ['true, because the “if” part is false', 'false, because 2 + 2 is not 5', 'neither true nor false'], 'An implication fails only when the start is true and the end false.'],
['How do you disprove “every graph on this page is connected”?', ['Show one graph on the page that is not connected', 'Show that no graph on the page is connected', 'Show one that is connected'], 'One counterexample defeats a “for all”.'],
[R`What is the negation of “$P$ and $Q$”?`, [R`(not $P$) or (not $Q$)`, R`(not $P$) and (not $Q$)`, R`$P$ or $Q$`], 'De Morgan’s law. “Both” fails as soon as one of them fails.']]});
L({id: 'proof', title: 'Four ways to prove things', goal: 'Direct proof, contrapositive, contradiction and induction: when each one is the right tool.',
body: R`A **proof** is a chain of small steps, each forced by definitions or earlier results, that starts from what you may assume and ends at the claim. Most proofs use one of four shapes.

## 1. Direct: walk forward

@thm Sum of two even numbers: If $a$ and $b$ are even, then $a + b$ is even.

@proof Being even means being $2 \times$ (a whole number). So $a = 2k$ and $b = 2m$.
Then $a + b = 2k + 2m = 2(k + m)$, which is again $2 \times$ a whole number. Done. Notice that most of the work was unpacking the definition.

## 2. Contrapositive: prove the twin

To show “if $n^2$ is even then $n$ is even”, prove “if $n$ is odd then $n^2$ is odd”. Writing $n = 2k+1$ gives $n^2 = 2(2k^2 + 2k) + 1$, which is odd. Use this when “not $Q$” hands you something concrete.

## 3. Contradiction: assume the opposite and crash

@thm √2 is irrational: No fraction $\frac{p}{q}$ of whole numbers satisfies $(\frac{p}{q})^2 = 2$.

@proof Suppose one does, and write it in lowest terms, so $p$ and $q$ are not both even.
Then $p^2 = 2q^2$, so $p^2$ is even, so $p$ is even: $p = 2r$.
Substituting, $4r^2 = 2q^2$, so $q^2 = 2r^2$ and $q$ is even too.
Both are even, which contradicts lowest terms. The assumption must be false.

This fact opens the door to Galois theory: $\sqrt2$ is a genuinely new number that must be *added* to the rationals.

@thm Infinitely many primes: The primes never run out.

@proof Suppose $p_1, \dots, p_k$ are all of them. Let $N = p_1 p_2 \cdots p_k + 1$. Dividing $N$ by any $p_i$ leaves remainder 1.
But $N > 1$ has some prime factor, and it is not on the list. Contradiction.

## 4. Induction: knock over the first domino

@def Proof by induction: To prove a claim for all $n \ge 1$, show the **base case** ($n = 1$ works) and the **step** (whenever $n$ works, $n + 1$ works too). Then 1 gives 2, 2 gives 3, and so on forever.

@lab gnomon

@ex Prove that $1 + 3 + 5 + \dots + (2n-1) = n^2$
**Base case.** For $n = 1$ the left side is 1 and the right side is $1^2 = 1$.
**Assume** the formula for some $n$: the first $n$ odd numbers add to $n^2$.
**Step.** The next odd number is $2n + 1$. Adding it gives $n^2 + 2n + 1$.
That equals $(n+1)^2$, which is the formula for $n + 1$. By induction it holds for every $n$.

@trap In the step you assume the claim for *one* $n$, not for all $n$. And without the base case nothing falls: “$n = n + 1$” survives the step but is never true.

@idea Unpack definitions first. If you get stuck going forward, try the contrapositive. For claims about “none” or “infinitely many”, try contradiction. For claims about every $n$, try induction.`,
practice: [() => { const n = rnd(5, 40); return {q: `What is $1 + 3 + 5 + \\dots + ${2 * n - 1}$?`, a: n * n, why: `The last term is $2n - 1 = ${2 * n - 1}$, so there are $n = ${n}$ terms and the sum is $${n}^2$.`}; }, () => { const n = rnd(10, 60); return {q: `What is $1 + 2 + 3 + \\dots + ${n}$?`, a: n * (n + 1) / 2, why: `Pair the ends: the sum is $\\frac{n(n+1)}{2} = \\frac{${n} \\times ${n + 1}}{2}$.`}; }],
quiz: [['In an induction step you…', [R`assume the claim for one $n$ and derive it for $n + 1$`, R`check the claim for many values of $n$`, R`assume the claim for all $n$`], 'Checking examples never proves infinitely many cases, and assuming all cases would be circular.'],
['A proof by contradiction of “X” begins with…', ['Suppose X is false', 'Suppose X is true', 'Take an example of X'], 'You assume the opposite and follow it until something impossible appears.'],
[R`In the proof that $\sqrt2$ is irrational, what exactly is contradicted?`, ['That the fraction was in lowest terms', R`That $2$ is even`, R`That $\sqrt2$ exists`], 'We found that both top and bottom are even, so the fraction could still be simplified.'],
['Euclid’s number: the product of the listed primes, plus 1. Is it always prime?', ['No, but its prime factors are not on the list', 'Yes, that is the point of the proof', 'It is never prime'], R`For example $2 \cdot 3 \cdot 5 \cdot 7 \cdot 11 \cdot 13 + 1 = 30031 = 59 \times 509$. The new primes are 59 and 509.`]]});

unit({id: 'sets', title: 'Set theory', short: 'Sets', about: 'Collections, and maps between them. Every other object in the course, from graphs to groups, is a set with some extra structure. Then: how big is infinity?'});
L({id: 'sets', title: 'Sets and how to combine them', goal: 'Union, intersection, difference, power set, and how to prove two sets are equal.',
body: R`A **set** is a collection where only membership matters. Order and repetition do not: $\{1, 2, 3\}$ and $\{3, 1, 2, 2\}$ are the same set. We write $x \in A$ for “$x$ is in $A$”.

Large sets are described by a rule: $\{ n \in \mathbb{Z} : n \text{ is even} \}$ reads “all whole numbers $n$ such that $n$ is even”. The set with nothing in it is the **empty set** $\emptyset$.

@def Subset: $A \subseteq B$ means every element of $A$ is also in $B$. Two sets are equal when $A \subseteq B$ and $B \subseteq A$.

@def Set operations: **Union** $A \cup B$: in $A$ or $B$ (or both). **Intersection** $A \cap B$: in both. **Difference** $A \setminus B$: in $A$ but not in $B$. The **complement** of $A$ is everything else in the universe under discussion.

These are the logic words in disguise. Union is “or”, intersection is “and”, complement is “not”, subset is “implies”. So every law of logic is also a law of sets.

@lab venn

@ex Prove that $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$
Take any $x$ in the left side. Then $x \in A$, and also $x \in B$ or $x \in C$.
If $x \in B$, it is in $A \cap B$. If $x \in C$, it is in $A \cap C$. Either way it is in the right side.
Now take any $x$ in the right side: it is in $A \cap B$ or in $A \cap C$. In both cases $x \in A$, and $x$ is in $B$ or $C$. So it is in the left side.
Each side contains the other, so they are equal. This two-way argument is the standard way to prove set equality.

## The set of all subsets

@def Power set: $\mathcal{P}(A)$ is the set of all subsets of $A$, including $\emptyset$ and $A$ itself. If $A$ has $n$ elements, $\mathcal{P}(A)$ has $2^n$.

@lab power

@trap Confusing $\in$ with $\subseteq$. For $A = \{1, 2\}$: $1 \in A$, but $\{1\} \subseteq A$. Also $\emptyset$ and $\{\emptyset\}$ differ: an empty box, and a box that contains an empty box.

## Pairs

@def Cartesian product: $A \times B$ is the set of all ordered pairs $(a, b)$ with $a \in A$ and $b \in B$. Here order does matter: $(1, 2) \ne (2, 1)$. If $A$ has $m$ elements and $B$ has $n$, the product has $mn$.

@idea A set is known completely by its members. To prove $A = B$, show each is inside the other.`,
practice: [() => { const n = rnd(3, 10); return {q: `A set has ${n} elements. How many subsets does it have?`, a: 2 ** n, why: `Each element is in or out: $2^{${n}}$.`}; }, () => { const a = rnd(10, 25), b = rnd(10, 25), c = rnd(2, 9); return {q: `$A$ has ${a} elements, $B$ has ${b}, and they share ${c}. How many elements are in $A \\cup B$?`, a: a + b - c, why: `Adding ${a} + ${b} counts the shared ${c} twice, so subtract them once.`}; }],
quiz: [[R`Which is true?`, [R`$\emptyset \subseteq \{1, 2\}$`, R`$\emptyset \in \{1, 2\}$`, R`$\{1\} \in \{1, 2\}$`], R`The empty set is a subset of every set, since it has no element that could fail to belong. It is an *element* only if listed.`],
[R`How many elements does $\mathcal{P}(\{a, b, c, d\})$ have?`, ['16', '8', '4', '24'], R`$2^4 = 16$.`],
[R`$\{1, 2, 3\} \setminus \{2, 3, 4\}$ is…`, [R`$\{1\}$`, R`$\{1, 4\}$`, R`$\{2, 3\}$`], 'Keep what is in the first and not in the second. Having 4 in the second set makes no difference.'],
[R`If $A \cup B = A$, then…`, [R`$B \subseteq A$`, R`$A \subseteq B$`, R`$B = \emptyset$`], R`Adding $B$ brought nothing new, so all of $B$ was already in $A$.`]]});
L({id: 'functions', title: 'Functions: injective, surjective, bijective', goal: 'See a function as a set of arrows, and learn the three properties that power almost every proof in the course.',
body: R`@def Function: A function $f : A \to B$ assigns to **every** $a \in A$ exactly **one** $f(a) \in B$. $A$ is the domain, $B$ the codomain.

A function need not have a formula. It is just arrows: each input has one arrow leaving it.

@def Injective, surjective, bijective: **Injective** (one-to-one): different inputs have different outputs. **Surjective** (onto): every element of $B$ is hit. **Bijective**: both at once, a perfect pairing.

@lab funcs

A bijection can be run backwards, which gives the **inverse** $f^{-1}$. That is why bijections matter: they say two sets are the same size, and later that two groups are the same group in different clothes.

@ex Show that $f(x) = 2x + 3$ is a bijection from $\mathbb{R}$ to $\mathbb{R}$
**Injective:** suppose $f(a) = f(b)$. Then $2a + 3 = 2b + 3$, so $a = b$. Equal outputs force equal inputs.
**Surjective:** given any target $y$, we need $2x + 3 = y$. Take $x = \frac{y - 3}{2}$, which is a real number.
Both hold, so $f$ is a bijection with inverse $f^{-1}(y) = \frac{y-3}{2}$.

The same formula with whole numbers, $\mathbb{Z} \to \mathbb{Z}$, is injective but *not* surjective: nothing reaches 4. The domain and codomain are part of the function.

@def Composition: $(g \circ f)(x) = g(f(x))$. Do $f$ first, then $g$. Read it from right to left.

@thm Pigeonhole principle: If more than $n$ objects go into $n$ boxes, some box holds at least two. Equivalently, there is no injection from a larger finite set to a smaller one.

Among any 13 people, two share a birth month. In any group of people, two know the same number of others present. (With $n$ people the possible counts are 0 to $n-1$, but 0 and $n-1$ cannot both occur.)

@idea Injective: no collisions. Surjective: nothing missed. Bijective: a perfect pairing you can reverse.`,
practice: [() => { const a = rnd(2, 5), b = rnd(2, 5); return {q: `How many functions are there from a set with ${a} elements to a set with ${b} elements?`, a: b ** a, why: `Each of the ${a} inputs chooses freely among ${b} outputs: $${b}^{${a}}$.`}; }, () => { const n = rnd(3, 6); return {q: `How many bijections are there from a set with ${n} elements to itself?`, a: fact(n), why: `The first input has ${n} choices, the next ${n - 1}, and so on: $${n}!$.`}; }],
quiz: [[R`$f : \mathbb{R} \to \mathbb{R}$, $f(x) = x^2$ is…`, ['neither injective nor surjective', 'injective only', 'surjective only', 'bijective'], R`$f(2) = f(-2)$ breaks injective, and nothing reaches $-1$.`],
[R`To prove $f$ is injective you typically start with…`, [R`Suppose $f(a) = f(b)$`, R`Suppose $a = b$`, R`Let $y$ be any output`], R`You then derive $a = b$. Starting from $a = b$ proves nothing, since every function satisfies that.`],
[R`$A$ and $B$ are finite with the same size, and $f : A \to B$ is injective. Then $f$ is…`, ['automatically surjective', 'never surjective', 'sometimes surjective'], R`$n$ different outputs in a set of size $n$ must be all of them. This fails for infinite sets, as you are about to see.`],
['How many socks must you grab in the dark from a drawer with 4 colours to be sure of a matching pair?', ['5', '4', '8', '2'], 'Four could all differ. The fifth must repeat a colour.']]});
L({id: 'relations', title: 'Equivalence relations and partitions', goal: 'The mathematics of “count these as the same”. It is how clocks, cosets and quotient groups are built.',
body: R`Often you want to ignore some differences. 1:00 today and 1:00 tomorrow are “the same time”. $\frac12$ and $\frac24$ are the same number. Equivalence relations make “the same in the way I care about” precise.

@def Equivalence relation: A relation $\sim$ on a set is an equivalence relation if it is **reflexive** ($a \sim a$), **symmetric** (if $a \sim b$ then $b \sim a$) and **transitive** (if $a \sim b$ and $b \sim c$ then $a \sim c$).

@def Equivalence class: The class of $a$ is everything equivalent to it: $[a] = \{ x : x \sim a \}$.

@lab relation

@thm Classes partition the set: Equivalence classes cover the whole set and never partly overlap: two classes are either identical or disjoint.

@proof Every $a$ lies in its own class because $a \sim a$, so the classes cover everything.
Suppose $[a]$ and $[b]$ share an element $x$. Then $a \sim x$ and $x \sim b$, so $a \sim b$ by transitivity.
Now anything equivalent to $a$ is equivalent to $b$ and the other way round, so the classes are equal.

The reverse is true as well: cut a set into pieces however you like, and “in the same piece” is an equivalence relation. The two ideas are one idea.

@ex Classes of “same remainder when divided by 3”
Numbers with remainder 0: $\{ \dots, -3, 0, 3, 6, \dots \} = [0]$.
Remainder 1: $[1] = \{ \dots, -2, 1, 4, 7, \dots \}$, and remainder 2: $[2] = \{ \dots, -1, 2, 5, 8, \dots \}$.
Infinitely many integers have collapsed into just three objects. Treat $[0], [1], [2]$ as three *new numbers* and you have a clock with three hours.

Making new objects out of classes is called taking a **quotient**. You will do it to integers, to groups and to polynomials. It is the most important construction in algebra.

@trap Transitivity is the one that usually fails. “Is close to”, “is a friend of” and “shares a border with” are reflexive or symmetric in spirit, but closeness does not chain.

@idea An equivalence relation and a way of cutting a set into pieces are the same thing. Each piece can then act as a single new object.`,
quiz: [['“Has the same birthday as” on people is…', ['an equivalence relation', 'not transitive', 'not reflexive'], 'Its classes are the groups sharing a birthday, at most 366 of them.'],
[R`Two equivalence classes share one element. Then they…`, ['are the same class', 'overlap partly', 'must both have one element'], 'Transitivity glues them together completely.'],
[R`Why is $\le$ on numbers not an equivalence relation?`, ['It is not symmetric', 'It is not reflexive', 'It is not transitive'], R`$2 \le 5$ but not $5 \le 2$. It is reflexive and transitive, which makes it an *order*.`],
['How many equivalence relations are there on a set with 3 elements?', ['5', '3', '8', '9'], 'Count the partitions: all together, all apart, or one of three ways to single out one element. 1 + 1 + 3 = 5.']]});
L({id: 'infinity', title: 'Sizes of infinity', goal: 'Compare infinite sets with bijections. Fractions are countable, real numbers are not, and there is no largest infinity.',
body: R`How do you compare two crowds without counting? Pair people up. If nobody is left over on either side, the crowds are equal. This still works when counting is hopeless.

@def Same cardinality: Two sets have the same size, $|A| = |B|$, if there is a bijection between them. A set is **countable** if it is finite or can be listed as $a_1, a_2, a_3, \dots$

## Infinite sets break finite intuition

Pair each $n$ with $2n$. Every whole number gets an even partner, with no one left over. So there are exactly as many even numbers as whole numbers, though the evens are only a part. A set that can be matched with a proper part of itself is precisely an infinite set.

The integers are countable too: list them as $0, 1, -1, 2, -2, \dots$ Even the fractions can be listed, though between any two of them there are infinitely many more.

@lab zigzag

## Something larger

It would be natural to guess that every infinite set is countable. In 1891 Cantor gave a one-paragraph proof that this is false.

@thm Cantor’s theorem on sequences: The set of infinite 0/1 sequences is **uncountable**. So are the real numbers.

@lab cantor

@proof Suppose some list contained every sequence. Build a new one whose $n$th digit is the opposite of the $n$th digit of the $n$th sequence.
It differs from sequence 1 in place 1, from sequence 2 in place 2, and so on. So it is not on the list, contradicting the claim that the list was complete.
Real numbers in binary are such sequences (apart from a countable set of numbers with two expansions), so the reals are uncountable as well.

One consequence: numbers that solve polynomial equations with integer coefficients are countable. The reals are not. So “most” real numbers, like $\pi$ and $e$, solve no such equation at all.

## Infinitely many infinities

@thm Cantor’s theorem: No set $A$, finite or infinite, has a surjection onto its power set. So $|A| < |\mathcal{P}(A)|$ always.

@proof Let $f : A \to \mathcal{P}(A)$ be any function, and let $D = \{ a \in A : a \notin f(a) \}$.
Suppose $D = f(d)$ for some $d$. If $d \in D$, then by definition $d \notin f(d) = D$. If $d \notin D$, then $d$ meets the condition, so $d \in D$. Both are impossible.
So $D$ is missed by $f$. It is the diagonal argument again.

Taking power sets repeatedly gives an endless ladder of larger infinities. The first is written $\aleph_0$.

@idea Same size means a bijection exists. Listable infinities are the smallest kind. The diagonal trick shows that some sets can never be listed.`,
quiz: [['Which set is **uncountable**?', ['All real numbers between 0 and 1', 'All fractions', 'All pairs of whole numbers', 'All finite texts in English'], 'Fractions, pairs and finite texts can all be listed (texts by length, then alphabetically).'],
['Someone adds Cantor’s new sequence to the list. Is the list complete now?', ['No, the argument builds another missing one', 'Yes', 'Only if the list was sorted'], 'The proof works on any list whatever, including the repaired one.'],
[R`Why does pairing $n \leftrightarrow 2n$ show the evens are as numerous as all whole numbers?`, ['It is a bijection', 'Because both are infinite', 'Because evens are half of all numbers'], '“Both are infinite” is not enough, as the reals show.'],
[R`$|\mathcal{P}(\mathbb{N})|$ compared with $|\mathbb{N}|$ is…`, ['strictly larger', 'equal, since both are infinite', 'smaller'], 'Cantor’s theorem. In fact it equals the size of the real numbers.']]});
L({id: 'axioms', title: 'Russell’s paradox and the axioms', goal: 'Why “any collection is a set” collapses, and what replaced it.',
body: R`Early set theory allowed a set for any property you could state. In 1901 Bertrand Russell found a property that destroys it.

@thm Russell’s paradox: There is no set $R$ of all sets that are not members of themselves.

@proof Suppose $R = \{ x : x \notin x \}$ is a set. Is $R \in R$?
If yes, then $R$ satisfies the condition, so $R \notin R$. If no, then $R$ qualifies, so $R \in R$. Each answer forces the other.

It is like a village barber who shaves exactly those who do not shave themselves. Ask who shaves the barber and you see that there can be no such barber. Likewise there is no set $R$, and no set of all sets.

## The repair

Modern mathematics uses the **Zermelo–Fraenkel axioms with Choice**, or ZFC. They do not say what a set *is*. They say which sets exist and how to build new ones from old.

<div class="basic"><table><tr><th>Axiom</th><th>In plain words</th></tr><tr><td>Extensionality</td><td>Sets with the same members are equal.</td></tr><tr><td>Pairing, Union, Power set</td><td>From sets you have, you can form {a, b}, the union, and the set of all subsets.</td></tr><tr><td>Separation</td><td>From a set you <em>already have</em>, you can pick out the members with a given property.</td></tr><tr><td>Replacement</td><td>Applying a rule to every member of a set gives a set.</td></tr><tr><td>Infinity</td><td>An infinite set exists.</td></tr><tr><td>Foundation</td><td>There are no endless descending chains of membership, so no set contains itself.</td></tr><tr><td>Choice</td><td>Given many non-empty sets, some function picks one member from each.</td></tr></table></div>

Separation is the key change. You may write $\{ x \in A : x \notin x \}$ for a set $A$ you already have. Russell’s argument then becomes harmless: it merely proves this new set is not a member of $A$.

## Everything from nothing

With only these tools you can build the numbers, starting from the empty set:

$$ 0 = \emptyset, \quad 1 = \{0\}, \quad 2 = \{0, 1\}, \quad 3 = \{0, 1, 2\}, \quad \dots $$

Each number is the set of the smaller ones, so $m < n$ simply means $m \in n$. Pairs come next, then integers as classes of pairs, fractions as classes of pairs of integers, real numbers, functions, and every object in this course.

## What the axioms cannot decide

Is there a size strictly between the whole numbers and the real numbers? Cantor guessed not: this is the **continuum hypothesis**. Gödel (1940) showed ZFC cannot disprove it, and Cohen (1963) showed ZFC cannot prove it, provided ZFC is consistent. It is independent of the usual rules of mathematics.

@idea You cannot form a set out of any property, only carve one out of a set you already have. A few such rules are enough to build all of ordinary mathematics.`,
quiz: [['Russell’s paradox shows that…', ['not every property defines a set', 'logic is broken', 'the empty set does not exist'], 'The assumption that failed was unrestricted set-building.'],
['How does the Separation axiom avoid the paradox?', ['It only selects members from an existing set', 'It bans the word “not”', 'It bans infinite sets'], 'Without a set of all sets to select from, the contradiction cannot be set up.'],
[R`In the construction above, $3 = \{0, 1, 2\}$. How many elements does it have?`, ['3', '1', '2', '4'], R`The number $n$ is built as a set with exactly $n$ members.`],
['The continuum hypothesis is…', ['neither provable nor disprovable from ZFC', 'proved false', 'proved true', 'still completely unknown'], 'If ZFC is consistent, it cannot settle the question either way.']]});

unit({id: 'comb', title: 'Combinatorics', short: 'Counting', about: 'Counting without listing. The skill is choosing a point of view in which the answer becomes obvious, often by counting one thing in two ways.'});
L({id: 'counting', title: 'Multiply, add, divide', goal: 'Three basic moves behind every counting formula.',
body: R`Counting problems rarely need clever formulas. They need a clear description of **how an outcome is built**.

@thm Multiplication principle: If a process has stages with $a$, then $b$, then $c$ options, and the number of options at each stage does not depend on earlier choices, there are $a \times b \times c$ outcomes.

@lab tree

@thm Addition principle: If the outcomes split into separate cases with no overlap, add the counts of the cases.

@thm Division principle: If your method produces every outcome exactly $k$ times, divide by $k$.

The third is the least known and the most useful. Ten people shake hands with each other once. Each of 10 people shakes 9 hands, which gives 90, but every handshake was counted from both sides. So there are $90 \div 2 = 45$.

@ex How many 4-digit codes contain at least one 7?
Direct counting is messy: one 7, two 7s, three, four, in various places.
Count the opposite: codes with **no** 7 have 9 options per digit, so $9^4 = 6561$.
There are $10^4 = 10000$ codes in total, so the answer is $10000 - 6561 = 3439$.
“At least one” is almost always a signal to count the complement.

@trap Multiplying when choices interfere. “Two-digit numbers with different digits” is not $9 \times 10$. The first digit has 9 options (no leading 0). The second has 9 as well: ten digits minus the one used. The answer is 81.

@idea Describe how to build one outcome step by step. Multiply stages, add separate cases, and divide by the number of times each outcome was produced.`,
practice: [() => { const n = rnd(5, 30); return {q: `${n} people each shake hands once with everyone else. How many handshakes?`, a: n * (n - 1) / 2, why: `$\\frac{${n} \\times ${n - 1}}{2}$, because each handshake is counted from both ends.`}; }, () => { const l = rnd(2, 4); return {q: `How many ${l}-digit PINs (0 to 9, repeats allowed) contain at least one 0?`, a: 10 ** l - 9 ** l, why: `All minus none: $10^{${l}} - 9^{${l}}$.`}; }, () => { const a = rnd(2, 6), b = rnd(2, 6), c = rnd(2, 5); return {q: `A menu has ${a} starters, ${b} mains and ${c} desserts. The starter is optional. How many meals (one main and one dessert, with or without a starter)?`, a: (a + 1) * b * c, why: `“No starter” is one more option at the first stage: $${a + 1} \\times ${b} \\times ${c}$.`}; }],
quiz: [['A password has 3 letters (26 options each) then 2 digits. How many are there?', [R`$26^3 \times 10^2$`, R`$26^3 + 10^2$`, R`$(26 \times 3) \times (10 \times 2)$`], 'Five independent stages, so multiply all five.'],
['You travel by one of 3 trains or one of 5 buses. How many ways?', ['8', '15', '2'], 'Separate cases: add.'],
['At a round table, seatings that differ by rotation count as the same. How many ways can 5 people sit?', ['24', '120', '5', '60'], R`$5! = 120$ arrangements, and each seating was produced 5 times, once per rotation. $120 \div 5 = 24$.`]]});
L({id: 'choosing', title: 'Permutations and combinations', goal: 'Order or no order, repeats or no repeats: four formulas that come from one idea.',
body: R`Choose $r$ things from $n$. Ask two questions. Does the **order** matter? May I pick the same thing **again**?

@def Factorial: $n! = n \times (n-1) \times \dots \times 2 \times 1$ is the number of ways to line up $n$ different things. By convention $0! = 1$: there is one way to arrange nothing.

@def Binomial coefficient: $\binom{n}{r} = \frac{n!}{r!(n-r)!}$, read “$n$ choose $r$”, is the number of ways to choose $r$ things from $n$ when order does not matter.

@lab arrange

## Where the formula comes from

Pick $r$ things in order: $n (n-1) \cdots (n-r+1) = \frac{n!}{(n-r)!}$ ways. Every unordered selection shows up $r!$ times, once per ordering. Divide by $r!$ and you have $\binom{n}{r}$. It is the division principle.

## Stars and bars

How many ways can you hand 5 identical coins to 3 children? Draw coins as stars and separate children with bars: ★★|★|★★ means 2, 1, 2. Every pattern of 5 stars and 2 bars is one distribution, so choose which 2 of the 7 positions are bars: $\binom{7}{2} = 21$.

@thm Stars and bars: The number of ways to choose $r$ items from $n$ types with repeats allowed and order ignored is $\binom{n+r-1}{r}$.

@ex How many different arrangements are there of the letters in BANANA?
If all six letters were different there would be $6! = 720$.
Swapping the three A’s among themselves changes nothing, so divide by $3! = 6$.
Swapping the two N’s changes nothing, so divide by $2! = 2$.
$\frac{720}{6 \times 2} = 60$.

@trap Using $\binom{n}{r}$ when roles differ. “Choose a president and a treasurer from 10” is $10 \times 9 = 90$. “Choose a committee of two from 10” is $\binom{10}{2} = 45$.

@idea Count with order first, since that is just multiplication. Then divide by the number of orders you do not care about.`,
practice: [() => { const n = rnd(5, 12), r = rnd(2, 4); return {q: `How many ways are there to choose a team of ${r} from ${n} people?`, a: choose(n, r), why: `Order does not matter: $\\binom{${n}}{${r}}$.`}; }, () => { const n = rnd(5, 10); return {q: `Gold, silver and bronze go to 3 of ${n} runners. How many results are possible?`, a: n * (n - 1) * (n - 2), why: `Order matters: $${n} \\times ${n - 1} \\times ${n - 2}$.`}; }, () => { const c = rnd(4, 9), k = rnd(2, 4); return {q: `How many ways are there to give ${c} identical coins to ${k} children (some may get none)?`, a: choose(c + k - 1, k - 1), why: `${c} stars and ${k - 1} bars: $\\binom{${c + k - 1}}{${k - 1}}$.`}; }, () => { const [w, a, y] = pick([['LEVEL', 30, '5!/(2! 2!)'], ['BOOK', 12, '4!/2!'], ['COFFEE', 180, '6!/(2! 2!)'], ['MAMMAL', 60, '6!/(3! 2!)'], ['PEPPER', 60, '6!/(3! 2!)']]); return {q: `How many different arrangements are there of the letters in ${w}?`, a, why: `Divide out the repeated letters: ${y}.`}; }],
quiz: [['Choosing 3 pizza toppings out of 8, all different. Which count?', [R`$\binom{8}{3}$`, R`$8 \times 7 \times 6$`, R`$8^3$`], 'Toppings have no order: ham and olives is the same pizza as olives and ham.'],
[R`$\binom{10}{3} = \binom{10}{7}$ because…`, ['choosing 3 to take is the same as choosing 7 to leave', R`$3 + 7 = 10$ by coincidence`, 'multiplication is commutative'], 'Every selection pairs with its complement, which is a bijection.'],
['A 4-digit lock with repeats allowed is called a “combination lock”. Mathematically the codes are…', ['ordered selections with repeats', 'combinations', 'permutations without repeats'], R`1234 and 4321 are different codes, so order matters: $10^4$.`],
[R`Why is $0! = 1$?`, ['There is exactly one way to arrange nothing', 'It is a random convention', R`Because $0 \times 1 = 1$`], R`It also keeps $n! = n \times (n-1)!$ true at $n = 1$.`]]});
L({id: 'binomial', title: 'Pascal’s triangle and double counting', goal: 'One triangle holds coefficients, paths and subsets, and proves identities without algebra.',
body: R`Expand $(x + y)^3 = (x+y)(x+y)(x+y)$. Each term picks $x$ or $y$ from each bracket. To get $x y^2$ you choose which 2 of the 3 brackets give $y$: $\binom{3}{2} = 3$ ways. That is where the coefficients come from.

@thm Binomial theorem: $(x+y)^n = \sum_{k=0}^{n} \binom{n}{k} x^{n-k} y^k$

@thm Pascal’s rule: $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$

@proof Choose a team of $k$ from $n$ people, one of whom is Dana.
Teams with Dana need $k-1$ more from the other $n-1$: that is $\binom{n-1}{k-1}$. Teams without Dana take all $k$ from the others: $\binom{n-1}{k}$.
Every team is of exactly one kind, so add.

@lab pascal

## Double counting

Count the same thing in two ways and the two answers must be equal. The proof above did just that. Here are two more.

- $\sum_k \binom{n}{k} = 2^n$. Both sides count all subsets of an $n$-set: the left sorts them by size, the right uses in/out switches.
- $1 + 2 + \dots + n = \binom{n+1}{2}$. Both sides count pairs from $\{0, 1, \dots, n\}$: sort the pairs by their larger member $k$, which has $k$ possible partners below it.

@ex Find the coefficient of $x^3$ in $(2x + 1)^5$
Choose which 3 of the 5 brackets supply $2x$: $\binom{5}{3} = 10$ ways.
Each way contributes $(2x)^3 \cdot 1^2 = 8x^3$.
Total: $10 \times 8 = 80$.

## Paths on a grid

Walk from one corner of a city grid to the opposite corner, going only right or up, with 4 rights and 3 ups. A route is a word like RRURUUR, so choose where the 3 U’s go: $\binom{7}{3} = 35$ routes. In Pascal’s triangle, each entry counts the downward paths from the top to it.

@idea Many formulas are two descriptions of one count. When you see an identity with binomials, ask: what are both sides counting?`,
practice: [() => { const n = rnd(4, 7), k = rnd(1, 3), a = rnd(2, 3); return {q: `What is the coefficient of $x${k > 1 ? `^{${k}}` : ""}$ in $(1 + ${a}x)^{${n}}$?`, a: choose(n, k) * a ** k, why: `$\\binom{${n}}{${k}} \\times ${a}^{${k}}$`}; }, () => { const a = rnd(2, 6), b = rnd(2, 5); return {q: `How many shortest grid routes go ${a} blocks right and ${b} blocks up?`, a: choose(a + b, b), why: `Choose which of the ${a + b} steps go up: $\\binom{${a + b}}{${b}}$.`}; }],
quiz: [[R`The numbers in row $n$ of Pascal’s triangle add to…`, [R`$2^n$`, R`$n!$`, R`$n^2$`], R`They count all subsets of an $n$-element set. Or put $x = y = 1$ in the binomial theorem.`],
[R`Adding row $n$ with alternating signs, $1 - n + \binom{n}{2} - \dots$, gives…`, [R`0, for $n \ge 1$`, '1', R`$2^{n-1}$`], R`Put $x = 1, y = -1$: $(1-1)^n = 0$. So there are as many even-sized as odd-sized subsets.`],
['A “double counting” proof works by…', ['counting one collection in two ways', 'checking the arithmetic twice', 'multiplying by two'], 'Two correct counts of the same collection must agree.']]});
L({id: 'inclusion', title: 'Inclusion–exclusion', goal: 'Count things that satisfy at least one condition, or none, when the conditions overlap.',
body: R`In a class, 15 study French and 12 study German. How many study a language? You cannot say 27 without knowing how many do both.

@thm Inclusion–exclusion: $|A \cup B| = |A| + |B| - |A \cap B|$
For three sets: add the singles, subtract the pairs, add back the triple.

@lab incexc

@proof Take an element that lies in exactly $m \ge 1$ of the sets. It is counted $m$ times in the singles, $\binom{m}{2}$ times in the pairs, $\binom{m}{3}$ in the triples, and so on.
Its total contribution is $\binom{m}{1} - \binom{m}{2} + \binom{m}{3} - \dots$
From the previous lesson $1 - \binom{m}{1} + \binom{m}{2} - \dots = 0$, so that total is exactly 1. Everything is counted once.

## The hat problem

Four people drop their hats in a pile and each takes one at random. In how many ways does **nobody** get their own? Such an arrangement is called a **derangement**.

@ex Count derangements of 4 hats
All arrangements: $4! = 24$. Let $A_i$ be the arrangements where person $i$ gets their own hat.
Singles: fix one person, arrange the rest: $\binom{4}{1} \cdot 3! = 24$. Pairs: $\binom{4}{2} \cdot 2! = 12$. Triples: $\binom{4}{3} \cdot 1! = 4$. All four: 1.
Someone gets their own hat in $24 - 12 + 4 - 1 = 15$ ways.
Nobody does in $24 - 15 = 9$ ways.

In general the number is $n! \left( 1 - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} + \dots \right)$. The bracket approaches $\frac1e \approx 0.368$. So with 10 people or 10 million, the chance that nobody gets their own hat is about 37%.

@idea Add, subtract the overlaps, add back the over-subtracted. For “none of these”, subtract the result from the total.`,
practice: [() => { const N = rnd(5, 20) * 10, [p, q] = pick([[2, 3], [2, 5], [3, 5], [3, 7], [2, 7]]), f = d => Math.floor(N / d); return {q: `How many numbers from 1 to ${N} are divisible by ${p} or ${q}?`, a: f(p) + f(q) - f(p * q), why: `${f(p)} + ${f(q)} − ${f(p * q)}, subtracting multiples of ${p * q}.`}; }],
quiz: [['20 people like tea, 15 like coffee, 8 like both. How many like at least one?', ['27', '35', '43', '19'], R`$20 + 15 - 8$.`],
['For three sets, why add back the triple intersection?', ['Those elements were added 3 times and subtracted 3 times, leaving 0', 'To make the total positive', 'Because it is the largest'], 'An element in all three sets appears in three singles and three pairs.'],
['Three letters are put at random into three addressed envelopes. In how many ways are all wrong?', ['2', '1', '3', '0'], 'Of the 6 arrangements only the two 3-cycles move everyone.']]});
L({id: 'recurrence', title: 'Recurrences and generating functions', goal: 'Let a problem describe itself in terms of smaller copies, then pack the whole answer into one function.',
body: R`Sometimes you cannot count directly, but you can say how size $n$ grows out of smaller sizes. That is a **recurrence**.

@lab tiling

The trick is to look at the **last step**. The last tile is either a square or a domino, and removing it leaves a smaller tiling. So $t_n = t_{n-1} + t_{n-2}$ with $t_0 = 1$ and $t_1 = 1$: the Fibonacci numbers.

## From a recurrence to a formula

Guess that $t_n = \lambda^n$. Then $\lambda^n = \lambda^{n-1} + \lambda^{n-2}$, which means $\lambda^2 = \lambda + 1$. Its two solutions are $\varphi = \frac{1 + \sqrt5}{2} \approx 1.618$ and $\frac{1 - \sqrt5}{2} \approx -0.618$. Combining them to fit the starting values gives

$$ F_n = \frac{1}{\sqrt5} \left( \varphi^n - \left( \frac{1-\sqrt5}{2} \right)^n \right) $$

for the standard numbering $F_1 = F_2 = 1$. A whole-number sequence is built out of $\sqrt5$, and the two roots play symmetrical roles. Remember that when you reach Galois theory.

## Generating functions

@def Generating function: The generating function of a sequence $a_0, a_1, a_2, \dots$ is $A(x) = a_0 + a_1 x + a_2 x^2 + \dots$ The powers of $x$ are only labels, like hooks on a washing line.

Why bother? Because multiplying powers adds exponents: $x^2 \cdot x^5 = x^7$. So multiplying polynomials automatically runs through every way to split a total.

@lab coins

@ex Find the generating function of $1, 1, 1, \dots$ and use it
Let $A = 1 + x + x^2 + \dots$ Then $xA = x + x^2 + \dots$, which is $A - 1$.
So $A - xA = 1$, giving $A = \frac{1}{1 - x}$. An infinite sequence has become a small fraction.
Coins of value 1 and 2 therefore give $\frac{1}{(1-x)(1-x^2)}$. All the counts are inside this one expression.

Combining two sequences by $c_n = \sum_k a_k b_{n-k}$ is called **convolution**. Generating functions turn convolution into multiplication. So does the Fourier transform, and that is not a coincidence: a Fourier transform is a generating function evaluated at points on the unit circle. The [[gf-basics|Generating functions]] unit takes this much further.

@idea For a recurrence, ask what the last step was. A generating function stores a whole sequence as one object, and multiplying such objects combines choices.`,
practice: [() => { const n = rnd(6, 12), F = [1, 1]; for (let i = 2; i <= n; i++) F.push(F[i - 1] + F[i - 2]); return {q: `You climb ${n} stairs taking 1 or 2 at a time. In how many ways?`, a: F[n], why: `The last move was 1 or 2, so $s_n = s_{n-1} + s_{n-2}$: ${F.slice(1).join(', ')}.`}; }, () => { const n = rnd(3, 9); return {q: `The Tower of Hanoi satisfies $h_n = 2h_{n-1} + 1$ with $h_1 = 1$. What is $h_{${n}}$?`, a: 2 ** n - 1, why: `The pattern 1, 3, 7, 15 is $2^n - 1$.`}; }],
quiz: [['How many 0/1 strings of length 4 have no two 1s next to each other?', ['8', '16', '5', '10'], R`Last digit 0: any good string of length $n-1$. Last digits 01: any good string of length $n-2$. So 2, 3, 5, 8.`],
['Multiplying generating functions corresponds to…', ['combining independent choices whose sizes add', 'adding the sequences term by term', 'taking the larger sequence'], R`The coefficient of $x^n$ collects every split $n = k + (n-k)$.`],
[R`What is $1 + 2x + 4x^2 + 8x^3 + \dots$ in closed form?`, [R`$\frac{1}{1 - 2x}$`, R`$\frac{2}{1 - x}$`, R`$\frac{1}{1 - x^2}$`], R`Substitute $2x$ for $x$ in $\frac{1}{1-x}$.`]]});
