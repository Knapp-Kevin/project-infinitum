# Collatz literature refresh

Search date: 2026-12-07. Targeted public literature search, not an exhaustive review or local proof audit.

| Source | Result and evidence boundary |
|---|---|
| Terence Tao, [Almost all orbits of the Collatz map attain almost bounded values](https://arxiv.org/abs/1909.03562), 2019 preprint; Forum of Mathematics, Pi, 2022 | For every function tending to infinity, the orbit minimum is below that function for almost all positive starting values in logarithmic density. Does not eliminate exceptional starts or prove convergence to 1. |
| David Bařina, [Improved verification limit for the convergence of the Collatz conjecture](https://link.springer.com/article/10.1007/s11227-025-07337-0), 2025 | Published computational verification below 2^71; [project history](https://pcbarina.fit.vutbr.cz/) dates that milestone to 2025-01-15. Not reproduced locally; not a universal proof or assertion this is the latest possible bound. |
| Vigleik Angeltveit, [An improved algorithm for checking the Collatz conjecture for all n < 2^N](https://arxiv.org/abs/2602.10466), 2026-02-11 | Preprint for improved finite verification; algorithm and exact implementation not independently audited here. |
| [Collatz Conjecture Challenge](https://ccchallenge.org/) | External formalization initiative; useful source-discovery lead, not evidence that every listed result is kernel checked. |

Next: read Angeltveit's algorithm and compare its sieve against the local symbolic partition. Review Tao's precise hypotheses and obstruction to universalization. Keep historical finite records separate from unbounded claims. The [local descent certificates](residue-descent.md) complement rather than compete with large distributed finite verification.
