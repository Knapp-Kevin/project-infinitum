# INF-03 — Collatz conjecture

**Status:** Open. Baseline classification; not a current exhaustive literature review.

## Statement

For positive integers iterate T(n)=n/2 if even and 3n+1 otherwise. Does every start reach 1?

## Prerequisites and references

Integer arithmetic, congruences, stopping times, strong induction.

Tao, [Almost all orbits attain almost bounded values](https://arxiv.org/abs/1909.03562), 2019. Almost-all results are not universal termination.

## Research and candidate solutions

[Literature refresh (2026-12-07)](research.md): Tao's density result, Bařina's published finite verification below 2^71, Angeltveit's 2026 algorithm preprint and the external formalization initiative. Targeted intake; full proof audits pending.

## INFINITUM research

[Symbolic residue descent](residue-descent.md): exact affine certificates cover 63422 of 65536 residue classes at depth 16; an explicit all-odd family obstructs universal fixed-depth descent. This proves descent in the certified classes, not universal convergence.

[Finite survey](../../research/exact-arithmetic.md#inf-03-collatz); [source](../../src/integer-surveys.mjs); [receipt](../../research/evidence/integer-surveys.json). Derive symbolic descent classes.

No new open-problem solution claimed. Add dated evidence, candidate proof artifacts and rejected approaches in this dossier; keep shared implementation and receipts linked rather than duplicated.
