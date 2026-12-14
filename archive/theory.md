# Theory and architecture (v0)

This is a hypothesis scaffold. Statements labeled identities are elementary derivations under the given assumptions; they are not claims of novelty. Biological statements require full-text evidence and an explicit abstraction mapping.

## Two spaces and a life cycle

Object space X, detector language D. Education selects recognizers; deployment matches objects. A target set is a property of the environment, not the set of surviving detectors.

```mermaid
flowchart TD
  A[Shared known-class samples] --> B[Direct model construction]
  A --> C[Generate candidate recognizers]
  C --> E[Reject self-matching recognizers]
  A --> E
  E --> F[Surviving target repertoire]
  B --> G[Direct membership or local constraint checks]
  F --> H[Local target matches]
  G --> I[Decision: alert, clear, or unresolved]
  H --> I
  I --> J[Evaluation and permitted feedback]
  J --> B
  J --> E
```

Separate four axes (never conflate): **information** (full class oracle / known-class sample / target labels / unlabeled data), **representation** (self cover / target cover / constraints / general Boolean model), **construction** (random rejection / deterministic synthesis / direct fitting / compilation), and deployment architecture (centralized / replicated / partitioned / encounter-local / hybrid). A fair factorial comparison need not implement every cell; identify which causal contrast each cell isolates.

### Attribution controls

If alternative construction methods produce identical deployed states and decision policies, their operational costs and decision outcomes are identical under matched encounters and operational randomness. Any remaining cost difference must arise from construction-dependent activities.

Share or account for feature selection, detector languages, proposal priors, synthetic samples, calibration information, and permitted data queries. Restrictions on representations and operational access require justification independent of the anticipated winner.

For incomplete target coverage, no nonzero worst-case detection probability is guaranteed over arbitrary target encounter distributions. Distributional assumptions must be stated separately from knowledge of class membership.

### Biological mapping to investigate

| Model | Biological counterpart / caveat |
|---|---|
| Proposal distribution | Stochastic receptor generation; not necessarily uniform or independent |
| Self exposure | Peptide-MHC presentation, tissue-restricted antigens, APC niches; incomplete and biased |
| Rejection | Strong self-reactivity can cause deletion or other fates; positive selection also essential |
| Cross-reactivity | Receptors recognize many ligands; threshold and context dependent |
| Deployment | Distributed cells encounter antigens; mobility, abundance and time matter |
| Response | Costimulation, innate cues, regulatory cells, peripheral tolerance; binding is not activation |
| Renewal | Cell turnover, clonal expansion and memory; not modeled by static repertoire alone |

No claim that nonself means harmful, that the immune system solves a binary classification task, or that its architecture is globally optimal. Use L01/L06–L08 and later sources to distinguish measured facts from conjecture.

## Minimal mathematical model

Let $X$ be finite initially; true known class $S\subseteq X$, target $T=X\setminus S$. Training sample $S_n$ is drawn from a specified distribution supported on S. A detector $d\in D$ has matching predicate $m(d,x)\in\{0,1\}$ and support $A_d=\{x:m(d,x)=1\}$. Local observation at site i can be a projection $g_i(x)$, so the detector support is a cylinder in X. Each detector has explicit representation size, generation and match cost.

$D_n=\{d\in D:A_d\cap S_n=\varnothing\}$; deployed repertoire $R\subseteq D_n$ has target prediction $h_R(x)=\mathbf{1}[x\in\bigcup_{d\in R} A_d]$. This is an OR of detector matches for binary experiments. For alert-only experiments a nonmatch is unresolved, not an all-clear; include an escalation or deadline rule.

### Structural and sampling holes (identity)

With exact S, $T^*=\bigcup_{d:A_d\cap S=\varnothing} A_d\subseteq T$. Perfect sound detection is possible iff $T^*=T$ and a covering repertoire is deployable. In a finite language, the union is achievable absent budgets; continuous spaces require care about finite covers. Distinguish structural holes $T\setminus T^*$, construction/proposal holes (valid detectors with zero proposal probability), finite sampling/deployment holes, and false alerts due to incomplete self education. The known-class sample can only establish empirical tolerance, not true tolerance.

