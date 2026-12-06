# Established limits: proof reconstructions

These are short reconstructions of known results, not original discoveries. Formal checking and independent review have not been performed.

## INF-16: Halting problem

Assume a total algorithm H(P,x) returns true exactly when program P halts on input x. Construct a program D(P) that loops forever if H(P,P) is true, and halts otherwise. Evaluating D on its own encoding forces it to halt exactly when it does not halt. Contradiction. The argument assumes an effective program encoding with self-input and universal computation; it does not rule out deciding termination for restricted classes.

## INF-19: Squaring the circle

Normalize the circle radius to 1. Its area is pi, so an equal-area square must have side sqrt(pi). Straightedge-and-compass constructible real numbers over rational initial coordinates lie in towers of quadratic field extensions and are algebraic. If sqrt(pi) were algebraic then its square pi would be algebraic, contrary to Lindemann's transcendence theorem. Therefore no such construction exists in the classical model. Numerical approximation is not prohibited.

## INF-09: Perfect cuboid necessary condition

In an integer Pythagorean triple, both legs cannot be odd: their squared sum is 2 modulo 4, which is not a square residue. Hence a perfect cuboid has at most one odd edge. After dividing a hypothetical cuboid by the gcd of its edges, the diagonals remain integers (a rational number whose square is an integer is an integer). A primitive perfect cuboid therefore has exactly one odd edge and two even edges. Each even edge paired with the odd edge is divisible by 4: if the even leg were 2 modulo 4, the squared sum would be 5 or 13 modulo 16, neither a square residue. This eliminates search candidates; it is not a contradiction or solution.

## INF-03: Collatz finite-path reduction

Let T(n) be the standard positive-integer Collatz map. If every n>1 has some finite iterate T^j(n)<n, then every positive integer reaches 1 by strong induction. Conversely, if every n reaches 1, the descent property holds. Thus proving universal finite descent is equivalent to the original conjecture, not a weaker finished proof. Finite computation cannot certify this property universally.

## References

- Alan Turing, On Computable Numbers, with an Application to the Entscheidungsproblem (1936).
- Ferdinand von Lindemann, Über die Zahl pi (1882).
- Standard field-theoretic characterization of classical constructibility.

