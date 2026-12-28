---
title: "5 ways AI agents work together, and how to choose yours"
seoTitle: "Multi-Agent Orchestration: 5 Patterns Explained"
description: "One after another, at the same time, with a handoff, in a discussion or under a manager: the 5 AI agent orchestration patterns, and how to choose yours."
seoDescription: "Multi-agent orchestration in 5 patterns: one after another, at the same time, with a handoff, in a discussion or under a manager. How to choose yours."
pubDate: 2026-10-10
updated: 2026-12-25
author: "Agentivity Team"
tags: ["basics", "teams"]
thumb: "/media/blog/thumbs/how-ai-agents-work-together.jpg"
image: "/media/blog/five-ways/cover.png"
imageAlt: "The five ways AI agents work together, as small graphs: sequential, concurrent, handoff, group chat and manager-led."
lang: en
video:
  url: "https://www.youtube.com/watch?v=VCm9BvroE5M"
  uploadDate: 2026-12-07
  name: "When One AI Agent Isn't Enough: How AI Agent Teams Work"
  duration: "PT8M"
  chapters:
    - { at: 0, name: "Intro" }
    - { at: 40, name: "One Mission, One Agent" }
    - { at: 54, name: "So Why A Team?" }
    - { at: 111, name: "The Virtuoso" }
    - { at: 135, name: "The Conductor" }
    - { at: 192, name: "Reason 1: Everyone Has Their Job" }
    - { at: 218, name: "Reason 2: You Stay In Control" }
    - { at: 236, name: "Reason 3: More Cases Covered" }
    - { at: 254, name: "Reason 4: More Reliable" }
    - { at: 277, name: "Reason 5: A Second Pair Of Eyes" }
    - { at: 302, name: "Five Ways To Work Together" }
    - { at: 433, name: "Wrap-Up" }
faq:
  - q: "What is an orchestrator agent?"
    a: "It is the manager of a team of AI agents. It reads the request, sends each part to the right specialist, reads the result and decides what happens next. It does not do the specialists' work itself."
  - q: "Sequential or concurrent: which is faster?"
    a: "Concurrent, because all the agents start at the same time. Sequential is slower, because each agent waits for the one before. Choose concurrent only when no agent needs the result of another one."
  - q: "Handoff or group chat: what is the difference?"
    a: "In a handoff, one agent works at a time, and it can pass the request to a specialist. In a group chat, all the agents read the same discussion and answer in turns. Use a handoff to find the right specialist, and a group chat to improve an answer."
  - q: "Do I need code to make AI agents work together?"
    a: "No. In the Agentivity Studio, you create a team, choose one of the five ways from a list, and add your agents. You can also describe the work in your own words and let Winston, the AI builder, prepare the team."
  - q: "When is one AI agent enough?"
    a: "When the job needs one set of tools and one set of rules. Start with one agent. Build a team when you keep adding tools and rules that belong to different jobs."
  - q: "Can I change the way my agents work together later?"
    a: "You choose it once, when you create the team. To try another way, create a second team with the same agents and compare the results. The agents keep their instructions and their tools, so you do not build them again."
---

One AI agent can do a lot. But when a job needs several agents, you have to decide who works first, who checks, and who has the last word. This article shows five ways to organise them, and how to choose yours.

People who build these systems call this multi-agent orchestration. The word is heavy, but the idea is simple. The agents can work one after another, or all at the same time. They can pass a request to the right specialist, discuss it together, or follow a manager. These five ways cover most teams of agents, and you can mix them. In Agentivity, [orchestration](/orchestration/) also moves the work between people and between your apps.

<figure>
<img src="/media/blog/five-ways/overview.png" alt="The five ways AI agents work together, side by side: sequential, concurrent, handoff, group chat and manager-led." width="1920" height="1080" />
</figure>

## Why give a job to several AI agents instead of one

You use several agents when one job contains different roles. It is the same in a company. The person who writes an offer is not always the person who checks the prices, and neither of them can make a payment.

One agent can do long and difficult work. But if you give it every role, you also give it every tool and every rule. It starts to use the wrong tool, or it forgets a rule. And when the answer is bad, you cannot see where the mistake was made.

In a team, each agent has its own job, its own tools and only the access it needs. One agent reads your contracts. Another one prepares a payment, and it is the only one that can do it. If the idea is new to you, begin with [what a multi-agent system is](/blog/what-is-a-multi-agent-system/).

We also made a video about it. The five ways start at 5:02.

<figure class="bp-video">
<a href="https://www.youtube.com/watch?v=VCm9BvroE5M" target="_blank" rel="noopener"><img src="/media/blog/five-ways/video-poster.jpg" alt="Video thumbnail: AI teams explained, with a presenter and a manager agent above four specialists." width="1280" height="720" loading="lazy" decoding="async" /></a>
<figcaption>Watch on YouTube: why a team of AI agents, and the five ways it can work (8 minutes).</figcaption>
</figure>

## Which of the five ways fits your job: three questions

You can choose before you know the details of each one. Take a real job, and answer three questions.

First, do you know the order of the steps before you start? If you do, and it never changes, let the agents work one after another. If the parts do not need each other, they can work at the same time.

If you do not know the order, ask who should decide it. When you only need to find the right specialist, a handoff is enough. When each request needs its own plan, you need a manager.

