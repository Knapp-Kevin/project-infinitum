# Symbolic Collatz descent certificates

**Status:** written elementary derivation and exact integer experiment; independent mathematical review and formal verification pending. This is a reconstruction of a standard residue-class approach, not a novelty claim.

## Shortcut map

Use S(n)=n/2 when n is even and S(n)=(3n+1)/2 when n is odd. An odd shortcut corresponds to two ordinary Collatz steps. Thus a finite shortcut descent below n is also a finite ordinary-map descent below n.

## Affine certificates

After j shortcut steps, each residue class r modulo 2^j has a fixed parity prefix and an affine iterate

    S^j(n) = (A n+C)/2^j,

where A is a power of 3 and C is a nonnegative integer. Initially A=1,C=0,j=0. Splitting the class into r and r+2^j modulo 2^(j+1) fixes the next parity: changing n by 2^(j+1) changes the current iterate by 2A, an even integer. If the next step is even, keep A,C and double the denominator. If odd, replace A,C by 3A,3C+2^j and double the denominator. This proves the invariant inductively.

For a class, let n0 be its least integer greater than 1. If A<2^j and A*n0+C<2^j*n0, then for all n>=n0 in that class,

    (2^j-A)n-C >= (2^j-A)n0-C > 0.

Every such n therefore has a finite descent. Stop splitting that class, record the certificate, and continue splitting the unresolved classes. This generates disjoint certified leaves and unresolved leaves. At maximum depth D each leaf at depth j covers exactly 2^(D-j) residues modulo 2^D. The proportions are natural densities of the certified union of residue classes, not counts of verified integers or claims that all members reach 1 without another global argument.

## Exact finite-step obstruction

For every J>=1 take n=2^J q-1, q>=1, with n>1. Direct induction gives

    S^j(n)=3^j 2^(J-j) q-1, 0<=j<=J.

For j<J this is odd, so the next shortcut is the odd branch. For every 1<=j<=J, it exceeds n because 3^j>2^j. Consequently no single fixed J guarantees a descent for every positive integer greater than 1. This does not imply a divergent orbit: J may depend on the starting value. It explains why increasing a bounded-depth residue sieve cannot by itself produce a universal finite-depth cover. It does not preclude induction with unbounded or adaptive stopping times, or other proof methods.

## Executed experiment

| Shortcut depth | Total residues | Certified residues | Unresolved residues |
|---:|---:|---:|---:|
| 4 | 16 | 13 | 3 |
| 8 | 256 | 237 | 19 |
| 12 | 4096 | 3870 | 226 |
| 16 | 65536 | 63422 | 2114 |

The depth-16 certified fraction is 63422/65536, approximately 96.7743%. All four levels retained the all-odd residue. At depth 8 the test independently checked disjointness and completeness of the finite partition and 58 representative affine witnesses by direct iteration. These checks support the implementation; the universal per-class conclusions rely on the algebra above. The remaining classes are not counterexamples.

- [Source](../../src/collatz-residues.mjs)
- [Executable test](../../tests/collatz-residues.mjs)
- [Observed evidence](../../research/evidence/inf-03-residues.json)

Run from the repository root: `node tests/collatz-residues.mjs`. The same function bodies ran in a controlled JavaScript isolate using BigInt. The committed source and test subsequently passed in standalone Node.js 22.16.0 after matching both Git blob hashes; see the [runtime receipt](../../research/evidence/inf-03-residues-node.json). Independent mathematical review remains outstanding.

## Return point

Study how to combine certified descent classes with inverse-orbit structure or arithmetic constraints on exceptional paths. Do not spend resources merely increasing depth to obtain a larger percentage. Compare this simple implementation with Angeltveit's 2026 algorithm and the established Terras/Everett stopping-time literature first. No universal proof claimed.
