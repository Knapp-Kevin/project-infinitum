# Odd perfect numbers: literature intake

Search date: 2026-12-07. Targeted source review, not an exhaustive survey or local reproduction. No accepted general solution identified.

- Ochem and Rao (2012), [Odd perfect numbers are greater than 10^1500](https://doi.org/10.1090/S0025-5718-2012-02563-4): published lower bound. The authors' [maintained research page](https://www.lirmm.fr/~ochem/opn/) reports subsequent computational extensions to N>10^2200 and Ω(N)≥121 (prime factors counted with multiplicity), and Ω(N)≥2ω(N)+55 (distinct count ω). These newer bounds are author-reported; no local proof-tree audit or publication-status confirmation performed. Preserve the published and reported bounds separately.
- Nielsen (2015), [Odd perfect numbers, Diophantine equations, and upper bounds](https://doi.org/10.1090/S0025-5718-2015-02941-X): published result excludes odd perfect numbers with fewer than ten distinct prime factors.
- Ochem's maintained page also reports an AI-assisted two-symbol, 24-state Turing machine that halts on blank tape if an odd perfect number exists, with linked Python and Lean files. This is a reported reduction, not a proof that the machine halts or never halts. Exact machine convention, both implications, theorem declaration, axioms, and checker output need separate audits. This is a useful cross-lane connection to [Busy Beaver](../INF-04-busy-beaver/README.md).

The project page explains factor-chain branching and unresolved composite factors. Do not download its multi-gigabyte datasets automatically. Local starting point: [elementary necessary conditions](necessary-conditions.md). Return to the actual algorithm and proof-artifact audit; do not treat a larger lower bound as nonexistence.
