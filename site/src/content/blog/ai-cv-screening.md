---
title: "An AI automation, step by step: how we built one that screens CVs"
seoTitle: "AI CV Screening, Step by Step: an Automation Example"
description: "A real AI automation, opened step by step: what the AI reads, what a program computes, where a person decides, and why. The CV is only the example."
seoDescription: "AI CV screening, opened step by step: what the AI reads, what a program computes, where a person decides, and why. A real automation example."
pubDate: 2026-10-10
updated: 2026-12-25
author: "Agentivity Team"
tags: ["use-cases", "workflows"]
thumb: "/media/blog/thumbs/ai-cv-screening.jpg"
image: "/media/blog/cv-screening/cover.png"
imageAlt: "Cover with the title An AI automation, step by step, and three cards: the AI reads the CV, a program calculates 67 out of 100, a person decides."
template: "cv-screening"
lang: en
faq:
  - q: "What is an AI automation?"
    a: "It is a fixed series of steps with AI inside some of them. The steps always run in the order you drew. The AI does the part that needs judgement, such as reading a document, and a person decides where it matters."
  - q: "What is the difference between an AI automation and an AI agent?"
    a: "An agent chooses its next step from what it finds. An automation follows a path drawn in advance, and it can contain AI steps or a whole agent. Choose the automation when every case must be treated the same way."
  - q: "Can the AI make the decision alone?"
    a: "In this example, AI never chooses the route: two fixed thresholds do. As delivered, very high and very low scores go straight to a report written for the recruiter, and nothing is sent to a candidate. Before any real use, send the rejections to a person too."
  - q: "How do you test an AI automation?"
    a: "Take cases you have already decided yourself, run them, and compare. Then run the same case several times and see how much the scores move. If a small change is enough to change the route, widen the range that goes to a person."
  - q: "Can I adapt it to another use case?"
    a: "Yes. Keep the shape and change three things: the document, the points the AI judges, and the thresholds. It fits an invoice against an order, an offer against a call for tenders, or a request against a policy."
---

An AI automation has one weak point: the AI inside it. Give it the same CV twice, and it can give you two different scores. This article opens a real AI CV screening automation, and shows how we built around that, so that it stays fair and simple to check.

An AI automation is a fixed series of steps, with AI inside some of them. The steps are the same for every case, but the AI's answer can change a little each time. This is not a problem when the AI writes a draft. It is a problem when the answer decides who gets an interview.

We chose CVs for this AI automation example because a mistake has a real effect on a person. If you work with invoices, the design is the same. We come back to it at the end.

## Why AI gives the same CV two different scores

[An AI model](/academy/what-is-an-llm/) does not find a score in a table. It writes one, as it writes a sentence. The next time, it may write it a little differently. You only see this if you give it the same document twice.

