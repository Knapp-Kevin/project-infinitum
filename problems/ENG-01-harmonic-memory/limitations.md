# Fundamental limits of harmonic recurrent memory

Status: complete written arguments, not independently reviewed or machine-checked. These are applications of standard exponential decay and linear-realization theory, not a claim of novelty.

## Proposition 1: finite stable exponential mixtures cannot maintain uniform relative accuracy on an infinite horizon

Let K(k)=sum_{j=1}^m w_j r_j^k for positive integer k, fixed finite m, finite real weights w_j, and real decay factors 0<=r_j<1. The target is h(k)=1/k.

Set R=max_j r_j<1 and W=sum_j |w_j|. Then |k K(k)|<=k W R^k. If R=0 the expression vanishes for every k>=1. Otherwise k R^k tends to zero, since exponential decay dominates polynomial growth. Consequently |k K(k)-1| tends to 1.

Thus no fixed mixture of this form can satisfy a uniform relative error bound strictly below 1 for all positive integer ages. In particular the finite-horizon guarantee of ENG-01 must not be extrapolated to arbitrary context lengths.

This argument does not exclude adaptive, time-varying or nonlinear state representations, non-exponential bases, different error metrics or finite-horizon guarantees.

## Proposition 2: no finite-dimensional linear time-invariant realization of the exact harmonic kernel

Let an input-output system have finite-dimensional real state x_t in R^d, with x_0=0, x_t=A x_(t-1)+B u_t and y_t=C x_t. Suppose its scalar impulse response is exactly h(k)=1/k for every k>=1, with h(1) the output on the first step of a unit impulse.

Then h(k)=C A^(k-1) B. For n=d+1 form the n-by-n Hankel matrix H with zero-based indices H_ij=h(i+j+1)=1/(i+j+1). Its factorization H=O R uses O with rows C A^i and R with columns A^j B; hence rank(H)<=d.

But for any nonzero vector v in R^n,

    v^T H v = integral_0^1 (sum_{i=0}^{n-1} v_i t^i)^2 dt > 0.

The polynomial is not identically zero and is nonzero on some open subinterval, so its squared integral is strictly positive. Thus H is positive definite and rank(H)=n=d+1, a contradiction.

Therefore no such finite-dimensional linear time-invariant state realization exists. A direct feedthrough term does not rescue the result: use the shifted Hankel matrix h(i+j+2), for which the integral has the positive weight t. The same full-rank proof applies and the feedthrough term disappears.

This rules out exact linear time-invariant harmonic aggregation, not all possible memory architectures. It is not an information-theoretic impossibility theorem for nonlinear or arbitrary-precision state systems. It also says nothing by itself about language-model recall or semantic accuracy.

## Research consequence

The useful objective is a finite-horizon approximation with a transparent budget for state dimension, numerical roundoff, approximation error and downstream task performance. Any proposed unlimited-horizon guarantee must state how it escapes these hypotheses.

## References

- [Existing construction and error bound](../../research/harmonic-memory.md).
- Standard Hankel-rank criterion for finite-dimensional linear system realization (Ho–Kalman).
- Standard Hilbert matrix integral representation and positive definiteness.

Local evidence consists of written arguments by the same research assistant, not an independent review or a formal proof-checker receipt. See the [finite-horizon dimension theorem](finite-horizon.md) for a matching lower and upper bound when only a finite impulse prefix must be exact. No external novelty or priority claim.
