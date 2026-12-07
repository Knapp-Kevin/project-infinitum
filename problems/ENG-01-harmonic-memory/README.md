# ENG-01 — Harmonic recurrent memory

**Status:** Engineering investigation. Baseline classification; not a current exhaustive literature review.

## Statement

Approximate reciprocal-distance weighting with a finite exponential-state bank and a uniform error bound over a prescribed horizon.

## Prerequisites and references

Laplace transforms, numerical quadrature, recurrence, error analysis.

[Beylkin and Monzón (2005)](https://doi.org/10.1016/j.acha.2005.01.003); [local derivation](../../research/harmonic-memory.md).

## Research and candidate solutions

Initial reference intake only. A dated search for the latest publications, candidate proofs and independent evaluations is pending. Historical references above are starting points, not an assertion of recency or completeness.

## INFINITUM research

[Recurrence roundoff, including gradual underflow](roundoff.md): conditional absolute error bounds for stored binary64 parameters and accepted updates, with 988 exact dyadic checks in Node. At a million steps and 268 nodes the normal-mass roundoff scale is approximately 8.883e-10 times the input bound. Stored-parameter approximation, outward evaluation and independent review remain outstanding; this is not yet an end-to-end certificate.

[Transactional reliability and sharp normalization bound](reliability.md): reproduced and corrected finite-input overflow corruption; rejected updates preserve state and accepted-sample count. Original numerical regression, new rollback controls and 32,768 exact rational bound checks passed in Node. The sharp universal real-arithmetic mean-error bound is approximately half the earlier bound at the baseline tolerance. Independent review and recurrence roundoff certification remain outstanding.

[Tighter approximate dimension bounds](tighter-bounds.md): exact BigInt rank certificates and a reproduction of logarithmic trapezoidal quadrature narrow the one-million-position, 0.1% tolerance interval to 11–38 states. The optimum, independent review and numerical roundoff certification remain open.

[Approximate dimension bounds](approximate-dimension.md): written arguments establish logarithmic state growth in horizon at fixed relative tolerance below 1/5. A higher-order Gaussian panel experiment uses 180 terms at one million ages with a tighter error ceiling than the original 268-term midpoint baseline. Exact constants, independent review and roundoff certification remain outstanding.

[Optimal exact finite-horizon realization](finite-horizon.md): a written proof gives the sharp minimum dimension ceil(N/2) for matching the first N scalar harmonic impulse coefficients with a real linear time-invariant state system and no separate direct feedthrough. Gauss quadrature attains the lower bound. [Exact arithmetic checks](../../research/evidence/eng-01-prefix.json) cover orders 1–16; independent review and formal verification remain outstanding.

[Fundamental limits of harmonic recurrent memory](limitations.md) establishes two written impossibility arguments: a finite stable exponential mixture cannot maintain uniformly bounded relative error below 1 for all ages, and no finite-dimensional linear time-invariant system realizes the exact harmonic kernel. Independent and formal review remain outstanding.

[Implementation](../../src/harmonic-memory.mjs); [test](../../tests/harmonic-memory.mjs); [receipt](../../research/evidence/eng-01.json). Extend to vectors and compare against baselines. No LLM task accuracy established.

Add dated evidence, candidate proof artifacts and rejected approaches in this dossier; keep shared implementation and receipts linked rather than duplicated.
