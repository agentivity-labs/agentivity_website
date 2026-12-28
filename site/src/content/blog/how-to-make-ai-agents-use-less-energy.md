---
title: "Why AI agents use so much energy, and how to make yours use less"
seoTitle: "How to Reduce AI Energy Use: What Works for AI Agents"
description: "An AI agent can use far more energy than a chatbot question. See what researchers measured, and why a smaller AI model does not always use less."
pubDate: 2026-10-24
updated: 2026-12-25
author: "Agentivity Team"
tags: ["misc"]
thumb: "/media/blog/thumbs/how-to-make-ai-agents-use-less-energy.jpg"
image: "/media/blog/energy/cover.png"
imageAlt: "An AI agent and the calls it makes to the AI model. One call is replaced by a simple rule, and the energy needle goes down."
lang: en
faq:
  - q: "How much energy does AI use?"
    a: "It depends on the task. In August 2025, Google said that a typical text question to its Gemini app uses 0.24 watt-hours. That is Google's own figure, for its own app. A long task done by an AI agent can use much more."
  - q: "Do AI agents use more energy than a chatbot?"
    a: "Usually yes, because an agent calls the AI model several times for one job. In one study, two demanding kinds of agents used 62 to 136 times the energy of one simple answer from the same model. A simple agent uses much less than those."
  - q: "Does a smaller AI model use less energy?"
    a: "For each call, usually yes. For a whole job, not always. On a long job, a small model can make more mistakes and start again, and each new try uses energy too. Count how many tries you need for one finished job."
  - q: "What is green AI?"
    a: "Green AI means that you look at the energy an AI system uses, and not only at the quality of its answers. In practice, you use AI only where it helps, and you choose the lightest way to get a good result."
  - q: "How can I measure the energy my AI agents use?"
    a: "You usually cannot measure it directly, because the model runs at your provider. You can follow the number of calls and tokens instead. If they go down for the same work with the same model, the energy normally goes down too."
---

An AI agent uses much more energy than a question to a chatbot, because it calls the AI model again and again to finish one job. This article shows what researchers measured, which calls you can remove, and why a smaller model sometimes makes things worse.

