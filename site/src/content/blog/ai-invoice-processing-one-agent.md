---
title: "AI invoice processing: how one agent reads, checks and files every supplier invoice"
seoTitle: "AI Invoice Processing Agent: Read, Check, Find Duplicates"
description: "One AI agent reads each supplier invoice, checks the total with a calculator and finds duplicates. A person checks the amounts before anything is paid."
seoDescription: "AI invoice processing with one agent: it reads each supplier invoice, checks the total with a calculator and finds duplicates. A person checks before payment."
pubDate: 2026-10-30
updated: 2026-12-25
author: "Agentivity Team"
tags: ["use-cases"]
thumb: "/media/blog/thumbs/ai-invoice-processing-one-agent.jpg"
image: "/media/blog/invoice/cover.png"
imageAlt: "An invoice goes to one AI agent with a calculator, and becomes a new line in a table."
template: "invoice-clerk"
lang: en
faq:
  - q: "Can an AI agent process supplier invoices?"
    a: "Yes. An AI agent can read each invoice, put the supplier, the dates and the amounts in a table, check the total with a calculator and look for a duplicate. A person still checks the amounts and decides what to pay."
  - q: "How does AI find duplicate invoices?"
    a: "Invoice Clerk looks in its table for the same supplier and the same invoice number. If they are already there, it adds nothing and tells you when the first one was filed. A copy with a different number is not found this way."
  - q: "Do I still need to check the amounts?"
    a: "Yes, before anything is posted in your accounts or paid. The agent shows you which totals do not add up, so you know where to look first. But an invoice can add up perfectly and still be wrong."
  - q: "Can AI read PDF invoices from email?"
    a: "Yes, with an automation in front of the agent. Invoice Clerk itself reads the files that you upload. An automation can start when a new email arrives in Outlook, download the attached file and pass it on. The PDF must contain text, not only a scanned image."
  - q: "When do you need more than one agent for invoices?"
    a: "When the work has several parts with different rules, such as asking for approvals, writing to suppliers and preparing the end of the month. To read, check and file invoices, one agent is enough."
---

AI invoice processing means that an AI agent reads each supplier invoice, puts the figures in one table, checks them and finds duplicate invoices. The typing disappears, but someone still has to trust those figures before they reach the accounts. So let's look at what the agent checks, and at what it leaves to you.

You may know the present way. The invoices are PDF files, attached to emails. Someone opens each one, types the supplier, the date and the amounts, and adds up the lines. Then comes the question that nobody likes: did we already enter this one?

Our example is [Invoice Clerk](/solutions/invoice-clerk/), a ready-made agent that you can open and change. We gave it four invoices. We made them up, and two of them have a problem. Will it find both?

## What the AI agent does with each invoice

A good invoice processing AI agent does what a careful person would do, in the same order each time:

1. It reads the PDF or Word file that you upload.
2. It takes out the supplier, the invoice number, the dates, the currency and the amounts.
3. It checks the total with a calculator.
4. It looks for the same invoice in its table.
5. It adds one line to the table, and shows you a short summary.

If the invoice does not show a due date, the box stays empty. The agent does not guess, because a wrong date looks exactly like a right one. And if the file is only a photo of a page, with no text inside, it tells you that it cannot read it.

<figure>
<a href="/media/blog/invoice/one-agent.svg" target="_blank" rel="noopener" title="Open the diagram larger"><img src="/media/blog/invoice/one-agent.svg" alt="One AI agent reads a supplier invoice with three tools: a document reader, a calculator and a table. If the figures are right, it adds one line to the table. If the total is wrong or the invoice is already filed, it warns you, and you decide what to pay." width="1200" height="675" loading="lazy" decoding="async" /></a>
<figcaption>One agent and three tools. You decide what to pay.</figcaption>
</figure>

## Why the AI should not add up the figures itself

[An AI model](/academy/what-is-an-llm/) is good at reading an invoice, and less safe at adding it up. It can write a wrong total with the same confidence as a right one. So we gave the agent a calculator, and one clear rule: never do the sum yourself.

This is a good rule for any agent. Let the AI do what needs understanding, and give the exact part to a tool. It is also [a simple way to use less energy](/blog/how-to-make-ai-agents-use-less-energy/), because a calculator needs almost none.

In our test, the calculator found the first problem. It was in an invoice for paper, markers and desk organisers.

