---
title: "Human in the loop AI: where a person approves, and why"
seoTitle: "Human in the Loop AI (HITL): Where People Approve"
description: "Human in the loop (HITL): an AI agent stops for a person to approve before it acts. Where the stops go, who approves, and how to avoid approval fatigue."
pubDate: 2026-10-10
updated: 2026-12-25
author: "Agentivity Team"
tags: ["features", "workflows"]
thumb: "/media/blog/thumbs/human-in-the-loop-ai.jpg"
image: "/media/blog/hitl/cover.png"
imageAlt: "Cover with the title Human in the loop AI: where a person approves, and an illustration of a request with an approve button and a check, as the work of two agents arrives."
lang: en
faq:
  - q: "What is HITL?"
    a: "HITL stands for human in the loop. For AI agents, it means the agent stops at chosen points and waits for a person to approve, choose or complete something before it acts. The agent prepares the work, and the person keeps the decision."
  - q: "What is the difference between human in the loop and human on the loop?"
    a: "In the loop, the AI agent cannot go on without a person's answer. On the loop, the agent acts on its own and a person watches what it does and can step in. Use in the loop for actions that cannot be undone, and on the loop for work you can correct afterwards."
  - q: "Does human in the loop slow AI down?"
    a: "Only if the stops are badly placed. Stops belong where a mistake would be costly or cannot be undone. Routine steps run on their own, so the person's time goes to the few cases that deserve it."
  - q: "Which AI actions need human approval?"
    a: "The ones that cannot be undone, that affect a person, or that commit money or the organisation: sending a message, making a payment, publishing, rejecting a candidate, refusing a refund. Add the cases where the agent is unsure or where something is missing."
  - q: "How does the question reach the person?"
    a: "Where the person already works. In Agentivity an approval can arrive in the app the person is using, by email, on Slack or in a form, and the work waits for the answer."
  - q: "Is human oversight required by law?"
    a: "For some uses, yes. In the European Union, Article 14 of the AI Act requires high-risk AI systems to be designed so that people can effectively oversee them, and the GDPR gives people rights over decisions made only by automated means. Ask your legal adviser how this applies to you."
---

An AI agent that writes a draft is easy to accept. The day it can send the email, pay the invoice or answer the customer, a question comes with it: who says yes before it acts?

This is what **human in the loop** (HITL) means. An AI agent stops and waits for a person before it takes an action that matters. You choose where the stops go, who approves, and what the agent may do alone.

Adding a stop is easy. Putting it in the right place is the real work. With too few stops, a mistake goes out. With too many, nobody reads them any more. This guide shows where the stops belong, who should answer, and how to ask so that a person can decide in a few seconds.

<figure>
<img src="/media/blog/five-ways/human.svg" alt="Human in the loop: two AI agents prepare the work, it stops, a person says yes, and the next agent continues." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

## What human in the loop means, for AI agents

The words are older than AI agents. In machine learning, "human in the loop" often means people who label data or correct a model while it learns. That is not our subject.

Here we speak of agents that act. An agent, or [a multi-agent system](/blog/what-is-a-multi-agent-system/), gathers information, prepares a result, and can use tools that have real effects: an email sent, a payment made, a record changed. Human in the loop is the rule that says: at this point, the work stops, and a person decides.

## Why keep a person in the loop

There are three reasons, and none of them depends on how good the AI is.

The first is that AI can be wrong with confidence. It does not hesitate the way a person does when unsure. A stop at the right place catches the error before it leaves the building.

The second is that some decisions belong to people. Rejecting a candidate, refusing a refund, signing off a payment: someone must be able to answer for them.

The third is trust. People accept a system they can correct. A system that acts alone is switched off after its first serious mistake.

## Human in the loop vs human on the loop vs out of the loop

<figure>
<img src="/media/blog/hitl/in-on-out.svg" alt="Where the person stands: in the loop, the work waits for the person; on the loop, the person watches and can stop it; out of the loop, the person checks the results afterwards." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

There are three places for a person around an AI agent. They are not levels of quality. Each one fits a different kind of risk.