You did nothing wrong, and your model is not the only one. In 2026, [a study](https://arxiv.org/abs/2603.04417) asked five well-known models to score the same answers again and again. The scores changed, even with the setting that should keep a model stable.

So a better prompt can help, but the score can still change. We asked a different question. If the AI's judgement can change a little, where in the automation is that the least dangerous?

## What AI should do in an automation, and what it should never do

AI should read. That is the short answer, and the rest of the design comes from it.

A simple program is bad at reading a CV. One person writes "I managed the night team" and another writes "supervisor". The two may mean the same thing, but you must understand language to see it. So the AI reads the CV and the job description, and compares them on six points, from skills to qualifications. For each point it gives a score, and it must write down the evidence it found.

We care more about the evidence than about the score. If the AI only says 45, you cannot check it. If it says that the CV does not mention a licence, a recruiter can open the CV and look. The AI is also told what it must never look at: age, gender, nationality, family, health or appearance.

Then the AI stops. It does not calculate the total, and it does not choose what happens to the candidate. It could do both. But these two things must work in the same way for everybody, and AI cannot promise that.

<figure>
<video controls muted loop playsinline preload="none" poster="/media/cv-screening.jpg" width="1418" height="770">
<source src="/media/cv-screening.mp4" type="video/mp4" />
</video>
<figcaption>The CV screening automation in the Agentivity Studio, first up close, then in full. Recorded in the product.</figcaption>
</figure>

## How to get a score you can explain to the candidate

A score is easy to explain when a program calculates it, because the program can show the calculation. So in our automation, the total does not come from the AI. A few lines of code take the six scores. Some count more than others, because each job needs different things. The recruiter can read the full calculation.

This also makes the changing scores less dangerous. Let's take a nurse as an example. She does not exist, but the calculation is the real one. Her CV is good, but it does not mention a licence. The AI gives her 45 for qualifications, which count the most in her job, and her total is 67. Now we give the AI the same CV again. Suppose it is less strict this time and gives 55. Her total becomes 70.

The AI's score changed by ten points, but the total changed by only three. And what happens to the nurse does not change at all. The next part explains why.

<figure>
<a href="/media/blog/cv-screening/score.svg" target="_blank" rel="noopener" title="Open the diagram larger"><img src="/media/blog/cv-screening/score.svg" alt="The same CV scored twice. The AI gives 45, then 55, for qualifications. The total goes from 67 to 70, and both times a person decides." width="1200" height="675" loading="lazy" decoding="async" /></a>
<figcaption>The AI changes one score by ten points, and the total changes by three. The candidate is invented, the calculation is real.</figcaption>
</figure>

## When a person should decide instead of the AI

A person should decide when the score is in the middle. A very good CV or a very weak one is easy to judge. The difficult ones are between the two, and that is where a small change in the score could be unfair.

So we use two numbers, and everyone can see them. With 75 or more, the report recommends an interview. Under 50, it does not recommend the candidate. Between the two, a recruiter decides. That is why nothing changes for our nurse: with 67 or with 70, a person decides.

The recruiter gets help. She sees the total and how it was calculated, and she sees the AI's reasons. Then there is one question: "Move this candidate forward?" The automation waits until she answers.

You will need a moment like this in your own automation. The difficult part is to choose where. We wrote about it in [human in the loop AI](/blog/human-in-the-loop-ai/).

## What to change before AI screens real candidates

The automation you can open today is an example. We would change two things before we use it for real people.

The first is the low scores. Today, with a total under 50, the automation writes a report that recommends a rejection. The candidate receives nothing, but no person has looked at the CV. For real CV screening, send these cases to the recruiter too. Sometimes a low score only means that the CV is unusual.

The second is less easy to see. For each CV, the AI reads the job description again and suggests how much each point should count. This is fine for an example. For a real job, decide it once with the manager, and keep the same rule for every candidate.

There is also the law. In the European Union, hiring is a high-risk use of AI, and [the rules for these uses apply from 2 December 2027](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai). A CV is also personal data, and its text goes to the AI provider you choose. Speak to your legal adviser before the first real CV.

## AI automation or AI agent: which one does your job need?

An AI agent chooses its next step. An automation follows the steps you chose. To know which one you need, ask one question. Is it a problem if two similar cases are treated in two different ways?

For CVs, yes, it is a problem. Every candidate should go through the same steps. So we chose an automation, and we decided each step in advance, as you do with every [automation in Agentivity](/workflows/).

But if each request is different, fixed steps do not work well, and an agent is a better choice. You can also use both together. We compare them in [chatbot, AI agent, AI team or automation](/blog/chatbot-agent-team-or-workflow/). Screening is also only one step of hiring, and we tell the rest in [the whole hiring process, end to end](/blog/how-to-automate-hr-pipeline-ai-agents/).

## Invoices, tenders, requests: where else this automation works

This automation works each time someone compares a document with a list of rules. You can replace the CV, and the design stays the same. The AI reads and gives its reasons, a program calculates, and a person decides the difficult cases.

For an invoice, you compare it with the order. For a travel request, you compare it with your company's rules. And for a tender, you compare each offer with what you asked for. You change the six points and the two numbers, and you keep the rest. For invoices there is a simpler version too, with [one agent and a table](/blog/ai-invoice-processing-one-agent/).

You can try it yourself. Open [the CV Screener](/solutions/cv-screener/) and give it a CV that you invented. Then give it the same CV again, and look at which numbers change. After that, you will never read an AI score in the same way.
