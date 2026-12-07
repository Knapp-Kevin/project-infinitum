# Exact arithmetic and finite surveys

## INF-01: Euler–Mascheroni constant

The objective remains irrationality or rationality of gamma. This experiment proves only a finite denominator exclusion, with a written enclosure argument awaiting independent review.

Let n=2^p >= 2, H_n=sum(1/k, k=1..n), and f(x)=1/x. The definition gives

    H_n - log(n) - gamma
      = sum_{k=n}^infinity (integral_k^{k+1} f(x) dx - f(k+1)).

On each unit interval the trapezoid approximation exceeds the integral by E_k >= 0 because f is convex. The standard second derivative trapezoid error estimate gives E_k <= max(f'')/12 = 1/(6 k^3). Thus

    H_n - log(n) - gamma = 1/(2n) - sum E_k.

For n>=2, sum_{k=n}^infinity 1/k^3 <= 1/n^3 + integral_n^infinity x^-3 dx <= 1/n^2. Therefore

    H_n - log(n) - 1/(2n) <= gamma
      <= H_n - log(n) - 1/(2n) + 1/(6n^2).

To enclose log(n) exactly, use log(n)=p log(2) and the power series

    log(2)=2 sum_{j=0}^infinity 1/((2j+1) 3^(2j+1)).

After m terms let q=2m+1. The omitted tail is nonnegative and <= 9/(4q 3^q), by bounding its denominators below by q and summing a geometric series of ratio 1/9. All enclosure endpoints are rational, evaluated using BigInt.

For each candidate denominator d>0, the smallest possible numerator is ceil(d*lower). If it exceeds d*upper, no rational with denominator d lies in the interval. This is exact integer arithmetic, not a test of floating-point equality.

At n=1024 and m=32 the experiment excludes denominators 1 through 4862. The fraction 2807/4863 is inside the interval, not established equal to gamma. The enclosure and search do not resolve irrationality. Much stronger denominator bounds are known in the literature; this is an educational and reproducibility baseline, not a record.

- [Source](../src/euler-interval.mjs)
- [Test](../tests/euler-interval.mjs)
- [Evidence](evidence/inf-01.json)
- Background: [A new sequence convergent to Euler–Mascheroni constant](https://doi.org/10.1186/S13660-018-1670-6).

## INF-03: Collatz

Every start from 2 through 100000 was checked using BigInt until it first fell below its starting value. By strong induction, all starts in that finite range reach 1. A step cap produces an unresolved result, not a counterexample. Maximum observed first-descent length was 220 steps at 35655. No conclusion for starts beyond the tested range follows.

## INF-07 and INF-08: Goldbach and twin primes

An Eratosthenes sieve marks composites starting at each prime's square. For every even integer from 4 through 100000 the test locates a prime p <= n/2 with prime complement n-p. All 49999 cases passed. The same sieve counts 1224 twin pairs with both endpoints <= 100000; this establishes no infinitude claim.

## INF-09: Perfect cuboid

Exhaustively enumerate ordered edges 1<=a<=b<=c<=300, retaining triples whose three face diagonal squares are in an exact integer square set. Two primitive Euler bricks were found, neither with integer space diagonal. Restricting to ordered edges loses only permutations; the finite cutoff does not prove global nonexistence.

- [Survey source](../src/integer-surveys.mjs)
- [Survey test](../tests/integer-surveys.mjs)
- [Survey evidence](evidence/integer-surveys.json)

## Reproduce

From the repository root with a modern Node.js runtime:

```sh
node tests/euler-interval.mjs
node tests/integer-surveys.mjs
```

Observed evidence comes from execution of the same function bodies in a controlled JavaScript isolate. Standalone Node invocation, formal checking and independent review are outstanding. No new conjecture is claimed solved.
