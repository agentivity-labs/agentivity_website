---
title: "What is a multi-agent system? A plain guide, with examples"
seoTitle: "What Is a Multi-Agent System? Plain Guide + Examples"
description: "A multi-agent system is a team of AI agents, each with one job, its own tools and limits. What it is, real examples, and when one agent is enough."
pubDate: 2026-06-01
updated: 2026-12-25
author: "Agentivity Team"
tags: ["basics", "teams"]
thumb: "/media/blog/thumbs/what-is-a-multi-agent-system.jpg"
image: "/media/blog/multi-agent/cover.png"
imageAlt: "Cover with the title What is a multi-agent system? and two team cards from the Studio in 3D: a brief shared by three agents, merged into one report."
lang: en
faq:
  - q: "What is the difference between an AI agent and a multi-agent system?"
    a: "An AI agent is one member: an AI model with a role, instructions, tools and a goal. A multi-agent system is a team of such agents that share one piece of work. Each agent keeps its own job, its own tools and its own access, and an orchestration pattern decides how they work together."
  - q: "What are examples of multi-agent systems?"
    a: "A support desk where a first agent reads each message and passes it to billing, delivery or technical help. A contract review where three agents read the same contract for the legal side, the costs and the risks. A trip planner where a manager gives the flights, the hotels and the budget to different specialists."
  - q: "When is one agent enough?"
    a: "When you can say its mission in one sentence, and it needs one set of tools and one level of access. Start with one agent. Build a team when the job has several roles that should not share the same tools or the same permissions."
  - q: "Is a multi-agent system the same as agentic AI?"
    a: "No. Agentic AI is the general idea of AI that acts towards a goal and does not only answer. A multi-agent system is one way to build it: several agents with different roles, organised as a team."
  - q: "Do multi-agent systems need code?"
    a: "Not in Agentivity. You create the team in the Studio, choose how its members work together from a list, and add the members. You can also describe the work in your own words and let the Assistant draft the team for you."
---

You have probably worked with an AI agent already. You gave it a role and some tools, and it did a task for you. Now you read "multi-agent system" on every product page, and you wonder if it is a new thing or only a new word.

It is a simple idea. A **multi-agent system** is a group of AI agents that share one job. Each agent has a single role, its own tools and only the access it needs, and an orchestration pattern decides how they work together. In plain words: it is a team, organised like the people of a company. When you have several teams, an [agentic operating system](/blog/what-is-an-agentic-operating-system/) connects them.

This guide shows what the members of such a team are, gives three real examples, and helps you see when you need a team and when one agent is enough.

## What is an AI agent?

[An AI agent](/academy/what-is-an-ai-agent/) is the building block. It is an AI model that has been given a job: a role written in plain words, instructions, tools it may use, sometimes knowledge such as your price list, and a goal.

This is what separates it from a chatbot. A chatbot answers your question and leaves the work with you. An agent works towards a result. An [agent in charge of supplier invoices](/blog/ai-invoice-processing-one-agent/) does not explain how to check an invoice: it reads the invoices, checks the figures and reports the totals. We compare the two, and the other options, in [chatbot, agent, team or automation](/blog/chatbot-agent-team-or-workflow/).

One agent can go far. With clear instructions and the right tools, it can work alone on a long and difficult task.

## What makes it a multi-agent system

<figure>
<img src="/media/blog/multi-agent/one-vs-team.svg" alt="One agent or a team: on the left, one agent with every tool, every document and every access; on the right, a researcher, a payer and a checker, each with its own tools, knowledge and access." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

Put several agents on one piece of work, and give each of them a different job. That is a multi-agent system. Four things define each member.

**A role.** One job, said in one sentence: "read the contract for the legal side", "prepare the payment", "check every number".

**Its own tools.** The researcher can search the web. The writer has your template. They do not share one long list of tools.

**Its own knowledge.** The legal agent has your standard clauses. The finance agent has the budget table.

**Its own permissions.** This is the part people forget. The agent that prepares a payment is the only one that can touch the payment tool. The agent that checks can only read. No member has more access than its job needs.

A company works the same way. The accountant can open the bank account. The sales person cannot, and does not need to. Nobody finds this strange: each person knows one job well and has access to what that job needs.

