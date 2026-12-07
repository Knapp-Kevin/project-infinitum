# Tightening finite-horizon harmonic state bounds

**Status:** written arguments, exact integer rank certificates and sampled binary64 experiments. Independent proof review, novelty survey, formal checking and floating-point roundoff certification remain outstanding.

We use the definition of d(N,eps) from [approximate dimension](approximate-dimension.md): scalar real LTI system, zero initial state, no separate feedthrough, |k g(k)-1|<=eps for all integer k=1,...,N. The results here narrow the feasible interval without claiming the optimum.

## Lower bound via componentwise perturbation

Choose distinct positive odd integer roots u_i and set a_i=u_i², b_i=(a_i-1)/2. Require max a_i<=N. Define

    K_ij = 2 u_i u_j/(a_i+a_j),
    M_ij = u_i u_j g(b_i+b_j+1).

Then M factors through the state dimension (as in the geometric Hankel proof) and |M-K|<=eps K entrywise.

K is a positively diagonally scaled symmetric Cauchy matrix. Write C_ij=1/(a_i+a_j), D_ii=sqrt(2) u_i, so K=D C D. The standard Cauchy inverse formula gives

    (C^-1)_ij = q_i q_j/(a_i+a_j),
    q_i = product_l(a_i+a_l)/product_(l!=i)(a_i-a_l).

For completeness this formula follows by constructing the rational function R_i(z)=q_i product_(l!=i)(z-a_l)/product_l(z+a_l): it takes values delta_ij at z=a_j and has simple poles at -a_j. Its partial fraction residues are q_i q_j/(a_i+a_j). Evaluation at all a_j therefore gives the inverse.

With P_i=product_(l!=i)(a_i+a_l)/|a_i-a_l|, diagonal rescaling yields

    |(K^-1)_ij| = P_i P_j K_ij.

Let E=M-K. The induced infinity norm obeys

    ||K^-1 E||_infty <= eps || |K^-1| K ||_infty
      = eps max_i sum_j P_i P_j K_ij sum_l K_jl.

If this upper bound is strictly below 1, I+K^-1 E is nonsingular (Neumann series or maximum-norm contradiction). Thus M is nonsingular and d>=m, the number of selected roots. This certificate applies to arbitrary real LTI matrices under the stated model; positivity or stability of the approximant is not required.

### Exact certificate implementation

All K entries and P factors are positive rationals because roots are integers. Use scale S=10^24 and round each scaled K entry and P factor upward by integer ceiling division. Sum the upper bounds for K row sums. Each scaled product P_i P_j K_ij row_j has four factors, so divide by S³ with upward rounding to retain an upper bound at scale S. Sum these positive integers and take their maximum U. For eps=1/q the exact acceptance criterion is U<S q.

Root sets were selected by a floating-point exploratory search, then certified using only BigInt arithmetic. Selection need not be optimal; correctness of the certificate does not depend on the search. The receipt includes all roots and outward integer ceilings of the final unscaled bounds. For example, the 11-root bound is below 962, and 962/1000<1. Rejected weak margins are not impossibility certificates for a specific system.

## Upper bound via logarithmic trapezoidal quadrature

This is a reproduction of the established exponential-sum approach associated with Beylkin and Monzón, not a newly invented approximation technique.

Substitute t=exp(x) in 1/k=integral_0^infinity exp(-kt) dt. Define F_k(x)=exp(x) exp(-k exp(x)), so integral over R of F_k is 1/k. The infinite trapezoidal rule with step h>0 is

    T_h(k) = h sum_(j in Z) exp(jh) exp(-k exp(jh)).

For Fourier transform convention Fhat_k(omega)=integral F_k(x) exp(-i omega x) dx, shift the contour by -i a for omega>0 and +i a for omega<0, with 0<a<pi/2. The entire integrand decays uniformly at both real ends of the strip; the vertical integrals vanish. On either shifted line the absolute integral of F_k is 1/(k cos a). Therefore

    k |Fhat_k(omega)| <= exp(-a |omega|)/cos a.

F_k is Schwartz on the real line (all derivatives decay at both ends), so Poisson summation gives T_h=sum_n Fhat_k(2pi n/h). Summing the geometric bounds for n!=0 gives

    |k T_h(k)-1| <= 2/(cos a * (exp(2pi a/h)-1)).

Set a=pi/3. Retain only integer indices L<=j<=H. The omitted negative tail satisfies

    k h sum_(j<L) exp(jh) exp(-k exp(jh))
       <= N h exp(Lh)/(exp(h)-1).

For the positive tail assume exp(Hh)>=1 and k>=1. The function k F_k(x) is decreasing for x>=Hh (derivative sign is 1-k exp(x)). The right-endpoint sum is bounded by the integral from Hh to infinity, giving exp(-k exp(Hh))<=exp(-exp(Hh)). Hence the finite construction has real-arithmetic relative error bound

    4/(exp(2pi²/(3h))-1)
      + N h exp(Lh)/(exp(h)-1)
      + exp(-exp(Hh)).

Each retained index supplies a positive exponential with t_j=exp(jh), weight h t_j and stable scalar recurrence decay exp(-t_j). The finite bound applies to every real age k in [1,N].

The implementation chooses h=(2pi²/3)/log(1+16/eps), L=floor(log(eps*(exp(h)-1)/(4Nh))/h), H=ceil(log(log(4/eps))/h). In exact arithmetic each of the three terms is <=eps/4; the implementation calculates an approximate bound with ordinary floating point and checks the requested tolerance. This slack is not a roundoff certificate. The upper-tail monotonicity condition follows from eps<1/5.

## Results at N=1,000,000

| Relative tolerance | Certified lower bound | Constructive upper bound | Earlier Gaussian panel count |
|---:|---:|---:|---:|
| 1e-3 | 11 | 38 | 180 |
| 1e-6 | 18 | 81 | 395 |
| 1e-9 | 24 | 141 | 679 |

The lower certificates actually cover indices through 998001, hence also the larger horizon. They do not prove the minimum is attained by any of the listed sizes. The constructive upper bounds refer to real-arithmetic parameters and proof, not guaranteed binary64 implementation accuracy.

Each trapezoidal configuration was sampled at 19,900 integer ages. The observed maximum relative errors were approximately 1.3286e-4, 2.1665e-7 and 2.3472e-10, respectively; the respective calculated analytical ceilings were approximately 3.7699e-4, 5.7219e-7 and 4.8503e-10. Six additional acceptance-boundary and invalid-input checks passed in the controlled JS isolate.

- [Implementation](../../src/harmonic-certificates.mjs)
- [Test](../../tests/harmonic-certificates.mjs)
- [Evidence including exact certificate inputs](../../research/evidence/eng-01-certificates.json)

No standalone Node run, recurrent roundoff certificate or downstream model benchmark is claimed. State counts refer to scalar impulse responses, excluding normalization and vector dimensions.

## References

- [Beylkin and Monzón (2010), Approximation by exponential sums revisited](https://www.sciencedirect.com/science/article/pii/S1063520309000906).
- [McLean, Exponential sum approximations for power kernels](https://arxiv.org/abs/1606.00123), describes trapezoidal construction and subsequent term reduction.
- [Cauchy determinant and inverse derivation, Tom Alberts](https://xanadu.math.utah.edu/~alberts/notes/cauchy-determinant-formula/c_det_formula/), with reference to Schechter's 1959 work.

Next research: optimize the certified sampling set, investigate stronger componentwise rank perturbation methods, and compare against published reduced exponential sums. No claim of optimality or discovery priority.
