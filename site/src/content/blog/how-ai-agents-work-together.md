---
title: "5 ways AI agents work together: the orchestration patterns, in plain words"
seoTitle: "5 AI Agent Orchestration Patterns, Explained"
description: "Sequential, concurrent, handoff, group chat or manager-led? The 5 AI agent orchestration patterns in plain words, with examples and how to choose."
pubDate: 2026-10-10
updated: 2026-12-24
author: "Agentivity Team"
tags: ["basics", "teams"]
thumb: "/media/blog/thumbs/how-ai-agents-work-together.jpg"
image: "/media/blog/five-ways/cover.png"
imageAlt: "The word agentic, written by thousands of small gold birds flying together on a black background."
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
    a: "It is the manager of a team of AI agents. It reads the request, sends each part to the right specialist, reads the result and decides what happens next. It does not do the specialists' work itself. In Agentivity, this is the manager-led pattern."
  - q: "Sequential or concurrent: which is faster?"
    a: "Concurrent, because all the agents start at the same time. Sequential is slower, because each agent waits for the one before. Choose concurrent only when the parts do not depend on each other."
  - q: "Handoff or group chat: what is the difference?"
    a: "In a handoff, one agent works at a time, and it passes the request to the specialist who should handle it. In a group chat, all the agents read the same discussion and answer in turns. Use a handoff to send a request to the right place, and a group chat to improve an answer by challenging it."
  - q: "Do I need code or a framework?"
    a: "No. In the Agentivity Studio you choose the pattern from a list when you create the team, then you add the members. You can also describe the work in your own words and let the Assistant draft the team for you."
  - q: "When is one agent enough?"
    a: "When you can say its mission in one sentence. Start with one agent. Build a team when the tools and rules you keep adding start to compete."
  - q: "Can I change the pattern later?"
    a: "Yes. The members keep their roles, their tools and their permissions. You change how they work together, then you run the team again on the same cases and compare."
---

One AI agent can do a lot. Give it clear instructions and the right tools, and it can work alone on a long and difficult task.

The trouble starts when you keep adding to it. More tools, more rules, more knowledge. They compete. The agent picks the wrong tool, forgets a rule, and when an answer is wrong, you cannot tell where it came from.

The answer is not a bigger agent. It is a team, like in a company: each agent has one job, with its own tools, its own rules and only the access it needs.

Then one question remains: how do they work together? This is **AI agent orchestration**. Five orchestration patterns cover most cases: one after another, all at the same time, by passing the request to the right specialist, in a discussion, or under a manager. The pattern decides who does what, in what order, and who has the last word.

This article shows you each one with a team at work, and three questions to pick yours. If the idea of a team of agents is new to you, read first [what a multi-agent system is](/blog/what-is-a-multi-agent-system/).

<figure>
<img src="/media/blog/five-ways/overview.png" alt="The five AI agent orchestration patterns side by side: sequential, concurrent, handoff, group chat and manager-led." width="1920" height="1080" />
</figure>

## The team comes first, the pattern second

Think of the people in a company. The accountant can open the bank account. The sales person cannot, and does not need to. Each of them knows one job well, and each has access to what that job needs, and nothing more.

A team of AI agents is built the same way. One agent reads contracts and has your contract library. Another prepares payments and is the only one that can touch the payment tool. A third checks, and can only read. Every one of them can do long and serious work on its own part.

So the agents are not copies of each other, and they do not answer the same question. They are different members with different jobs. An orchestration pattern is the way you organise them around one piece of work.

We explain the reasons for a team, and show one working, in this video. The five patterns start at 5:02.

<figure class="bp-video">
<a href="https://www.youtube.com/watch?v=VCm9BvroE5M" target="_blank" rel="noopener"><img src="/media/blog/five-ways/video-poster.jpg" alt="Video thumbnail: AI teams explained, with a presenter and a manager agent above four specialists." width="1280" height="720" loading="lazy" decoding="async" /></a>
<figcaption>Watch on YouTube: why a team of AI agents, and the five ways it can work (8 minutes).</figcaption>
</figure>

## The 5 orchestration patterns at a glance

| Pattern | How it works | Best for | Watch |
|---|---|---|---|
| Sequential | One agent after another | Steps that always come in the same order | A weak step early spoils what follows |
| Concurrent | All the agents at the same time | Parts that do not depend on each other | Answers that do not agree |
| Handoff | The request goes to the right specialist | Requests that arrive mixed | A request passed around with no owner |
| Group chat | The agents discuss in turns | Answers that get better when challenged | A discussion with no end |
| Manager-led | A manager decides who works next | Jobs where each request needs its own plan | A manager with an unclear brief |