Cover problem: for exact S compare smallest weighted union of allowed self supports covering S versus smallest weighted union of allowed target supports covering T. Compute exact optima on small finite cases; permit Boolean membership negation as a control. If arbitrary negation is free, logical complements have equal description cost up to a negation. Restricted languages and locality, not complement algebra, can create differences.

### Established benchmark: crossover closure (L02; C1, Q3)

For binary strings of length $l$, let $g_i$ project onto window $i$ of length $r$, with $t=l-r+1$. Define $P_i=g_i(S_n)$.

L02 (§IV-D, Theorems 4.2–4.3) establishes that positive conjunctive recognition using observed r-chunks and negative disjunctive recognition using absent r-chunks accept the same language:

$$
CC_r(S_n)=\bigcap_{i=1}^{t}g_i^{-1}(P_i).
$$

The corresponding anomaly predicate is

$$
h(x)=\bigvee_{i=1}^{t}[g_i(x)\notin P_i].
$$

For full explicit repertoires, the exact detector counts are

$$
N_P=\sum_i |P_i|,\qquad
N_N=t2^r-N_P.
$$

Under the uniform independent sampling approximation, L02 (§V-A, Eqs. 1–3) obtains an expected count crossover at

$$
n^*=\frac{\ln(1/2)}{\ln(1-2^{-r})}
\approx (\ln 2)2^r.
$$

This is a representation-size threshold, not a lifecycle or construction-cost threshold. The reduced-repertoire comparison retains the same crossover under the paper's approximation (§V-A1–2, Eqs. 4–5).

At fixed projections, increasing sample coverage can make the negative repertoire smaller while making the accepted language larger. Compactness must therefore not be mistaken for discriminatory power.

Matched baseline: store the observed projection sets and test local nonmembership, or construct the absent projection sets deterministically. Both implement the same anomaly predicate without rejection-based education. A membership bitmap also permits either polarity using the same storage and lookup mechanism.

Do not pursue replication of this count crossover or closure characterization as an original contribution.

Proof caution: L02's Theorem 4.1 states detector-complement duality for both r-chunks and full-length rcb detectors. Under literal detector-set complementation, the rcb equality fails for $l=3$, $r=2$, $R=\{000\}$: $000$ is rejected by $ND(R)$ but accepted by $PC(R^c)$ using detectors $001$ and $100$ in its respective windows. Use the independently verified r-chunk identity of Theorem 4.2; do not generalize it to rcb detector-set complements without a separate proof.

### Established construction benchmark (L05; Q2)

L05 (§2.2, pp. 3–4) constructs valid full-length
r-contiguous-bit detectors without rejection sampling.

Let $t=l-r+1$ and $P_i=g_i(S_n)$ be the observed
r-chunks at position $i$. The valid detector language is

$$
D_n=\{d\in\{0,1\}^l:
       g_i(d)\notin P_i\ \forall i\}.
$$

L05 counts valid completions using a backward recurrence
over overlapping r-bit templates, then generates
detectors by randomly selecting ranks in the resulting
enumeration.

For fixed $l,r$, its reported construction time is linear
in the self-set and output-repertoire sizes, with time
and memory exponential in $r$.

**Derivation — matched construction control.**
Uniform rejection sampling produces survivors uniformly
distributed over $D_n$. Uniform rank sampling from an
exact enumeration of $D_n$ produces the same distribution.
With independent draws and matched replacement policies,
the resulting repertoire distributions are identical.

Consequently, any difference in expected operational
performance between these construction routes must arise
from unmatched deployment, sampling or implementation
conditions, not detector education itself.

This does not imply universal constructive dominance:
rejection can exploit a match oracle without requiring
an efficient symbolic representation of the matching rule.
The constructive method incurs preprocessing and memory
costs that rejection need not incur.

