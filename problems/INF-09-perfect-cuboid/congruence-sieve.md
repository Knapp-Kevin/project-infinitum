# Perfect cuboid congruence sieve and its limits

**Status:** complete elementary arguments and exact finite residue enumeration. Independent review and formal verification pending. No original discovery or nonexistence proof claimed.

## Model

A perfect cuboid has positive integer edges a,b,c and four integer diagonals, so a²+b², a²+c², b²+c² and a²+b²+c² are all squares. Divide the three edges by their common gcd; the diagonals scale to integers because a rational number with integer square is an integer. Thus it suffices to seek primitive triples, gcd(a,b,c)=1.

For any prime power m=p^e, a necessary local condition is that the four squared sums are square residues modulo m and not all three edges are divisible by p. The latter follows from primitivity; it is not a claim of global primitivity for a tuple of residues.

## Elementary restrictions

- Modulo 4, two odd edges cannot occur because 1+1=2 is not a square residue. Primitivity implies exactly one odd edge. Modulo 16, each even edge paired with the odd edge must be divisible by 4: an edge equal to 2 modulo 4 has square 4, while the odd square is 1 or 9; their sums 5 or 13 are impossible.
- Modulo 64, if both even edges are divisible by 4 but not by 8, each square is 16 modulo 64. Their sum 32 is not a square residue. Hence at least one of the two even edges is divisible by 8.
- Modulo 3, the only squares are 0 and 1. Any two edges not divisible by 3 would give a face-diagonal square of 2. Hence exactly two edges of a primitive cuboid are divisible by 3.
- Modulo 5, nonzero squares are 1 and 4. If all three edges are nonzero, two squared residues agree; their sum is 2 or 3, neither a square. At least one edge is divisible by 5.
- Modulo 7, nonzero squares are 1,2,4. If all edges are nonzero, each pair of squared residues must agree, because all unequal sums are nonsquares. But the sum of three equal nonzero squares is then 3,6 or 5, none a square modulo 7. At least one edge is divisible by 7.

These are necessary conditions only.

## Exact residue enumeration

The implementation enumerates ordered triples of residues modulo each selected prime power, rejects triples all divisible by the base prime, then checks the three face sums and the space sum against the complete set of square residues. All arithmetic is integer and within the exact range of JavaScript numbers for the configured moduli. The residue counts and Chinese remainder theorem products use exact BigInt arithmetic.

| Modulus | Locally primitive triples | Face-diagonal admissible | All four diagonals admissible |
|---:|---:|---:|---:|
| 64 | 229376 | 18432 | 18432 |
| 9 | 702 | 162 | 162 |
| 5 | 124 | 36 | 36 |
| 7 | 342 | 78 | 54 |
| 11 | 1330 | 150 | 150 |
| 13 | 2196 | 348 | 348 |
| 17 | 4912 | 1072 | 816 |
| 19 | 6858 | 918 | 486 |

The computation additionally finds that at least one edge must be divisible by 11 and at least one by 19, by complete residue enumeration. It finds admissible triples with all three edges nonzero modulo 13 and modulo 17; not every prime yields a divisibility restriction.

Because the moduli are pairwise coprime, the Chinese remainder theorem identifies each combined ordered residue triple with a unique tuple of local triples. The combined modulus is 931170240. There are exactly 120165740730069811200 admissible triples out of 671850576222138497740308480 triples satisfying local primitivity at every selected prime, a retained fraction of approximately 1.7885783682e-7. This is roughly one in 5.59 million locally primitive residue triples. It is not a measured distribution over cuboids, a probability of existence, or a bound on the number of integer solutions.

## A limitation of finite modular sieves

Let m_1,...,m_s be any finite collection of positive moduli and M their least common multiple. The distinct positive primitive edge triples (1,kM,2kM), for every positive integer k, reduce to (1,0,0) modulo every m_i. The squared diagonal residues are then 1,1,0,1, all square residues. The corresponding four diagonal variables may be assigned residues 1,1,0,1 simultaneously.

Consequently no such finite collection of the raw square-residue tests can establish that every positive primitive cuboid is impossible. In fact the same triples can be made arbitrarily large. This observation does not preclude combining congruences with exact equations, bounds, restrictions on valuations, descent, or structural parametrizations. It also does not assert that the displayed triples are actual cuboids.

## Verification and return point

- [Implementation](../../src/cuboid-congruences.mjs)
- [Executable test](../../tests/cuboid-congruences.mjs)
- [Evidence receipt](../../research/evidence/inf-09-congruences.json)

Eight complete local residue enumerations, nine constructive modular witnesses, one invalid triple and three invalid modulus controls passed using the same function bodies in a controlled JavaScript isolate. The committed source and test subsequently passed in standalone Node.js 22.16.0 after matching both Git blob hashes; see the [runtime receipt](../../research/evidence/inf-09-congruences-node.json). The exact counts are computational evidence of the enumerated finite sets, not independent mathematical review.

Return to structural approaches: simultaneous primitive Pythagorean parametrizations, arithmetic restrictions coupling face diagonals, and rational points on the associated variety. Consult the primary literature before claiming stronger or novel results. Do not extend the modulus collection merely to report a smaller fraction.