How much energy does AI use for one question? [Google published a figure](https://arxiv.org/abs/2508.15734) in August 2025. A typical text question to its Gemini app used 0.24 watt-hours, about the same as nine seconds of television. That is very little. But an agent does not ask one question.

To reduce AI energy consumption, and the environmental impact of AI that comes with it, you do not need to know about data centres. You need fewer calls, shorter texts, and less work done twice. You decide these things yourself when you build the agent.

## How much more energy an AI agent uses than a chatbot

In one study, AI agents used 62 to 136 times more energy than a simple answer from the same AI model. [The researchers](https://arxiv.org/abs/2506.04301) gave difficult questions to two kinds of agents that try, check and try again. They measured the electricity of the graphics chips that ran the model.

Do not use this number for every agent. These two were chosen because they think a lot, and most agents at work are simpler. But the reason is the same for all of them. A chatbot answers once. An agent reads the request, uses a tool, looks at the result and decides what to do next. After each step, it calls the model again.

So the question is not "how big is one call?". It is "how many calls does this job really need?".

<figure>
<a href="/media/blog/energy/many-calls.svg" target="_blank" rel="noopener" title="Open the diagram larger"><img src="/media/blog/energy/many-calls.svg" alt="A chatbot question needs one call to the AI model. A job done by an AI agent needs several, and one of them is crossed out because a simple rule can do it." width="1200" height="675" loading="lazy" decoding="async" /></a>
<figcaption>Each box is a call to the AI model. The crossed one is not needed.</figcaption>
</figure>

## Why a smaller AI model does not always use less energy

You can take a smaller AI model to use less energy, but be careful: in the end, it can use more. Of all we read for this article, this is the most interesting part.

The first half is true. For one call, a small model needs less energy than a large one. So the usual advice is to take the smallest model you can. The problem is that an agent does not make one call. It works in steps, and one bad step can spoil the whole job.

Let's take two models. The small one gets each step right 95 times out of 100, and the larger one 99 times. For one question, you would not see the difference. Now look at what happens when the job gets longer.

| Length of the job | Small model: jobs done right at the first try | Larger model: jobs done right at the first try |
|---|---|---|
| 1 step | 95 out of 100 | 99 out of 100 |
| 20 steps | 36 out of 100 | 82 out of 100 |
| 100 steps | Fewer than 1 out of 100 | 37 out of 100 |

The small model did not become worse. The job became longer, and there were more chances to make a mistake. Each time it fails, the agent has to start again, and the energy of the first try is lost. (The two models are invented, and we suppose that one mistake is enough to fail. The calculation is simple: 95% multiplied by itself, once for each step.)

Researchers have seen it with real models. In [a 2026 study](https://arxiv.org/abs/2610.19345), they measured the energy of each finished job, with the failed tries included. On a job of 20 steps, a small model used a tenth of the energy of a large one. On a job of 100 steps, a very small model used almost four times more than a bigger one. It was a small test, on two artificial tasks, but it shows that the winner can change with the length of the job.

<figure>
<a href="/media/blog/energy/small-or-large.svg" target="_blank" rel="noopener" title="Open the diagram larger"><img src="/media/blog/energy/small-or-large.svg" alt="On a short job, the small AI model succeeds at once and uses less energy. On a long job, it fails three times before it succeeds, and uses more energy than the larger model." width="1200" height="675" loading="lazy" decoding="async" /></a>
<figcaption>An illustration, not a measurement: each failed try uses energy too.</figcaption>
</figure>

## How to know if a smaller AI model is enough for your job

Test the small model on ten real jobs, and count how many times it has to start again. Do not look at the energy of one call. Look at how many tries you need for one finished job.

If it succeeds at the first try almost every time, keep it. This is often the case for short jobs, such as sorting messages or finding a date in a text. You do not need a large model to read a date.

If it needs two or three tries, you have a choice. You can take a larger model for this agent. Or you can cut the job into shorter parts, and check the result after each one. A mistake is then found early, and you repeat one part, not the whole job. The same study says that shorter tasks are better for small models.

There is one more trap. A small model can fail without telling you, and give you a wrong answer that looks right. If a person has to correct it, that is a failed try too, so count it. In a team, each agent can have its own model. You can use a small one for the simple jobs, and keep the larger one for the long ones.

## Which steps of the work do not need AI at all

A step does not need AI when a simple rule can do it. Is the form complete? Is the amount above the limit? Who should receive the result? A rule answers these questions in the same way every time, and it does not call any model.

We see it in our own example that [screens CVs](/blog/ai-cv-screening/). The AI reads each CV, because reading needs understanding. But a small program calculates the total, and two fixed limits decide what happens next. We did it to have a result we can explain, and it also removes calls.

You can do the same with your agent. Write down what it does, step by step, and mark the steps where it really has to understand something. The others can go into an [automation](/workflows/), where forms, conditions and approvals run without AI.

## How to give an AI agent less to read

An AI agent reads everything you send it, each time it calls the model. If you give it an 80-page document to answer one question, it works on 80 pages, and perhaps more than once.

There is a better way. Put the document in a [Knowledge Base](/docs/agents/give-memory-and-knowledge/). When the agent has a question, it searches there and receives only the few passages that can help. The answer is often better too, because the important sentence is not hidden in the other 79 pages.

Long conversations have the same problem. In a [group discussion between agents](/blog/how-ai-agents-work-together/), each one reads what all the others said, so every turn is longer than the last one. If the job does not need a discussion, let the agents work one after another. And if you keep the discussion, set a maximum number of turns.

## Why an AI agent that fails uses the energy twice

When an agent gives a bad answer and starts again, the same job uses its energy twice. Other researchers [measured failed tries](https://arxiv.org/abs/2605.22883), and each one added about as much energy as a complete one. This is true for a large model too. So the best way to use less is often to make the agent succeed the first time.

Most failures begin in the instructions. Before you use an agent every day, test it on a few real cases. Correct one sentence, and test again. A few tests today can avoid many bad runs later. We show how to do it in [how to build an AI agent without code](/blog/build-ai-agent-team-without-code/).

There is also work that succeeds, and that you do again anyway. An agent does not remember yesterday's work if you do not keep it. Ask it to write its results in a table: the invoices it has read, the customers it has checked. Tomorrow, it can look at the table and skip what is already done.

## What nobody can tell you about your own AI agents' energy

Nobody can give you the exact energy of your own agents, and we cannot either. The model runs at the provider you chose, and it depends on their machines, on the model and on your texts. If someone gives you a precise number, ask how it was measured.

But you can see if you are going in the right direction. In Agentivity, [the monitoring pages](/monitoring/) show the calls and the tokens of each agent, day by day. A token is a small piece of a word, and it is how AI models count text. You can also see where the tokens of a team go, member by member. You will often find one agent that uses more than all the others. Begin with that one.

As for us, a hosted Agentivity workspace goes to sleep when nobody uses it. We also give 1% of our revenue to remove carbon from the air. It does not make Agentivity carbon neutral, and we say so on [our climate page](/climate/).

People often speak of green AI as if it were only a question for the big providers. But a part of your AI energy use is in your hands. Open the agent you use the most, and look for one call that it does not need.
