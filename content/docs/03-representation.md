---
title: "Positive and complementary representations"
weight: 30
---


## 3.1 Description depends on the language

If a model must enumerate the states of a finite universe, representing a class with five elements can be cheaper than representing its complement with ninety-five. This is not an intrinsic property of logical negation: a general membership predicate for either class can be negated to describe the other, with only the additional cost of negation if the language permits it. Representation advantages arise when the available language, operations or access constraints make one description easier to use.

![A 100-state universe with five target states](/figures/F03-enumeration.svg)

*Figure F03. Illustrative exact enumeration: five target states versus ninety-five known states. Both lists describe the same partition when membership negation is allowed. This is a count example, not a universal memory comparison.*

## 3.2 Position-specific detectors

Consider binary strings of length $\ell$. For a window of length $r$, with $1\le r\le\ell$, let $g_i$ extract the substring at position $i$ and let $t=\ell-r+1$ be the number of windows. Define the observed set $P_i=g_i(S_n)$. An r-chunk detector is a pair $(i,u)$ that matches precisely when $g_i(x)=u$.

A direct constraint model accepts an object if every observed substring belongs to its corresponding set $P_i$. The complete complementary r-chunk repertoire contains each pair $(i,u)$ for which $u\notin P_i$. Its target prediction is

$$
h(x)=\bigvee_{i=1}^{t}[g_i(x)\notin P_i].
$$

The two schemes therefore induce exactly the same accepted language, the crossover closure

$$
CC_r(S_n)=\bigcap_{i=1}^{t}g_i^{-1}(P_i).
$$

This is the r-chunk equivalence established in L02 §IV-D, Theorems 4.2–4.3. It is an equivalence of modeled classifications, not necessarily of the true partition. A full-length contiguous detector has different semantics (Chapter 4).

## 3.3 The detector-count crossover

The complete explicit observed and absent chunk lists have counts

$$
N_P=\sum_{i=1}^{t}|P_i|,\qquad N_N=t2^r-N_P.
$$

Under independent uniform draws of full binary strings, a particular chunk is missing at its position with probability $(1-2^{-r})^n$. Linearity of expectation gives the expected count crossover at

$$
n^*=\frac{\ln(1/2)}{\ln(1-2^{-r})}\approx(\ln 2)2^r.
$$

L02 §V-A (Eqs. 1–3) reports this count relationship; reduced repertoires retain a similar crossover under the paper's approximation. For example, $r=3$ gives $n^*\approx5.19$ draws. Window overlap does not prevent the expectation calculation, but affects dependencies and variance. The threshold is not a lifecycle or accuracy threshold. A bitmap of observed chunks can implement either polarity with the same lookup and storage mechanism.

![Expected positive and negative list counts as a function of sample size](/figures/F04-crossover.svg)

*Figure F04. Analytical prediction for $r=3$, normalized per window. Independent uniform full-string draws; no experimental measurements.*

## 3.4 What the literature does and does not establish

L02 analyzes representation-dependent trade-offs and structural holes under particular matching rules. It does not establish a universal negative-selection advantage, nor does it measure a comprehensive lifecycle or coordination advantage. The prior theory contains a caution about extending the r-chunk detector-complement identity to full-length detectors; verify the exact published statement before discussing it (T03).

## 3.5 Open questions

T03 verifies L02, works through a small exact example and examines skewed sampling. Explain whether an apparent size advantage persists with indexed or bitmap storage. The exact and stochastic reproduction belongs in Chapter 9, not here.
