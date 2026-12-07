# Project INFINITUM

![Project INFINITUM: infinite horizons, finite resources, verifiable results; shaded Möbius strip representing continuous refinement](assets/banner.svg)

[![Research status: experimental](assets/research-status.svg)](research/problems.md)

**A mathematical reference library and research program for the limits of knowledge, computation and machine intelligence.**

> Be ambitious in what we investigate, conservative in what we claim, and relentless in what we verify.

## Why

Some mathematical questions have resisted proof for centuries. Others have been shown to be impossible to solve under specific rules. Understanding the difference matters: a proof can reveal new tools for reasoning, and a proven limitation can prevent engineers from pursuing an impossible design.

INFINITUM explores these questions alongside a practical engineering challenge: how can intelligent systems process increasingly long sequences using finite computational resources?

## What

The project combines a reusable reference library, mathematical research, numerical experiments and reproducible engineering. Each problem has a dedicated dossier containing its statement, prerequisites, references, candidate solutions, evidence and research history. Its two connected research tracks are:

- **Mathematical foundations:** open conjectures, irrational constants, infinity, computability and established impossibility theorems.
- **Bounded-state intelligence:** mathematical models for recurrent memory that do not require revisiting every historical input.

Connections between these tracks are hypotheses to test, not assumptions. An irrationality proof, for example, would not automatically improve a neural network.

The banner depicts a three-dimensional projection of the [Möbius strip](reference/mobius-strip.md), a compact nonorientable surface that symbolizes continuous refinement through constructive work and adversarial review. Its construction, proofs, mesh experiment and reproducible banner generator are documented in the reference library.

## Contents

