---
title: Two scaling rules that break on small models
description: I trained 63 tiny language models on a MacBook Air to see whether two well-known results still hold.
date: 2026-07-22
draft: true
---

There are two numbers everyone who trains language models learns early. Show the model about **20 tokens of text per parameter**, and don't worry about **repeating your data up to four times**, because it costs almost nothing.

Both come from careful papers, the first by [Hoffmann and colleagues](https://arxiv.org/abs/2203.15556) and the second by [Muennighoff and colleagues](https://arxiv.org/abs/2305.16264). But the repetition result was measured on models with at least 400 million parameters. I have a fanless laptop with 16 GB of memory, so I wanted to know what happens at the other end.

## The setup

I trained 63 transformers, from 0.43 to 49.6 million parameters, on TinyStories. It took about 150 hours of GPU time on an M4 MacBook Air, and the machine ran out of battery more than once along the way.

## Twenty tokens isn't a constant

For each compute budget, I trained several model sizes and looked for the one with the lowest loss. If the rule held, the best ratio would sit near 20 every time.

![Loss against model size for each compute budget, with the lowest point marked on each curve](./images/isoflop.png)

It started at 146 tokens per parameter and fell to 25 as the budget grew. The best model size scales as

$$
N_{\text{opt}} \propto C^{0.79}
$$

where Chinchilla found an exponent of 0.49. At this size and on data this simple, extra compute should mostly go into a bigger model.

## Repetition isn't free when you're tiny

Next I held compute fixed and shrank the pool of unique text, so the model saw the same stories 2, 4, 8 or 16 times.

![Extra loss from repeating data, for four model sizes](./images/repetition.png)

Above 7 million parameters, four passes cost almost nothing, just as the paper says. Around 1 to 3 million, only two passes are free.

## What I'd be careful about

TinyStories is synthetic and easy, so these exact numbers belong to this dataset. The trend across sizes is the part I'd trust. The code and every run are [on GitHub](https://github.com/Pratham9922/chinchilla-laptop-scaling).