So the agents of a team are not copies of each other, and they do not answer the same question. They are different members, and each one can do long and serious work on its own part. Together they have one shared goal: the finished piece of work.

## Multi-agent system examples

Three teams, from simple to complete.

### A support desk

<figure>
<img src="/media/blog/five-ways/handoff.svg" alt="A support desk as a multi-agent system: a front desk agent passes each message to billing, delivery or technical help." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

A message arrives from a customer. It could be about an invoice, a delivery or a fault. A first agent reads it and passes it to the right colleague. The billing agent can read the invoices, and it is the only one. The delivery agent can read the orders. The technical agent has the product guides.

Each request is handled by the member that has the right knowledge and the right access, and the customer's invoices are not open to the whole team.

### A [contract review](/solutions/contract-checker/)

<figure>
<img src="/media/blog/five-ways/concurrent.svg" alt="A contract review as a multi-agent system: three agents read the same contract for the legal side, the costs and the risks, and one report comes out." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

You have a contract to sign. One agent reads it for the legal side, with your standard clauses. A second one checks the costs against your budget table. A third looks for risks. They work at the same time, and you receive one report. Three different readings of the same document, each made by a specialist.

### A trip, planned by a manager and its specialists

This one is a real application. In [Trip Agency](/apps/trip-agency/), a travel adviser writes the trip in a few lines. A manager agent reads the request, asks only what is missing, and gives each part to a specialist: flights, hotels, restaurant tables, documents, budget, payment. There are twelve specialists, and each one has its own tools. When the client changes one thing, the manager sends back to work only the specialists concerned. The others keep their result.

<figure>
<video controls muted loop playsinline preload="none" poster="/media/apps/trip-agency/trip-agency-poster.webp" width="1280" height="720">
<source src="/media/apps/trip-agency/trip-agency.mp4" type="video/mp4" />
</video>
<figcaption>Trip Agency: the manager hands the work to its specialists, and the proposals come back. Recorded from the app. Flights, hotels and prices are made up for the demo.</figcaption>
</figure>

The team never books on its own. It proposes, and the adviser chooses with the client.

With many agents, the [multi-agent architecture](/blog/ai-agent-team-groups/) matters: put them in groups.

## How the agents work together

The three examples are not organised in the same way. In the support desk, a request is passed to the right specialist. In the contract review, everybody works at the same time. In the trip, a manager decides who works next.

These are orchestration patterns, and there are five of them. You choose one when you create the team, and you can change it later. We explain each one, with a team at work, in [the 5 orchestration patterns](/blog/how-ai-agents-work-together/).

## Single agent vs multi-agent system

Start from the job, not from the technology.

| | One agent | A multi-agent system |
|---|---|---|
| The job | One mission you can say in one sentence | Several roles around one piece of work |
| Tools and knowledge | One short list | Each member has its own |
| Access | One level for everything | Each member has only what its job needs |
| Checking | You check the result | A member can check another, and a person approves |
| When a result is wrong | You read one set of instructions | You see which member produced it |
| To build | Quick | More to set up and to test |

A team is not better than an agent. It is the right form when the work has several roles. If you would give the job to one person, build one agent. If you would give it to a small department, where people have different jobs and different access, build a team. We go through the reasons in [why use a team of AI agents](/blog/ai-agent-team/).

## The limits, said honestly

A team is more to build. Each member needs a clear brief, and a vague role gives vague work, exactly as with a new colleague. A team also needs testing as a whole: you run it on real cases and read what each member received and what it produced.

And a team does not replace your decision. The agents prepare. The decisions that belong to a person stay with a person: approving a refusal, choosing between two options, confirming a payment. You decide where the work stops and asks. We cover this in [where a person approves](/blog/human-in-the-loop-ai/).

## Do you need a framework or code?

Many guides on multi-agent systems are written for developers, and they start with a framework. You do not need one to build a team.

In the Agentivity Studio, you create the team, choose how its members work together from a list, then add the members. Each one keeps its own instructions, tools, knowledge and permissions. You can also describe the work in your own words: the Assistant drafts the team, you check it, and you save it.

## Start with one agent

Take the job you know best and build one agent for it. Watch it work. The day you want to give it a tool that it should not have for the rest of its job, or a rule that belongs to another role, you have found your second member.

One agent, then a team, then, step by step, a whole AI company. See [AI teams in Agentivity](/teams/).
