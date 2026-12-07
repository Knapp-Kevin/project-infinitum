# INF-04 — Busy Beaver

**Status:** General functions uncomputable; individual finite values may be established. Baseline classification; not a current exhaustive literature review.

## Statement

For an explicit finite Turing machine model, determine the maximal halting run length or output among machines with n states. Distinguish time and output variants.

## Prerequisites and references

Machine enumeration, halting, simulation, proof certificates.

Radó (1962), On Non-Computable Functions; [Busy Beaver Challenge](https://bbchallenge.org/).

## Research and candidate solutions

[Literature and formal artifacts (2026-12-07)](research.md): S(5)=47,176,870 and related values externally formally verified; S(6) work ongoing. Local proof compilation pending.

## INFINITUM research

[Finite-window nonhalting certificates](window-certificates.md): 4,522 small-machine closure sets verified; the 24-state reduction remains unresolved because all tested windows admit abstract halts. Soundness argument documented; formal review pending.

Cross-lane lead: the [odd perfect number research intake](../INF-14-odd-perfect-number/research.md) records an author-reported two-symbol, 24-state machine reduction. Audit the exact machine and theorem before interpreting any halting or Busy Beaver consequence.

[24-state odd-perfect-number reduction audit](odd-perfect-reduction.md): primary Lean theorem and machine convention inspected; two local tape representations agreed through 100,000 steps, including the specified startup configuration. No halt observed within budget, not a nonhalting proof. Local Lean compilation and axiom audit pending. The separate finite-window experiment exhaustively enumerates one- and two-state labeled machines; no exhaustive classification of the 24-state reduction or larger state spaces has been performed.

No new open-problem solution claimed. Add dated evidence, candidate proof artifacts and rejected approaches in this dossier; keep shared implementation and receipts linked rather than duplicated.
