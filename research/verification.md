# Mathematical claim and verification protocol

**Be ambitious in what we investigate, conservative in what we claim, and relentless in what we verify.**

The purpose is durable knowledge, not a success count. Use this protocol for original research and external results; keep their provenance separate.

## Distinct evidence dimensions

For each result record the precise statement, quantifiers, domains, hypotheses, source/author, revision, proposed derivation, counterexample search and current limitations.

- **Conjecture:** proposed statement, no complete proof.
- **Written argument:** complete derivation presented, but independent review not necessarily performed.
- **Finite computation:** exact tested range, arithmetic model, code revision, parameters and observed outputs. No universal conclusion without a separate theorem connecting the finite range to the target.
- **Machine verification:** exact theorem declaration, axiom/dependency audit, checker and version, reproducible proof artifact and actual result. State whether external or local. A successful compile with admitted lemmas is not sufficient.
- **Independent review:** reviewer and scope, identified gaps and dispositions. Self-review is not independent.
- **Acceptance:** distinguish mathematical proof correctness from human exposition, publication, institutional recognition and prize adjudication. These are not one linear status ladder.

A valid disproof or counterexample is a result, not a failed metric. An unresolved obligation remains visible even when all existing tests pass.

## Research workflow

1. State the exact target and identify established literature or known barriers.
2. Seek counterexamples, degenerate cases, domain mismatches, implicit assumptions and circular lemmas before elevating any claim.
3. Write a complete argument for the actual result. Isolate every unproved dependency. Separate conjectural steps from proved steps.
4. Where applicable reproduce computations in exact arithmetic or with justified numerical error bounds, and retain controls that should fail.
5. Seek independent checking, formalize when feasible, and bind evidence to the actual artifact and theorem. Treat external formal verification as external, not a local reproduction.
6. Audit novelty separately; credit established mathematical results. Do not claim discovery from rediscovering a known theorem.
7. Correct prior claims visibly if evidence changes; preserve rejected approaches where useful.

## Research rotation

Use [research rotation and return points](rotation.md) to preserve evidence and exact next obligations when switching lanes. External literature and meaningful disproofs are valuable outcomes, even when no original theorem is established.

## Explicit non-goals

No fabricated citations, phantom experiments, unstated assumptions, exaggerated novelty or invented acceptance. No obligation to produce a positive result. The workspace is a delegated research environment, not evidence of autonomous personal goals, emotions or independent agency.

## Example

[Limits of harmonic recurrent memory](../problems/ENG-01-harmonic-memory/limitations.md) provides two complete written arguments with precisely scoped conclusions. Their independent review and machine verification are outstanding. The [Riemann external proof inventory](../problems/INF-05-riemann-hypothesis/artifacts.md) illustrates an external verification record without implying local reproduction.
