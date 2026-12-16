---
title: "What We Know"
weight: 8
---

Can we build useful recognition systems by teaching them what not to recognize?

The answer is yes. Under the right conditions, generating candidate recognizers, testing them against examples of acceptable behavior, and retaining those that pass can provide a useful way of preparing for unfamiliar encounters. We can also sometimes benefit from describing what lies outside a known class rather than describing the class itself.

These are exciting possibilities. Understanding when they work, why they work, and when another approach would work better is the subject of this book.

## We can discover recognizers rather than design them

Perhaps the most compelling idea inspired by negative selection is that we may be able to obtain useful recognition capabilities without knowing precisely how to design them.

If candidate recognizers are readily generated and their behavior can be tested, selective elimination offers a way of discovering candidates that satisfy our tests. This is particularly interesting when the recognizers are physical mechanisms whose behavior is difficult to predict from their descriptions.

Even in a conventional computational system, simple generate-and-test construction can be perfectly reasonable when candidates are inexpensive to generate and test, acceptable candidates are sufficiently common, and we need only a modest collection.

When we understand the structure of the recognition problem well enough, however, we may be able to construct suitable recognizers directly, combine search with deliberate design, or perform the recognition task without constructing individual recognizers at all.

[Chapter 4](04-construction.md) establishes the mathematical foundations of these construction choices.

## Sometimes the complement is easier to describe

There are circumstances in which describing what lies outside a known class requires fewer descriptions than describing the class itself.

This creates an opportunity to store, distribute, or use recognition information differently. In some recognition languages, exposure to more examples can make the complementary representation smaller while making the corresponding positive representation larger.

But the advantage depends on the language in which we describe objects and the way we implement recognition. A smaller collection of descriptions is not necessarily cheaper to construct, store, or use. Indeed, the same education process that leaves fewer acceptable candidates can make those candidates harder to discover through random screening.

[Chapter 3](03-representation.md) and [Chapter 4](04-construction.md) explain these relationships.

## Recognition can extend beyond what we have seen

A recognizer need not respond only to individual objects it has encountered before. It may respond to many objects that share some property. This allows a collection of recognizers to prepare for encounters with objects that were never presented during education.

This is one of the attractive possibilities of negative education. Its success depends on whether the properties that recognizers respond to are meaningful for the problem.

Passing tests against known examples does not establish that a recognizer will tolerate every legitimate future encounter. Nor does it establish that the recognizer will detect the things we care about. Some distinctions may be impossible to make using the observations or recognition mechanisms available to us.

The opportunity is therefore to combine informative examples, useful recognition mechanisms, and effective selection. We cannot obtain reliable knowledge about the unfamiliar simply by generating more recognizers.

[Chapter 2](02-formal-problem.md) and [Chapter 5](05-coverage-learning.md) establish what can and cannot be inferred.

## We can prepare recognition and bring it to where it is needed

A collection of recognizers can be prepared in advance and placed close to the observations it will examine. In suitable systems, this may allow useful decisions or alerts to be produced locally, reducing the need to transmit and centrally process every observation.

The potential benefits depend on what can be recognized locally, how the system interprets recognition events, how often the prepared recognizers are reused, and how expensive they are to maintain.

These architectural opportunities are worth investigating whether the recognizers are obtained by negative education, direct construction, or a combination of methods.

[Chapter 6](06-architecture-economics.md) examines these opportunities and their costs.

## The problem must fit the mechanism

Negative selection is not a general-purpose recipe for anomaly detection. It is one possible way of constructing recognition systems, with particular strengths and requirements.

The most promising reason to investigate it is not simply that examples of undesirable behavior are unavailable. It is that some useful recognition capabilities might be easier to discover through generation and testing than to construct deliberately.

The mathematical arguments, exact examples, and computational experiments in this book explain why these distinctions matter. They establish useful properties of the mechanisms under specified conditions. They do not establish that negative selection is superior in a particular real-world application.

[Chapter 7](07-conditions.md) brings the findings together into a practical framework. [Chapter 8](08-model-system.md) and [Chapter 9](09-experiments.md) examine selected results computationally, and [Chapter 10](10-applications.md) explores their engineering implications.

The encouraging conclusion is that we do not have to reproduce the immune system to benefit from its ideas. We can choose the mechanisms that suit our problem, combine them with other approaches, and investigate the advantages that matter to us.

This book provides the reasoning and tools for making those choices.

[Continue to the introduction](00-introduction.md).