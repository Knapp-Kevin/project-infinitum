# Problem dossier convention

The [canonical register](../research/problems.md) is the single discovery index. Each stable identifier owns a directory in this folder. A problem is not an issue ticket; a dossier remains useful after a result is established.

## Structure

Every dossier has a README with exact statement and scope, prerequisite concepts, references, a dated research/attempt history, local research, verification status and unresolved obligations. Add files only when the material warrants them:

- `references.md`: bibliographic records, annotated reading order, prerequisite cross-links.
- `research.md`: dated external research developments and source audit.
- `attempts/`: distinct candidate proofs or failed approaches, with assumptions and explicit disposition.
- `artifacts.md`: upstream proof/source pointers, version or digest, license, availability, and verification receipts.
- `proofs/`: permitted local formalizations or independently authored derivations, not unsourced copies.
- `experiments/`: problem-specific scripts or evidence only when not shared; shared code and receipts remain in root src, tests and research/evidence.

## Evidence policy

Apply the [mathematical verification protocol](../research/verification.md) to every material result.

Keep author claims, independently machine-checked statements, local reproduction, human peer review, and institutional acceptance separate. For an external result record publication date, source link, exact target, artifact revision, reported assumptions and independent evidence. A mutable URL is not a pinned artifact. Do not copy material without checking permission, notices and attribution; prefer upstream links for large proofs. An unsuccessful local test is not proof of mathematical falsehood.

For research refreshes, distinguish latest located research from exhaustive review. Record the search date and source scope, and label unreviewed entries explicitly. Keep rejected approaches and counterexamples when they prevent repeat work.

A dossier may contain multiple candidate solutions; never replace a verified proof with a newer unverified claim. No automatic downloads, external build execution, public submissions or license changes are implied.

## Navigation

Start at the [canonical register](../research/problems.md). The root [README](../README.md) describes the project as a whole; it does not duplicate the dossiers. Shared derivations and experiments can be linked from multiple problems.
