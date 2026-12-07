# Computation, proof and Diophantine equations

**Status:** classical computability results with self-contained bounded-encoding and proof-search arguments. Independent review pending. No claim to reprove the full DPRM theorem or resolve an open problem.

## 1. Why proof search cannot decide every halting question

Fix an effective enumeration of universal-machine programs with inputs encoded as natural numbers. Let H be the set of encodings that halt. Membership in H is computably enumerable: simulate a specified program, accepting if it halts. It is not decidable, by the [diagonal argument](../research/established-limits.md#inf-16-halting-problem).

Let T be a consistent, effectively axiomatized classical arithmetic theory containing enough arithmetic to verify each true finite halting computation (for example, an extension of PA). Let Halt(e) be the standard effectively constructed arithmetic sentence asserting that program/input e halts, expressed by existence of a finite computation certificate. The standard arithmetization of computation is a dependency, not reconstructed here.

Suppose T proved not Halt(e) for every truly nonhalting e. No halting e can have such a proof: the actual finite computation supplies a proof of Halt(e), contradicting consistency. Dovetail simulation of e with enumeration of T's proofs of not Halt(e). One branch would eventually succeed for every e; the first would answer HALTS and the second NONHALTS, with both answers correct. This contradicts undecidability.

In fact infinitely many encodings of nonhalting computations lack a nonhalting proof in T. If only finitely many were missing, one could hard-code their encodings, deciding H by checking that finite exception set and otherwise using the same dovetailing. This is an existence argument, not an effective method for listing the exceptions.

If T is also Sigma_1-sound (it proves no false existential arithmetic sentence with a bounded decidable matrix), then for any such unproved true nonhalting statement, T cannot prove its negation Halt(e), which is false Sigma_1. Such a statement is independent of T. Mere consistency is sufficient for the first argument but does not by itself imply Sigma_1-soundness. The stronger general Gödel–Rosser theorem gives independence under consistency for suitable effectively axiomatized theories; our argument is a scoped computability bridge, not a replacement for its proof.

Gödel's second theorem concerns a standard formalized consistency assertion and appropriate provability/derivability conditions; it does not say that a theory cannot prove any safety property about a weaker system. Failure of a particular proof search, abstraction or simulation budget does not imply independence.

## 2. An explicit bounded computation-to-polynomial construction

Let f be a deterministic transition function on states 0,...,n-1, n>=2, initial state 0, and absorbing halt state h=n-1 with f(h)=h. Fix a nonnegative horizon k.

Define integer polynomials

    A(X) = product over i=0,...,n-1 of (X-i)
    D = (n-1)!
    B(X) = sum over i of f(i) * (D / product over j!=i of (i-j))
                         * product over j!=i of (X-j)

The denominator equals (-1)^(n-1-i) i! (n-1-i)!, which divides D because the quotient up to sign is a binomial coefficient. Thus B has integer coefficients. Lagrange interpolation gives B(i)=D f(i) on the state domain.

Define the single polynomial in k+1 variables

    P(X_0,...,X_k) = X_0^2 + (X_k-h)^2
                     + sum from t=0 to k of A(X_t)^2
                     + sum from t=0 to k-1 of (D X_(t+1)-B(X_t))^2.

Every term is a square. Over the integers (also over the rationals or reals), P=0 exactly when every term vanishes. The domain factors force every X_t to be an allowed integer state; the transition term then forces X_(t+1)=f(X_t). Endpoint terms fix the start and halt. Conversely, any execution reaching halt by k supplies the unique zero by padding with the absorbing halt. Thus solvability of this explicit polynomial is equivalent to halting within k steps. Its total degree is at most 2n, independent of k; the number of variables grows with the horizon.

A bounded Turing-machine execution can be represented by a finite state graph because only finitely many tape cells can be visited within a fixed number of steps, with time/boundary information added as needed. This construction is pedagogical and may be exponentially larger than a local transition encoding. It does not encode an arbitrary unbounded execution in a single fixed polynomial, and its rational-solvability equivalence for this restricted family does not settle general Hilbert tenth over Q.

## 3. Executed finite cross-check

Enumerated all deterministic transition maps with an absorbing last state for n=2,3,4 (2+9+64=75 maps). For horizons 0 through 4, tested all allowed state sequences against exact BigInt evaluation of the polynomial and compared the zero count with direct deterministic simulation. Each accepting instance must have exactly one zero, and each rejecting instance none. The domain factors mathematically exclude integer values outside the enumerated domain; two representative out-of-domain paths are negative controls.

- 375 map/horizon instances, 90,687 assignments, 111 accepting instances.
- Eight explicit controls: valid path, five invalid paths, invalid transition map and invalid path type.
- All passed in Node.js 22.16.0. Exact committed blob was checked against the executed local file.

[Executable experiment](../tests/diophantine-execution.mjs) · [runtime receipt](../research/evidence/ref-diophantine-execution.json).

## 4. From bounded encodings to the actual undecidability theorem

The Davis–Putnam–Robinson–Matiyasevich (DPRM) theorem is the deeper, externally established result: every computably enumerable subset of N has an existential polynomial representation over N. In particular there exists one polynomial Q(e,y_1,...,y_m) with integer coefficients such that e belongs to H exactly when Q(e,y)=0 has natural-number witnesses. Substituting e yields a computable reduction from the halting problem to Diophantine solvability over N. Lagrange's four-square theorem replaces each nonnegative variable by a sum of four integer squares, giving the reduction over Z. Conversely, enumerate integer tuples to recognize solvable equations. Both directions yield the undecidability of general integer Diophantine solvability, with solvability computably enumerable. The bounded interpolation construction above is not a proof of DPRM.

If Z has an existential polynomial definition in Q, impose that definition on every variable of an integer equation, introduce its existential witnesses, and combine the equations as a sum of squares. This transfers integer undecidability to rational solvability. The crucial new hypothesis is the definability of Z; simply allowing rational witnesses is not the same thing. See the [rational-variant literature intake](../problems/INF-17-hilbert-tenth/rational-variant.md) for recent claims, not local proofs.

## References and review boundaries

- [Stanford Encyclopedia of Philosophy, Gödel's Incompleteness Theorems](https://plato.stanford.edu/entries/goedel-incompleteness/), sections on Rosser's improvement and the second theorem's derivability conditions, consulted 2026-12-07.
- [Computability and Complexity](https://plato.stanford.edu/archives/sum2026/entries/computability/), halting and effective enumeration.
- Yuri Matiyasevich, [Hilbert's Tenth Problem, section 1.1](https://logic.pdmi.ras.ru/~yumat/H10Pbook/par_1_1.htm), historical problem scope.
- Dominique Larchey-Wendling and Yannick Forster, [Hilbert's Tenth Problem in Coq (Extended Version)](https://lmcs.episciences.org/9153), LMCS 18(1), 2022, and [associated artifact](https://uds-psl.github.io/H10/). External mechanization reported; local Coq compilation and assumption audit not performed.

Return to explicit arithmetization or the external DPRM proof structure, especially the reduction via counter machines. Preserve the difference between existence of unprovable statements and independence of any particular research conjecture.
