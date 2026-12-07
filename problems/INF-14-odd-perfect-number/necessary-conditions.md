# Odd perfect numbers: elementary necessary conditions

Status: reconstruction of established results, complete written arguments awaiting independent review. No new solution or novelty claim.

Let N be a positive odd integer satisfying σ(N)=2N, where σ sums positive divisors. Unique factorization and multiplicativity give σ(N)=∏σ(p^a), over distinct prime-power components p^a exactly dividing N.

## Euler's form

Every summand of σ(p^a)=1+p+...+p^a is odd. Consequently σ(p^a) is even precisely when a is odd. Since σ(N)=2N has 2-adic valuation one, exactly one exponent α is odd, at a prime p, and σ(p^α) is 2 modulo 4.

If p is 3 modulo 4, the even number of summands can be paired as p^(2j)(1+p), each divisible by 4: contradiction. Hence p is 1 modulo 4. All summands then equal 1 modulo 4, so α+1 is 2 modulo 4 and α is 1 modulo 4. The other exponents are even. Therefore N=p^α m² with p≡α≡1 mod 4, gcd(p,m)=1.

## Touchard's congruence

Euler's form implies N≡1 mod 4. If 3 divides N, it cannot be the special prime, so 9 divides N. Combining the congruences gives N≡9 mod 36.

Otherwise, if the special prime p were 2 modulo 3, its odd exponent would give an even number of alternating summands 1,-1 modulo 3 in σ(p^α). Thus 3 would divide σ(N)=2N, contradiction. So p≡1 mod 3 and m²≡1 mod 3. Hence N≡1 mod 3 and N≡1 mod 12.

These alternatives are necessary, not sufficient.

## Factor-chain rule

For every exact prime power q^b dividing N, σ(q^b) divides 2N by multiplicativity. Every odd prime factor of σ(q^b) therefore divides N, with at least the same valuation. The valuations contributed by distinct prime-power components add, since the divisor sums multiply. Crucially, q^b must be an exact component; merely knowing q^b divides N does not imply σ(q^b) divides σ(N). For example σ(3²)=13 does not divide σ(3⁴)=121.

## Abundancy exclusion

Define I(n)=σ(n)/n. It is multiplicative on coprime inputs and I(q^b)=∑_(j=0)^b q^(-j) is increasing in b. If 3,5,7 all divide an odd perfect N, the exponents at 3 and 7 are at least two because neither prime is 1 modulo 4. The exponent at 5 is at least one. Consequently

    I(N) >= (13/9)(6/5)(57/49) = 4446/2205 > 2,

contradicting I(N)=2. Thus 105 cannot divide an odd perfect number. This illustrates how Euler's form and monotone abundancy yield exact exclusions.

## Evidence boundary and return point

These results reconstruct elementary classical methods; they do not exclude every possible prime factorization. The next useful step is to study the actual external factor-chain algorithms and proof trees rather than repeat a weaker exhaustive search. See [research intake](research.md).
