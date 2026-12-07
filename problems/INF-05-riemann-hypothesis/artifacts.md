# INF-05 — external proof artifacts

Intake date: 2026-12-07. These are upstream source pointers, not vendored files. Do not treat a challenge declaration containing a placeholder as the verified proof.

| Artifact | Source | Evidence boundary |
|---|---|---|
| Original announcement | [Alpöge, 20 November](https://alpo.ge/remark.pdf) | Author announcement |
| Original formalization | [Preserved original branch](https://github.com/leanprover-community/riemann-hypothesis/tree/original) | Original source preservation reported by maintainers |
| Shortened formalization | [Sernau et al., pinned revision](https://github.com/lsernau/grh-lean/tree/72fead102f663d5c7a407964a13dc0cf9d977207) | Revision identified by upstream maintainers and MIT verification; direct fixed-revision fetch not run |
| Maintained formalization | [Lean community repository](https://github.com/leanprover-community/riemann-hypothesis) | Mutable main branch; community maintenance |
| Proof declarations | [src/Main.lean](https://github.com/leanprover-community/riemann-hypothesis/blob/main/src/Main.lean) | Actual proof entrypoint, not challenge file |
| Statement declarations | [src/Statements.lean](https://github.com/leanprover-community/riemann-hypothesis/blob/main/src/Statements.lean) | Exact statement comparison starting point |
| Independent verification | [MIT original checks](https://math.mit.edu/~drew/grh/) and [shortened checks](https://math.mit.edu/~drew/shortgrh/) | Sutherland's external records |
| Community verification | [Joint Lean/Mathlib statement](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/) | External certification of RH |
| Exposition | [Reading roadmap](https://rh-lean-roadmap.github.io/rh-lean-roadmap/) and [Rubinstein's resources](https://math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/) | Human-readable study materials; not blanket acceptance |

The shortened repository reports Apache-2.0 licensing, Lean 4.35.0, Mathlib revision 56a00585, and the axioms propext, Classical.choice and Quot.sound. These are upstream-reported, not local audit results. The readable edition has roughly 300,000 lines and compact edition roughly 76,000 lines. A full build is reported to take one to two hours on 12 cores with 24 GB of memory, excluding a missing Mathlib cache.

## Local intake gate

For a future isolated reproduction, bind exact commit, toolchain, dependency lock, license and notices; inspect source and build scripts; compare exact theorem to the official problem; audit axioms and proof dependencies; export and verify the derivation independently. Record checker versions, output and hashes. Current local build: NOT_RUN. No full archive downloaded or redistributed.
