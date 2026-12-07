# Optimal exact finite-horizon harmonic realization

**Status:** complete written derivation; independent review and machine proof pending. Classical Gauss quadrature and Hankel-rank theory are the ingredients. No novelty claim.

## Theorem

For an integer N>=1, consider scalar, real, linear time-invariant systems with zero initial state, update x_t=A x_(t-1)+B u_t and output y_t=C x_t, with no separate direct feedthrough. Require the first N impulse coefficients to equal h(k)=1/k for k=1,...,N. The minimum state dimension is exactly ceil(N/2). The same optimum is attainable by a positive mixture of stable scalar recurrences.

### Lower bound

Set m=ceil(N/2). Then 2m-1<=N. The m-by-m Hankel matrix H_ij=1/(i+j+1), with indices starting at zero, contains only required impulse coefficients. For every nonzero real v,

    v^T H v = integral_0^1 (sum_i v_i t^i)^2 dt > 0.

Therefore H has rank m. Any d-dimensional realization factors H as O R, with rows of O given by C A^i and columns of R by A^j B. Its rank is at most d, so d>=m.

### Matching construction

The m-node Gauss–Legendre quadrature rule on [0,1] has distinct nodes r_j in (0,1) and positive weights w_j. It integrates all polynomials of degree at most 2m-1 exactly (see [NIST DLMF §3.5(v)](https://dlmf.nist.gov/3.5.v)). Consequently

    1/k = integral_0^1 t^(k-1) dt = sum_j w_j r_j^(k-1)

for every k=1,...,2m, including the requested prefix. Set A=diag(r_j), B=(1,...,1)^T, C=(w_1,...,w_m). This stable m-dimensional realization attains the lower bound.

### Exactness cannot extend one more coefficient

Let p(t)=product_j(t-r_j), a monic polynomial of degree m. Quadrature applied to p(t)^2 gives zero, whereas its integral is strictly positive. Since all lower-degree polynomials are integrated exactly, the difference comes solely from the monomial t^(2m), whose coefficient is one. Thus the quadrature underestimates h(2m+1) strictly. Independently, the (m+1)-square Hankel argument rules out any m-dimensional realization of the first 2m+1 coefficients.

### Worked example

For m=1, node r=1/2 and weight w=1 produce h(1)=1, h(2)=1/2, but predict h(3)=1/4 rather than 1/3.

For m=2, nodes r=(1±1/sqrt(3))/2 and weights 1/2 reproduce the first four coefficients exactly. They predict h(5)=7/36 instead of 1/5, an error of 1/180.

## Scope and implications

For N=1,000,000 the optimum is 500,000 scalar states for exact real-arithmetic prefix matching under the specified model. This does not describe numerical conditioning or actual memory bytes; it is a dimension theorem. ENG-01's 268 exponential terms instead approximate the same kernel, with the previously reported finite error. These counts concern impulse-response kernels, not language-model accuracy or recall. Normalizing the weighted output may require additional state.

The theorem excludes a separate direct-feedthrough term; that convention changes the finite-horizon lower bound. It does not address adaptive, nonlinear or time-varying systems. Neither exactness nor the quadrature node construction is a floating-point guarantee.

## Exact rational cross-check

[Source](../../src/harmonic-prefix.mjs), [test](../../tests/harmonic-prefix.mjs), [evidence](../../research/evidence/eng-01-prefix.json). The check uses rational moment recurrences from shifted Legendre polynomials, avoiding irrational node rounding. Finite checks support examples only; the universal argument is above.

The additional gap formula used in the experiment is 1/((2m+1) binom(2m,m)^2). To see why, the shifted Legendre polynomial L_m(t)=P_m(2t-1) has leading coefficient binom(2m,m), and its squared integral on [0,1] is 1/(2m+1), by the classical Legendre norm on [-1,1] and change of variables. The monic node polynomial is p=L_m/binom(2m,m). Therefore the gap equals the integral of p², giving the formula. See [DLMF Table 18.3.1](https://dlmf.nist.gov/18.3). The recurrence follows by multiplying L_m(r_j)=0 by w_j r_j^q and summing over nodes; its initial m moments are known exactly. The experiment checks orders 1 through 16, comprising 272 matched coefficients (including the supplied initial moments), 16 strict next gaps and one invalid-order control. It is not a formal proof or a numerical state-space implementation.

## Prior art

- [NIST DLMF §3.5(v), Gauss quadrature](https://dlmf.nist.gov/3.5.v).
- [Minimal state-space realization in linear system theory: an overview](https://doi.org/10.1016/S0377-0427%2800%2900341-1), 2001.
- [Previous infinite-horizon limits](limitations.md).