| | What the person does | The agent | Fits |
|---|---|---|---|
| **In the loop** | Approves, chooses or completes before the agent goes on | waits for the answer | Actions that cannot be undone or that affect someone: sending, paying, publishing, deciding about a person |
| **On the loop** | Watches what the agent does and can step in or stop it | acts on its own | Work that can be corrected afterwards: drafts, sorting, internal summaries |
| **Out of the loop** | Nothing during the work; checks results now and then | acts on its own | Routine steps with no lasting effect: reading, gathering, formatting |

Most real systems mix the three. A team of agents can gather and draft out of the loop, sort cases on the loop, and stop in the loop before anything goes out. The rest of this guide is about that last kind of stop.

## The three kinds of stop

<figure>
<img src="/media/blog/hitl/three-stops.svg" alt="The three kinds of stop as a person receives them: approve what the agent prepared, choose between three options, or complete what is missing." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

Not every stop is an approval.

Sometimes the agent asks you to **approve**: "Here is what I prepared. Shall I go ahead?" This is the reply to a customer, ready to send.

Sometimes it asks you to **choose**: "Here are the options. Which one?" Three hotels, and you pick one.

And sometimes it asks you to **complete**: "I am missing something. Can you help?" A document it could not read, for example. This third kind is the one people forget, and one of the most useful. A system that says "I could not read this file" is far safer than one that guesses what the file contained.

## Where the stops go, and where there should be none

Put a stop wherever the answer to one of these questions is yes.

Can it be undone? Sending a message, making a payment, publishing a page, deleting a record: if it cannot, a person approves first. Does it affect someone? A decision about a candidate, a customer or an employee deserves a person. Does it commit money or the organisation, like a quote, an order or a contractual answer? Is the AI unsure, because the case does not fit the usual pattern? Is something missing, such as an unreadable file or two facts that do not agree?

Everywhere else, there should be no stop, and this matters just as much. If a person must approve every step, the team saves no time, and the approvals stop being read. Gathering information, reading documents, comparing, drafting, formatting: these steps should run without interruption. Their result will be judged at the next stop anyway.

Here is a simple test. If the person would say yes almost every time without looking, the stop is in the wrong place.

## The agent that prepares is not the one that decides

In a team of agents, each member has its own permissions. This is your first protection, before any approval. The agent that prepares a payment can be the only one that touches the payment tool. The agent that checks can only read. No member has more access than its job needs.

The approval comes on top of this, and it is always a person's. An AI agent does not approve its own action, and another agent's "approval" is a review, not a decision. A [purchase request](/solutions/purchase-request-desk/) is a good example: it is checked first, and beyond your rules a manager decides.

Choose the person with the same care. A refund is approved by someone allowed to grant refunds, a payment by someone allowed to sign it off. The approval follows the roles you already have, not whoever is available. Name one person for each stop, and someone who takes over when they are away. A request sent to "the team" belongs to no one.

## What it looks like in practice

Take an invoice. It arrives, and an agent reads it. Below a set amount, the work goes on alone. Above it, the work stops and Finance approves before anything is paid. Then the person who asked is told. In Agentivity, this is one approval step in [an automation](/workflows/), placed where the money is committed.

<figure>
<img src="/media/studio-workflow-approval.webp" width="1640" height="549" alt="An automation in Agentivity: an invoice is received and read, a condition checks the amount, and above it the work waits for Finance to approve before the requester is told." loading="lazy" />
<figcaption>An approval step in an automation: Finance approves only the invoices above the set amount.</figcaption>
</figure>

A stop can also be a choice, inside an app. In [Trip Agency](/apps/trip-agency/), a team of specialists plans a trip with a travel agency's adviser. It never books on its own. The app shows the flights, the hotels and the dinner as cards, and the adviser chooses each one with the client.

<figure>
<video controls muted loop playsinline preload="none" poster="/media/apps/trip-agency/trip-agency-poster.webp" width="1024" height="768">
<source src="/media/apps/trip-agency/trip-agency.mp4" type="video/mp4" />
</video>
<figcaption>Trip Agency: the team proposes, the adviser and the client choose. Flights, hotels, prices and bookings are made up in this demo.</figcaption>
</figure>

