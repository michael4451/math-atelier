'use strict';
unit({id: 'zeta', title: 'Zeta functions', short: 'Zeta', about: 'Add up powers of the whole numbers and you get a function that knows everything about the primes. It leads to the most famous open problem in mathematics.'});
L({id: 'zeta-sums', title: 'Adding up 1/nˢ', goal: 'When an endless sum has a finite value, and the surprise that π is hiding in one.',
body: R`@def Riemann zeta function: For $s > 1$, $\zeta(s) = \sum_{n=1}^{\infty} \frac{1}{n^s} = 1 + \frac{1}{2^s} + \frac{1}{3^s} + \dots$

The first question is whether such an endless sum means anything at all.

@lab zsum

@thm Where the sum converges: $\sum \frac{1}{n^s}$ converges for $s > 1$ and diverges for $s \le 1$.

@proof For $s = 1$, group the terms: $\frac13 + \frac14 > \frac12$, then $\frac15 + \dots + \frac18 > \frac12$, and so on. Every block adds more than $\frac12$, so the total passes any bound. For $s < 1$ the terms are larger still.
For $s > 1$, group from below: $\frac{1}{2^s} + \frac{1}{3^s} < \frac{2}{2^s}$, the next four terms are less than $\frac{4}{4^s}$, and so on.
The blocks are at most $1, r, r^2, \dots$ with $r = 2^{1-s} < 1$. A geometric series converges, so the sum does too.

At $s = 1$ this is the **harmonic series**. It grows, but absurdly slowly, like $\ln n$. A million terms add to only about 14.4.

## The Basel problem

What is $1 + \frac14 + \frac19 + \frac1{16} + \dots$ exactly? The best mathematicians of Europe failed for decades. In 1734 Euler, aged 27, found the answer.

$$ \zeta(2) = \frac{\pi^2}{6} $$

@ex Follow Euler’s argument
A polynomial with roots $\pm a, \pm b$ and value 1 at $x = 0$ factors as $(1 - \frac{x^2}{a^2})(1 - \frac{x^2}{b^2})$.
$\frac{\sin x}{x}$ is 1 at $x = 0$ and has roots $\pm\pi, \pm2\pi, \pm3\pi, \dots$ Euler treated it as an endless polynomial: $\frac{\sin x}{x} = (1 - \frac{x^2}{\pi^2})(1 - \frac{x^2}{4\pi^2})(1 - \frac{x^2}{9\pi^2}) \cdots$
Collect the $x^2$ terms on the right: $-\frac{1}{\pi^2}\left( 1 + \frac14 + \frac19 + \dots \right)$.
The Taylor series of the left is $1 - \frac{x^2}{6} + \dots$, so its $x^2$ coefficient is $-\frac16$.
Compare: $1 + \frac14 + \frac19 + \dots = \frac{\pi^2}{6}$. The product step was a leap of faith, justified properly only later.

There is also a clean modern proof: apply Plancherel’s energy rule to the Fourier series of a sawtooth, whose coefficients shrink like $\frac1n$.

In the same way $\zeta(4) = \frac{\pi^4}{90}$, and every even value is a rational number times a power of $\pi$. The odd values are a mystery. $\zeta(3) \approx 1.202$ was shown to be irrational only in 1978, by Roger Apéry, and nobody knows whether $\zeta(5)$ is.

@trap Thinking that terms shrinking to 0 is enough for convergence. The harmonic series is the standard counterexample.

@idea $s = 1$ is the border between finite and infinite. Just above it the sum is finite but enormous, and that explosion near 1 is about to tell us something about primes.`,
quiz: [[R`Which sum is infinite?`, [R`$\sum \frac{1}{\sqrt{n}}$`, R`$\sum \frac{1}{n^2}$`, R`$\sum \frac{1}{n^{1.01}}$`], R`Here $s = \frac12 \le 1$. The third converges, though very slowly and to a value near 100.`],
[R`As $s$ grows very large, $\zeta(s)$ approaches…`, ['1', '0', 'infinity'], R`Every term except $\frac{1}{1^s} = 1$ dies away.`],
['Why does grouping prove that the harmonic series diverges?', [R`There are infinitely many blocks, each adding more than $\frac12$`, 'The terms do not go to 0', 'The blocks get larger in value'], 'The terms do go to 0, which is what makes the result surprising.']]});
L({id: 'zeta-primes', title: 'Euler’s golden key', goal: 'Rewrite a sum over all numbers as a product over primes. Unique factorisation becomes one equation.',
body: R`You saw a product with one factor per coin count partitions. Do the same with **multiplication**: one factor for each prime.

@thm Euler product: For $s > 1$, $\zeta(s) = \prod_{p \text{ prime}} \frac{1}{1 - p^{-s}}$

@lab eprod

@proof Each factor is a geometric series: $\frac{1}{1 - p^{-s}} = 1 + \frac{1}{p^s} + \frac{1}{p^{2s}} + \dots$ It decides how many times to use the prime $p$.
Multiply all of them out. Choosing $\frac{1}{2^{2s}}$ from the first, $\frac{1}{3^s}$ from the second and 1 from the rest gives $\frac{1}{(2^2 \cdot 3)^s} = \frac{1}{12^s}$.
Every whole number is a product of primes in exactly one way, so every $\frac{1}{n^s}$ appears exactly once. That is $\zeta(s)$.

The left side knows only about counting. The right side knows only about primes. Every fact about one is a fact about the other.

@ex Prove that there are infinitely many primes, Euler’s way
Suppose there were only finitely many. Then the product would have finitely many factors.
Let $s$ approach 1. Each factor approaches $\frac{1}{1 - \frac1p}$, a finite number, so the product would stay finite.
But the sum approaches the harmonic series, which is infinite.
Contradiction. So the primes never end.

Euclid already knew that. But this proof can be pushed further.

@thm Primes are not rare: $\sum_{p} \frac1p = \frac12 + \frac13 + \frac15 + \frac17 + \dots$ diverges.

@proof Take logarithms: $\ln \zeta(s) = \sum_p -\ln(1 - p^{-s}) = \sum_p p^{-s} + (\text{a part that stays bounded})$.
As $s \to 1$ the left side goes to infinity, so $\sum_p \frac1p$ must be infinite.

So primes are more plentiful than square numbers, since $\sum \frac{1}{n^2}$ is finite.

## A probability you can now compute

@ex What is the chance that two random whole numbers share no factor?
The chance that both are divisible by $p$ is $\frac{1}{p^2}$. So the chance that they do **not** share $p$ is $1 - \frac{1}{p^2}$.
Divisibility by different primes is independent, so multiply: $\prod_p (1 - p^{-2})$.
That is the Euler product upside down: $\frac{1}{\zeta(2)} = \frac{6}{\pi^2} \approx 0.608$.
Take many random pairs, compute the share that are coprime, and you can estimate $\pi$.

@idea Unique factorisation in one line: a sum over all $n$ equals a product over all primes. Behaviour of $\zeta$ near $s = 1$ measures how many primes there are.`,
practice: [() => { const P = pick([[2], [3], [2, 3], [2, 5], [3, 5], [2, 3, 5]]), a = P.reduce((x, p) => x * p, 1), b = P.reduce((x, p) => x * (p - 1), 1), g = gcd(a, b); return {q: `Add $\\frac1n$ over all $n$ whose only prime factors are among ${P.join(', ')} (including $n = 1$). Give a whole number or a fraction like 7/2.`, a: b / g === 1 ? a / g : `${a / g}/${b / g}`, why: `The finite Euler product at $s = 1$: $${P.map(p => `\\frac{${p}}{${p - 1}}`).join(' \\cdot ')}$.`}; }],
quiz: [['The Euler product is a restatement of…', ['unique factorisation into primes', 'the infinity of primes', 'the Basel problem'], 'Existence means that every n appears, and uniqueness means that it appears only once.'],
[R`The product over the primes 2 and 3 alone gives the sum of $\frac{1}{n^s}$ over…`, [R`all $n$ of the form $2^a 3^b$`, R`all $n$ divisible by 6`, R`$n = 2$ and $n = 3$`], 'That includes 1, 2, 3, 4, 6, 8, 9, 12 and so on.'],
['About what share of whole numbers have no repeated prime factor?', [R`$\frac{6}{\pi^2}$, about 61%`, '50%', R`$\frac{1}{\pi}$, about 32%`], R`Avoiding $p^2$ has chance $1 - \frac{1}{p^2}$ for each prime, which is the same product as before.`]]});
L({id: 'zeta-dirichlet', title: 'Dirichlet series and Möbius inversion', goal: 'Generating functions for multiplication, where dividing by ζ undoes a sum over divisors.',
body: R`In an ordinary generating function, $x^a \cdot x^b = x^{a+b}$: products **add** the indices. For questions about divisors and primes we want indices that **multiply**. Use $n^{-s}$ instead, because $a^{-s} \cdot b^{-s} = (ab)^{-s}$.

@def Dirichlet series: The Dirichlet series of $f(1), f(2), f(3), \dots$ is $\sum_{n \ge 1} \frac{f(n)}{n^s}$. Zeta is the Dirichlet series of the constant sequence $1, 1, 1, \dots$

@def Dirichlet convolution: $(f * g)(n) = \sum_{d \mid n} f(d) \, g(\frac{n}{d})$, summing over all divisors $d$ of $n$.

@thm Product of Dirichlet series: The product of the series of $f$ and of $g$ is the series of $f * g$.

So $\zeta(s)$ plays the part of $\frac{1}{1-x}$. Multiplying by $\frac{1}{1-x}$ adds up all earlier terms, and multiplying by $\zeta(s)$ adds up all **divisors**. For example, $\zeta(s)^2$ belongs to $\sum_{d \mid n} 1$, the number of divisors of $n$.

## Undoing it

What sequence belongs to $\frac{1}{\zeta(s)}$? Turn the Euler product over: $\frac{1}{\zeta(s)} = \prod_p (1 - p^{-s})$. Multiplying out, each prime is used at most once and brings a factor $-1$.

@def Möbius function: $\mu(n) = 1$ if $n$ is a product of an even number of different primes (this includes $n = 1$), $\mu(n) = -1$ if the number is odd, and $\mu(n) = 0$ if some prime divides $n$ more than once.

@lab dirichlet

@thm Möbius inversion: If $g(n) = \sum_{d \mid n} f(d)$ for all $n$, then $f(n) = \sum_{d \mid n} \mu(d) \, g(\frac{n}{d})$.

@proof In terms of series, the assumption says $G(s) = \zeta(s) F(s)$. Divide by zeta: $F(s) = \frac{1}{\zeta(s)} G(s)$.
And $\frac{1}{\zeta(s)}$ is the series of $\mu$.

@ex Find a formula for Euler’s totient $\varphi(n)$
Sort the numbers $1, \dots, n$ by their gcd with $n$. Those with gcd equal to $\frac{n}{d}$ number exactly $\varphi(d)$. So $\sum_{d \mid n} \varphi(d) = n$.
Invert: $\varphi(n) = \sum_{d \mid n} \mu(d) \frac{n}{d}$.
For $n = 12$ the divisors with $\mu \ne 0$ are $1, 2, 3, 6$. So $\varphi(12) = 12 - 6 - 4 + 2 = 4$.
That is inclusion–exclusion over the primes dividing $n$, done automatically.

@trap Mixing up the two products. Ordinary: $\sum_k a_k b_{n-k}$, over sums. Dirichlet: $\sum_{d \mid n} f(d) g(\frac{n}{d})$, over divisors.

@idea Zeta is to multiplication what $\frac{1}{1-x}$ is to addition. Multiplying by zeta sums over divisors, and Möbius undoes it.`,
practice: [() => { const n = pick([6, 8, 10, 12, 15, 18, 30, 42, 45, 66, 70, 105, 210]); return {q: `What is $\\mu(${n})$?`, a: mobius(n), why: mobius(n) ? `${n} is a product of ${PRIMES.filter(p => n % p === 0).length} different primes: ${PRIMES.filter(p => n % p === 0).join(', ')}.` : `${n} is divisible by the square of a prime.`}; }, () => { const n = pick([12, 18, 20, 24, 28, 30, 36, 40, 60]); return {q: `How many divisors does ${n} have?`, a: divisors(n).length, why: `They are ${divisors(n).join(', ')}.`}; }],
quiz: [[R`What is $\mu(30)$?`, [R`$-1$`, '1', '0', '30'], R`$30 = 2 \cdot 3 \cdot 5$: three different primes, an odd number.`],
[R`$\sum_{d \mid n} \mu(d)$ for $n > 1$ is always…`, ['0', '1', R`$\mu(n)$`], R`It belongs to $\zeta(s) \cdot \frac{1}{\zeta(s)} = 1$, the series $1, 0, 0, \dots$`],
[R`The series $\zeta(s)\zeta(s-1)$ belongs to…`, [R`the sum of the divisors of $n$`, R`the number of divisors of $n$`, 'the primes'], R`$\zeta(s-1) = \sum \frac{n}{n^s}$ is the series of $f(n) = n$, and multiplying by $\zeta(s)$ sums it over divisors.`]]});
L({id: 'zeta-plane', title: 'Beyond the border: continuation and zeros', goal: 'What people mean by 1 + 2 + 3 + … = −1/12, and what the Riemann hypothesis says.',
body: R`In 1859 Bernhard Riemann let $s$ be a **complex** number $s = \sigma + it$. The size of $\frac{1}{n^s}$ depends only on $\sigma$, and $t$ makes the term spin: $n^{-s} = n^{-\sigma} e^{-it \ln n}$. So the sum converges whenever $\sigma > 1$.

## Extending a function past where its formula works

$1 + x + x^2 + \dots$ makes sense only for $|x| < 1$. But it equals $\frac{1}{1-x}$, which makes sense everywhere except at $x = 1$. The fraction is a larger function that agrees with the series wherever both exist.

@def Analytic continuation: Extending a function that is differentiable in the complex sense to a larger region, keeping it differentiable. There is at most one way to do this on a connected region, so the extension is forced.

@ex Extend zeta to $\sigma > 0$ by a small trick
Consider the alternating version $\eta(s) = 1 - \frac{1}{2^s} + \frac{1}{3^s} - \frac{1}{4^s} + \dots$ It converges for all $\sigma > 0$.
It is $\zeta(s)$ minus twice the even terms, and the even terms add to $2^{-s}\zeta(s)$.
So $\eta(s) = (1 - 2^{1-s}) \, \zeta(s)$ wherever both converge.
Therefore $\zeta(s) = \frac{\eta(s)}{1 - 2^{1-s}}$, and the right side also makes sense between 0 and 1. The labs here compute zeta this way.

Riemann extended it to all complex $s$ except $s = 1$, and found a mirror symmetry between $s$ and $1 - s$:

$$ \zeta(s) = 2^s \pi^{s-1} \sin\left( \frac{\pi s}{2} \right) \Gamma(1-s) \, \zeta(1-s) $$

($\Gamma$ extends factorials: $\Gamma(n) = (n-1)!$) The proof is Fourier analysis: a bell curve is its own transform, and that becomes a symmetry of zeta.

@trap “$1 + 2 + 3 + \dots = -\frac{1}{12}$” is **not** true as a sum, since that sum diverges. The correct statement is that the extended function has the value $\zeta(-1) = -\frac{1}{12}$. The formula $\sum \frac{1}{n^s}$ simply does not apply at $s = -1$.

## The zeros

The sine makes $\zeta$ vanish at $s = -2, -4, -6, \dots$ These are the **trivial zeros**. All others lie in the **critical strip** $0 < \sigma < 1$.

@lab zpath

@thm Riemann hypothesis (unproved): Every non-trivial zero of zeta has real part exactly $\frac12$.

Over ten trillion zeros have been checked and all lie on the line. Hardy proved in 1914 that infinitely many do. Nobody has proved that all do, and there is a million-dollar prize for settling it. Checking examples, however many, is not a proof, as you know from the very first unit.

@idea Zeta extends beyond its series in only one possible way. Its values off the original region belong to the extension, and where that extension vanishes is the deepest question about it.`,
quiz: [[R`The statement $\zeta(-1) = -\frac{1}{12}$ is about…`, ['the analytic continuation of zeta', R`the limit of $1 + 2 + 3 + \dots$`, 'a rounding error'], 'The partial sums 1, 3, 6, 10, … go to infinity.'],
[R`What does the imaginary part $t$ do to the term $\frac{1}{n^s}$?`, ['It rotates it without changing its size', 'It makes it smaller', 'It makes it negative'], R`$n^{-it} = e^{-it\ln n}$ lies on the unit circle.`],
['Suppose someone found one non-trivial zero with real part 0.6. Then the Riemann hypothesis would be…', ['false', 'true for all other zeros, so still true', 'undecidable'], 'It is a “for all” statement, and one counterexample ends it.'],
[R`Why is there only one sensible value for $\zeta(\frac12)$?`, ['Analytic continuation is unique', 'The series converges there', 'It is defined by a vote'], 'Two complex-differentiable extensions that agree on a region agree everywhere on a connected domain.']]});
L({id: 'zeta-music', title: 'How the zeros make the primes', goal: 'Riemann’s formula: every zero is a wave, and all the waves together are the primes.',
body: R`Primes look random, yet on average they are very regular.

@thm Prime number theorem: The number of primes up to $x$, written $\pi(x)$, satisfies $\pi(x) \approx \frac{x}{\ln x}$: the ratio of the two sides tends to 1.

It was proved in 1896 by Hadamard and by de la Vallée Poussin, independently. The heart of both proofs is showing that zeta has **no zeros on the line $\sigma = 1$**. Zeros control primes.

## An exact formula

It is cleanest to count each prime power $p^k$ with weight $\ln p$.

@def Chebyshev’s function: $\psi(x) = \sum_{p^k \le x} \ln p$. It climbs by $\ln p$ at every power of a prime $p$. The prime number theorem says exactly that $\psi(x) \approx x$.

@thm Explicit formula: For $x > 1$ not a prime power, $\psi(x) = x - \sum_{\rho} \frac{x^\rho}{\rho} - \ln(2\pi) - \frac12 \ln(1 - x^{-2})$, where $\rho$ runs over the non-trivial zeros of zeta, in order of height.

@lab music

This is an equation, not an approximation. The left side is about primes and the right side is about zeros.

@ex Why does each zero contribute a wave?
Take a zero $\rho = \frac12 + i\gamma$ on the critical line.
Then $x^\rho = x^{1/2} \cdot x^{i\gamma} = \sqrt{x} \, e^{i\gamma \ln x}$.
That is an arrow of length $\sqrt{x}$ turning at speed $\gamma$ as $\ln x$ grows.
Its partner $\frac12 - i\gamma$ turns the other way, and the two add to a real wave, just as in [[rotation|From waves to spinning arrows]].

So the heights of the zeros are the frequencies in the sound of the primes. The transform works in the other direction as well: take the Fourier transform of the primes, placed at $\ln p$ with suitable weights, and spikes appear at 14.13, 21.02, 25.01.

## Why the Riemann hypothesis matters

A zero with real part $\sigma$ makes a wave of height about $x^\sigma$. If all zeros have $\sigma = \frac12$, every wave is as small as it can be, and the primes stray from their average by only about $\sqrt{x}$ (times logarithms). One zero further right would be one instrument playing far too loud. So the hypothesis says that the primes are as evenly spread as possible.

## Zeta functions elsewhere

The recipe “an Euler product over building blocks” works for other things than whole numbers.

- **Dedekind zeta functions** belong to number fields such as $\mathbb{Q}(\sqrt2)$. For Galois extensions of $\mathbb{Q}$ they split into factors ruled by the Galois group.
- **Dirichlet L-functions** $\sum \frac{\chi(n)}{n^s}$ use the characters you met at the end of the Fourier unit. With them Dirichlet proved that there are infinitely many primes ending in 1, in 3, in 7 and in 9.
- **Zeta functions over finite fields** count solutions of equations. For curves and beyond, their Riemann hypothesis **is proved**, by Weil and by Deligne.
- **The Ihara zeta function** belongs to a graph, with closed walks in place of primes.

Counting, primes, complex numbers, groups, fields, graphs and Fourier waves all meet in this one idea.

@idea Primes and zeros are two descriptions of the same thing, related like a signal and its spectrum. The Riemann hypothesis says that no frequency is louder than it has to be.`,
practice: [() => { const x = pick([10, 20, 30, 50, 100]), a = PRIMES.filter(p => p <= x).length; return {q: `How many primes are there up to ${x}? This is $\\pi(${x})$.`, a, why: `The estimate $\\frac{x}{\\ln x}$ gives about ${(x / Math.log(x)).toFixed(1)}. It gets relatively better as $x$ grows.`}; }],
quiz: [[R`By the prime number theorem, near $x = e^{20}$ (about 485 million) roughly one number in how many is prime?`, ['20', '2', '1000', '485'], R`The density of primes near $x$ is about $\frac{1}{\ln x}$.`],
[R`In the explicit formula, the imaginary part $\gamma$ of a zero acts as…`, [R`a frequency, in the variable $\ln x$`, 'a prime number', 'an error that can be ignored'], R`Because $x^{i\gamma} = e^{i\gamma \ln x}$.`],
[R`What would a zero with real part $0.9$ mean for primes?`, [R`Fluctuations of size about $x^{0.9}$, much larger than $\sqrt{x}$`, 'That there are finitely many primes', 'Nothing at all'], 'The real part sets how loud the wave is.'],
['An Euler product exists for the ordinary zeta function because…', ['whole numbers factor uniquely into primes', 'the series converges', 'primes are odd'], 'The same is true of the relatives: they need building blocks that combine uniquely.']]});