L05 (§2.3, pp. 4–5) additionally constructs coverage-oriented
repertoires using a greedy heuristic. It tracks uncovered
space explicitly and can stop at a feasible coverage
threshold. This is a mandatory alternative whenever the
objective is coverage rather than sampling fidelity.

Do not investigate the replacement of ordinary rejection
sampling by structured generation, or the basic
construction-versus-repertoire-size trade-off, as novel
results.

**Bound and independence cautions (L05).**

1. Under uniform sampling from $T=X\setminus S$,
   the irreducible failure probability is

   $$
   P_{f,\min}=\frac{|T\setminus T^*|}{|T|}.
   $$

   L05 §2.4 instead uses $N_H\le P_f2^l$ as a
   parameter-selection bound. The exact feasibility
   requirement is $N_H\le P_f(2^l-|S|)$.

   Similarly, for valid detectors with constant support
   size $P_m|X|$, the union bound gives

   $$
   N_R\ge
   \frac{(1-P_f)|T|}{P_m|X|}.
   $$

   L05 Eq. (3) omits the factor $|T|/|X|$.
   Its expression is appropriate as a sparse-self
   approximation, not a universal exact bound.

2. L05 Eq. (7) compares two repertoire-size lower bounds.
   Their ordering alone does not establish infeasibility.
   Retain this expression as a heuristic, not a theorem.

3. Independently generated repertoires need not provide
   independent failures after averaging over objects.
   If $f(x)$ is the conditional miss probability for one
   repertoire, then for $k$ independent repertoires

   $$
   P_{f,k}=E_x[f(x)^k]\ge(E_x[f(x)])^k.
   $$

   The inequality follows from Jensen's inequality.
   Structural holes have $f(x)=1$ and persist regardless
   of the number of repertoires using the same language.

   L05 §2.4 recognizes this limitation. The exponential
   improvement claims in §§1, 3.2 and 4.5 must therefore
   be qualified by object-dependent detectability and
   matching-rule diversity.


### Established implicit construction benchmark (L10; Q2, C1, C3)

L10 eliminates explicit detector generation when the
required output is the classification behavior of the
complete valid repertoire.

For a nonempty training set $S_n\subseteq\Sigma^\ell$,
let $P_i=g_i(S_n)$ and define

$$
V=\{d\in\Sigma^\ell:
       g_i(d)\notin P_i\ \forall i\}.
$$

Here $V$ is the complete valid r-contiguous detector
language, not its induced nonself classification region.

L10 establishes the following constructive bounds:

| Operation | Time | Source |
|---|---|---|
| Compile exhaustive r-chunk classification | $O(n\ell r|\Sigma|)$ | Theorem 3.1 |
| Compile valid r-contiguous detector language | $O(n\ell r|\Sigma|)$ | Theorem 4.1 |
| Compile exhaustive r-contiguous classification | $O(n\ell r|\Sigma|)$ | Theorem 4.6 |
| Classify one string after compilation | $O(\ell)$ | §§3–4 |
| Compile finite-automaton alternative | $O(n\ell r^2|\Sigma|)$ | Corollary 4.7 |

Here $n=|S_n|$. The Mealy-automaton classification
bound assumes unit-cost integer addition; Corollary 4.7
removes this particular assumption.

The constructions exploit explicit access to training
strings, substring structure and symbolic matching rules.
They do not require target samples, candidate rejection,
or an oracle for the true self set.

**Derivation — matched classification control.**

Define $E_i=g_i(V)$. Exhaustive r-contiguous detection
implements

$$
h(x)=\bigvee_i[g_i(x)\in E_i].
$$

An equivalent direct constraint model accepts modeled
self precisely when

$$
\bigwedge_i[g_i(x)\notin E_i].
$$

Both decisions can use the same compiled state and
evaluation procedure with reversed output semantics.

Unlike the r-chunk case, $E_i$ need not equal
$\Sigma^r\setminus P_i$. An absent substring may not
extend to a valid full-length detector.

