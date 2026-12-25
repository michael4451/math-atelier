'use strict';
unit({id: 'graph', title: 'Graph theory', short: 'Graphs', about: 'Dots and lines. Forget distances and shapes, keep only what is connected to what, and you can study maps, networks, timetables and puzzles with the same tools.'});
L({id: 'graphs', title: 'Vertices, edges and degrees', goal: 'The vocabulary of graphs, and the first theorem: the handshake lemma.',
body: R`@def Graph: A graph is a set of **vertices** together with a set of **edges**, where each edge joins two different vertices. Two vertices joined by an edge are **adjacent**.

Only the connections count. Bend the edges or move the dots, and it is still the same graph. (Some problems allow several edges between the same two vertices; that is a **multigraph**.)

@def Degree: The degree of a vertex is the number of edges at it.

@lab graph

@thm Handshake lemma: The degrees of all vertices add up to twice the number of edges. So the number of odd-degree vertices is always even.

@proof Every edge has two ends, and each end adds 1 to one degree. So the total is $2 \times$ (number of edges). That is double counting.
A sum of whole numbers is even only if an even number of them are odd.

## Words you will need

- A **path** goes from vertex to vertex along edges with no vertex repeated. A **cycle** is a closed path.
- A graph is **connected** if every two vertices are joined by a path.
- The **complete graph** $K_n$ has every possible edge: $\binom{n}{2}$ of them.
- A graph is **bipartite** if its vertices split into two teams with edges only between teams.

@thm Bipartite test: A graph is bipartite exactly when it has no cycle of odd length.

@proof Walking along an edge always changes team. To return to your start you need an even number of steps, so an odd cycle is impossible in a bipartite graph.
Conversely, with no odd cycles, pick a start in each connected piece and put a vertex in team 1 or 2 according to whether its distance from the start is even or odd. An edge inside a team would create an odd cycle.

@ex Can 7 people at a party each know exactly 3 of the others?
Make a graph: people are vertices, and “know each other” is an edge.
The degrees would add to $7 \times 3 = 21$.
By the handshake lemma that must be even. So it is impossible, whoever they are.

@idea A graph keeps only who is connected to whom. Counting edge-ends in two ways gives the handshake lemma.`,
practice: [() => { const n = rnd(4, 15); return {q: `How many edges does the complete graph $K_{${n}}$ have?`, a: n * (n - 1) / 2, why: `$\\binom{${n}}{2}$, one for each pair.`}; }, () => { const n = rnd(3, 8) * 2, d = rnd(3, 5); return {q: `A graph has ${n} vertices, each of degree ${d}. How many edges?`, a: n * d / 2, why: `Degrees add to ${n * d}, which is twice the number of edges.`}; }],
quiz: [['Which degree list is impossible for a graph?', ['3, 2, 2, 2', '2, 2, 2, 2', '3, 3, 3, 3', '1, 1, 1, 1'], 'It adds to 9, which is odd.'],
['A cycle with 5 vertices is…', ['not bipartite', 'bipartite', 'disconnected'], 'Going round takes 5 steps, an odd number, so two teams cannot work.'],
['Two drawings show the same graph when…', ['the vertices can be matched so that adjacent pairs correspond', 'they look alike', 'they have the same number of vertices'], 'Such a matching is an **isomorphism**. The same word returns for groups.']]});
L({id: 'eulerian', title: 'Euler’s bridges and Hamilton’s tours', goal: 'Two questions that sound alike. One has an instant test, and nobody knows a fast test for the other.',
body: R`In 1736 the people of Königsberg asked whether you could stroll through their city crossing each of its seven bridges exactly once. Euler answered by throwing away the map and keeping only land masses and bridges. That was the birth of graph theory.

@def Euler trail: A walk that uses every **edge** exactly once. If it ends where it began it is an **Euler circuit**.

@lab euler

@thm Euler’s theorem: A connected graph has an Euler circuit exactly when every degree is even. It has an Euler trail with different ends exactly when it has two odd vertices, and those are the ends.

@proof Each time you pass through a vertex you use two of its edges, one in and one out. So every vertex other than the start and end must have even degree.
Conversely, suppose all degrees are even. Walk without reusing edges until you are stuck; this can only happen at your start. If edges remain, some unused edge touches your loop. Start a new loop there and splice it into the first. Repeat until nothing is left.
For two odd vertices, add an extra edge between them, find a circuit, and remove the edge again.

## Every vertex instead of every edge

@def Hamiltonian cycle: A cycle that visits every **vertex** exactly once.

This looks like the same question, but no quick test is known. Deciding it in general is *NP-complete*: a proposed tour is easy to check, but no method is known that always finds one efficiently. Whether an efficient method exists is the famous P versus NP problem. Finding the shortest such tour is the travelling salesman problem.

There are useful partial results:

@thm Dirac’s theorem: If a graph has $n \ge 3$ vertices and every degree is at least $\frac{n}{2}$, it has a Hamiltonian cycle.

The condition is sufficient, not necessary. A cycle of 100 vertices has a Hamiltonian cycle with all degrees equal to 2.

@idea Edges once: check whether degrees are even. Vertices once: no simple test is known. Small changes to a question can change its difficulty completely.`,
quiz: [['Königsberg’s four land masses had degrees 5, 3, 3, 3. An Euler trail needs…', ['at most 2 odd vertices, so it is impossible', 'an even number of bridges', 'at least 4 odd vertices'], 'Four odd vertices rule out both a trail and a circuit.'],
[R`For which $n$ does the complete graph $K_n$ ($n \ge 3$) have an Euler circuit?`, [R`$n$ odd`, R`$n$ even`, R`all $n$`], R`Every vertex has degree $n - 1$, which is even when $n$ is odd.`],
['You must inspect every street once. A salesman must visit every town once. These are…', ['an Euler problem and a Hamilton problem', 'both Euler problems', 'both Hamilton problems'], 'Streets are edges, towns are vertices.']]});
L({id: 'trees', title: 'Trees and cheapest networks', goal: 'The leanest way to stay connected, and why greed is good here.',
body: R`@def Tree: A connected graph with no cycles.

Trees are everywhere: family trees, folders on a computer, the branching choices you drew when counting. They sit exactly on the edge between connected and falling apart.

@thm Tree facts: For a graph with $n$ vertices, any two of these imply the third: it is connected; it has no cycles; it has exactly $n - 1$ edges. In a tree, there is exactly one path between any two vertices.

@proof Start with $n$ vertices and no edges: $n$ separate pieces. Add edges one at a time.
An edge between two different pieces reduces the number of pieces by one. An edge inside a piece closes a cycle and leaves the number of pieces alone.
With no cycles every edge joins pieces. To get from $n$ pieces to 1 takes exactly $n-1$ edges. The other combinations follow from the same count.

## Connect everything as cheaply as possible

@def Minimum spanning tree: A tree using edges of the graph that reaches every vertex, with the smallest possible total cost.

@lab mst

Grabbing the cheapest option at every step is called a **greedy** method. For most problems greed fails. Here it is provably perfect.

@proof At some step the algorithm takes edge $e$, joining a finished piece $P$ to the outside. Suppose an optimal tree agrees with all choices so far but does not use $e$.
Adding $e$ to that tree closes a cycle, which must leave $P$ somewhere else through another edge $f$. When $e$ was chosen, $f$ was also available, so $e$ costs no more than $f$.
Swap $f$ for $e$: still a tree, no more expensive. So some optimal tree always agrees with the algorithm, right to the end.

@ex How many different trees can be drawn on vertices labelled 1, 2, 3, 4?
Such a tree has 3 edges. There are two shapes: a path and a star.
Paths: $4! = 24$ orders, each read in two directions, so 12. Stars: choose the centre, 4.
Total: 16. **Cayley’s formula** says the answer is always $n^{n-2}$, and here $4^2 = 16$.

@idea A tree is a connected graph with nothing to spare: remove any edge and it splits, add any edge and it has a cycle. For cheapest connection, greed works.`,
practice: [() => { const n = rnd(8, 60); return {q: `A tree has ${n} vertices. How many edges does it have?`, a: n - 1, why: 'Always one fewer than the number of vertices.'}; }, () => { const n = rnd(10, 30), k = rnd(2, 6); return {q: `A graph with no cycles has ${n} vertices and ${k} connected pieces. How many edges?`, a: n - k, why: `Each piece is a tree with one edge fewer than its vertices: $${n} - ${k}$.`}; }],
quiz: [['You add one edge to a tree. You get…', ['exactly one cycle', 'no cycles', 'possibly several cycles'], 'The two ends were joined by exactly one path, and the new edge closes it.'],
['A connected graph with 10 vertices and 9 edges…', ['must be a tree', 'must contain a cycle', 'could be either'], R`Connected with $n - 1$ edges forces no cycles.`],
['In Kruskal’s algorithm you skip an edge when…', ['its two ends are already connected', 'it is not the cheapest left', 'it touches a used vertex'], 'Taking it would close a cycle, and a cycle always contains an unnecessary edge.']]});
L({id: 'paths', title: 'Shortest paths', goal: 'How route planners work: breadth-first search and Dijkstra’s algorithm.',
body: R`If all edges have length 1, spread out from the start like a ripple. First all neighbours, then their new neighbours, and so on. This is **breadth-first search**, and each ring holds exactly the vertices at that distance.

With different lengths, ripples no longer work: two short roads may beat one long one. Edsger Dijkstra’s 1956 idea was to always extend from the *closest* vertex not yet settled.

@def Dijkstra’s algorithm: Give the start distance 0 and all others ∞. Repeatedly **lock** the unlocked vertex with the smallest distance, then for each neighbour check whether going through the newly locked vertex is shorter.

@lab dijkstra

@thm Dijkstra is correct: If no edge has negative length, a vertex’s distance is final at the moment it is locked.

@proof Let $u$ be the next vertex to be locked, at distance $d$. Any other route to $u$ must at some point step from the locked region to an unlocked vertex $w$.
That vertex already has distance at least $d$, since $u$ was the smallest. The rest of the route has length at least 0. So the other route is not shorter.

@trap A negative edge breaks the last step of that proof: a longer start could be repaid later. Then you need a different method, such as Bellman–Ford.

## Counting walks with a matrix

Write a graph as a table $A$ with $A_{ij} = 1$ if $i$ and $j$ are adjacent and 0 otherwise: the **adjacency matrix**.

@thm Powers count walks: The entry of $A^k$ in row $i$, column $j$ is the number of walks of length $k$ from $i$ to $j$.

@ex Why does $A^2$ count two-step walks?
The entry $(A^2)_{ij}$ is $\sum_m A_{im} A_{mj}$.
Each term is 1 exactly when both $i$–$m$ and $m$–$j$ are edges, so when $i \to m \to j$ is a walk.
The sum therefore counts the possible middle stops $m$. In particular $(A^2)_{ii}$ is the degree of $i$.

@idea Lock the nearest unlocked vertex. With no negative lengths, nothing discovered later can improve it.`,
quiz: [['All edges have length 1. Dijkstra behaves like…', ['breadth-first search', 'Kruskal’s algorithm', 'random search'], 'It locks vertices ring by ring.'],
['Can the shortest route from A to B use more edges than another route?', ['Yes', 'No'], 'Three edges of length 1 beat one of length 5.'],
['A vertex has just been locked at distance 9. Later a neighbour is locked at 11. Can the 9 improve?', ['No, with non-negative lengths', 'Yes, if the edge between them is short', 'Only in a tree'], 'Coming back through a vertex at 11 costs at least 11.']]});
L({id: 'planar', title: 'Planar graphs and Euler’s formula', goal: 'Which graphs can be drawn without crossings, and the equation V − E + F = 2.',
body: R`Three houses must each be connected to water, gas and electricity, with no lines crossing. Try it in the lab (it is $K_{3,3}$) before reading on.

@def Planar graph: A graph that *can* be drawn in the plane with no edges crossing. A particular drawing with crossings does not settle the question.

@lab planar

@thm Euler’s formula: For any connected planar graph drawn without crossings, $V - E + F = 2$, where $F$ counts the regions, including the outside.

@proof Start with one vertex: $V = 1$, $E = 0$, $F = 1$, and $1 - 0 + 1 = 2$. Now build up the graph edge by edge, staying connected.
An edge to a new vertex raises $V$ and $E$ by one: no change in the total. An edge between two existing vertices cuts a region in two, raising $E$ and $F$ by one: again no change.
So the total stays 2 throughout.

## Proving that something is impossible

@ex Show that $K_5$ is not planar
$K_5$ has $V = 5$ and $E = 10$. If it were planar, Euler gives $F = 2 - 5 + 10 = 7$ regions.
Every region is bounded by at least 3 edges, and every edge borders at most 2 regions. So $3F \le 2E$.
That says $21 \le 20$, which is false. So $K_5$ cannot be drawn without crossings.

Combining the two facts gives a quick test: **a planar graph with $V \ge 3$ has $E \le 3V - 6$**. For $K_{3,3}$ there are no triangles, so regions need at least 4 edges and the limit becomes $E \le 2V - 4 = 8$. It has 9.

@thm Kuratowski’s theorem: A graph is planar exactly when it contains no copy of $K_5$ or $K_{3,3}$, where a copy may have extra vertices sitting along its edges.

So those two are the only obstacles there are.

## Polyhedra

Puff up a cube like a balloon and flatten it with one face opened out: you get a planar graph. So every convex solid satisfies $V - E + F = 2$. The cube has $8 - 12 + 6$. The same formula shows that there are exactly five Platonic solids.

@idea $V - E + F = 2$ never changes as you build. A planar graph cannot have too many edges.`,
practice: [() => { const V = rnd(5, 14), E = rnd(V, 3 * V - 6); return {q: `A connected planar graph has ${V} vertices and ${E} edges. How many regions, counting the outside?`, a: 2 - V + E, why: `$F = 2 - V + E = 2 - ${V} + ${E}$.`}; }, () => { const V = rnd(5, 20); return {q: `What is the largest number of edges a planar graph with ${V} vertices can have?`, a: 3 * V - 6, why: `$3V - 6$ with $V = ${V}$.`}; }],
quiz: [[R`$K_4$ is usually drawn as a square with crossing diagonals. Is it planar?`, ['Yes, put one vertex inside the triangle of the others', 'No, the diagonals cross', 'Only in three dimensions'], 'Planar means some drawing has no crossings.'],
['A graph has 7 vertices and 16 edges. It is…', ['certainly not planar', 'certainly planar', 'impossible to tell'], R`The limit is $3 \times 7 - 6 = 15$.`],
['A football is made of pentagons and hexagons with 60 vertices and 90 edges. How many faces?', ['32', '30', '60', '28'], R`$F = 2 - 60 + 90 = 32$: 12 pentagons and 20 hexagons.`]]});
L({id: 'colouring', title: 'Colouring and conflicts', goal: 'Turn timetables and maps into colouring problems, and find the smallest number of colours.',
body: R`Exams that share a student cannot be at the same time. Make each exam a vertex and join the ones that conflict. A valid timetable is then a colouring where neighbours differ, with colours as time slots.

@def Chromatic number: $\chi(G)$ is the smallest number of colours that can be given to the vertices so that adjacent vertices always differ.

@lab colour

## Bounds from both sides

To show $\chi(G) = k$ you need two things: a colouring with $k$ colours, and a reason why $k - 1$ is not enough.

- **From below:** if the graph contains $K_m$ (that is, $m$ mutual neighbours), it needs at least $m$ colours. An odd cycle needs 3.
- **From above:** if every degree is at most $d$, then $d + 1$ colours suffice. Colour vertices one at a time: at most $d$ colours are blocked by neighbours, so one is always free.

@trap The largest clique can underestimate badly. The cycle with 5 vertices contains no triangle, yet it needs 3 colours.

@ex Find the chromatic number of a wheel with 5 spokes
The rim is a cycle of 5, which is odd, so it needs 3 colours.
The hub is adjacent to every rim vertex, so it cannot reuse any of those three. We need at least 4.
Colour the rim 1, 2, 1, 2, 3 and the hub 4. Four suffice, so $\chi = 4$.

@thm Four colour theorem: Every planar graph can be coloured with four colours. So any map can be coloured with four, giving neighbours different colours.

It was conjectured in 1852 and proved in 1976 by Appel and Haken, who used a computer to check well over a thousand configurations. It was the first major theorem proved that way. The five-colour version has a proof that fits on a page.

Deciding whether 3 colours are enough for a given graph is NP-complete, like the Hamiltonian cycle problem.

@idea Conflicts are edges and resources are colours. Prove a chromatic number from both sides: show a colouring, and show why fewer fails.`,
quiz: [['Graphs that can be coloured with 2 colours are exactly the…', ['bipartite graphs', 'planar graphs', 'complete graphs'], 'The two colours are the two teams.'],
[R`What is $\chi(K_7)$?`, ['7', '6', '4', '2'], 'All seven are mutual neighbours.'],
['Every vertex of a graph has degree at most 4. What is guaranteed?', ['5 colours are enough', '4 colours are enough', '5 colours are needed'], R`Greedy colouring gives an upper bound. $K_5$ shows 4 may fail, but many such graphs need far fewer.`],
['A graph needs 5 colours. Then it is…', ['not planar', R`equal to $K_5$`, 'planar'], 'This is the four colour theorem read as a contrapositive.']]});
L({id: 'matching', title: 'Matchings', goal: 'Pair people with jobs, know when it is impossible, and improve any assignment that is not yet the best.',
body: R`@def Matching: A set of edges with no vertex in common. In a bipartite graph of people and jobs, it assigns each person at most one job and each job at most one person.

@lab match

## When is it possible?

Suppose three people can between them do only two jobs. Then clearly not all of them can be placed. The surprise is that this obvious obstacle is the *only* one.

@thm Hall’s marriage theorem: In a bipartite graph, all the people can be matched to jobs exactly when every group of $k$ people can between them do at least $k$ different jobs.

## Improving a matching

@def Augmenting path: A path that starts at an unmatched person, ends at an unmatched job, and alternates between unused and used edges.

Flip it, using the unused edges and dropping the used ones, and the matching gains one pair. Everyone on the path shifts along.

@thm Berge’s theorem: A matching is as large as possible exactly when it has no augmenting path.

@ex Ada can cook or drive. Bo can only cook. Ada is cooking. Improve the matching.
Bo is unmatched. Follow an unused edge: Bo – cook.
Cook is taken, so follow the used edge back: cook – Ada.
Ada has another unused edge: Ada – drive, and nobody is driving. That is an augmenting path.
Flip: Bo cooks and Ada drives. One pair has become two.

Real systems build on this idea. Medical residents and hospitals are paired by a relative called **stable matching**, where everyone ranks the options. The Gale–Shapley algorithm always finds a pairing in which no two parties would both rather be with each other.

@idea If you cannot match everyone, some group is short of options. If your matching is not the best, an alternating path shows how to improve it.`,
quiz: [['Hall’s condition fails when…', ['some group of people has fewer jobs between them than people', 'someone can do only one job', 'there are more jobs than people'], 'Having one option is fine if nobody else needs it.'],
['An augmenting path always has…', ['one more unused edge than used edges', 'equal numbers of both', 'one more used edge'], 'It starts and ends with unused edges, which is why flipping it gains a pair.'],
['An 8 by 8 board loses two opposite corners. Can 31 dominoes cover it?', ['No: the corners have the same colour, leaving 32 against 30', 'Yes: 62 is even', 'Only with rotated dominoes'], 'Each domino matches a black square with a white one. This is a bipartite matching problem in disguise.']]});

