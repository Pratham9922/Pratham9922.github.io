---
title: One bad seed
description: Four out of five runs looked fine. The fifth is why I no longer trust a single training run.
date: 2026-08-17
draft: true
---

I was testing how often a small driving agent should refresh its *target network*, the frozen copy of itself it learns from. I ran every setting five times, changing only the random seed.

With a refresh every 20 steps, the five runs landed close together: an average score of 44, give or take 4.5. With a refresh every 500 steps, the average was −3.6, give or take 76.

That spread isn't five mediocre runs. Four were fine, and one fell apart completely, finishing at −155. If I'd run it once, I'd have had a four in five chance of calling the setting safe.

## The average lied too

I also measured how much each agent overestimated its own chances. My first pass averaged that error across seeds, and a technique called Double DQN looked like it had fixed 99% of the problem.

It hadn't. Some seeds were too optimistic and others too pessimistic, and they cancelled out. Measured properly, the improvement was 30%. It's real, and it showed up in all five seeds, but it's a different story.

## What I do now

I run at least five seeds, look at every one, and compare them in pairs before I believe an average. Five still isn't many. The [full results](https://github.com/Pratham9922/Self-Driving-Car-RL/blob/main/RESULTS.md) are on GitHub.