L10 Fig. 2 provides an explicit example: for the stated
training set, aaaaa is classified as nonself by exhaustive
3-chunk detection but as self by exhaustive 3-contiguous
detection. Compilation preserves this difference and does
not remove structural holes.

**Derivation — constructive sampling control.**

L10 Corollary 4.4 counts valid detectors using its
acyclic graph. Weighting each outgoing edge by its
number of valid length-l completions permits exact
uniform conditional sampling from $V$ without rejection.
Unconstrained terminal suffixes are sampled uniformly.

This sampling extension follows from the counting
construction; it is not a separately established runtime
result of L10. Account for integer bit lengths, random
bit generation and explicit output costs.

**Comparative limitation.**

Polynomial compilation is not proof of universal
dominance over rejection. Table 1 compares worst-case
asymptotic runtimes, and the complete compiled
classification need not match the decisions of a small
sampled repertoire.

Use three distinct construction controls:

- Explicit conditional generation at matched repertoire
  distribution.
- Implicit compilation at matched exhaustive
  classification.
- Direct constraint recognition at matched information
  and decision semantics.

Where implicit deployment is infeasible, justify that
restriction independently and retain the strongest
feasible explicit construction alternatives.

Do not treat efficient string-based negative selection,
avoidance of explicit repertoire enumeration, or
linear-time exhaustive classification as candidate
original contributions.


### Generation and coverage (identities)

For iid candidates from proposal $P_D$, $p=\Pr(d\in D_n)>0$. Independent rejection sampling requires $E[N]=M/p$ draws for M survivors; variance $M(1-p)/p^2$. If p=0, no survivors. Deduplication, adaptive proposals, selection for coverage or finite budgets change these formulas. Match comparisons are not equal to draws; count early exits and per-draw costs.

For a fixed object x and iid conditional survivors, $q(x)=\Pr(x\in A_d\mid d\in D_n)$; $\Pr(h_R(x)=1)=1-(1-q(x))^M$. Average over actual encounter distributions for detection and false alarms separately. Do not substitute mean q into the nonlinear formula or assume independent match events across different objects. With more training examples, valid supports may shrink; q need not change monotonically because conditional proposal changes. Under iid sampling, a fixed detector with self-match mass a survives n tests with probability $(1-a)^n$. Selection over many detectors requires held-out evaluation; empirical safety is not a generalization guarantee.

### Residual construction feasibility: opaque validity oracles (Q2)

Let $D$ contain $N$ individually accessible detectors,
of which an unknown subset $V$ of size $k>0$ is valid.
Assume deterministic validity queries, no informative
structure linking untested candidates, and correctness
over arbitrary valid subsets, including the empty set.

Under a uniform $k$-subset analysis, after $j$ distinct
failed queries each untested candidate has conditional
validity probability $k/(N-j)$.

For a budget of $b\le N$ validity queries, the maximum
average success probability is

$$
1-\frac{\binom{N-k}{b}}{\binom{N}{b}}.
$$

Randomized enumeration without replacement attains
this bound for every fixed valid subset of size $k$,
and returns a uniform valid detector conditional on
success.

Its expected number of validity tests is

$$
E[Q]=\frac{N+1}{k+1}.
$$

Independent rejection requires $N/k$ expected draws.
Caching validity results removes redundant tests, at
an auxiliary-memory cost.

These results concern unstructured search, not
complementary recognition specifically. They provide
a conditional justification for empirical screening,
not a universal lifecycle advantage.

L05 §2.2 already recognizes the applicability of
generate-and-test construction to arbitrary matching
rules and the potential superiority of structured
construction.

No empirically supported intermediate access model
has been identified that motivates a consequential
new construction-specific comparison. Retire Q2
from active investigation without claiming universal
equivalence or constructive dominance.

### Local certificates (identity and candidate research direction)

