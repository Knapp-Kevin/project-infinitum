# Euler–Mascheroni irrationality: literature and proof routes

Search date: 2026-12-07. Targeted public searches of primary abstracts and publication records, not an exhaustive literature review or independent verification. No accepted resolution located in this search.

## Route A: Sondow's irrationality criterion

Jonathan Sondow, [Criteria for Irrationality of Euler's Constant](https://arxiv.org/abs/math/0209070), 2002 preprint / 2003 publication, adapts the Beukers integral approach to Apéry's theorem. The abstract states an eventual equivalence: gamma is rational if and only if, for all sufficiently large positive n, the fractional part of log S(n) equals d(2n) I(n), where d(n)=lcm(1,...,n), I(n) is a specified double integral and S(n) is a specified positive integer. These last two definitions must be taken from the paper before implementation.

The route turns irrationality into disproving eventual equality, not merely observing a small nonzero numerical difference. The paper reports finite numerical evidence and conditional denominator exclusions. To settle irrationality one needs a rigorous argument that equality fails for arbitrarily large n. A single fixed n cannot do that.

Related:
- Sondow and Zlobin, [A hypergeometric approach via linear forms involving logarithms](https://arxiv.org/abs/math/0211075), 2002: related constructions using rational-function series.
- Sondow, [Conditional measures for Euler's constant](https://arxiv.org/abs/math/0307308), 2003: conditional estimates; do not silently drop the conditions.

## Route B: rational approximations and recurrence discovery

[Algorithm-assisted discovery of an intrinsic order among mathematical constants](https://doi.org/10.1073/pnas.2321440121), PNAS 2024, studies computer-assisted identification of continued fractions and rational approximations. It explicitly treats gamma's irrationality as unresolved. This is a lead for exploring recurrence structures and proof-producing algorithms, not evidence that a newly discovered numerical identity is a proof.

For candidate integers A_n, B_n, the decisive target is a proven nonzero linear form A_n gamma-B_n with absolute value tending to zero. Approximation accuracy alone is insufficient: the error must be controlled after multiplication by the denominator, and nonvanishing must be proved without assuming irrationality.

## Local research and next step

Our [existing exact rational enclosure](../../research/exact-arithmetic.md) gives a small finite exclusion, not a literature record. Rather than increase its precision indefinitely, reconstruct Sondow's definitions, integral identity, and analytic error estimates from the original paper, then design a reproducible certificate for individual n. Record the exact residual universal obligation and look for a provable structural inequality. Compare with hypergeometric and continued-fraction routes before choosing which to advance.

No local proof of irrationality, novelty claim, or full external proof audit.
