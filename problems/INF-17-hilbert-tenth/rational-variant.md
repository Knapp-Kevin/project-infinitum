# Hilbert's tenth problem over the rationals

**Status (2026-12-07):** multiple recent external negative-solution manuscripts located; local mathematical verification, dependency review and broader acceptance not established. The classical integer theorem is separate. Do not label this variant simply open on the basis of pre-2026 references, or unconditionally settled on the basis of announcements.

## Exact question

Given an arbitrary polynomial with integer coefficients in an arbitrary finite number of variables, decide whether it has a zero in Q. The question asks for an algorithm terminating with a correct yes/no answer for all inputs. A reduction from the integer problem would follow from a Diophantine definition of Z inside Q; see the [conditional reduction](../../reference/computation-and-diophantine.md#4-from-bounded-encodings-to-the-actual-undecidability-theorem).

## Dated external artifacts

- 2026-09-24: OpenAI manuscript claims a negative answer. [Original manuscript source](https://github.com/openai/math/blob/main/preprints/Hilberts-tenth-problem-over-the-rational-numbers-September-24-2026/build/main.tex). The [6 October edition](https://github.com/openai/math/tree/main/preprints/Hilberts-tenth-problem-over-the-rational-numbers-October-6-2026) retains that claim. [Plectis family 004 inventory](https://wcook04.github.io/plectis-atlas/families/004.html) reports no accompanying Lean statement in that release. No local audit of the manuscript or its claimed prerequisite theorems.
- 2026-11-12 (v1), revised 2026-11-19 (v2): Manjul Bhargava and Ashay Burungale, [A Diophantine definition of Z in Q](https://arxiv.org/abs/2611.16130v2), reports the stronger definability result. The abstract describes a different route inspired by OpenAI's approach without reliance on its 2-converse or 2-adic Fontaine–Mazur results. [UBC seminar announcement](https://www.math.ubc.ca/events/dec-4-2026-diophantine-definition-%E2%84%A4-%E2%84%9A) schedules a talk for December 8, 2026; this is a future event as of this intake, not an observed seminar or independent review.
- [MathWorld survey](https://mathworld.wolfram.com/HilbertsTenthProblem.html) tracks further 2026 developments. It is a secondary source lead, not a proof audit.

These links provide primary manuscript and source metadata or explicit author statements. No proof is vendored. The claim of an alternative route is not by itself certification of its correctness. Publication/peer review status and exact formal proof coverage remain to be verified; no independent acceptance is inferred from a public announcement or multiple papers.

## Return point

Pin manuscript versions, identify the exact existential definition, check all dependencies and the reduction over Q, and distinguish peer-reviewed evidence from posted claims. The integer version is already an established theorem; recent rational claims deserve their own treatment rather than retroactively changing the classical theorem.
