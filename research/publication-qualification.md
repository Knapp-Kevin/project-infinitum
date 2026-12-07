# Publication qualification

**Status: HOLD.** This document governs preparation for an externally citable research library. It is not authorization to publish or an assertion that any open conjecture has been resolved.

## Lane acceptance

Every in-scope mathematical problem and engineering lane must pass a documented review of the following applicable criteria against a frozen revision:

1. **Definition and scope:** precise statement, hypotheses, quantifiers, definitions, variants, and acceptance target. Distinguish an open problem from a theorem, independence result, engineering objective, or finite computational question.
2. **Literature and provenance:** dated primary-source review, bibliographic attribution, stable links or versions, known results, competing claims, and explicit source access gaps. A targeted review is not an exhaustive survey. Recheck time-sensitive statuses at release.
3. **Mathematical integrity:** explicit dependencies, complete arguments for claims presented as proved, counterexample and boundary scrutiny, independent subject-appropriate review, and machine checking where material and feasible. Conjectures and incomplete attempts remain explicitly labeled; they need not be solved for the dossier to be qualified as a reference.
4. **Computational integrity:** exact source and parameters, reproducible commands, environment and observed output, positive and negative controls, and justified numerical bounds. Execute applicable tests in a real isolated runtime, distinguish finite evidence from universal proof, and record independent reproduction when claimed.
5. **Navigation and maintenance:** canonical links, no contradictory status or duplicate authoritative claims, preserved negative results and a concrete return point. No outstanding material factual defects. Review external links and local anchors.
6. **Qualification receipt:** exact reviewed commit or content hashes, reviewer identity or role, scope, actual results, limitations, and dispositions. Use PASS, FAIL, NOT_RUN, NOT_APPLICABLE or HOLD with evidence; self-review cannot satisfy independent review.

An open conjecture, explicitly incomplete proof attempt, or externally verified result not reproduced locally may appear in a qualified reference if its status, evidence, access and limitations are accurate and independently reviewed. An unsupported assertion may not appear as a proved result. Scope of local reproduction and independent mathematical review must be explicit. Qualification never implies novelty.

## Repository release gate

In addition to lane acceptance, independently verify the root README reader journey and rendered assets, the reference library and all source/test/evidence links, clean-checkout reproducibility, attribution, licensing and redistribution rights, privacy/secret review across the complete Git history and relevant repository metadata, and a versioned citation target (for example a tagged immutable release with citation metadata). Audit applicable rules and checks. Do not infer a license from visibility or third-party licenses. Do not create public release, tag, DOI or change repository visibility without the owner's explicit authorization.

Research scope has no fixed maximum. Admit useful new lanes and foundational theorems with clear relevance, distinct content and a validation plan; extend the qualification inventory when doing so. Freeze a candidate for release review rather than suppressing legitimate discoveries to preserve a completion percentage.

The owner makes the final publication decision against a frozen candidate and its qualification receipts. A zero issue count is hygiene, not release approval. Track concrete defects through the issue lifecycle; preserve long-lived research questions and review gaps in dossiers and this ledger.

## Baseline audit: 2026-12-07

Inspected all 22 dossier READMEs at commit d842c4f2bd21510af6c14b9cc3b94f9fba9c0042. This is a document/scope inventory, not a full proof or literature audit. All dossiers have a statement, references and research direction. All are HOLD for publication qualification pending independent review and applicable evidence gates. Rows record the next substantive qualification step, not another competing mathematical status register.

| Lane | Existing evidence at baseline | Next qualification action |
|---|---|---|
| INF-01 Euler–Mascheroni | Rational interval, dated literature | Verify Sondow identity against paper; reproduce exact test; audit nonvanishing |
| INF-02 P vs NP | Statement and historical references | Source and explain each proof barrier and exact hypotheses |
| INF-03 Collatz | Finite survey, residue descent, dated literature | Reproduce tests; review stopping-time argument and recent literature |
| INF-04 Busy Beaver | External formal proof inventory, local simulations and closure certificates | Reproduce tests; audit reduction, axioms, and local nonhalting proof |
| INF-05 Riemann | External proof and verification inventory | Pin artifacts, compare statement, review proof and current acceptance |
| INF-06 Continuum hypothesis | Independence baseline | Source relative consistency and explain forcing/constructibility assumptions |
| INF-07 Goldbach | Finite survey, ternary reference | Verify binary status and published partial results, reproduce test |
| INF-08 Twin primes | Finite survey, bounded-gap reference | Source precise bounded-gap theorems and distinguish gap 2; reproduce test |
| INF-09 Perfect cuboid | Congruence sieve, finite survey | Reproduce exact counts; review derivations and primary literature |
| INF-10 Navier–Stokes | Dated candidate claim summary | Compare official variants with pinned proofs and checker records |
| INF-11 Birch–Swinnerton-Dyer | Statement and historical references | Source exact rank and leading-coefficient variants and known cases |
| INF-12 Hodge | Statement and historical references | Verify rational versus integral variants, known cases and references |
| INF-13 Yang–Mills | Statement and historical references | Source official existence and mass-gap obligations |
| INF-14 Odd perfect numbers | Necessary conditions, dated literature | Review proof reconstructions and author-reported computational bounds |
| INF-15 e + pi | Statement and historical references | Source current irrationality status and algebraic-independence distinctions |
| INF-16 Halting | Diagonal proof reconstruction | Review effective encoding/model assumptions and primary source |
| INF-17 Hilbert tenth | Undecidability baseline | Source DPRM theorem and domain distinctions, including rational variant |
| INF-18 Gödel incompleteness | Incompleteness baseline | Source exact hypotheses and distinguish first/second theorem |
| INF-19 Squaring circle | Constructibility proof reconstruction | Review field extension and transcendence dependencies |
| INF-20 General quintic | Impossibility baseline | Source Galois criterion, S5 nonsolvability and general versus individual cases |
| INF-21 Poincaré | Original papers and exposition pointers | Verify acceptance provenance; construct dependency/readability map |
| ENG-01 Harmonic memory | Written bounds, exact rank certificates, numerical experiments | Reproduce tests; independently review proofs and finite-precision limits |

