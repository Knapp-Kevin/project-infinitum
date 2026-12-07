# Finite-window nonhalting certificates

**Status:** self-contained soundness argument and executed finite checks. Classical finite-state abstraction, not a new Busy Beaver decider claim. Independent review and formal verification pending.

## Model and abstraction

Use the binary bi-infinite tape model and blank start from [the research inventory](research.md). For radius r>=0, record the control state and the 2r+1 tape symbols centered on the current head. This is a finite abstraction with at most n*2^(2r+1) states.

Given a defined instruction, write the current cell, shift the window to the new head, and allow either symbol at the newly exposed boundary. This includes every possible concrete successor, but may introduce spurious ones because the omitted tape is unconstrained. A missing instruction is an abstract halt.

A certificate is a finite set of abstract configurations containing the blank start, containing no missing-instruction configurations, and closed under both abstract successors of every member. By induction on the concrete step count, the concrete orbit projects into the certificate. Thus it cannot encounter a missing instruction. This is a universal nonhalting argument for the particular certified machine, not a finite simulation extrapolation.

A breadth-first search proposes a certificate. The verifier separately computes each successor by indexing old tape cells, rather than using the proposer's bit shifts. It rejects absent initial states, incomplete closure, malformed IDs and abstract halts. A search encountering an abstract halt returns UNKNOWN_ABSTRACT_HALT; reaching its budget returns UNKNOWN_BUDGET. Neither implies actual halting or nonhalting.

## Executed checks

Enumerate all labeled n-state machines with no symmetry reduction: each of the 2n transition slots has 4n defined choices and one missing instruction, for (4n+1)^(2n) machines. At radius 3:

| States | Machines | Concrete halts within 100 steps | Verified nonhalting sets | Unresolved by these checks |
|---:|---:|---:|---:|---:|
| 1 | 25 | 5 | 16 | 4 |
| 2 | 6561 | 1165 | 4506 | 890 |

Every proposed nonhalting set was checked, and none coincided with a concrete halt. Maximum observed halting runtime for the two-state model was six steps. The unresolved column is relative to these local methods; it is not an assertion that the machines are mathematically unclassified. The externally established S(2)=6 already settles that finite case. Five additional controls passed, including missing start, incomplete closure, halting instruction and insufficient budget.

## Application to the 24-state reduction

For the [odd-perfect-number machine](odd-perfect-reduction.md), every radius from 0 through 8 produced UNKNOWN_ABSTRACT_HALT. Shortest abstract halt paths found range from 10 to 93 transitions; those are not concrete executions. Our previous concrete simulation reached 100,000 transitions without halting. The abstraction discards tape consistency outside its window and therefore cannot settle this machine at the tested radii.

The result is worth preserving: simply increasing window width has exponential worst-case cost, and the arithmetic invariant of the reduction may be a more productive target. No claim that larger windows must fail.

- [Source](../../src/turing-window.mjs)
- [Test](../../tests/turing-window.mjs)
- [Observed evidence](../../research/evidence/inf-04-window.json)

Executed with the same function bodies in a controlled JavaScript isolate. Standalone Node run and proof assistant verification remain outstanding. The local verifier is intended for parsed valid binary machine tables, not arbitrary hostile table objects.

## Return point

Investigate relational tape abstractions (finite automata, regular languages or exact macro-step invariants) from the external [bbchallenge proofs](https://github.com/bbchallenge/bbchallenge-proofs). Avoid expanding the fixed-window budget merely to obtain a longer spurious path. Review the external Lean reduction separately.
