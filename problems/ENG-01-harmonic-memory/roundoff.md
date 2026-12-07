# Recurrence roundoff, including gradual underflow

**Status:** written conditional bound and exact dyadic runtime checks. Independent review and formal verification pending. Applies to the scalar recurrence and fixed stored binary64 parameters, not the ideal quadrature construction or all platforms.

## Model

Take m stored nodes with exact real interpretations of their binary64 weights w_j>0 and decays 0<=r_j<=1. Interpret each accepted input as its exact binary64 value, with |x_i|<=B. Start all state and mass arrays at zero. Define the exact recurrence S_j(n)=r_j(S_j(n-1)+x_n), M_j(n)=r_j(M_j(n-1)+1). Write N=sum w_j S_j, D=sum w_j M_j, W=sum w_j. The exact normalized output is N/D where D>0; positivity implies |N|<=B D. A hat denotes the actually computed value.

Assume each elementary addition, multiplication and division is binary64 round-to-nearest with gradual underflow, with finite results and no fused or reassociated operations that change this evaluation order. The corrected implementation rejects nonfinite intermediates; this theorem concerns accepted updates only, ignoring rejected inputs as the implementation does. Define unit roundoff u=2^(-53) and half the smallest subnormal eta=2^(-1075), as exact real constants, not binary64 expressions. Each rounded finite result admits fl(y)=y(1+delta)+e with |delta|<=u and |e|<=eta: for normal exact magnitudes use the usual relative rounding model; in the subnormal range use the half-spacing absolute bound. The latter includes rounding to zero. See [Oracle Numerical Computation Guide, gradual underflow](https://docs.oracle.com/cd/E19422-01/819-3693/ncg_math.html) and [Cornell numerical analysis notes, 2026-02-02](https://www.cs.cornell.edu/courses/cs4220/2026sp/lec/2026-02-02.html), consulted 2026-12-07.

## Numerator and denominator

For a prefix of n accepted samples set L=2n+m+1 and require L u<=1/2. Expand the rounded recurrence and serial weighted summation as an expression in the exact inputs and all local additive rounding errors. Fix the actual operation-dependent delta and e values for this expansion; no stochastic assumptions are needed.

Each input coefficient equals its exact coefficient w_j r_j^(n-i+1) times a product of at most L factors (1+delta): two per recurrence step, one weighting multiplication, and at most m summation additions. A zero exact coefficient stays zero in this portion of the expansion. For any such product, (1-u)^L<=product<=(1+u)^L. Bernoulli's inequality gives the lower deviation <=Lu. The binomial expansion gives (1+u)^L<=1/(1-Lu), since binom(L,k)<=L^k. Thus each absolute relative deviation is <=Lu/(1-Lu)<=2Lu=g, and every product has magnitude <=2.

An additive error in a node's recurrence has propagation magnitude at most 2w_j into the aggregate: all exact decay factors have magnitude <=1 and at most L rounding factors remain. There are at most 2n additive error sites per node. The weighting and aggregation introduce at most 2m further additive sites, each propagated with magnitude at most 2. Consequently the total absolute contribution of the additive terms is at most C=2eta(2nW+2m) in each aggregate. The formula uses the exact real constant 2eta=2^(-1074); it is deliberately conservative even for exactly representable subnormal additions.

Taking absolute values of input terms and using the mass recurrence gives the two inequalities

    |Nhat-N| <= g B D + C
    |Dhat-D| <= g D + C.

These are forward absolute error bounds; they do not require the signed numerator to be nonzero or well-conditioned. They hold for cancellation and decay equal to one, and include gradual underflow. They need not be tight.

## Normalized output

Let A=(1-g)D-C. If A>0, Dhat>=A and

    |Nhat/Dhat-N/D| <= P/A,
    P=2g B D+(1+B)C.

This follows by subtracting the fractions, using |N|<=BD and the two aggregate bounds. Applying the same rounding model to the final division, the returned binary64 value Y satisfies

    |Y-N/D| <= (1+u) P/A + u B + eta.

If A<=0, the denominator estimate supplies no certificate for this ratio. Return to a sharper bound or rescale the weights; do not infer that the returned value is wrong or that the formula proves its accuracy. This analysis is not a runtime monitor implemented in createMemory.

For a fixed kernel the exact D is nondecreasing over accepted steps and D>=D_1=sum w_j r_j>0. A computable uniform bound for every n<=H may substitute n=H into L and C and D_1 for D in the ratio P/A after dividing numerator and denominator by D: the ratio increases with g and C/D. Exact or outward-rounded parameter arithmetic is required for a rigorous numerical certificate. Evaluating this formula naively in binary64 is not an outward-rounded certificate. In the normal-mass regime, C/D is negligible and the dominant term scales as O(B(H+m)u). At H=1,000,000 and m=268, g=4.4414893980e-10 approximately; ignoring C/D solely to illustrate the scale gives about 8.883e-10 B for normalized recurrence roundoff, not a certified numerical ceiling for the ideal harmonic kernel.

## Separate approximation and construction errors

This theorem compares actual operations against exact recurrences using the already stored w_j,r_j. It does not certify Math.exp, rounded quadrature intervals, input conversion from external real data, or the difference between exp(-t_j) and stored r_j. To combine it with the [sharp normalization inequality](reliability.md), first establish a uniform relative error epsilon<1 for the exact kernel K_stored(k)=sum w_j r_j^k against 1/k. The triangle inequality then adds the exact-kernel perturbation bound to the recurrence bound. The existing analytic quadrature estimate concerns ideal parameters; substituting it directly for epsilon of the stored kernel would leave an unproved link. A future exact or outward interval parameter certificate is the next obligation.

## Actual runtime experiment

The [test](../../tests/harmonic-roundoff.mjs) decodes the binary64 bit patterns and uses exact BigInt dyadic arithmetic for reference states, aggregates, and all inequality comparisons. Division is checked by cross multiplication. Node.js 22.16.0 executed the test against the exact committed recurrence blob; the test blob matches the committed version. Across five cases there were 330 successful updates, 660 aggregate inequality checks, 328 usable normalized bounds checked, and two deliberately inconclusive normalized bounds for a minimum-subnormal weight. All 988 executed inequalities held. Cases exercise baseline 268-node parameters, alternating signs, cancellation, widely separated scales, decay 1 and near 1, and underflow. A negative control demonstrates that rounding half the minimum subnormal to zero violates a relative-only model.

The [runtime receipt](../../research/evidence/eng-01-roundoff.json) records the exact source identity and results. Finite experiments do not prove the general bound, and this is not independent mathematical review or proof assistant verification.

Return to stored-parameter certification: bound the approximation with exact or interval evaluation of the rounded nodes and decays; then combine the two error terms. A tight uniform lower bound for the stored mass and outward evaluation of the above expression are required before reporting an end-to-end numerical guarantee.
