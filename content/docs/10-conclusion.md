---
title: "A Final Word on Negative Selection"
weight: 101
---

After all this mathematics, all these examples, and all this investigation, what are we left with?

Is negative selection a good idea?

I think it is. In fact, I think understanding its limitations makes the idea more interesting, because we can begin to appreciate what is genuinely remarkable about it and where its possibilities lie.

When I first encountered negative selection, I was fascinated by the idea that a system could prepare itself for an unknown future by generating recognition capabilities and eliminating those that behaved inappropriately. Rather than designing a recognizer for every possible encounter, we might discover a collection of recognizers capable of responding to things we have never seen.

That possibility remains fascinating.

## What we have gained

We now know that there are several distinct ideas contained within the original biological inspiration.

The first is that we can sometimes simplify a recognition problem by describing what lies outside a known class rather than describing the class itself.

The second is that we can discover recognizers through generation and testing rather than constructing them deliberately.

The third is that we can prepare recognition capabilities in advance and distribute them to where they will be needed.

Each of these ideas offers something potentially valuable to an engineer. They can also be used independently or combined with other techniques.

We have seen that complementary representations can genuinely require fewer descriptions. We have seen how the effort required to discover acceptable recognizers can be understood mathematically. We have seen how a collection of recognizers can respond to objects that were never encountered during education. And we have seen how local recognition can offer advantages under suitable operating conditions.

These are useful results. They give us more than an appealing metaphor.

We also understand why none of these advantages is automatic. Knowing what something is not does not tell us everything about what it is. A compact representation need not be cheap to construct. A recognizer that passes education need not recognize anything useful. A collection of local recognizers need not possess the information required to make a correct decision.

These findings should not discourage us from exploring the idea. They should help us explore it more intelligently.

## Where I would look for opportunities

If I were looking for an application of negative selection, I would be particularly interested in problems where there is a difference between our ability to generate and test recognizers and our ability to design them.

Imagine that we can readily produce candidate recognition mechanisms. We can present them with examples and observe their responses. But predicting their behavior from their descriptions is difficult, and deliberately constructing a recognizer with the desired properties is harder still.

In such a situation, selective elimination may be a very natural construction mechanism.

Molecular recognition provides an intriguing example. A candidate molecule may be relatively easy to specify while its binding behavior is much harder to predict. Empirical selection allows us to investigate that behavior directly. The molecular example in this book combines several selection mechanisms, including testing against unwanted binding, rather than relying on negative selection alone.

Could we find similar opportunities in configurable physical computing? Could we discover useful sensing or recognition mechanisms by testing candidate configurations rather than attempting to model and design every aspect of their behavior?

I think these are worthwhile questions.

There are also opportunities in more conventional software systems. Sometimes generating and testing candidates is inexpensive enough that a simple approach is entirely appropriate. Sometimes a complementary representation is attractive even though we can construct it directly. Sometimes the most valuable idea is to prepare recognition capabilities in advance and deploy them close to the observations they will examine.

We should not feel obliged to implement the entire immune-inspired mechanism to benefit from it.

## If you want to use negative selection

Start with a problem that you find interesting.

Ask what you want the system to recognize, what examples you can provide, and what you expect a recognition event to accomplish.

Then think about the recognizers themselves. Can you generate a diverse collection? Can you test their behavior economically? Are they capable of distinguishing the things that matter to you? Would it be difficult to obtain those same recognition capabilities through deliberate construction?

If the answers are encouraging, build a small example. Examine what the retained recognizers actually recognize. Investigate the encounters they miss and the acceptable behavior to which they respond inappropriately. Measure the effort required to obtain them. Compare the resulting system with other ways of solving the same problem.

You may discover that negative selection is well suited to your problem. You may discover that a combination of selection and deliberate construction works better. Or you may find that the most useful part of the original idea is complementary representation or distributed recognition.

All of these are worthwhile outcomes.

The mathematics and computational experiments in this book do not establish a superior real-world negative selection system. What they provide is a foundation for understanding these possibilities, identifying the important questions, and making informed choices.

## An idea worth exploring

More than twenty years after I first encountered negative selection, I still find the idea compelling.

I no longer think its greatest appeal lies in the prospect of a general-purpose algorithm for recognizing the unknown. The problem is more interesting than that.

What fascinates me is the possibility of building useful recognition capabilities that we do not know how to design deliberately. We might be able to discover them through generation, testing, and selection, and then organize them into systems capable of doing something valuable.

We now have a clearer understanding of what would make this possible, what might make it difficult, and what alternatives we should consider.

There is much about the idea that remains worth exploring.

I hope this book gives you both the enthusiasm to explore it and the understanding to do so well.