These are also the names used for multi-agent orchestration in [Microsoft's documentation on orchestration patterns](https://learn.microsoft.com/en-us/agent-framework/workflows/orchestrations/), which calls the last one "Magentic". The ideas are the same everywhere. What changes is how you set them up: here, you choose from a list.

## Sequential orchestration: one after another

<figure>
<img src="/media/blog/five-ways/sequential.svg" alt="Sequential orchestration: three AI agents pass the work one after another." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

Each agent finishes its part and gives the result to the next one.

Take a client offer. A researcher searches the web for facts about the client. A writer turns them into an offer, with your price list and your template. A reviewer checks every number against the price list, and it can only read: it cannot change a price or send anything.

This is the easiest pattern to follow. The order never changes, so when the result is wrong, you can see at which step it went wrong. It is also the slowest, because each agent waits for the one before.

Watch the first steps. A mistake made early stays in the work until the end. Put the check where an error would hurt most.

## Concurrent orchestration: all at the same time

<figure>
<img src="/media/blog/five-ways/concurrent.svg" alt="Concurrent orchestration: three AI agents work at the same time and their answers are gathered." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

All the agents start together, each on its own part, and the team gathers their answers at the end.

Take a contract to sign. One agent reads it for the legal side, with your standard clauses. A second one checks the costs against your budget table. A third looks for risks. None of them needs the others to start, so the three work at the same moment.

This is the fastest pattern. But nobody inside the team compares the answers: you get each one as it is, under the name of its agent. When you need one result, add an agent after the team that reads the three answers and writes one report.

## Handoff: passing the request to the right specialist

<figure>
<img src="/media/blog/five-ways/handoff.svg" alt="Handoff orchestration: one AI agent passes the request to the specialist that should handle it." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

One agent works at a time. When a request is not for it, it passes the request to the colleague who should handle it.

Customer support is the clear case. A message arrives. It could be about a delivery, an invoice or a fault. A first agent reads it and passes it on. The billing agent can read the invoices, and it is the only one. The delivery agent can read the orders. The technical agent has the product guides.

You decide in advance who may pass a request to whom. This matters, because the risk of this pattern is a request that goes from one agent to the next and never gets an answer. Give every request an owner.

## Group chat: the agents discuss in turns

<figure>
<img src="/media/blog/five-ways/group-chat.svg" alt="Group chat orchestration: three AI agents take turns in one shared discussion." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

The agents speak in turns in one shared discussion. Each one reads what the others said and answers with its own knowledge.

Take a campaign plan. A strategist proposes it. A finance agent, which has the budget, says what does not fit. A brand agent, which has your style guide, checks the tone. The strategist answers both. After a few turns the plan is ready, and the last answer of the discussion is the answer of the team.

Use this pattern when there is no single right answer and a challenge makes the result better. Do not use it for work with clear steps: there, sequential does the job better.

Always set a maximum number of turns. Without it, a discussion can go on long after it stopped being useful.

## Manager-led: an orchestrator agent decides who works next

<figure>
<img src="/media/blog/five-ways/manager-led.svg" alt="Manager-led orchestration: a manager agent sends one specialist to work while the others wait." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

A manager reads the request, sends each part to the right specialist, reads the result, and decides what happens next. It does not do the specialists' work. It knows who should.

This is the pattern for jobs where no two requests need the same steps. A weekend in Lisbon and a month in Japan do not need the same specialists.

You can see one at work in [the Trip Agency app](/apps/trip-agency/). A travel adviser writes the trip in a few lines. The Trip Manager asks only what is missing, then hands the work to twelve specialists: flights, hotels, restaurant tables, documents, budget, payment. When the client changes one thing, the manager sends back to work only the specialists concerned. The others keep their result.

Everything depends on the manager's brief. If the manager does not know exactly what each specialist is for, it gives out the work badly. Write that part with care. We describe this team in detail in [a manager and its specialists planning a trip](/blog/ai-trip-planner-manager-and-specialists/).

<figure>
<video controls muted loop playsinline preload="none" poster="/media/apps/trip-agency/trip-agency-poster.webp" width="1280" height="720">
<source src="/media/apps/trip-agency/trip-agency.mp4" type="video/mp4" />
</video>
<figcaption>Trip Agency: the Trip Manager hands the work to its specialists, and the proposals come back. Recorded from the app. Flights, hotels and prices are made up for the demo.</figcaption>
</figure>

## How to choose the right pattern

Ask three questions about the job.

**Do the steps always come in the same order?** Then choose sequential. If the order depends on the request, look at manager-led, or at handoff when the only question is "who should take this?".

**Do the parts depend on each other?** If they do not, run them at the same time with concurrent. If they do, they must happen in order.

**Is there one right answer, or does the answer get better when it is challenged?** If a challenge helps, choose group chat, with a maximum number of turns.

When two patterns seem to fit, take the simpler one. You can change later. The members keep their roles, their tools and their permissions. Only the organisation changes.

## Combining patterns: a small AI company

<figure>
<img src="/media/blog/five-ways/company.svg" alt="Combining patterns: a director leads three teams, one sequential, one concurrent and one manager-led." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

A member of a team does not have to be one agent. It can be another team.

So a manager can give "write the report" to a small sequential team, a writer and a reviewer, and "check the sources" to three agents that work at the same time. In the same way, a director sends work to a marketing team, a sales team and an operations team, and each has its own members and its own pattern.

This is how one team grows into something that looks like a company. You build it from small teams you have already tested, one at a time. For a complete case, read [a full example of orchestration in practice](/blog/ai-agent-orchestration-in-practice/).

## Where people approve

<figure>
<img src="/media/blog/five-ways/human.svg" alt="People approve: two agents prepare the work, it stops, a person says yes, and the next agent continues." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

In all five patterns, a person stays in charge of the decisions that belong to a person: approving a refusal, choosing between two options, confirming a payment. The team prepares, and the work stops and asks. You decide where those stops go, and you can read what each agent received and what it produced. We cover this in [human in the loop](/blog/human-in-the-loop-ai/).

## Building them in Agentivity

When you create a team in the Agentivity Studio, you choose one of the five patterns from a list, then you add the members. Each member keeps its own instructions, tools, knowledge and permissions. You can also describe the work in your own words: the Assistant drafts the team, you check it, and you save it.

Not sure you need a team yet? Read [why use a team of AI agents](/blog/ai-agent-team/).

## Start with one

The pattern is a choice, not a commitment. Take the job you know best. Build one agent for it. When that agent starts to carry too many tools and rules, give some of them to a second agent, and choose how the two work together.

One agent, then a team, then, step by step, a whole AI company. See [AI teams in Agentivity](/teams/).
