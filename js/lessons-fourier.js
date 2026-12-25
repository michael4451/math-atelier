'use strict';
unit({id: 'fourier', title: 'Fourier analysis', short: 'Fourier', about: 'Every signal is a sum of circles turning at different speeds. Learn to take it apart, change it and put it back, then see that the machinery is group theory at work.'});
L({id: 'waves', title: 'Waves and what is inside them', goal: 'Amplitude, frequency and phase, and the question the Fourier transform answers.',
body: R`Play three notes on a piano. One pressure wave reaches your ear: a single wiggly curve. Yet you hear three notes. Your ear has taken a sum apart. The Fourier transform is the mathematics of that act.

@def Sinusoid: $A \sin(2\pi f t + \phi)$ has **amplitude** $A$ (how tall), **frequency** $f$ (cycles per second, measured in hertz) and **phase** $\phi$ (where in the cycle it starts). Its period is $\frac{1}{f}$.

@lab waves

Building the black curve from its ingredients is easy: just add. Going back is the hard direction. Given only the black curve, find the heights and frequencies.

@def Time domain and frequency domain: The same signal has two complete descriptions. The **time domain** says how strong it is at each moment. The **frequency domain**, or **spectrum**, says how much of each frequency it contains.

Neither is more true than the other. A musical score is roughly a frequency description, and a recording is a time description. The point of having both is that a problem that is hard in one is often easy in the other. Removing a hum from a recording is hopeless in time. In frequency you delete one spike.

## Why sine waves?

Why not build from triangles or squares? Because sinusoids have a unique property: pass one through any system that is linear and does not change over time (a wall, a filter, an echo) and out comes a sinusoid of the **same frequency**, only taller or shifted. They are the shapes such systems leave alone.

@ex A wave repeats every 4 milliseconds and swings between −3 and 3. Describe it.
The period is $0.004$ seconds, so $f = \frac{1}{0.004} = 250$ hertz.
The amplitude is 3.
If it starts at 0 going up, the phase is 0, and it is $3 \sin(2\pi \cdot 250 \, t)$.

@idea A signal and its spectrum are the same information written in two languages. The Fourier transform is the translator.`,
practice: [() => { const f = pick([2, 4, 5, 8, 10, 20, 25, 50, 100, 125, 200]); return {q: `A wave has frequency ${f} hertz. How many **milliseconds** is one period?`, a: 1000 / f, why: `$\\frac{1000}{${f}}$ milliseconds.`}; }],
quiz: [[R`In $5 \sin(2\pi \cdot 3t)$, the amplitude and frequency are…`, ['5 and 3', '3 and 5', R`5 and $6\pi$`], R`$6\pi$ is the angular frequency, in radians per second.`],
['The frequency domain description of a signal…', ['contains the same information as the time description', 'is an approximation', 'loses the timing'], 'Timing is stored in the phases, which are part of the spectrum.'],
['A pure tone goes through a wall. On the other side you measure…', ['the same frequency, with changed strength and phase', 'a different frequency', 'a square wave'], 'This is why sinusoids are the natural building blocks.']]});
L({id: 'rotation', title: 'From waves to spinning arrows', goal: 'Replace sine and cosine by one simpler object, and allow negative frequencies.',
body: R`Sines and cosines are awkward: there are two of them, and multiplying them needs identities you have to look up. A single spinning arrow does both jobs. (If $e^{i\theta}$ is new to you, read [[complex|Complex numbers are turns]] first.)

@lab spin

@def Complex exponential: $e^{2\pi i f t}$ is an arrow of length 1 that turns $f$ times per second, anticlockwise if $f > 0$ and clockwise if $f < 0$.

A **negative frequency** is nothing mysterious: it is just turning the other way. Two arrows turning in opposite directions add up to something real, because their vertical parts cancel:

$$ \cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}, \qquad \sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i} $$

So a real wave of frequency $f$ always shows up as a **pair** at $+f$ and $-f$.

## Amplitude and phase in one number

Multiply the arrow by a complex number $c = A e^{i\phi}$. Its length becomes $A$ and it starts at angle $\phi$. So one complex coefficient stores both the strength and the phase of a frequency.

@ex Write $\cos(2\pi t) + \sin(2\pi t)$ as one wave
Think of $\sin$ as $\cos$ delayed by a quarter turn. The arrows for the two parts are $1$ and $e^{-i\pi/2} = -i$.
Add the arrows: $1 - i$. Its length is $\sqrt2$ and its angle is $-\frac{\pi}{4}$.
So the sum is $\sqrt2 \cos(2\pi t - \frac{\pi}{4})$.
Adding waves of the same frequency is just adding arrows.

@idea Use $e^{2\pi i f t}$ as the basic wave. A complex coefficient holds amplitude and phase together, and real waves come as pairs $\pm f$.`,
quiz: [[R`$e^{2\pi i f t}$ with $f = -3$ is…`, ['an arrow turning clockwise 3 times per second', 'an arrow of length −3', 'impossible'], 'The sign gives the direction.'],
[R`Which frequencies does $\cos(2\pi \cdot 7t)$ contain?`, [R`$+7$ and $-7$, each with weight $\frac12$`, 'Only 7', R`$+7$ and $-7$, each with weight 1`], 'Two opposite arrows of length one half add to a real wave.'],
[R`Multiplying a spinning arrow by $e^{i\phi}$…`, ['shifts its phase', 'changes its frequency', 'changes its length'], R`$e^{i\phi}$ has length 1, so it only turns the starting position.`]]});
L({id: 'series', title: 'Fourier series', goal: 'Build any repeating shape from circles, and compute exactly how much of each one you need.',
body: R`Fourier’s claim from 1807 was that any periodic function, even one with corners and jumps, is a sum of sines and cosines. Lagrange doubted it. Look for yourself.

@lab series

@def Fourier series: A function with period $T$ is written $f(t) = \sum_{n=-\infty}^{\infty} c_n e^{2\pi i n t / T}$. Only frequencies that are whole multiples of $\frac1T$ occur, because only those repeat after time $T$.

## Finding the coefficients

How much of frequency $n$ is in $f$? You need a detector that responds to one frequency and is blind to all others.

@lab ortho

@thm Orthogonality: Over one full period, the average of $e^{2\pi i n t/T} \cdot e^{-2\pi i m t/T}$ is 1 if $n = m$ and 0 otherwise.

@proof The product is $e^{2\pi i (n-m) t/T}$: an arrow turning $n - m$ whole times.
If $n \ne m$ it spends equal time pointing in every direction, so its average is 0. If $n = m$ it stands still at 1.

So multiply $f$ by $e^{-2\pi i m t/T}$ and average. Every term dies except the one you want:

$$ c_m = \frac{1}{T} \int_0^T f(t) \, e^{-2\pi i m t/T} \, dt $$

This formula *stops* the arrow you are looking for by turning everything backwards at its speed. What stood still survives the average, and whatever still turns vanishes.

@ex Find the series of a square wave: $+1$ on the first half of $[0, 1]$, $-1$ on the second
$c_m = \int_0^{1/2} e^{-2\pi i m t} dt - \int_{1/2}^1 e^{-2\pi i m t} dt$.
For $m = 0$ this is $\frac12 - \frac12 = 0$. For other $m$ it works out as $c_m = \frac{1 - e^{-\pi i m}}{\pi i m}$.
$e^{-\pi i m}$ is $1$ for even $m$ and $-1$ for odd $m$. So even terms vanish and odd ones give $\frac{2}{\pi i m}$.
Pair up $\pm m$: $f(t) = \frac{4}{\pi} \left( \sin 2\pi t + \frac{\sin 6\pi t}{3} + \frac{\sin 10\pi t}{5} + \dots \right)$.

## Smoothness shows in the coefficients

A jump gives coefficients shrinking like $\frac1n$. A corner gives $\frac{1}{n^2}$. Every extra degree of smoothness makes them fall faster. So sharp features are what high frequencies are for.

@idea To find how much of frequency $m$ is present, turn everything backwards at speed $m$ and take the average.`,
quiz: [[R`$c_0$, the coefficient of frequency 0, is…`, ['the average value of the function', 'always 0', 'the maximum'], R`With $m = 0$ the formula is just an average.`],
['Which function’s coefficients shrink fastest?', ['A smooth curve with no corners', 'A triangle wave', 'A square wave'], 'Smooth functions need hardly any high frequencies.'],
['As you add more terms to a square wave’s series, the overshoot at the jump…', ['gets narrower but keeps its height', 'disappears', 'grows without limit'], 'That is the Gibbs phenomenon, about 9% of the jump.'],
['Why do different frequencies not disturb each other’s coefficients?', ['Their product averages to zero over a period', 'They are very small', 'They are far apart'], 'Orthogonality is exact, not approximate.']]});
L({id: 'transform', title: 'The Fourier transform', goal: 'Drop the assumption that signals repeat, and meet the winding machine.',
body: R`A clap or a spoken word does not repeat. Treat it as a periodic signal with an enormous period $T$. The allowed frequencies $\frac{n}{T}$ then move closer and closer together, and in the limit they fill the whole line. The sum becomes an integral.

@def Fourier transform: $\hat{f}(\xi) = \int_{-\infty}^{\infty} f(t) \, e^{-2\pi i \xi t} \, dt$
It takes a function of time and returns a function of frequency $\xi$ (the Greek letter “xi”).

Read the formula from the inside: $e^{-2\pi i \xi t}$ winds the time axis around a circle $\xi$ times per second. Multiplying by $f(t)$ draws the signal on that rotating dial. The integral adds up all positions, so it tells you where the balance point is.

@lab wind

The answer $\hat{f}(\xi)$ is a complex number. Its length says how much of frequency $\xi$ is present, and its angle gives the phase.

@thm Inversion: For well-behaved functions, $f(t) = \int_{-\infty}^{\infty} \hat{f}(\xi) \, e^{2\pi i \xi t} \, d\xi$. Nothing was lost.

Compare the two formulas. They are the same except for one sign. Taking apart and putting together are almost the same operation.

@ex Transform a box: $f(t) = 1$ for $|t| \le \frac12$ and 0 elsewhere
$\hat{f}(\xi) = \int_{-1/2}^{1/2} e^{-2\pi i \xi t} dt$, since the box limits the range.
Integrate: $\left( e^{\pi i \xi} - e^{-\pi i \xi} \right) \div (2\pi i \xi)$.
The bracket is $2i \sin(\pi\xi)$, so $\hat{f}(\xi) = \frac{\sin(\pi \xi)}{\pi \xi}$, with value 1 at $\xi = 0$.
A sharp box has a rippling spectrum that never quite ends: sharp edges need all frequencies.

@trap Conventions differ. Some books put $\omega = 2\pi\xi$ in the exponent and have factors $\frac{1}{2\pi}$ elsewhere. The ideas are the same, but check before you mix formulas from two sources.

@idea Wind the signal around a circle at speed $\xi$ and look at the balance point. When the speed matches something in the signal, the balance point moves away from the centre.`,
quiz: [[R`$\hat{f}(0)$ equals…`, [R`the total area under $f$`, 'always 0', R`$f(0)$`], R`With $\xi = 0$ there is no winding, only the integral.`],
[R`$\hat f(\xi)$ is a complex number. Its angle tells you…`, ['the phase of that frequency', 'the frequency', 'the error'], 'Length is amplitude, angle is phase.'],
['Compared with a Fourier series, the transform handles…', ['signals that do not repeat, using a continuous range of frequencies', 'only periodic signals', 'only smooth signals'], 'It is the limit of the series as the period grows.'],
['In the winding machine, why does the centre of mass stay near 0 at a wrong frequency?', ['The signal’s high and low parts get spread evenly around the circle', 'The signal is weak there', 'The circle is too small'], 'It is the same cancellation as in orthogonality.']]});
L({id: 'uncertainty', title: 'Rules of the transform and uncertainty', goal: 'Four properties that save you from ever integrating, and one limit on what can be known.',
body: R`Once you know a few transforms, these rules give you the rest.

<div class="basic"><table><tr><th>In time</th><th>In frequency</th></tr><tr><td>Add two signals</td><td>Add their spectra (linearity)</td></tr><tr><td>Delay by $a$</td><td>Multiply by $e^{-2\pi i a \xi}$: only phases change</td></tr><tr><td>Squeeze: $f(at)$</td><td>Stretch: $\frac{1}{|a|} \hat{f}(\frac{\xi}{a})$</td></tr><tr><td>Differentiate</td><td>Multiply by $2\pi i \xi$</td></tr><tr><td>Total energy $\int |f|^2$</td><td>The same energy $\int |\hat{f}|^2$ (Plancherel)</td></tr></table></div>

The derivative rule is why physicists love this. Calculus becomes algebra: a differential equation turns into an ordinary equation, one frequency at a time. Fourier invented all this to solve the equation for heat flow.

@ex Solve the heat equation $\frac{\partial u}{\partial t} = \frac{\partial^2 u}{\partial x^2}$
Transform in $x$. Two derivatives become $(2\pi i \xi)^2 = -4\pi^2\xi^2$.
Now for each $\xi$ separately: the rate of change of $\hat{u}$ is $-4\pi^2\xi^2 \, \hat{u}$.
That is plain exponential decay: $\hat{u}(\xi, t) = \hat{u}(\xi, 0) \, e^{-4\pi^2 \xi^2 t}$.
High frequencies die fastest. That is why heat smooths out sharp differences first.

## You cannot be precise about both

@lab pairs

@thm Uncertainty principle: Let $\sigma_t$ and $\sigma_\xi$ be the spreads (standard deviations) of the energy $|f|^2$ in time and $|\hat{f}|^2$ in frequency. Then $\sigma_t \cdot \sigma_\xi \ge \frac{1}{4\pi}$, with equality only for bell curves.

This is not about clumsy instruments. A very short click *has* no definite pitch, because to name a pitch you must observe several cycles. In quantum mechanics momentum plays the part of frequency for the position wave, and this theorem becomes Heisenberg’s uncertainty principle.

@idea Narrow in time means wide in frequency. Delays only change phases, and derivatives become multiplication.`,
quiz: [['You play a recording at double speed. Its spectrum…', ['stretches to twice the frequencies', 'shrinks to half the frequencies', 'stays the same'], 'Everything happens in half the time, so every pitch goes up an octave.'],
['A signal is delayed by 2 seconds. Which part of the spectrum changes?', ['Only the phases', 'Only the magnitudes', 'Both'], R`The factor $e^{-2\pi i a\xi}$ has length 1.`],
['Why does taking a derivative amplify noise?', [R`Each frequency is multiplied by something proportional to $\xi$`, 'It adds a constant', 'It removes high frequencies'], 'Fast wiggles have steep slopes.'],
['A radio pulse is made ten times shorter. The band of frequencies it occupies…', ['becomes about ten times wider', 'becomes ten times narrower', 'does not change'], 'This is why fast data links need wide bands.']]});
L({id: 'dft', title: 'Sampling, the DFT and the FFT', goal: 'What computers really do: finitely many samples, finitely many frequencies, and one brilliant shortcut.',
body: R`A computer stores a sound as a list of numbers. With $N$ samples there are only $N$ frequencies worth asking about, and the integral becomes a finite sum.

@def Discrete Fourier transform: $X_k = \sum_{n=0}^{N-1} x_n \, e^{-2\pi i k n / N}$ for $k = 0, 1, \dots, N-1$.
To go back: $x_n = \frac1N \sum_{k=0}^{N-1} X_k \, e^{2\pi i k n/N}$.

The numbers $e^{-2\pi i kn/N}$ are the $N$th roots of unity. The winding circle has become a clock.

@lab dft

@ex Compute the DFT of $(1, 2, 3, 4)$
For $N = 4$ the arrow steps through $1, -i, -1, i$.
$X_0 = 1 + 2 + 3 + 4 = 10$, the plain sum.
$X_1 = 1 + 2(-i) + 3(-1) + 4(i) = -2 + 2i$.
$X_2 = 1 - 2 + 3 - 4 = -2$.
$X_3 = 1 + 2i - 3 - 4i = -2 - 2i$, the conjugate of $X_1$, as always for real input.

## Aliasing

@thm Sampling theorem: A signal containing only frequencies below $B$ hertz is completely determined by its samples, if you take at least $2B$ of them per second.

Sample more slowly and high frequencies disguise themselves as low ones. This is why wagon wheels in films seem to turn backwards. Human hearing ends near 20 000 hertz, which is why audio CDs take 44 100 samples per second.

## The fast Fourier transform

Computing the DFT directly takes about $N^2$ multiplications. In 1965 Cooley and Tukey published a way with about $N \log_2 N$. (Gauss had found the idea around 1805, before Fourier’s own work.)

@lab fft

@proof Split the sum into even positions $n = 2m$ and odd positions $n = 2m+1$. Each half is a DFT of size $\frac{N}{2}$; call the results $E_k$ and $O_k$.
Then $X_k = E_k + e^{-2\pi i k/N} O_k$.
The halves repeat after $\frac{N}{2}$, and the turning factor just changes sign: $X_{k+N/2} = E_k - e^{-2\pi i k/N} O_k$. So one small calculation gives two answers.
Repeating the split takes $\log_2 N$ levels of about $N$ operations each.

The FFT is inside Wi-Fi, mobile phones, MRI scanners and the compression of photos and music.

@idea The DFT is the Fourier transform on a clock with $N$ hours. Sample more than twice per cycle, or frequencies will masquerade as others.`,
practice: [() => { const x = range(4).map(() => rnd(0, 6)); return {q: `For the samples (${x.join(', ')}), what is $X_2$? (The arrow alternates 1, −1, 1, −1.)`, a: x[0] - x[1] + x[2] - x[3], why: `${x[0]} − ${x[1]} + ${x[2]} − ${x[3]}`}; }, () => { const N = pick([8, 10, 12, 16]), f = rnd(N / 2 + 1, N - 1); return {q: `You take ${N} samples per second of a cosine at ${f} hertz. Which lower frequency (in hertz) do the samples look like?`, a: N - f, why: `Frequencies $f$ and $${N} - f$ agree at every sample.`}; }],
quiz: [[R`$X_0$ is…`, ['the sum of all samples', 'the first sample', 'always 0'], R`For $k = 0$ the arrow does not turn.`],
['To capture frequencies up to 5000 hertz you need at least…', ['10 000 samples per second', '5000 samples per second', '2500 samples per second'], 'More than two samples per cycle.'],
[R`For $N = 1024$, $N \log_2 N$ is about how much smaller than $N^2$?`, ['100 times', '10 times', '1000 times'], R`$1024^2 \div (1024 \times 10) \approx 102$.`]]});
L({id: 'convolution', title: 'Convolution and filters', goal: 'Blur, echo, denoise: one operation, and the theorem that makes it cheap.',
body: R`@def Convolution: $(f * g)(x) = \int_{-\infty}^{\infty} f(t) \, g(x - t) \, dt$. Slide a flipped copy of $g$ along $f$, and at each position add up the products.

@lab conv

You have met it before. Rolling two dice, the chance of a total $n$ is $\sum_k p_k q_{n-k}$. Multiplying polynomials, the coefficient of $x^n$ is $\sum_k a_k b_{n-k}$. Each time, you collect all ways in which two parts make a given total.

@thm Convolution theorem: The Fourier transform turns convolution into multiplication: the transform of $f * g$ is $\hat{f} \cdot \hat{g}$.

@proof The transform of $f * g$ at $\xi$ adds up $f(t) g(x - t) e^{-2\pi i \xi x}$ over all $t$ and $x$.
Write $x = t + s$. The exponential splits: $e^{-2\pi i \xi (t + s)} = e^{-2\pi i \xi t} e^{-2\pi i \xi s}$.
So the double sum factors into (sum over $t$) times (sum over $s$), which is $\hat{f}(\xi) \hat{g}(\xi)$. All of it rests on $e^{a+b} = e^a e^b$.

This is what a filter is: multiply the spectrum by a curve that keeps what you want. A **low-pass** filter keeps slow changes and smooths. A **high-pass** filter keeps fast changes and picks out edges.

@lab denoise

@ex Multiply $(1 + 2x)(3 + x)$ by convolution
The coefficient lists are $(1, 2)$ and $(3, 1)$.
Total degree 0: $1 \cdot 3 = 3$.
Total degree 1: $1 \cdot 1 + 2 \cdot 3 = 7$.
Total degree 2: $2 \cdot 1 = 2$. The product is $3 + 7x + 2x^2$.
Whole numbers multiply in the same way with carrying added. So for numbers with thousands of digits, computers use the FFT: transform, multiply point by point, transform back.

@idea Convolution mixes two signals by sliding one over the other. In frequency it is simple multiplication, so filtering means turning some frequencies up and others down.`,
practice: [() => { const [a, b, c, d] = range(4).map(() => rnd(1, 5)); return {q: `Convolve (${a}, ${b}) with (${c}, ${d}). What is the **middle** entry?`, a: a * d + b * c, why: `$${a} \\cdot ${d} + ${b} \\cdot ${c}$`}; }],
quiz: [['Blurring a photo multiplies its spectrum by a curve that…', ['shrinks high frequencies', 'shrinks low frequencies', 'is constant'], 'Sharp edges are made of high frequencies.'],
['Why does thresholding remove noise so well in the lab?', ['The signal is concentrated in few frequencies while noise is spread over all', 'Noise has only high frequencies', 'Noise has a fixed frequency'], 'Choosing the right description makes the two easy to separate.'],
['You convolve a signal with a single sharp spike at time 3. The result is…', ['the signal delayed by 3', 'the signal times 3', 'zero'], 'Each spike in a kernel stamps down one shifted copy.']]});
L({id: 'epicycles', title: 'Draw anything with circles', goal: 'Apply everything so far to a drawing you make yourself.',
body: R`A closed drawing is a point moving in the plane and coming back to where it began. Treat the plane as complex numbers. Then the drawing is a periodic function $z(t)$, and it has a Fourier series:

$$ z(t) = \sum_n c_n e^{2\pi i n t} $$

Each term is a circle of radius $|c_n|$ turning $n$ times per lap. Put each circle on the tip of the one before, and the last tip traces your drawing.

@lab draw

## What to look for

- One turning circle draws a circle. Two partners turning opposite ways, $n = 1$ and $n = -1$, together always draw an ellipse.
- The first few circles catch the overall shape. Later ones sharpen corners.
- Shapes with symmetry use few frequencies. For the square, only $n = 1, -3, 5, -7, \dots$ appear.

@ex Why does the square use only every fourth frequency?
Turning the square by 90° gives the same path, a quarter lap further on: $z(t + \frac14) = i \, z(t)$.
A quarter-lap shift multiplies the coefficient $c_n$ by $e^{2\pi i n/4} = i^n$.
So $i^n c_n = i \, c_n$. Either $c_n = 0$ or $i^n = i$.
And $i^n = i$ means $n \equiv 1 \pmod{4}$: exactly $\dots, -7, -3, 1, 5, 9, \dots$ Symmetry has switched off three quarters of the frequencies.

That was group theory making a Fourier calculation unnecessary. The last lesson follows that thread to its end.

@idea A drawing is a periodic complex function. Its Fourier coefficients are circles, and symmetry decides which circles can appear.`.replace(/\\pmod\{(\w+)\}/g, R`\;(\text{mod } $1)`),
quiz: [[R`In the drawing machine, the circle with $n = 0$…`, ['does not turn; it sets the centre of the drawing', 'is the largest', 'turns fastest'], 'It is the average position.'],
['A star with 5-fold rotational symmetry uses only frequencies that…', ['leave the same remainder mod 5', 'are prime', 'are at most 5'], R`Same argument as for the square: $n \equiv 1 \;(\text{mod } 5)$ if it is traced once round.`],
['Sharp corners in your drawing need…', ['many small, fast circles', 'one big circle', 'only negative frequencies'], 'Sharp features mean high frequencies, as with the square wave.']]});
L({id: 'characters', title: 'Fourier analysis on groups', goal: 'The two halves of the course meet: Fourier analysis is the study of a group through its characters.',
body: R`Why do $e^{2\pi i k n/N}$ and $e^{2\pi i \xi t}$ keep appearing? Because they are exactly the homomorphisms from a group to the unit circle.

@def Character: A character of an abelian group $G$ is a homomorphism $\chi : G \to \{ z \in \mathbb{C} : |z| = 1 \}$. So $\chi(a + b) = \chi(a)\chi(b)$.

@ex Find all characters of the clock $\mathbb{Z}_N$
1 generates $\mathbb{Z}_N$, so $\chi$ is determined by $z = \chi(1)$, and $\chi(n) = z^n$.
Going once round must return to the start: $z^N = \chi(N) = \chi(0) = 1$.
So $z$ is an $N$th root of unity, $z = e^{2\pi i k/N}$, and $\chi_k(n) = e^{2\pi i kn/N}$.
There are exactly $N$ characters, and they are precisely the waves in the DFT.

@lab chars

@thm Orthogonality of characters: For a finite abelian group, $\sum_{g \in G} \chi(g) \overline{\psi(g)}$ equals $|G|$ if $\chi = \psi$ and 0 otherwise.

@proof Let $\theta = \chi\overline{\psi}$, which is again a character, and $S = \sum_g \theta(g)$. If $\theta$ is always 1, then $S = |G|$.
Otherwise pick $h$ with $\theta(h) \ne 1$. Then $\theta(h) S = \sum_g \theta(h + g) = S$, since adding $h$ only reorders the group.
So $(\theta(h) - 1)S = 0$, and therefore $S = 0$. A symmetry argument has replaced all the computation.

## One theory, four faces

<div class="basic"><table><tr><th>Group</th><th>Characters</th><th>Theory</th></tr><tr><td>Circle (periodic time)</td><td>$e^{2\pi i n t}$, one for each integer $n$</td><td>Fourier series</td></tr><tr><td>Real line</td><td>$e^{2\pi i \xi t}$, one for each real $\xi$</td><td>Fourier transform</td></tr><tr><td>Clock $\mathbb{Z}_N$</td><td>$e^{2\pi i k n/N}$, $k = 0, \dots, N-1$</td><td>DFT</td></tr><tr><td>$n$ switches, $\mathbb{Z}_2^n$</td><td>products of signs $\pm1$</td><td>Walsh–Hadamard transform, used in coding and quantum computing</td></tr></table></div>

The characters of a group form a group themselves, the **dual**. The dual of the circle is the integers and the dual of the integers is the circle. The real line and the clock are their own duals.

## Looking back

- **Sets** gave functions, bijections and quotients.
- **Counting** gave binomials and generating functions, which are Fourier transforms in disguise.
- **Graphs** gave structure from connection alone. The characters of $\mathbb{Z}_N$ even describe how a drum shaped like a cycle graph vibrates.
- **Groups** captured symmetry, and **Galois** used them to see through equations.
- **Fourier** splits functions into the simplest pieces a symmetry allows.

For non-abelian groups such as $S_3$, characters into the circle are not enough, and you need matrices instead of numbers. That is **representation theory**, a natural next step from here.

@idea Characters are the homomorphisms to the unit circle. Fourier analysis writes any function on an abelian group as a sum of them.`,
quiz: [[R`How many characters does $\mathbb{Z}_7$ have?`, ['7', '6', '1', '14'], 'As many as the group has elements, one for each 7th root of 1.'],
['Every character sends the identity element to…', ['1', '0', R`$-1$`], R`Homomorphisms send identity to identity, and in the circle group that is 1.`],
['The reason different frequencies are orthogonal is, at bottom…', ['a non-trivial character sums to zero over the group', 'an approximation for large N', 'a property of sine tables'], 'Shifting the sum by one element multiplies it by something other than 1, yet leaves it unchanged. So it is 0.'],
[R`Fourier series correspond to the group…`, ['of points on a circle', 'of integers mod N', R`$S_3$`], 'Periodic functions are functions on a circle, and their frequencies are the integers.']]});
