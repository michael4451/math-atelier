'use strict';
unit({id: 'gf', title: 'Generating functions', short: 'Generating functions', about: 'Hang a whole sequence on the powers of x and treat it as one object. Counting problems turn into algebra, and the algebra often solves itself.'});
L({id: 'gf-basics', title: 'A sequence as one object', goal: 'Learn the dictionary between what you do to a function and what happens to its sequence.',
body: R`In [[recurrence|Recurrences and generating functions]] you met the idea: store $a_0, a_1, a_2, \dots$ as a single expression.

@def Ordinary generating function: The ordinary generating function (OGF) of $a_0, a_1, a_2, \dots$ is $A(x) = \sum_{n \ge 0} a_n x^n$. We write $[x^n] A(x)$ for the coefficient $a_n$.

You are not expected to plug in a number for $x$. It is a label that keeps the entries apart, and multiplication of labels adds positions: $x^2 \cdot x^3 = x^5$. Because each coefficient of a sum or product needs only finitely many steps, everything works even if the series would never converge.

## The one series to remember

$$ \frac{1}{1-x} = 1 + x + x^2 + x^3 + \dots $$

Replace $x$ by $cx$ and you get the powers of $c$: $\frac{1}{1-cx} = 1 + cx + c^2x^2 + \dots$

@lab gfops

<div class="basic"><table><tr><th>To the function</th><th>To the sequence</th></tr><tr><td>Multiply by $x$</td><td>Shift one place right</td></tr><tr><td>Differentiate, then multiply by $x$</td><td>Multiply entry $n$ by $n$</td></tr><tr><td>Divide by $1 - x$</td><td>Running totals</td></tr><tr><td>$A(x) B(x)$</td><td>All splits: $\sum_k a_k b_{n-k}$</td></tr></table></div>

@thm Product rule: If $A$ counts one kind of object by size and $B$ counts another, then $A(x)B(x)$ counts **pairs** of one of each, by total size.

@proof A pair of total size $n$ has a first part of some size $k$ and a second of size $n - k$. That gives $\sum_k a_k b_{n-k}$ pairs.
And that sum is exactly how the coefficient of $x^n$ in a product is formed.

@ex Find a formula for $1^2 + 2^2 + \dots + n^2$
Start from $\frac{1}{1-x}$, the sequence $1, 1, 1, \dots$ Apply “differentiate, then multiply by $x$” twice, which multiplies entry $n$ by $n^2$.
The result is $\frac{x(1+x)}{(1-x)^3}$, the generating function of the squares.
Divide by $1 - x$ for running totals: $\frac{x + x^2}{(1-x)^4}$.
By stars and bars, $[x^m] \frac{1}{(1-x)^4} = \binom{m+3}{3}$. So the answer is $\binom{n+2}{3} + \binom{n+1}{3}$.
That simplifies to $\frac{n(n+1)(2n+1)}{6}$. For $n = 3$: $1 + 4 + 9 = 14$, and $\frac{3 \cdot 4 \cdot 7}{6} = 14$.

@trap Forgetting where the sequence starts. $\frac{1}{(1-x)^2}$ is $1, 2, 3, \dots$ with the 1 in position 0. The sequence $0, 1, 2, 3, \dots$ is $\frac{x}{(1-x)^2}$.

@idea A generating function is a sequence in a form you can do algebra on. Products combine choices, and dividing by $1-x$ accumulates.`,
practice: [() => { const c = rnd(2, 5), n = rnd(2, 5); return {q: `What is $[x^{${n}}]$ of $\\frac{1}{1 - ${c}x}$?`, a: c ** n, why: `Entry $n$ is $${c}^n$, so here $${c}^{${n}}$.`}; }, () => { const k = rnd(2, 4), n = rnd(3, 7); return {q: `What is $[x^{${n}}]$ of $\\frac{1}{(1 - x)^{${k}}}$?`, a: choose(n + k - 1, k - 1), why: `It counts ways to split ${n} among ${k} factors: $\\binom{${n + k - 1}}{${k - 1}}$.`}; }],
quiz: [[R`Which sequence has the generating function $\frac{1}{1 + x}$?`, [R`$1, -1, 1, -1, \dots$`, R`$1, 1, 1, \dots$`, R`$1, 2, 3, \dots$`], R`Put $-x$ for $x$ in $\frac{1}{1-x}$.`],
[R`You divide $A(x)$ by $1 - x$. The new entry 5 is…`, [R`$a_0 + a_1 + \dots + a_5$`, R`$5 a_5$`, R`$a_4$`], R`It is the product of $A$ with $1, 1, 1, \dots$, which collects everything up to that point.`],
[R`Two dice: each has generating function $x + x^2 + \dots + x^6$. The square of that tells you…`, ['the number of ways to roll each total', 'the most likely face', 'the average roll'], R`$[x^7]$ of the square is 6, the six ways to roll a 7.`]]});
L({id: 'gf-solve', title: 'Solving recurrences: Fibonacci and Catalan', goal: 'Turn a recurrence into an equation for one unknown function, and solve it.',
body: R`The method always has the same three steps. Multiply the recurrence by $x^n$ and add over all $n$. Solve the resulting equation for $F(x)$. Read off the coefficients.

@ex Solve $F_n = F_{n-1} + F_{n-2}$ with $F_0 = 0$, $F_1 = 1$
Let $F(x) = \sum F_n x^n$. Shifting by one is multiplying by $x$, so $xF(x)$ carries $F_{n-1}$ and $x^2F(x)$ carries $F_{n-2}$.
The recurrence says that $F(x) - xF(x) - x^2F(x)$ is zero everywhere except at $x^1$. So it equals $x$.
Solve: $F(x) = \frac{x}{1 - x - x^2}$. The whole infinite sequence is in this fraction.
Factor the bottom as $(1 - \varphi x)(1 - \psi x)$ with $\varphi, \psi = \frac{1 \pm \sqrt5}{2}$, and split into partial fractions: $\frac{1}{\sqrt5} \left( \frac{1}{1 - \varphi x} - \frac{1}{1 - \psi x} \right)$.
Each piece is a geometric series, so $F_n = \frac{\varphi^n - \psi^n}{\sqrt5}$.

@thm Rational generating functions: A sequence satisfies a linear recurrence with constant coefficients (from some point on) exactly when its generating function is a fraction of two polynomials. The denominator *is* the recurrence.

The roots of the denominator also tell you how fast the sequence grows. The root closest to 0 is $\frac{1}{\varphi} \approx 0.618$, so $F_n$ grows like $\varphi^n$.

## When the unknown is squared

@def Catalan numbers: $C_n$ is the number of mountain ranges with $n$ upstrokes and $n$ downstrokes that never go below the ground. The sequence starts $1, 1, 2, 5, 14, 42$.

@lab dyck

They also count the ways to put brackets in a product, to cut a polygon into triangles, and the binary trees with $n$ branching points. Over two hundred such descriptions are known.

@ex Find a formula for the Catalan numbers
Cut a non-empty range at its first return: up, (a range), down, (another range). So $C(x) = 1 + x \, C(x)^2$. The 1 is the empty range and the $x$ pays for one upstroke.
This is a quadratic equation in the unknown $C$. The quadratic formula gives $C(x) = \frac{1 \pm \sqrt{1 - 4x}}{2x}$.
As $x \to 0$ we need $C \to 1$, so take the minus sign. The other choice blows up.
Expand the square root with the binomial series. The result is $C_n = \frac{1}{n+1} \binom{2n}{n}$.

@idea A recurrence becomes an equation, and a decomposition of the objects becomes one directly. “A range is empty, or up–range–down–range” already is $C = 1 + xC^2$.`,
practice: [() => { const n = rnd(3, 7); return {q: `What is the Catalan number $C_{${n}}$?`, a: choose(2 * n, n) / (n + 1), why: `$\\frac{1}{${n + 1}} \\binom{${2 * n}}{${n}}$, which is ${choose(2 * n, n)} ÷ ${n + 1}.`}; }, () => { const a = rnd(1, 3), b = rnd(1, 3), s0 = [1, a]; for (let i = 2; i < 5; i++) s0.push(a * s0[i - 1] + b * s0[i - 2]); const t = (c, v) => (c > 1 ? c : '') + v; return {q: `What is the coefficient of $x^4$ in $\\frac{1}{1 - ${t(a, 'x')} - ${t(b, 'x^2')}}$?`, a: s0[4], why: `The denominator says $a_n = ${t(a, 'a_{n-1}')} + ${t(b, 'a_{n-2}')}$. Starting from 1: ${s0.join(', ')}.`}; }],
quiz: [[R`A sequence has generating function $\frac{1}{1 - 3x + 2x^2}$. Its recurrence is…`, [R`$a_n = 3a_{n-1} - 2a_{n-2}$`, R`$a_n = -3a_{n-1} + 2a_{n-2}$`, R`$a_n = 3a_{n-1} + 2a_{n-2}$`], 'Move the terms to the other side: the signs flip.'],
[R`In $C = 1 + xC^2$, why is $C$ squared?`, ['Each non-empty range contains two smaller ranges', 'Because the picture is two-dimensional', 'To make the numbers grow faster'], 'One inside the first mountain and one after it: a pair, so a product.'],
['In how many ways can a hexagon be cut into triangles by diagonals that do not cross?', ['14', '6', '9', '5'], R`A polygon with $n + 2$ sides has $C_n$ ways, and $C_4 = 14$.`]]});
L({id: 'gf-exp', title: 'Exponential generating functions', goal: 'Count labelled things, where a product also has to deal out the labels.',
body: R`Ordinary generating functions suit identical objects such as coins. When objects carry labels $1, 2, \dots, n$, combining two structures has an extra step: you must decide **which labels go to which part**.

@def Exponential generating function: The exponential generating function (EGF) of $a_0, a_1, a_2, \dots$ is $\hat{A}(x) = \sum_{n \ge 0} a_n \frac{x^n}{n!}$.

@thm Labelled product rule: The product $\hat{A}(x) \hat{B}(x)$ is the EGF of $c_n = \sum_k \binom{n}{k} a_k b_{n-k}$: split the labels into two groups, put an $A$-structure on the first and a $B$-structure on the second.

@proof The coefficient of $x^n$ in the product is $\sum_k \frac{a_k}{k!} \cdot \frac{b_{n-k}}{(n-k)!}$.
Multiply by $n!$ to undo the EGF scaling: $\frac{n!}{k!(n-k)!} = \binom{n}{k}$. The factorials deal out the labels for you.

<div class="basic"><table><tr><th>Structure on n labels</th><th>How many</th><th>EGF</th></tr><tr><td>A plain set</td><td>1</td><td>$e^x$</td></tr><tr><td>A line-up</td><td>$n!$</td><td>$\frac{1}{1-x}$</td></tr><tr><td>One cycle</td><td>$(n-1)!$</td><td>$-\ln(1-x)$</td></tr></table></div>

@thm Exponential formula: If $\hat{C}(x)$ counts **connected** structures (with $\hat{C}(0) = 0$), then $e^{\hat{C}(x)}$ counts all collections of them.

@proof An ordered list of $k$ connected pieces has EGF $\hat{C}^k$. The pieces of a collection have no order, so divide by $k!$.
Adding over all $k$ gives $\sum_k \frac{\hat{C}^k}{k!} = e^{\hat{C}}$.

A permutation is a collection of cycles. So $e^{-\ln(1-x)} = \frac{1}{1-x}$ must count permutations, and it does.

@lab cyclesets

@ex Count derangements again, in one line
A derangement is a collection of cycles, none of length 1.
Cycles of length at least 2 have EGF $-\ln(1-x) - x$.
Exponentiate: $e^{-\ln(1-x) - x} = \frac{e^{-x}}{1-x}$.
Dividing by $1 - x$ takes running totals of $e^{-x}$. So $\frac{D_n}{n!} = 1 - 1 + \frac{1}{2!} - \frac{1}{3!} + \dots \pm \frac{1}{n!}$, the formula inclusion–exclusion gave us.

@ex In how many ways can $n$ people be split into groups?
A group is a non-empty set, with EGF $e^x - 1$.
A splitting is a collection of groups: $e^{e^x - 1}$.
The coefficients are the **Bell numbers** $1, 1, 2, 5, 15, 52, \dots$ You counted the 5 for three elements when studying equivalence relations.

@idea Use $\frac{x^n}{n!}$ when things carry labels. Then products share out the labels, and “a collection of” becomes the exponential function.`,
quiz: [['You arrange identical coins in a sum. Which type of generating function fits?', ['Ordinary', 'Exponential'], 'There are no labels to share out.'],
[R`$e^x \cdot e^x = e^{2x}$ has coefficients $2^n$. What does it count?`, ['Ways to split n labelled people into a first and a second group', 'Permutations', 'Pairs of numbers adding to n'], 'Each label goes left or right: two sets, one on each side. These are subsets again.'],
[R`Graphs on $n$ labelled vertices have EGF $G(x)$. Connected graphs then have EGF…`, [R`$\ln G(x)$`, R`$e^{G(x)}$`, R`$G(x)^2$`], 'Every graph is a collection of connected ones, so the exponential formula runs backwards.']]});
L({id: 'gf-partitions', title: 'Partitions and infinite products', goal: 'One factor for each building block, and a theorem of Euler proved by cancelling.',
body: R`@def Partition: A partition of $n$ is a way to write it as a sum of positive whole numbers where order does not matter. $4$ has five: $4$, $3+1$, $2+2$, $2+1+1$, $1+1+1+1$.

Think of coins of every value $1, 2, 3, \dots$ Each value $k$ gives a factor $1 + x^k + x^{2k} + \dots = \frac{1}{1 - x^k}$, choosing how many times to use it.

@thm Euler’s product for partitions: $\sum_{n \ge 0} p(n) x^n = \prod_{k \ge 1} \frac{1}{1 - x^k}$, where $p(n)$ is the number of partitions of $n$.

The product is infinite, but to find $p(n)$ you only need the factors up to $k = n$. The rest start with $1 + x^{n+1}$ and cannot reach $x^n$.

@lab partition

@thm Odd equals distinct: The number of partitions of $n$ into odd parts equals the number of partitions of $n$ into different parts.

@proof Different parts means that each $k$ is used at most once: $D(x) = (1+x)(1+x^2)(1+x^3)\cdots$
Now use $1 + x^k = \frac{1 - x^{2k}}{1 - x^k}$. So $D(x) = \frac{(1-x^2)(1-x^4)(1-x^6)\cdots}{(1-x)(1-x^2)(1-x^3)\cdots}$.
Everything on top cancels a factor below, and only the odd ones survive: $\frac{1}{(1-x)(1-x^3)(1-x^5)\cdots}$.
That is the generating function for odd parts. Equal functions have equal coefficients.

Notice what just happened. We proved that two families have equal size for every $n$ at once, without ever matching up a single pair.

@ex In how many ways can you pay 5 using coins 1, 2 and 5?
$\frac{1}{(1-x)(1-x^2)(1-x^5)}$, and we want $[x^5]$.
Coins 1 and 2 alone pay $0, 1, 2, 3, 4, 5$ in $1, 1, 2, 2, 3, 3$ ways.
Either no 5-coin (3 ways) or one 5-coin and nothing else (1 way). The total is 4.

## How fast do partitions grow?

$p(10) = 42$ and $p(100) = 190{,}569{,}292$. In 1918 Hardy and Ramanujan found that $p(n) \approx \frac{1}{4n\sqrt3} \, e^{\pi \sqrt{2n/3}}$. They got it by letting $x$ be a complex number after all and studying the product near the roots of unity on the unit circle.

That is a hint of what follows. Treat the variable as a label and you get algebra. Treat it as a complex number and you get **analysis**. For the zeta function, the second view is where the treasure is.

@idea One building block, one factor. An infinite product encodes “use each block as often as you like”, and cancelling factors proves theorems about counting.`,
practice: [() => { const n = rnd(3, 9); return {q: `How many partitions does ${n} have?`, a: parts(n).length, why: `The sequence $p(n)$ starts 1, 1, 2, 3, 5, 7, 11, 15, 22, 30 (from $n = 0$).`}; }, () => { const n = rnd(4, 10); return {q: `How many partitions of ${n} use only **different** parts?`, a: parts(n).filter(p => new Set(p).size === p.length).length, why: `They are: ${parts(n).filter(p => new Set(p).size === p.length).map(p => p.join('+')).join(', ')}.`}; }],
quiz: [[R`Which product counts partitions into **even** parts only?`, [R`$\prod_k \frac{1}{1 - x^{2k}}$`, R`$\prod_k (1 + x^{2k})$`, R`$\prod_k \frac{1}{1 - 2x^k}$`], 'One geometric series for each allowed part. The second option uses each even part at most once.'],
[R`What does the factor $1 + x^3$ say about the part 3?`, ['Use it zero times or once', 'Use it three times', 'Use it at least once'], R`The 1 means “not used” and $x^3$ means “used once”.`],
[R`Every whole number is a sum of different powers of 2 in exactly one way. As a product this says…`, [R`$(1+x)(1+x^2)(1+x^4)(1+x^8)\cdots = \frac{1}{1-x}$`, R`$\frac{1}{(1-x)(1-x^2)(1-x^4)\cdots} = 1$`, R`$(1+x)^\infty = 2$`], 'The coefficient of every power is 1. Unique binary representation is an identity between functions.']]});
