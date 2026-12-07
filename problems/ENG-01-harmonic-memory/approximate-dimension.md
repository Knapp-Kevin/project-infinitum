# Approximate harmonic realization: logarithmic dimension bounds

**Status:** written mathematical arguments and sampled binary64 experiments; independent review, formal verification and roundoff certification pending. The approximation literature already studies exponential sums for reciprocal and power kernels. No originality or optimal-constant claim.

## Target and result

Let d(N,eps) be the smallest state dimension of a real scalar-input scalar-output linear time-invariant system with zero initial state, no separate direct feedthrough, and impulse response g(k) satisfying |k g(k)-1|<=eps for integer 1<=k<=N. For any fixed 0<eps<1/5, the arguments below give d(N,eps)=Theta(log N) as N tends to infinity (equivalently Theta(1+log N) for all N>=1). The upper construction is stable and positive. This asymptotic equivalence is in N for fixed eps; it does not settle the joint dependence on accuracy or the optimal constants.

## Lower bound: a geometrically sampled Hankel submatrix

Let m=1+floor(log_49 N), a_i=49^i, and b_i=(a_i-1)/2, for i=0,...,m-1. These b_i are nonnegative integers. Every index b_i+b_j+1=(a_i+a_j)/2 is at most N.

For g(k)=C A^(k-1) B, define M_ij=sqrt(a_i a_j) g(b_i+b_j+1). This matrix factors through the d-dimensional state: its row factors are sqrt(a_i) C A^b_i and column factors sqrt(a_j) A^b_j B. Thus rank(M)<=d.

The relative accuracy assumption gives M_ii>=1-eps. For i!=j,

    |M_ij| <= (1+eps) 2 sqrt(a_i a_j)/(a_i+a_j)
           <= 2(1+eps) 7^(-|i-j|).

Each row's off-diagonal absolute sum is at most

    4(1+eps) sum_{l>=1} 7^(-l) = (2/3)(1+eps).

Since eps<1/5, this is strictly less than 1-eps. Therefore M is strictly diagonally dominant and nonsingular: a hypothetical nonzero null vector, in a coordinate of maximum absolute magnitude, would contradict strict row dominance. Consequently

    d(N,eps) >= 1+floor(log_49 N).

This proof does not assume positive weights, diagonalizability, stability, or real poles. It applies to arbitrary real LTI state matrices under the stated model. For N=1,000,000 it gives only four states, so it is not a tight numerical lower bound. A separate feedthrough term would require a modified index selection; it is excluded here.

## Upper bound: geometric panels with Gauss–Legendre quadrature

Start from 1/k=integral_0^infinity exp(-kt) dt. Take a0=eps/(4N) and A=log(4/eps). Truncate to [a0,A]. Omitted lower and upper tails contribute at most eps/4 each to relative error.

Partition [a0,A] into panels [a,b] with b<= (1+delta)a, where delta=1/2 and h=b-a. On each panel apply the p-node Gauss–Legendre rule with positive weights and interior nodes. Its error is at most

    sup |f^(2p)| * h^(2p+1) / ((2p)! (2p+1) binom(2p,p)^2)

by the Gaussian quadrature remainder and the shifted monic Legendre polynomial norm (see [NIST DLMF §3.5(v)](https://dlmf.nist.gov/3.5.v) and [§18.3](https://dlmf.nist.gov/18.3)). For f(t)=exp(-kt) the derivative supremum on the panel is k^(2p) exp(-ka).

After multiplication by k and use of h<=delta a, the sum of relative panel errors is bounded by

    delta^(2p) / ((2p)! (2p+1) binom(2p,p)^2)
      * sum h k^(2p+1) a^(2p) exp(-ka).

For every t on that panel, a<=t and a>=t/(1+delta), so the summand is at most the integral of k^(2p+1) t^(2p) exp(-kt/(1+delta)) over the panel. Extending the integral to [0,infinity) and integrating by parts gives (2p)! (1+delta)^(2p+1).

The resulting bound is

    |k g(k)-1| <= eps/2 +
      (1+delta) [delta(1+delta)]^(2p) / ((2p+1) binom(2p,p)^2).

For delta=1/2 the second term tends to zero exponentially in p (even dropping the denominator yields 1.5*(3/4)^(2p)). Choose p so this term is <=eps/2. The number of panels is J=ceil(log(A/a0)/log(1+delta)). The resulting exponential sum contains pJ terms, each representing one stable scalar recurrence. For a panel node t and integration weight w, use A_j=exp(-t), B_j=exp(-t), C_j=w, giving impulse coefficient w exp(-kt). Thus

    d(N,eps) <= p ceil(log(4N log(4/eps)/eps)/log(3/2)).

This is O(log N) at fixed eps and yields the conservative joint upper order O(log(1/eps) [log N + log(1/eps) + log log(4/eps)]) for eps in (0,1/5). The construction controls all real k in [1,N], while the lower bound only needs integer coefficients. The exact finite-prefix theorem also supplies d<=ceil(N/2), so either construction may be chosen.

## Experiment

[Source](../../src/harmonic-panels.mjs), [test](../../tests/harmonic-panels.mjs), [receipt](../../research/evidence/eng-01-panels.json). In the controlled JS isolate the rule's polynomial moments were checked for orders 1 through 8 (72 checks); 19,900 ages were sampled for each of three configurations. Three invalid-input controls and four integer lower-bound threshold checks passed. No standalone Node run or roundoff proof.

At N=1,000,000:

| Requested relative tolerance | States | Exact-arithmetic error ceiling (rounded) | Observed maximum sampled error |
|---:|---:|---:|---:|
| 1e-3 | 180 | 5.954e-4 | 2.5152e-4 |
| 1e-6 | 395 | 6.210e-7 | 2.5017e-7 |
| 1e-9 | 679 | 6.513e-10 | 2.5002e-10 |

The original midpoint configuration used 268 kernel terms with bound approximately 1.2153e-3 and sampled error 8.5631e-4. The 180-term panel construction improves both the bound and term count over that specific baseline, not over the best possible midpoint or literature algorithm. State counts concern scalar unnormalized impulse responses; normalizers, vector dimensions, finite precision, training and semantic recall are separate costs.

## Prior art and next obligation

- [Beylkin and Monzón (2005), exponential sum approximations](https://doi.org/10.1016/j.acha.2005.01.003), establishes logarithmic term growth for fixed relative error on finite reciprocal intervals.
- [Beylkin and Monzón (2010), revisited](https://www.sciencedirect.com/science/article/pii/S1063520309000906), develops exponential-sum approximation through integral representations and Poisson summation.
- [Braess and Hackbusch (2005)](https://academic.oup.com/imajna/article-abstract/25/4/685/692796), studies approximation of 1/x on [1,infinity); its absolute-error objective is not interchangeable with the infinite-horizon relative-error objective.
- [Exact finite-horizon theorem](finite-horizon.md) and [infinite-horizon limitations](limitations.md).

The fixed-accuracy logarithmic scaling result follows from the above arguments; priority and novelty of the lower-bound approach have not been surveyed exhaustively. Next: tighten the lower bound in both horizon and tolerance, compare against competitive published algorithms, and establish numerical reliability when converting integration nodes to recurrent decay factors.
