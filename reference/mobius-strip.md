# The Möbius strip: construction, topology and research identity

**Status:** classical established topology, with self-contained written derivations and local combinatorial checks. No novelty claim. Independent review of these reconstructions and formal proof checking have not been performed.

## Construction

Take the rectangle [0,2π] × [-w,w], with w>0, and identify (0,v) with (2π,-v). The result is the Möbius strip M. An ordinary cylinder instead identifies (0,v) with (2π,v). The reversal is the essential difference.

For R>w, a smooth embedding into three-dimensional Euclidean space is

    F(u,v) = ((R+v cos(u/2)) cos u,
              (R+v cos(u/2)) sin u,
              v sin(u/2)).

The trigonometric half-angle identities give F(u+2π,v)=F(u,-v), so the map respects the identification. The radial coordinate is strictly positive, so the polar angle uniquely specifies u modulo 2π. At a fixed angle the radial displacement and height uniquely determine v, with the required sign reversal at the seam. This gives injectivity on M. The u derivative has a nonzero azimuthal component R+v cos(u/2), whereas the v derivative is a unit vector in the radial/vertical plane. Thus the two derivatives are independent, including in charts across the seam. The compact quotient maps continuously and injectively into a Hausdorff space, making this a smooth embedding.

## One boundary component

The boundary arises from v=w and v=-w. At u=2π each edge is joined to the other at u=0. Traversing both edges gives one closed boundary circle, not two. Explicitly, F(u,w) for 0<=u<=4π parametrizes the whole boundary once.

## Nonorientability

Along the center circle v=0, let e_r(u), e_theta(u), e_z be the standard cylindrical unit vectors. Then

    F_u(u,0)=R e_theta(u),
    F_v(u,0)=cos(u/2) e_r(u)+sin(u/2) e_z.

The normalized cross product is

    n(u)=sin(u/2) e_r(u)-cos(u/2) e_z.

It satisfies n(2π)=-n(0), despite F(2π,0)=F(0,0). A continuous choice of unit normal along the interval would have to equal either n(u) everywhere or -n(u) everywhere: the sign cannot change continuously. Neither choice agrees at the identified endpoints. Hence no globally continuous unit normal exists. The strip is nonorientable. The familiar description "one side" refers to this reversal, not to literal infinite extent.

## Double cover and topology

The quotient using a 4π period in u without reversal is a cylinder; the map to M identifies (u,v) with (u+2π,-v). This is a two-sheeted orientable cover. After two circuits the transported orientation returns to its original sign.

The homotopy H_s([u,v])=[u,(1-s)v] is well-defined under the seam identification and retracts M onto its center circle. Consequently M has fundamental group isomorphic to Z and Euler characteristic zero. The cylinder also has Euler characteristic zero, showing that this invariant alone cannot distinguish them.

## Executed reference experiment

A rectangular triangulation is glued with either a reversed seam or an ordinary seam. The test counts edge incidences, traces boundary components, computes V-E+F, and checks whether adjacent triangle orientations can be made consistent. It includes the cylinder as a positive orientability control. Sixteen mesh configurations and 297 floating-point seam comparisons passed in a controlled JavaScript isolate. At 32 longitudinal and 4 transverse subdivisions, both meshes have 160 vertices, 416 edges, 256 faces and Euler characteristic zero; the Möbius mesh has one boundary and inconsistent orientation constraints, while the cylinder has two boundaries and consistent orientation constraints. Maximum sampled seam residual was approximately 2.50e-15. These checks illustrate the written proofs; they do not prove the continuous identities.

- [Executable mesh experiment](../tests/mobius-topology.mjs)
- [Observed evidence](../research/evidence/ref-mobius.json)

The committed experiment subsequently passed in standalone Node.js 22.16.0 after matching its Git blob hash; see the [runtime receipt](../research/evidence/ref-mobius-node.json). This is not independent review or continuous proof verification. No generated image is used as evidence of topology.

## INFINITUM identity

A compact surface permits indefinite traversal and reverses local orientation after one circuit. This is a metaphor for continuous refinement, not a claim of an infinite surface or a literal representation of infinity.

Construction and adversarial review belong to one process: investigate, derive, challenge, refine, and repeat as warranted. Changing perspective does not require abandoning the objective; criticism opposes error, not progress. Review findings feed the next constructive pass, and material revisions renew the relevant verification obligations. The metaphor does not require endless work on any individual problem, nor does it replace independent review. See the [research charter](../research/verification.md#research-charter). The [current banner](../assets/banner.svg) uses a deformed embedding with a figure-eight projection. Write a=u/2+φ and ρ=R+v cos(a). Before camera rotation the coordinates are

    G(u,v)=(ρ cos u, B sin(2u)+v sin(a), ρ sin u).

The banner parameters are R=1.7, w=0.38, φ=0.45, B=0.65. Since ρ>0, the first and third coordinates determine u modulo 2π. Subtracting B sin(2u) from the second coordinate leaves v sin(a); the radial displacement is v cos(a). Together these recover v with the prescribed sign reversal across the seam. The half-angle identities give G(u+2π,v)=G(u,-v). The u derivative has nonzero angular component ρ, while the v derivative lies in the radial/vertical plane and has unit norm. Thus this is an injective immersion of the compact quotient, hence an embedding. A rigid camera rotation preserves these properties. Its projected crossing is not a self-intersection of the surface.

The previous ring-like projection was rejected by the owner as visually misleading. The revised rendering has a separated overpass and underpass and highlights the single boundary. It samples 160 by 8 tiles; the generator checks the reversed seam at 1,449 sampled positions. The written embedding argument, not these finite checks, establishes the topology. Run `node scripts/generate-banner.mjs` to regenerate the SVG. See [generator](../scripts/generate-banner.mjs) and [visual qualification receipt](../research/evidence/ref-mobius-banner.json), which retains the earlier receipt. Finite mesh, centroid depth sorting and approximate shading remain rendering limitations. GitHub browser rendering and owner acceptance remain pending.
