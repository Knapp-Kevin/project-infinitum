# INF-17 — Hilbert's tenth problem

**Status:** Proven undecidable. Baseline classification; not a current exhaustive literature review.

## Statement

No universal algorithm decides whether an arbitrary multivariate polynomial with integer coefficients has an integer zero.

## Prerequisites and references

Diophantine equations, recursively enumerable sets, computability reductions.

Davis–Putnam–Robinson–Matiyasevich theorem; Matiyasevich (1970), Enumerable sets are Diophantine.

## Research and candidate solutions

[Rational variant literature intake (2026-12-07)](rational-variant.md) distinguishes the established integer theorem from recent external manuscripts claiming rational undecidability. [DPRM formalization](https://lmcs.episciences.org/9153), 2022, is an external proof artifact; no local Coq compilation.

## INFINITUM research

[Computation-to-polynomial reference](../../reference/computation-and-diophantine.md) gives the conditional reductions, an explicit bounded interpolation construction and 375 finite execution instances checked in Node. This is not a proof of the full DPRM theorem.

Add dated evidence, candidate proof artifacts and rejected approaches in this dossier; keep shared implementation and receipts linked rather than duplicated.
