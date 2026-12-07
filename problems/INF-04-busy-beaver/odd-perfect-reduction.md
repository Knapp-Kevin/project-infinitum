# The 24-state odd-perfect-number reduction

**Status:** external formal source inspected; both directions of the stated theorem confirmed; local Lean compilation and axiom output NOT_RUN. Finite simulator cross-check executed. No resolution of odd perfect number existence or machine halting.

## Provenance and statement audit

Pascal Ochem's [research page](https://www.lirmm.fr/~ochem/opn/) credits GPT 6.2 Astra with a 24-state, binary machine associated with odd perfect numbers. Its linked [OddPerfect24.lean](https://www.lirmm.fr/~ochem/opn/OddPerfect24.lean) was accessible on 2026-12-07. The linked [Python source](https://www.lirmm.fr/~ochem/opn/opn24.py) could not be retrieved through the web interface; no Python-source audit.

The Lean source states it was checked using Lean 4.19.0, imports Std, has states A through X and one undefined instruction (state V on symbol 0). It provides a table serialization theorem, a finite two-stack model, a literal integer-indexed Boolean tape, and a step correspondence. The final theorem is OddPerfect24.halts_zero_tape_iff. In paraphrase: the machine reaches the halted state at some finite time from the zero tape exactly when a positive odd natural number equals the sum of its positive proper divisors. This is the standard odd perfect number predicate. The underlying halts_blank_iff theorem explicitly treats both implications and excludes candidates 1 and 3 before starting at 5.

A source search returned no occurrence of the token sorry. The file requests an axiom report, but the actual report was not obtained. Source inspection and author-reported checking do not establish local kernel verification, absence of unsound dependencies, or exact artifact immutability. No license or redistribution permission for the complete source established; retain upstream links and transition data only. The Python link remains a retrieval blocker.

## Consequence for Busy Beaver

The [BB(5) paper's machine conventions](https://arxiv.org/abs/2509.12337) match the reduction's visible model: two symbols, bi-infinite blank tape, start in A, missing transition counts as the final halting step. Assuming the formal reduction is sound, let M be that machine.

- If M halts, the odd-perfect-number existence proposition is true.
- If M never halts, it is false.
- If a certified upper bound U on S(24) were available, simulating M for U steps would decide the proposition. A lower bound on S(24) cannot substitute for U.
- A machine-specific nonhalting proof would suffice without determining S(24).

This conditional argument does not show that M is undecidable in any particular formal theory. General uncomputability of S does not entail independence of a fixed finite value or machine. A known exact S(24) is not claimed.

## Local finite reproduction

The transition table was transcribed from table_code as data. Two separately implemented tape representations (a sparse set of one-cells with an absolute head coordinate, and two BigInt bit stacks) were compared after each defined transition for 100,000 steps. The source's startup configuration at step 129 matched: state B, left stack 94, current symbol 1, right stack 19. This is a check on table transcription and simulation, not independent verification of the formal reduction.

No halt was observed by the budget. The result is STEP_LIMIT, never NONHALT. Controls: immediate undefined transition halted at step 1, a simple right-moving machine reached its budget, the standard two-state six-step champion halted at step 6, and three malformed encodings were rejected. All passed. Both implementations share the parsed table and were written by the same assistant; they are not independent reviewers.

- [Simulator](../../src/turing-crosscheck.mjs)
- [Test](../../tests/turing-crosscheck.mjs)
- [Receipt and exact transition data](../../research/evidence/inf-04-opn24.json)

Executed in a controlled JavaScript isolate; standalone Node not run. To reproduce from a checkout: node tests/turing-crosscheck.mjs.

## Next obligation

Acquire the exact upstream source bytes and digest; run the specified Lean toolchain in an isolated environment; capture diagnostics and axiom output; compare the theorem and machine encoding against the official predicate and Busy Beaver convention. Then study the arithmetic invariants used for each candidate and whether a nonhalting decider could use those invariants. Do not merely extend the simulation budget as a substitute for a proof.