| On the invoice | Amount |
|---|---|
| The three lines together | €214.80 |
| VAT | €42.96 |
| What the total should be | €257.76 |
| The total printed on the invoice | €267.76 |

There are ten euros too many. Would you have seen it, on a Friday afternoon, after thirty other invoices?

<figure>
<video controls muted loop playsinline preload="none" poster="/media/invoice-clerk-2-mismatch.jpg" width="1024" height="768">
<source src="/media/invoice-clerk-2-mismatch.mp4" type="video/mp4" />
</video>
<figcaption>The printed total is ten euros too high. The agent keeps it and shows a warning. Demo invoices.</figcaption>
</figure>

## What the agent does when an invoice total is wrong

It changes nothing. It writes the printed total in the table, puts its own total next to it, and shows you a warning.

Why not simply correct it? Because the invoice belongs to the supplier. Perhaps the total is wrong, or perhaps a line is missing. The agent cannot know, and if it "repairs" the figure, you will never hear about the problem. With both totals in front of you, you can call the supplier and ask.

## How an AI agent finds duplicate invoices

An AI agent finds a duplicate when the same supplier and the same invoice number are already in the table. This is how it found the second problem.

The last invoice looked new. In fact, it was a reminder for the first one. It had the same number, the same €705.60, and the words "still unpaid" at the bottom. The agent did not add it again. It showed the date when the first one was filed, and the total of your spending did not change.

<figure>
<video controls muted loop playsinline preload="none" poster="/media/invoice-clerk-3-duplicate.jpg" width="1024" height="768">
<source src="/media/invoice-clerk-3-duplicate.mp4" type="video/mp4" />
</video>
<figcaption>A reminder for an invoice already in the table. The agent adds nothing. Demo invoices.</figcaption>
</figure>

This duplicate check is simple, so it has a limit. If a supplier sends the same bill with a new number, the agent will not see it. You can add a second rule in its instructions, in plain words: "Also warn me when the supplier, the date and the total are the same."

## What a person should check before you pay

A person should check that the invoice is real, because an invoice can add up perfectly and still be false. Criminals know this. They write to a company in the name of a supplier, and they ask it to pay to a new bank account.

Invoice Clerk does not look at bank accounts. Europol's advice is for you and your team: [check every request to change bank details](https://www.europol.europa.eu/sites/default/files/documents/6_invoice_fraud.pdf). Do not use the phone number or the address given in that message. Use the ones you already had.

So divide the work like this:

| The agent checks | You check |
|---|---|
| Do the lines and the VAT give the printed total? | Did we order this, and did we receive it? |
| Is this invoice number already in the table? | Is it the right price? |
| What does the invoice say, and what is missing? | Is it the supplier's usual bank account? |

The agent pays nothing and sends nothing to your accounting software. You can add that step later in an automation, with [a person who says yes](/blog/human-in-the-loop-ai/) before the amounts go into your accounts.

## When one agent is enough, and when it is not

One agent is enough when one person could do the whole job with one set of rules. Reading, checking and filing an invoice is that kind of job. If you put three agents on it, they would only pass the same paper to each other.

It changes when the work gets wider. Someone must approve the big amounts. Someone must write to the supplier who made a mistake, or prepare the end of the month. These jobs have different rules, and then [several agents can work together](/blog/how-ai-agents-work-together/).

An invoice is also one step of something longer. Before it, there is a request, an order and a delivery. We show [the whole path, from the request to the payment](/solutions/purchase-to-pay/), and also [the month-end close](/solutions/month-end-close/).

## How to adapt the agent to your invoices

Start with the table, because it decides what the agent looks for. Do you need a project name or an order number? Add a column, then add one sentence to the instructions. The agent also puts each invoice in one of six groups, such as Travel or Software. Replace them with yours.

You can use the same agent for other papers. Expense notes and delivery notes need the same steps: read, take out, check, file. We built [an automation that reads CVs](/blog/ai-cv-screening/) with the same idea, where a program does the calculation and a person decides.

One more thing before you use real invoices. Your table stays in your workspace, but the AI provider receives the text of each invoice when the agent reads it. Read the provider's terms first.

Then make a small test. Take five invoices that you have already checked, and change the total on one of them. [Give them to the agent](/start/), and see if it finds your mistake.
