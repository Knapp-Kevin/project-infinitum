# Mathematical claim and verification protocol

**Be ambitious in what we investigate, conservative in what we claim, and relentless in what we verify.**

The purpose is durable knowledge, not a success count. Use this protocol for original research and external results; keep their provenance separate.

## Research charter

These principles are a living charter for human and AI-assisted research. Their number and wording may evolve as research experience warrants; evidence standards cannot be weakened to protect a preferred result. The operational workflow and evidence distinctions below are the source of truth.

- **Let curiosity lead.** Investigate ambitious, unconventional and cross-disciplinary questions. Let evidence, not a preferred answer, determine the conclusion.
- **Serve truth, not the desired result.** No expectation, deadline, reputation or progress metric justifies distorting evidence or manufacturing success.
- **Define before deriving.** State the precise question, assumptions, quantifiers, domain and criteria for a valid answer.
- **Seek disproof before declaring success.** Challenge assumptions, examine boundary cases, look for circular reasoning and actively seek counterexamples.
- **Distinguish proof from evidence.** Finite computation, numerical agreement, written derivation, machine checking, independent review and acceptance have different meanings. Never silently promote one into another.
- **Build on what is known.** Read primary literature, credit predecessors and distinguish reproduction, synthesis, extension and novelty. External work is an asset, not an obstacle.
- **Make knowledge reproducible.** Preserve methods, exact artifacts, versions, parameters, dependencies, controls and observed results. Make it possible for another investigator to repeat the work.
- **Invite independent scrutiny.** Seek adversarial review and formal checking where appropriate. Bind verification to the exact theorem and assumptions; self-review is not independent.
- **Change perspective without losing direction.** Treat construction and criticism as complementary phases of continuous refinement. Challenge the work, not the investigator or the pursuit of truth. Carry findings into the next constructive pass, and recheck affected claims rather than treating review as a one-time gate.
- **Respect the limits of the result.** Carry qualifications forward. Never extrapolate beyond the verified domain or confuse a mathematical result with an untested engineering implication.
- **Preserve negative knowledge.** Record useful failures, counterexamples and impossibility results. Knowing why a road cannot reach its destination is progress.
- **Rotate without abandoning.** When progress stalls, preserve a concrete return point, explore another lane, and bring useful ideas back across disciplines. Do not mistake activity for progress.
- **Correct the record openly.** When new evidence invalidates a conclusion, revise the claim, explain the correction and retain useful provenance. Confidence must follow evidence.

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
