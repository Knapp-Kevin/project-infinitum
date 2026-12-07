# Busy Beaver: literature and formal artifacts

Search date: 2026-12-07. Targeted intake from the primary paper and proof distribution. No local proof compilation.

The step-count function S(n) is the maximum halting runtime among n-state binary Turing machines starting in state A on an all-zero bi-infinite tape. Each defined transition writes a symbol, moves one cell left or right, and enters another state. A missing transition halts and counts as one step. The output-count function Sigma(n) is distinct.

| Quantity | Exact value | External evidence |
|---|---:|---|
| S(2) | 6 | Coq-BB5 |
| S(3) | 21 | Coq-BB5 |
| S(4) | 107 | Coq-BB5 |
| S(5) | 47,176,870 | Coq-BB5, BB5_value |
| Sigma(5) | 4,098 | Coq-BB5, paper theorem 6.1 |
| S(2,4), four-symbol alphabet | 3,932,964 | Coq-BB5, BB2x4_value |

The [bbchallenge collaboration paper](https://arxiv.org/abs/2509.12337), first posted September 2025, reports the 2024 resolution and formal verification of S(5), and a normalized enumeration of 181,385,789 machines. Its proof uses sound nonhalting deciders, finite simulation of halters, and individual proofs of exceptional machines. Six-state work is ongoing according to the [challenge site](https://bbchallenge.org/); no exact S(6) value is asserted here.

## Artifact inventory

- [Coq-BB5 source](https://github.com/ccz181078/Coq-BB5), [versioned releases](https://github.com/ccz181078/Coq-BB5/releases), and [v1.0.0 enumeration distribution](https://docs.bbchallenge.org/CoqBB5_release_v1.0.0/).
- [Human-readable proofs and decider material](https://github.com/bbchallenge/bbchallenge-proofs).
- [24-state odd-perfect-number reduction audit](odd-perfect-reduction.md).

External formal verification is reported by the primary paper; source compilation, dependency/axiom audit and local reproduction are not performed. Do not download the large enumeration databases by default. No proof source vendored.

## Return point

Investigate closed sets of abstract tape configurations as sound nonhalting certificates. Start with a bounded, auditable decider and negative controls; do not treat an expired simulation budget as nonhalting.
