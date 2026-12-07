# Harmonic memory: transactional reliability and sharp normalization bound

**Status:** executed targeted repair and written exact-arithmetic proof; independent review and formal verification pending. The normalization inequality is established prior art, not a novelty claim.

## Reproduced defect and repair

The original committed source passed the 19,900-age kernel survey and 256-step recurrence checks in Node.js 22.16.0, but two consecutive finite inputs equal to Number.MAX_VALUE caused infinite state and aggregate values. A subsequent zero input remained corrupted. The original input check only validated finiteness of each new sample.

The corrected implementation snapshots validated node parameters, computes all candidate states and masses in preallocated scratch arrays, checks every state and partial aggregate for finiteness, requires positive denominator and finite normalized output, and swaps both buffers only after all checks succeed. Rejected updates leave committed arrays and accepted-sample count unchanged. Nonfinite kernel error bounds and zero effective kernel mass are also rejected. The storage and work remain O(m) for m nodes; scratch buffers double the two recurrent arrays' storage, adding 16m bytes of Float64 storage (4,288 bytes at 268 nodes), excluding parameter copies and object overhead.

This conservative numerical contract can reject a finite input when an intermediate overflows even if a differently ordered exact calculation would be representable. Rejected samples do not advance time: callers requiring elapsed-time aging must handle that explicitly. The repair does not certify rounding error, underflow accuracy, arbitrary malformed external objects, or neural model performance. Custom kernels are accepted for recurrence experiments, but no approximation guarantee follows from passing parameter validation.

The original regression reproduced all recorded numerical results, and overflow recovery matched a separate memory instance which never received the failed input. The aggregate overflow test fails after an earlier scratch node is populated, so partial scratch mutation cannot affect the next successful update. See the [actual runtime receipt](../../research/evidence/eng-01-reliability.json) and [atomicity test](../../tests/harmonic-atomicity.mjs).

## A sharp universal normalized weight perturbation bound

Let positive weights w_i be perturbed to w_i r_i, with 0<l<=r_i<=u and |x_i|<=B. Normalize the original weights to p_i=w_i/sum(w). Write m=sum(p_i r_i), so the normalized perturbed weights are q_i=p_i r_i/m.

The difference of weighted means has absolute value at most B sum |q_i-p_i| = (B/m) E_p |r-m|. If l=u the means agree. Otherwise convexity of r -> |r-m| bounds it by its chord on [l,u]. Taking the expectation gives

    E_p |r-m| <= 2(u-m)(m-l)/(u-l).

Consequently the difference is at most

    2B/(u-l) * (u+l-m-ul/m)
    <= 2B/(u-l) * (u+l-2 sqrt(ul))
    = 2B * (sqrt(u)-sqrt(l))/(sqrt(u)+sqrt(l)).

The middle inequality uses m+ul/m>=2 sqrt(ul). Sharpness holds over arbitrary positive base weights: use two points with factors l,u and original probability at u equal to (sqrt(ul)-l)/(u-l), assigning x=-B at l and +B at u. Then m=sqrt(ul), the chord is exact and the mean difference attains the bound.

For relative kernel error epsilon in [0,1), take l=1-epsilon and u=1+epsilon. Rationalizing gives the sharper bound

    |mean_approx - mean_exact| <= 2 B epsilon/(1+sqrt(1-epsilon^2)).

The earlier valid bound 2B epsilon/(1-epsilon) is looser. At the midpoint quadrature error ceiling epsilon=0.0012153108790199953, the sharp universal expression is approximately 0.0012153113 B, versus approximately 0.00243358 B previously. The sharpness claim concerns arbitrary base weight distributions, not necessarily the fixed harmonic sequence. This is a real-arithmetic perturbation result, not a floating-point error certificate.

The literature connection is the sharp total-variation versus Hilbert projective metric inequality of Samuel N. Cohen and Eliana Fausti, [Hyperbolic contractivity and the Hilbert metric on probability measures](https://arxiv.org/abs/2309.02413) (2023 preprint; source abstract located 2026-12-07). Here the log likelihood ratio range is at most log(u/l); with total variation defined as half the L1 distance, the corresponding bound is tanh(log(u/l)/4). The above is a self-contained finite-weight specialization, not a claim of priority.

## Exact checks and return point

The [normalized-bound test](../../tests/harmonic-normalized-bound.mjs) enumerates 32,768 triples of positive integer weights, factors in [1,4] and values +/-1, comparing exact BigInt rational expressions against the sharp 2/3 bound. It found 54 equality cases, verified an explicit sharp witness and rejected a false 1/2 bound. These finite checks support the written argument but are not a general proof.

The follow-up [roundoff analysis](roundoff.md) derives conditional bounds for stored binary64 parameters, including cancellation and gradual underflow, and checks them against exact dyadic reference arithmetic. Next: certify the stored kernel's approximation to the ideal harmonic kernel and combine both errors using outward arithmetic. Independent review remains required.