- [Quick start](#quick-start)
- [Research portfolio](#research-portfolio)
- [Mathematical subject index](reference/README.md)
- [Current engineering result](#current-engineering-result)
- [Repository guide](#repository-guide)
- [Research charter](#research-charter)
- [Evidence and proof standards](#evidence-and-proof-standards)
- [Research roadmap](#research-roadmap)
- [Limitations and contribution](#limitations-and-contribution)

## Quick start

### Explore the mathematics

Browse the [mathematical subject index](reference/README.md) by discipline, or start with the [problem register](research/problems.md) and follow the stable problem ID to its [dedicated dossier](problems/README.md). Each entry distinguishes an unresolved question, external proof announcement, established impossibility or engineering investigation. Then read the [harmonic memory derivation](research/harmonic-memory.md) or the [proof reconstructions](research/established-limits.md). A successful first reading should let you identify one precise theorem statement, its status, and the next missing proof obligation.

### Reproduce the engineering experiment

The reference implementation uses standard JavaScript modules and no external packages. Use a modern Node.js runtime (Node.js 22 is a proposed baseline, not a qualified platform guarantee) from the repository root.

```sh
node tests/harmonic-memory.mjs
```

The command evaluates a harmonic kernel approximation at 19,900 sampled ages through one million, compares a recurrent implementation with explicit weighted sums for a 256-step sequence, and exercises four invalid-input controls. It emits a JSON report or throws an error on a failed check.

Expected report fields include `sampledAges`, `nodes`, `maxRelativeError` and `exactArithmeticBound`. The [initial experiment receipt](research/evidence/eng-01.json) records controlled JavaScript results; the [reliability receipt](research/evidence/eng-01-reliability.json) reproduces them in Node.js 22.16.0 against exact committed blobs and qualifies the transactional overflow repair. Clean-checkout onboarding remains unverified.

### Explore exact arithmetic

```sh
node tests/euler-interval.mjs
node tests/integer-surveys.mjs
```

These experiments return a rational enclosure of Euler's constant and finite surveys of Collatz, Goldbach, twin primes and perfect cuboids. See the [mathematical derivations and observed boundaries](research/exact-arithmetic.md). Standalone Node execution remains unverified.

## Research portfolio

The [canonical register](research/problems.md) contains the full scope and dated external-status snapshot. This summary groups work by research question rather than by perceived difficulty.

| Track | Questions |
|---|---|
| Mathematical constants | Euler–Mascheroni irrationality; rationality of e + pi |
| Computation | P versus NP; Busy Beaver; halting; Hilbert's tenth problem |
| Infinity and logic | Continuum hypothesis; Gödel incompleteness |
| Arithmetic and geometry | Collatz; Goldbach; twin primes; perfect cuboid; odd perfect numbers |
| Algebraic limits | General quintic by radicals; squaring the circle |
| Millennium problems | Riemann, Navier–Stokes, Hodge, Birch–Swinnerton-Dyer, Yang–Mills, P versus NP, and the solved Poincaré conjecture |
| Neural sequence modeling | Harmonic recurrent memory |

External advances are credited to their authors. Start with the [Riemann hypothesis dossier](problems/INF-05-riemann-hypothesis/README.md) and its [working proof artifact inventory](problems/INF-05-riemann-hypothesis/artifacts.md), the [Navier–Stokes dossier](problems/INF-10-navier-stokes/README.md), or the [Poincaré dossier](problems/INF-21-poincare/README.md). These are linked upstream resources, not locally reproduced proofs. Other dossiers have baseline references and explicit literature-refresh gaps. The [Clay update of December 4, 2026](https://www.claymath.org/news/millennium-prize-problems-update/) acknowledges a formally verified Riemann proof announcement and the Navier–Stokes solution claim; its evaluation process remains ongoing. INFINITUM does not claim either discovery.

## Current engineering result

**ENG-01: Harmonic recurrent memory.** A harmonic weighting kernel assigns importance proportional to the reciprocal of historical distance. Approximating that kernel with a finite mixture of exponential decays allows the weighted aggregation to be updated recurrently.

The project includes a [derivation of the exact-arithmetic error ceiling](research/harmonic-memory.md), [reference implementation](src/harmonic-memory.mjs), [experiment](tests/harmonic-memory.mjs), and [observed evidence](research/evidence/eng-01.json).

| Property | Evidence boundary |
|---|---|
| Finite recurrent representation | Implemented scalar prototype |
| Error bound across a prescribed horizon | Written derivation; independent and machine review pending |
| Numerical kernel accuracy | Sampled experiment; see receipt |
| Normalized weighted aggregation | Controlled short-sequence experiment |
| Neural language-model accuracy, speed and recall | Not established |


A [finite-horizon dimension study](problems/ENG-01-harmonic-memory/approximate-dimension.md) gives matching logarithmic scaling in horizon at fixed relative accuracy under the stated linear system model, and a 180-term higher-order quadrature configuration for a one-million-position horizon. These are written derivations and sampled tests, not independent formal verification or model-performance results.

A [tighter dimension study](problems/ENG-01-harmonic-memory/tighter-bounds.md) narrows the one-million-position, 0.1% relative-tolerance interval to 11–38 states under the same real LTI model. The lower certificate uses exact integer arithmetic; the upper construction reproduces established logarithmic quadrature and has sampled numerical evidence, not a roundoff guarantee. Optimality and independent review remain outstanding.

A [reliability and normalization study](problems/ENG-01-harmonic-memory/reliability.md) repairs nonfinite recurrent-state corruption and gives a sharper real-arithmetic mean-error bound. Rejected updates preserve accepted-sample count; recurrence roundoff remains unqualified.

The underlying exponential-sum technique is established prior art, including [Beylkin and Monzón (2005)](https://doi.org/10.1016/j.acha.2005.01.003). The research opportunity is to evaluate useful architectures and guarantees, not claim ownership of the identity.

## Repository guide

| Location | Purpose |
|---|---|
| [research/problems.md](research/problems.md) | Canonical research index; links to every dedicated dossier |
| [problems/](problems/README.md) | Dedicated problem spaces, literature, attempts and proof artifacts |
| [reference/](reference/README.md) | Cross-disciplinary subject navigation and [machine-readable associations](reference/subjects.json) |
| [research/harmonic-memory.md](research/harmonic-memory.md) | Derivations, assumptions and error bounds |
| [research/exact-arithmetic.md](research/exact-arithmetic.md) | Exact rational enclosure and bounded integer surveys |
| [research/established-limits.md](research/established-limits.md) | Known impossibility proof reconstructions and necessary conditions |
| [research/evidence/eng-01.json](research/evidence/eng-01.json) | Reproducible experiment parameters and observed results |
| [src/harmonic-memory.mjs](src/harmonic-memory.mjs) | Scalar reference implementation |
| [tests/harmonic-memory.mjs](tests/harmonic-memory.mjs) | Experiment and negative controls |
| [src/euler-interval.mjs](src/euler-interval.mjs) and [tests/euler-interval.mjs](tests/euler-interval.mjs) | Exact rational arithmetic experiment |
| [src/integer-surveys.mjs](src/integer-surveys.mjs) and [tests/integer-surveys.mjs](tests/integer-surveys.mjs) | Finite integer investigations |
| [assets/](assets/) | Original project presentation graphics |

## Research charter

Our research motto is a practical commitment: pursue interesting questions freely, but let the quality of the evidence govern every claim. These principles apply to both human and AI-assisted investigations.

- Let curiosity lead.
- Serve truth, not the desired result.
- Define before deriving.
- Seek disproof before declaring success.
- Distinguish proof from evidence.
- Build on what is known.
- Make knowledge reproducible.
- Invite independent scrutiny.
- Change perspective without losing direction.
- Respect the limits of the result.
- Preserve negative knowledge.
- Rotate without abandoning.
- Correct the record openly.

The [complete research charter and verification protocol](research/verification.md#research-charter) explains each principle and how to apply it. It is a living document, not a fixed enumeration or a substitute for sound judgment.

## Evidence and proof standards

The [publication qualification gate](research/publication-qualification.md) records the readiness criteria and current blockers for every research lane. Publication remains on hold until an independently reviewed, reproducible candidate is qualified and explicitly authorized by the owner.

The [mathematical claim and verification protocol](research/verification.md) separates proof correctness, finite evidence, independent checking, novelty and acceptance. It also requires explicit treatment of counterexamples and rejected approaches.

Each result should identify the exact statement, hypotheses, method, evidence, limitations and next unresolved obligation.

- **Established external result:** attributed to its source.
- **Candidate derivation:** a complete written argument awaiting independent scrutiny.
- **Computational evidence:** reproducible finite tests; never a universal proof.
- **Machine-checked proof:** actual theorem and assumptions checked by a specified proof system, without unreviewed axioms or placeholders.
- **Accepted solution:** exact target theorem established and independently reviewed; no unresolved material proof gaps.

A numerical approximation cannot establish irrationality. Passing finite tests cannot establish a universal conjecture. A theorem proved under stronger assumptions does not automatically settle the original question. A claimed new discovery requires comparison with prior literature.

## Research roadmap

The [research rotation and return points](research/rotation.md) record where investigations stand, which approaches are worth revisiting and the next concrete proof obligations. Research may rotate between lanes when progress stalls; no open problem is declared solved merely because its investigation is parked.

1. Reconstruct and independently audit known mathematical limits.
2. Study the Euler–Mascheroni irrationality problem and isolate precise nonvanishing and convergence obligations.
3. Develop tractable subproblems for Collatz, perfect cuboids and other open conjectures.
4. Extend ENG-01 to vector states and compare numerical stability, memory cost and task performance against relevant baselines.
5. Formalize useful mathematical lemmas in a proof assistant, with explicit dependency and axiom audits.
6. Publish or submit findings only after appropriate review and owner authorization.

This is a research ordering, not a forecast of when any conjecture will be solved.

## Limitations and contribution

[Repository hygiene and issue lifecycle](research/repository-hygiene.md): use issues for actionable work with explicit acceptance criteria, preserve long-lived mathematical questions in dossiers, and close resolved or accurately dispositioned issues with evidence.

The project is experimental and remains private pending publication qualification. No new open-problem solution, production-ready model, release or performance guarantee is claimed. The [MIT license](LICENSE) covers original project software and associated documentation to the extent contributors have the relevant rights; see [licensing and provenance](NOTICE.md) for third-party boundaries. No public-release authorization is implied.

Contributions should preserve the canonical problem register, attach reproducible evidence, distinguish known work from new work, and document failed approaches when they establish useful boundaries. Maintain a tidy repository: one authoritative statement per problem, reusable source, focused tests and evidence bound to the relevant result.

The README follows the [Repository README Architect v1.0.0](https://github.com/Knapp-Kevin/skillz/blob/45ba5ceb66ef02260fa82a2794725f004e6c7b16/skills/authored/repository-readme-architect/SKILL.md) procedure. Presentation assets are original SVGs authored for this repository; final owner branding approval and rendered reader acceptance remain pending. No CI status badge is shown because GitHub Actions are disabled per the owner.