unit({id: 'num', title: 'Numbers that wrap and turn', short: 'Numbers', about: 'Clock arithmetic and complex numbers. Both replace the number line with a circle. They are the bridge to groups on one side and Fourier on the other.'});
L({id: 'modular', title: 'Clock arithmetic', goal: 'Compute with remainders, and discover when you can divide.',
body: R`Four hours after 10 o’clock it is 2 o’clock. On a 12-hour clock, $10 + 4 = 2$. Numbers that differ by a multiple of 12 are treated as equal.

@def Congruence: $a \equiv b \;(\text{mod } n)$ means that $n$ divides $a - b$. Equivalently, $a$ and $b$ leave the same remainder on division by $n$. The set of the $n$ classes is written $\mathbb{Z}/n$ or $\mathbb{Z}_n$.

This is an equivalence relation, and better still, it is compatible with arithmetic. You may replace any number by its remainder at **any point** of a sum or product.

@proof If $a = a' + nk$ and $b = b' + nm$, then $a + b$ and $a' + b'$ differ by $n(k + m)$.
And $ab = a'b' + n(\dots)$, since every other term contains a factor $n$.

@lab clock

@ex Find the last digit of $7^{100}$
The last digit is the remainder mod 10.
$7^2 = 49 \equiv 9$, and $7^4 \equiv 9^2 = 81 \equiv 1$.
So $7^{100} = (7^4)^{25} \equiv 1^{25} = 1$. The last digit is 1, with no huge number in sight.

## Dividing

On the 12-clock, $3 \times 4 = 0$ although neither is 0. And $3x = 1$ has no solution. But on a 7-clock $3 \times 5 = 15 = 1$, so 5 acts as $\frac13$.

@thm Inverses mod n: $k$ has a multiplicative inverse mod $n$ exactly when $\gcd(k, n) = 1$. If $n$ is prime, every non-zero element has one.

So clocks with a **prime** number of hours let you add, subtract, multiply *and* divide. You will meet them again as finite fields.

@thm Fermat’s little theorem: If $p$ is prime and $p$ does not divide $a$, then $a^{p-1} \equiv 1 \;(\text{mod } p)$.

@proof Multiplying by $a$ only shuffles the non-zero classes $1, 2, \dots, p-1$, because it can be undone. So the product of all of them is the same before and after.
Therefore $(p-1)! \equiv a^{p-1} (p-1)!$, and we may cancel $(p-1)!$.

A close relative of this fact protects your online payments: the RSA cipher.

@idea Reduce early and often. On an $n$-clock you can divide by exactly the numbers that share no factor with $n$.`,
practice: [() => { const n = rnd(5, 13), a = rnd(20, 99), b = rnd(20, 99); return {q: `What is $${a} \\times ${b}$ mod ${n}? Give a number from 0 to ${n - 1}.`, a: a * b % n, why: `Reduce first: ${a} ≡ ${a % n} and ${b} ≡ ${b % n}, so the product is ${a % n * (b % n)} ≡ ${a * b % n}.`}; }, () => { const p = pick([5, 7, 11, 13]), k = rnd(2, p - 2), i = range(p).find(x => x * k % p === 1); return {q: `Find the inverse of ${k} mod ${p}, between 1 and ${p - 1}.`, a: i, why: `$${k} \\times ${i} = ${k * i}$, which leaves remainder 1.`}; }, () => { const p = pick([5, 7, 11, 13]), a = rnd(2, p - 2), e = (p - 1) * rnd(3, 20) + rnd(1, 3), r = e % (p - 1); return {q: `What is $${a}^{${e}}$ mod ${p}?`, a: a ** r % p, why: `$${a}^{${p - 1}} \\equiv 1$, and ${e} leaves remainder ${r} on division by ${p - 1}. So the answer is $${a}^{${r}}$ mod ${p}.`}; }],
quiz: [[R`$-1$ mod 8 is the same class as…`, ['7', '1', '-7', '0'], 'One step back from 0 on an 8-clock.'],
['Which number has **no** inverse mod 15?', ['6', '2', '4', '7'], R`$\gcd(6, 15) = 3$.`],
['Today is Wednesday. What day is it in 100 days?', ['Friday', 'Thursday', 'Wednesday', 'Monday'], R`$100 = 14 \times 7 + 2$.`],
['A number and the sum of its digits leave the same remainder when divided by 9 because…', [R`$10 \equiv 1 \;(\text{mod } 9)$`, '9 is the largest digit', '9 is prime'], R`Every power of 10 is then congruent to 1, so only the digits remain. (And 9 is not prime.)`]]});
L({id: 'euclid', title: 'Common factors and unique factorisation', goal: 'Find a gcd without factoring, and see why primes really are the atoms of numbers.',
body: R`@def Greatest common divisor: $\gcd(a, b)$ is the largest whole number dividing both $a$ and $b$. If it is 1, they are **coprime**.

You could factor both numbers, but factoring is slow. Euclid had a better way 2300 years ago: $\gcd(a, b)$ does not change if you subtract a multiple of one from the other.

@lab euclid

@proof If $d$ divides both $a$ and $b$, then it divides $a - qb$. And if $d$ divides both $b$ and $a - qb$, it divides $a$.
So the pairs $(a, b)$ and $(b, a - qb)$ have exactly the same common divisors, and in particular the same greatest one. The numbers shrink each time, so the process ends.

@thm Bézout’s identity: There are integers $x, y$ with $ax + by = \gcd(a, b)$.

@ex Find $x, y$ with $17x + 5y = 1$
Euclid: $17 = 3 \times 5 + 2$, then $5 = 2 \times 2 + 1$.
Work backwards from the last line: $1 = 5 - 2 \times 2$.
Replace 2 by $17 - 3 \times 5$: $1 = 5 - 2(17 - 3 \times 5) = 7 \times 5 - 2 \times 17$.
So $x = -2$, $y = 7$. As a bonus, $7 \times 5 \equiv 1 \;(\text{mod } 17)$: this is how you find inverses on a clock.

@thm Euclid’s lemma: If a prime $p$ divides $ab$, then $p$ divides $a$ or $p$ divides $b$.

@proof Suppose $p$ does not divide $a$. Then $\gcd(p, a) = 1$, so $px + ay = 1$ for some $x, y$.
Multiply by $b$: $pbx + aby = b$. Now $p$ divides both terms on the left, so $p$ divides $b$.

@thm Unique factorisation: Every whole number greater than 1 is a product of primes in exactly one way, apart from the order.

That is not obvious. It fails in some other number systems: using numbers $a + b\sqrt{-5}$, we have $6 = 2 \times 3 = (1 + \sqrt{-5})(1 - \sqrt{-5})$, two truly different factorisations.

Remember this lesson when you reach polynomials. They too have division with remainder, a Euclidean algorithm and unique factorisation. There, **irreducible** polynomials play the part of primes.

@idea Subtracting multiples keeps common divisors. Running Euclid backwards writes the gcd as a combination of the two numbers.`,
practice: [() => { const g = rnd(2, 12), a = g * rnd(5, 20), b = g * rnd(5, 20); return {q: `What is $\\gcd(${a}, ${b})$?`, a: gcd(a, b), why: (() => { let x = Math.max(a, b), y = Math.min(a, b), t = []; while (y) { t.push(`${x} mod ${y} = ${x % y}`); [x, y] = [y, x % y]; } return t.join(', ') + `. The last non-zero remainder, or the smaller number if it divides at once, is ${x}.`; })()}; }],
quiz: [[R`$\gcd(a, b) = \gcd(b, r)$, where $r$ is…`, [R`the remainder of $a$ divided by $b$`, R`$a + b$`, R`$ab$`], 'That replacement is one step of Euclid’s algorithm.'],
[R`Can $6x + 9y = 5$ be solved in integers?`, ['No, the left side is always a multiple of 3', 'Yes, by Bézout', 'Only with fractions for one of them'], 'Combinations of 6 and 9 give exactly the multiples of their gcd.'],
['Euclid’s lemma fails for 6 because…', [R`6 divides $4 \times 9$ but neither 4 nor 9`, '6 is even', '6 is too small'], 'The lemma needs a prime.']]});
L({id: 'complex', title: 'Complex numbers are turns', goal: 'See i as a quarter turn. Multiplication becomes rotation, and the roots of 1 become a regular polygon.',
body: R`Multiplying by $-1$ flips the number line: a half turn. Is there a number that does *half* of that? Do it twice and you should get $-1$, so call it $i$ with $i^2 = -1$. It must be a **quarter turn**, which leads off the line and into the plane.

@def Complex number: $z = a + bi$ with $a, b$ real and $i^2 = -1$, drawn as the point $(a, b)$. Its **modulus** $|z| = \sqrt{a^2 + b^2}$ is its length and its **argument** is its angle. The **conjugate** $\bar{z} = a - bi$ is its mirror image in the real axis.

@lab cplane

@thm Multiplication turns and stretches: When you multiply complex numbers, their lengths multiply and their angles add.

## Euler’s formula

@thm Euler’s formula: $e^{i\theta} = \cos\theta + i \sin\theta$. It is the point on the unit circle at angle $\theta$.

Why an exponential? Because exponentials turn addition into multiplication, $e^{a} e^{b} = e^{a+b}$, and that is just how angles behave: $e^{i\alpha} e^{i\beta} = e^{i(\alpha+\beta)}$. A half turn gives $e^{i\pi} = -1$.

@ex Find the angle-addition formulas without memorising them
Write $e^{i(\alpha + \beta)} = e^{i\alpha} e^{i\beta}$.
Expand the right side: $(\cos\alpha + i\sin\alpha)(\cos\beta + i\sin\beta)$.
Real part: $\cos(\alpha+\beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta$.
Imaginary part: $\sin(\alpha+\beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta$.

## Roots of unity

Which $z$ satisfy $z^n = 1$? The length must be 1, and $n$ times the angle must be a whole number of turns.

@def Roots of unity: The $n$ solutions of $z^n = 1$ are $\zeta^k = e^{2\pi i k/n}$ for $k = 0, \dots, n-1$. They are the corners of a regular $n$-gon.

Multiplying two of them adds their positions around a clock: $\zeta^a \zeta^b = \zeta^{a+b \text{ mod } n}$. So **the roots of unity are a clock**, drawn in the complex plane. This one picture runs through groups, Galois theory and Fourier.

@thm Fundamental theorem of algebra: Every polynomial of degree $n \ge 1$ has exactly $n$ complex roots, counted with multiplicity.

@idea Multiplying by $e^{i\theta}$ rotates by $\theta$. The $n$th roots of 1 form a regular polygon that behaves like an $n$-hour clock.`,
practice: [() => { const a = rnd(-4, 4), b = rnd(1, 4), c = rnd(1, 4), d = rnd(-4, 4); return {q: `What is the **real part** of $(${a} + ${b}i)(${c} ${d < 0 ? '-' : '+'} ${Math.abs(d)}i)$?`, a: a * c - b * d, why: `$${a} \\cdot ${c} - (${b})(${d})$, because $i^2 = -1$.`}; }, () => { const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [8, 6, 10], [8, 15, 17]]); return {q: `What is $|${a} - ${b}i|$?`, a: c, why: `$\\sqrt{${a * a} + ${b * b}} = ${c}$`}; }, () => { const n = rnd(5, 99); return {q: `$i^{${n}}$ is one of 1, i, -1, -i. Which?`, a: ['1', 'i', '-1', '-i'][n % 4], why: `Powers of $i$ repeat every 4, and ${n} leaves remainder ${n % 4}.`}; }],
quiz: [[R`Multiplying by $i$ does what to the plane?`, ['Rotates it by 90° anticlockwise', 'Reflects it', 'Stretches it'], R`$i$ has length 1 and angle 90°.`],
[R`The sum of all $n$th roots of 1, for $n \ge 2$, is…`, ['0', '1', R`$n$`, R`$-1$`], 'They are evenly spread around the circle, so they balance. Fourier analysis rests on this fact.'],
[R`$z \bar{z}$ equals…`, [R`$|z|^2$`, R`$z^2$`, '1', '0'], R`$(a+bi)(a-bi) = a^2 + b^2$.`],
[R`Which number is a primitive 4th root of 1 (its powers reach all four)?`, [R`$i$`, R`$-1$`, '1'], R`Powers of $i$: $i, -1, -i, 1$. Powers of $-1$ only give two values.`]]});
