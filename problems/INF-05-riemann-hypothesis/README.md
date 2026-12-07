# INF-05 — Riemann hypothesis

**Status (2026-12-07):** externally machine-verified proof; broader mathematical understanding and Clay evaluation pending. INFINITUM has not independently rebuilt or checked the proof.

## Statement

The Riemann zeta function is initially defined by ζ(s)=Σ n^(-s) for Re(s)>1 and has a meromorphic continuation. Every zero other than the negative even integers is conjectured to have real part 1/2. The accompanying generalized result concerns Dirichlet L-functions, not arbitrary L-functions.

## Prerequisites and references

Complex analysis, analytic continuation, Euler products, functional equations, prime distribution. [Official Clay problem](https://www.claymath.org/millennium/riemann-hypothesis/). [Maintained proof guide](https://github.com/leanprover-community/riemann-hypothesis/blob/main/GUIDE.md).

## Latest research and attempts

- 2026-11-20: Levent Alpöge, assisted by Claude, releases a large Lean proof of RH and Dirichlet GRH.
- 2026-11-21: Lean FRO and Mathlib Initiative certify the RH proof and statement.
- 2026-11-25: Luke Sernau and collaborators release a shorter proof in two editions.
- 2026-11-27: Baiying Liu posts a [written proof preprint](https://arxiv.org/abs/2611.38136); its claim is not an independent acceptance decision.
- 2026-12-01: [Research on recombination of earlier mathematics](https://arxiv.org/abs/2612.00887).
- 2026-12-04: [Clay update](https://www.claymath.org/news/millennium-prize-problems-update/) recognizes the formal milestone while maintaining its evaluation process.

## Proof artifacts and verification

See [proof artifact inventory](artifacts.md) for original source, condensed proof, maintained edition, independent checks and reproducibility boundaries.

## INFINITUM research

Study theorem dependencies and the correspondence between Lean declarations and conventional exposition. No new proof or local verification is claimed. Record proposed lemmas, rejected arguments and independently checked results here as they arise.