The last question is about the answer. Is there one right answer, or does it get better when someone disagrees? If it gets better, let the agents discuss.

| Your job | How the agents work | Its name |
|---|---|---|
| The steps are always the same | One after another | Sequential |
| The parts do not need each other | All at the same time | Concurrent |
| You need to find the right specialist | One passes the request to another | Handoff |
| The answer gets better with a discussion | In turns, in one discussion | Group chat |
| Each request needs its own plan | A manager sends work to specialists | Manager-led |

If two of them seem right, take the one that is higher in the table. It will be easier to follow. People call them multi-agent orchestration patterns, and the names are the same in many tools.

## When AI agents should work one after another

Let your agents work one after another when each step needs the result of the step before. This is the sequential way, and it is the best one for a first team.

Imagine an offer for a client. The first agent collects facts about the client. The second one [writes the offer with your price list](/solutions/quote-desk/). The third one compares every price with that list, and it can only read, so it cannot change anything.

<figure>
<img src="/media/blog/five-ways/sequential.svg" alt="Sequential: three AI agents pass the work one after another." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

If a price is wrong, you know where to look. But there is a danger. A mistake in the first step goes into all the others, and at the end it looks like a fact. So check the first step more carefully than the last one.

## When AI agents can all work at the same time

Your agents can work at the same time when none of them needs to wait for another. This is the concurrent way, and it is the fastest.

A contract is a good example. One agent reads the legal clauses, another checks the costs, and a third looks for risks. They read the same document, but they do not look for the same thing. You get three answers in the time of the slowest one.

<figure>
<img src="/media/blog/five-ways/concurrent.svg" alt="Concurrent: three AI agents work at the same time and their answers are gathered." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

What you do not get is one opinion. The report gives you the three answers, one below the other, and they may not agree. If you want a conclusion, add another agent after the team. Its job is to read the three answers and write it.

## How an AI agent passes a request to the right specialist

An AI agent passes a request when it sees that a colleague should answer it. This is a handoff, and customer support is where you need it most.

A customer writes: "I paid twice, and the box is still not here." Is it a question about money, or about a delivery? One agent works on it, and it can call the specialist it needs. The billing agent can open the invoices. The delivery agent can see the orders.

<figure>
<img src="/media/blog/five-ways/handoff.svg" alt="Handoff: one AI agent passes the request to the specialist that should handle it." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

You have probably lived the bad version of this, on the phone: each person sends you to somebody else. Agents can do the same. You can decide who may pass a request to whom, and you should. Give each agent a clear role as well, because the others read it to choose.

## When it helps to let AI agents disagree

Disagreement helps when a first idea is never good enough, as with a plan or an important text. The agents then talk in turns, and each one reads what the others said. This is a group chat.

Suppose you prepare a campaign. The first agent proposes a plan. The second one knows the budget, and says what is not possible. The third one knows your brand, and does not like the tone. The first agent has to answer them, and the plan becomes better.

<figure>
<img src="/media/blog/five-ways/group-chat.svg" alt="Group chat: three AI agents take turns in one shared discussion." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

Like some meetings, it can also go on for too long. So you set a maximum number of turns. And if the job has clear steps, do not organise a discussion at all. Let the agents work one after another.

## Why some AI teams need a manager

A team needs a manager when no two requests are the same. The manager is often called an orchestrator agent. It reads the request, chooses a specialist, reads the result, and decides what to do next. It does not do their work.

Think of a travel agency. A weekend in Lisbon and a month in Japan do not need the same people. In our [Trip Agency app](/apps/trip-agency/), a manager works with twelve specialists, for flights, hotels, documents and more. When the client changes the hotel, the manager calls the hotel specialist again. The others can keep their work.

<figure>
<video controls muted loop playsinline preload="none" poster="/media/apps/trip-agency/trip-agency-poster.webp" width="1280" height="720">
<source src="/media/apps/trip-agency/trip-agency.mp4" type="video/mp4" />
</video>
<figcaption>Trip Agency: the manager gives work to its specialists, and the proposals come back. Recorded from the app. Flights, hotels and prices are made up for the demo.</figcaption>
</figure>

It is the most flexible of the five, but it depends on one text: the instructions of the manager. If they do not say what each specialist is good at, the manager will choose badly. Spend your time there. We tell the rest of this story in [a manager and its specialists planning a trip](/blog/ai-trip-planner-manager-and-specialists/).

A specialist can also be a whole team. So a manager can ask a small team to write a report, and another one to check the sources. This is how you go from one team to [several teams that work as a company](/blog/ai-agent-orchestration-in-practice/).

## What people still decide, whichever way you choose

People keep the decisions that matter, in all five ways. An agent can prepare a payment, but a person says yes. An agent can write a refusal, but a person reads it first.

<figure>
<img src="/media/blog/five-ways/human.svg" alt="Two AI agents prepare the work, it stops, a person says yes, and the next agent continues." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

You choose where the team stops and asks. Afterwards, you can read what each agent received and what it answered. If you do not know where to put this stop, we wrote about [where a person should decide](/blog/human-in-the-loop-ai/).

Now take the three questions again, with a job from your own week. If you have no agent yet, [build one without code](/blog/build-ai-agent-team-without-code/) and give it one part of that job. When you want to add a second one, you will already know how the two should work together. You can see what such teams look like on our page about [AI teams](/teams/).