And a stop can come before the work starts. In the [Shopping Lab example](/solutions/product-compare-team/), one member turns a vague wish into a precise brief and has the shopper confirm it before the others start. Two lines to confirm, and the team does not search for a long time in the wrong direction. In the [CV screening example](/solutions/cv-screener/), the clear cases are sorted and the doubtful ones go to a recruiter: we describe it in [AI CV screening: how to keep a recruiter in charge](/blog/ai-cv-screening/).

## The question must reach the person where they work

A stop is only useful if somebody answers it. So the question goes where that person already works, and it does not make them open one more tool.

In Agentivity an approval can arrive in four ways: in the app the person is using, by email, on Slack, or in a form. The work waits for the answer, then continues from where it stopped.

Choose the channel by who must answer and how fast. A recruiter who reviews applications twice a day is well served by email. A team lead who must unblock something quickly is better served by Slack.

## A good approval request can be answered in seconds

<figure>
<img src="/media/blog/hitl/approval-request.webp" alt="An approval request in Agentivity: a refund outside the return window, with the facts and two choices, refuse or approve." width="1610" height="828" loading="lazy" decoding="async" />
<figcaption>An approval request as the person sees it. Recorded from the product. The customer, the order and the amounts are demo data.</figcaption>
</figure>

A person should be able to decide without opening anything else. A good request says what is proposed, in one sentence. It says why, with the two or three facts that led there. It says what happens next if the answer is yes. And it gives the choices: approve, refuse, or correct.

Compare two requests.

*Weak:* "Please validate candidate 42."

*Better:* "Proposed: reject. Reason: the role requires five years of experience in payroll, the CV shows one. Approve the rejection, send to interview instead, or review the CV."

The second one can be answered at once. It can also be disagreed with, which is the whole purpose.

## Four mistakes that make approval useless

The first is **approval fatigue**. Too many requests, all alike, and people click yes without reading. When a person approves nearly everything, the stop is in the wrong place or the threshold is too low. Fewer and better requests solve it.

The second is **approving without the reasons**. A score or a verdict with no explanation cannot be checked. It can only be trusted or not.

The third is **no way to correct**. If the only choices are yes and no, people say yes to avoid redoing the work themselves. Offer a way to adjust.

The fourth is **nobody in particular**: the request that goes to a whole team and that everyone leaves to somebody else.

## How to loosen the loop over time

Start strict, then relax where the results allow.

For the first weeks, approve everything. You learn where the AI agents are reliable. Then approve only the doubtful cases, once the clear ones have proved right often enough: for those, the person moves from in the loop to on the loop. After that, check a sample of what runs on its own, regularly, to see that it stays right.

Never relax the stops on what cannot be undone or on decisions about people. They are not there because the AI is weak. They are there because someone must answer for the decision.

Keep a record as well. In Agentivity every step of an execution is recorded, so you can see what ran, when and why.

## What the law says

In the European Union, the AI Act (Regulation (EU) 2024/1689, adopted in June 2024) has a whole article on this subject: Article 14, "Human oversight". It applies to high-risk AI systems, such as some uses in hiring, credit or essential services. They must be designed so that they "can be effectively overseen by natural persons" while they are in use.

Among other things, the people in charge must be able to disregard, override or reverse the system's output, and to stop it safely (Article 14(4), points d and e). Article 14 also asks that they stay aware of the risk of relying too much on the output, which the text calls automation bias. Approval fatigue is one way it shows.

Not every AI agent is a high-risk system, and this is not legal advice. Even so, the article reads as a good checklist for any agent that acts on people or money. Source: [Regulation (EU) 2024/1689, Article 14, on EUR-Lex](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng).

## A checklist before you go live

- Every action that cannot be undone has an approval before it.
- Every decision about a person can be reviewed by a person.
- The system asks when input is missing or unreadable, and does not guess.
- Each request says what is proposed, why, and what happens next.
- Each stop has a named owner with the right role, and a backup.
- Each agent has only the access its job needs.
- Routine steps run without interruption.

## Hand over the routine, keep the decisions

Human in the loop does not slow your agents down. It is what lets you give them real work: the routine runs alone, and your attention goes to the few moments where a mistake would cost.

The stops work the same way whatever the shape of the team: see [the 5 orchestration patterns](/blog/how-ai-agents-work-together/). And when you are ready to place your own, start with [AI teams in Agentivity](/teams/).