A partitioned self-union $S=\cup_i S_i$ needs a conjunction of nonmatches to establish nonmembership unless a routing/coverage guarantee or other representation is available. A target union permits an existential positive witness. However normality expressed as conjunction of necessary conditions permits the same local violation witness. A shared object may need costly broadcast; a target no-match is not evidence of safety unless coverage and observation are assured. The claimed asymmetry is about certificates under a specified access model, not AND versus OR per se.

Negative control: S={00,11}, T={01,10}; one-bit local observations occur in S for both values at either site. No sound local target certificate exists without additional features or communication. Generalize via local indistinguishability: a sound local detector's positive observations must be absent from the projection of S. The union of all such local certificates defines an upper bound; prove precisely for the chosen model. Compare with distributed monitoring and knowledge compilation before claiming novelty.

## Lifecycle economics

For architecture a over horizon H (or N encounters):

$C_a=B_a+D_a+M_a(H)+O_a(H)+L_a(H)$.

B construction/education; D deployment; M storage/renewal; O match compute, routing, communication and latency if priced; L decision losses. Record raw vector separately (match count, candidate count, bytes/bit operations, message bytes, wall time, coverage, delay, false positives, false negatives, abstention). Avoid double-counting latency or memory. Define units and weights as scenarios, not biological estimates. Common weights across systems.

For binary decisions with prevalence pi, error loss per encounter $\ell=\pi c_{FN}FNR+(1-\pi)c_{FP}FPR$; add abstention/delay with mutually exclusive decision states or explicitly additive losses. Unknown target distribution: use several prespecified alternatives or sensitivity bounds; not estimable from self samples alone. Calibrate with held-out self; target data unavailable to equal-information learners for tuning (oracle evaluation only).

Stationary linear special case $C_a(N)=F_a+Nv_a$. When $F_c>F_d$ and $v_c<v_d$, crossover $N^*=(F_c-F_d)/(v_d-v_c)$. Other sign cases: one dominates or equal costs; no positive crossing if costs move in same direction. Elementary arithmetic, not result. Derive differences from explicit architecture and sample process; compare with best feasible comparator (including same deployed model constructed differently). Do not assume free distribution, cheap local matches, or universal repeated use. For uncertain coefficients display Pareto frontiers and regions of weight space; report no robust winner if plausible ranges disagree.

## Research targets and checks

1. Characterize cover/certificate sizes and impossibility under finite access and language constraints, then connect them to education feasibility.
2. Derive a minimal encounter model linking local coverage, response deadline, communication and cost. Hold output semantics constant; record both alert and clearance effort.
3. Separate the cost of constructing identical target supports via rejection versus deterministic generation or compilation (same data/oracle access). If equivalent, report architecture advantage only.
4. Predict crossover regions using quantities estimable at training time, or explicitly mark oracle-only explanations. Validate on unseen geometry/encounter regimes. A fitted phase diagram alone is descriptive.


## Existing catalog anchors

See frozen parent catalog entries: immune negative selection, negative selection algorithms, calibration under asymmetric knowledge, positive–negative representational duality, coverage/exposure, survival is not success, discriminatory power/test cost, semantic vs operational exclusion, selective resampling, and deferred commitment. They motivate the model; cite primary papers in the report, not the catalog as scientific evidence.

## Claim ledger (initial)

| Claim | Status | Evidence / next check |
|---|---|---|
| Exact logical complementation gives no intrinsic membership advantage | Elementary identity | Formalize representation assumption |
| Random rejection has M/p generation burden | Elementary identity | Check implementation with exact finite draws |
| Local positive witnesses can reduce coordination | Established possibility / scope uncertain | L02–L05, L15–L16; precise comparison required |
| Negative education offers an advantage over feasible equal-information constructive alternatives under independently justified constraints | Unresolved; investigation retired | Opaque-oracle screening is conditionally query-optimal, but no consequential original model family survives the feasibility audit |
| Biological architecture is optimal | Not claimed | Outside scope |

At G2 replace this ledger with exact propositions, assumptions, proofs or counterexamples, evidence IDs and predicted effects. Use Git history for superseded versions.
