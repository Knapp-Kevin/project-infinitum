# Harmonic kernel approximation

Research note ENG-01. Classical midpoint quadrature and exponential-sum approximation, not a novelty claim. Real-arithmetic argument; independent review and formal checking remain outstanding.

## Construction

For k >= 1, 1/k = integral from 0 to infinity of exp(-kt) dt.

Choose 0 < a0 < A, delta > 0, and intervals [a_j,a_(j+1)] with ratio 1+delta (the last interval may be shorter). Let h_j be each width and t_j its midpoint. Define K(k)=sum_j h_j exp(-kt_j).

## Uniform relative error bound

For 1 <= k <= N, the omitted lower tail after multiplying by k is 1-exp(-k a0) <= N a0. The upper tail is exp(-k A) <= exp(-A).

The midpoint error on interval [a,b] is at most (b-a)^3 k^2 exp(-ka)/24 by the second-derivative bound. Multiplying by k and using h <= delta a gives a total relative quadrature error at most delta^2/24 times sum of h k^3 a^2 exp(-ka).

For every t in [a,b], a <= t and a >= t/(1+delta), so a^2 exp(-ka) <= t^2 exp(-kt/(1+delta)). Replace the sum by the integral of this upper bound over [0,infinity). The integral of k^3 t^2 exp(-kt/(1+delta)) is 2(1+delta)^3 by substitution and integration by parts.

Therefore

    |k K(k)-1| <= N a0 + exp(-A) + delta^2 (1+delta)^3/12.

This holds over the entire real interval [1,N] under exact arithmetic; finite floating-point tests are not a proof of a roundoff bound.

## Recurrent form

Let r_j=exp(-t_j). Initialize s_j=0. On scalar input x_n update s_j <- r_j(s_j+x_n). Then s_j=sum_{i=1}^n r_j^(n-i+1) x_i, by induction, so sum_j h_j s_j approximates sum_i x_i/(n-i+1). Track the same recurrence with input 1 to obtain a positive approximate normalizer. For vectors, maintain one state vector per node.

If |x_i| <= B and the kernel has uniform relative error eps < 1 through age N, normalized outputs differ by at most 2B eps/(1-eps), by bounding numerator and denominator errors separately. The [sharp normalized perturbation bound and reliability repair](../problems/ENG-01-harmonic-memory/reliability.md) improves the real-arithmetic bound to 2B eps/(1+sqrt(1-eps^2)), with sharpness over arbitrary positive base weights. This is a bound on weighted aggregation, not semantic recall. The cost is O(m) scalar work and storage per step (O(md) for vector dimension d). For a prescribed horizon m is fixed, but it grows with horizon/accuracy demands. No unlimited context claim.

## Euler irrationality

A sufficient criterion is a sequence of integers A_n,B_n for which 0 < |A_n gamma-B_n| tends to zero. If gamma=p/q, q(A_n gamma-B_n) is a nonzero integer of magnitude eventually less than one, contradiction. Constructing such a sequence with proved nonvanishing is the unresolved step; this conditional lemma alone does not solve irrationality.

Prior art: [Beylkin and Monzón (2005)](https://doi.org/10.1016/j.acha.2005.01.003).