The Möbius reference is separately subject to the same applicable gates. Its committed experiment has now been executed in Node.js 22.16.0 with matching blob identity; see [runtime receipt](evidence/ref-mobius-node.json). This closes that narrow runtime gap, not the independent proof or full release gate.

Rechecked on 2026-12-07: [Clay's 4 December statement](https://www.claymath.org/news/millennium-prize-problems-update/) acknowledges the Riemann announcement and Navier–Stokes claims while preserving evaluation; [Lean/Mathlib's 21 November statement](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/) certifies the RH statement and proof. This is external evidence, not local verification. Other literature gaps remain as listed.

## Runtime qualification progress

Three exact-blob standalone tests have passed under Node.js 22.16.0: [Möbius topology](evidence/ref-mobius-node.json), [Collatz residue descent](evidence/inf-03-residues-node.json), and [perfect cuboid congruences](evidence/inf-09-congruences-node.json). The latter two reproduce the 63,422/65,536 depth-16 residue count and the exact eight-modulus CRT count, respectively. This establishes only the recorded runtime checks, not complete lane acceptance, independent review, or a full clean-checkout run.

## Additional qualification progress

INF-20: [explicit quintic obstruction](../problems/INF-20-general-quintic/explicit-obstruction.md) provides a written argument, sourced Galois criterion and a locally executed exact permutation-group experiment. The [receipt](evidence/inf-20-quintic-groups.json) records Node.js 22.16.0, exact committed test blob and a separate SymPy calculation. Independent review remains outstanding.

Licensing selection delegated by the owner on 2026-12-07: [MIT](../LICENSE) for original project software and associated documentation, subject to rights held by contributors. [Provenance notice](../NOTICE.md) distinguishes linked external works and unresolved redistribution rights. License text committed; full rights audit still required.

INF-16/17/18: [logic and Diophantine bridge](../reference/computation-and-diophantine.md) includes written proof-search and bounded polynomial arguments, with [exact-blob Node receipt](evidence/ref-diophantine-execution.json) for 375 instances and 90,687 assignments. [Rational H10 literature](../problems/INF-17-hilbert-tenth/rational-variant.md) documents recent claims separately. Independent mathematical review, full arithmetization and external proof audits remain outstanding.

The [Möbius banner qualification receipt](evidence/ref-mobius-banner.json) records local generation, visual inspection and matching committed blobs for the new [banner](../assets/banner.svg) and [generator](../scripts/generate-banner.mjs). GitHub rendered reader acceptance remains outstanding.

ENG-01: [reliability and normalization study](../problems/ENG-01-harmonic-memory/reliability.md) records a reproduced finite-input overflow defect and transactional repair, plus a sharp exact-arithmetic mean-error bound. [Exact-blob runtime receipt](evidence/eng-01-reliability.json) records three passing Node commands against the repaired source, including the original regression. This raises the recorded standalone experiment coverage to eight of fifteen test files, subject to their recorded source revisions. Full suite, independent review and roundoff certification remain outstanding.

ENG-01 follow-up: [conditional recurrence roundoff analysis](../problems/ENG-01-harmonic-memory/roundoff.md) and [runtime receipt](evidence/eng-01-roundoff.json) cover 988 exact dyadic inequality comparisons, including gradual underflow. Two intentionally tiny-mass cases lack a usable normalized certificate. Nine of sixteen test files now have recorded standalone execution against their identified source revisions. Stored-parameter construction, outward numerical evaluation, independent review and full-suite qualification remain outstanding.

## Current release blockers

- No complete independent lane reviews or formal-check receipts for local arguments.
- Most tests have only controlled-isolate evidence; full clean-checkout qualification NOT_RUN.
- Full current source, external-link, local-anchor, and reference coverage audit incomplete.
- MIT license and provenance notice now present. Approved publication/citation release metadata, rights audit, full history privacy audit and rendered reader acceptance remain outstanding.
- Owner publication authorization not given. Visibility remains private.

See [verification protocol](verification.md), [research rotation](rotation.md), and [repository hygiene](repository-hygiene.md).
