---
title: "Architecture and lifecycle economics"
weight: 60
---


## 6.1 Local evidence

A local positive witness can allow immediate action without waiting for a centralized model. For a partitioned known-class union $S=\bigcup_i S_i$, establishing nonmembership may require checking all partitions absent routing or other guarantees. But if normality is expressed as a conjunction of necessary constraints, any local violation supplies an equivalent positive witness. The benefit is an access and representation property, not logical OR by itself.

With local observation $g_i(x)$, a sound local target predicate can only accept observations absent from $g_i(S)$ under exact known-class knowledge. The union of all such local cylinders is an upper bound on sound recognition at that access level. The correlated-bits counterexample in Chapter 5 shows why communication or richer observations may be indispensable.

![Local constraint and local detector architectures](/figures/F07-locality.svg)

*Figure F07. The same local alert can be supplied by a direct constraint violation or a complementary detector. A no-match is not a clearance unless observation and coverage justify it.*

L02 and L05 motivate distributed recognition but do not establish a matched communication advantage. L03 and L11 are candidate sources for architectural evidence; L16 is a possible direct distributed comparator.

## 6.2 Cost accounting over a lifetime

For architecture $a$ and horizon $H$, use the accounting model

$$
C_a(H)=B_a+D_a+M_a(H)+O_a(H)+L_a(H),
$$

where $B$ is construction, $D$ deployment, $M$ maintenance and storage over time, $O$ operational resources, and $L$ decision losses. This sum is meaningful only after compatible units or scenario weights are specified. Preserve raw cost vectors (tests, bytes, messages, latency, errors and abstentions) before scalarizing.

For binary classification with target prevalence $\pi$, per-encounter expected error loss is

$$
\mathcal L=\pi c_{FN}\,FNR+(1-\pi)c_{FP}\,FPR.
$$

Use disjoint decision states or explicitly additive costs for escalation, delay and abstention. Neither prevalence nor target errors are generally estimable from known-class samples alone.

In a stationary linear model with $N$ encounters, write $C_a(N)=F_a+Nv_a$. If complementary architecture $c$ has larger upfront cost than direct architecture $d$ but smaller per-encounter cost, their crossover is

$$
N^*=\frac{F_c-F_d}{v_d-v_c}.
$$

![Illustrative lifecycle cost crossover](/figures/F08-lifecycle.svg)

*Figure F08. Hypothetical accounting: $C_d=500+2N$, $C_c=5000+0.5N$, with a crossover at 3,000 encounters. Equal decisions and chosen unit costs are assumptions; this is arithmetic, not evidence of an operational advantage.*

## 6.3 Change and renewal

Normal-class changes may invalidate a previously tolerant repertoire; target changes may alter encounter-weighted coverage without altering tolerance. Reevaluate false alarms, misses, adaptation delay and repair costs under specified changes. Direct and complementary models both may permit local repair. A cheap initial construction can become expensive over a short lifetime. This chapter does not assume either approach adapts faster.

## 6.4 Open questions

T06 verifies architectural claims and defines a small cost vector that can be measured in the toy model without arbitrary weights. A distributed extension is conditional: do not build a network simulator if a local-observation counterexample and simple message accounting suffice. Include both alert and clearance costs.
