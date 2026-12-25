---
title: "How 9 AI agents compare products, and show you why one wins"
seoTitle: "How to Build an AI Shopping Assistant With 9 AI Agents"
description: "Nine AI agents read two stores, compare the products in the same units and score them. Follow one search, and see how you can check their choice."
pubDate: 2026-10-29
updated: 2026-12-25
author: "Agentivity Team"
tags: ["use-cases", "teams"]
thumb: "/media/blog/thumbs/ai-agents-compare-products-shopping-lab.jpg"
image: "/media/blog/shopping-lab/cover.png"
imageAlt: "Three phone screens of the Shopping Lab app: the questions before the search, the nine agents at work, and the headphones they choose."
template: "shopping-lab"
lang: en
faq:
  - q: "Can AI compare products for me?"
    a: "Yes, if it can read the stores' pages. In Shopping Lab, one AI agent reads each store, and the others compare what they found. It does not buy anything. It explains its choice, and you decide."
  - q: "Why use nine AI agents instead of one?"
    a: "Because the job has parts with different rules. One agent asks questions, two read pages, one puts the details in the same units, one gets the score from a program. When something is wrong, you can see which step to correct."
  - q: "How does the AI know that it is the same product in two stores?"
    a: "One agent has only this job. It looks first at the product code, then at the model number, and then at the name. A different size or version is not the same product. You then see each product once, with the best offer."
  - q: "How is the score calculated?"
    a: "A small program calculates it, not the AI. It uses your needs, the price, the ratings, the number of reviews and the discount. Your answers decide how much each one counts, so the same facts always give the same score."
  - q: "Can I use it for other comparisons, like suppliers?"
    a: "Yes. The steps stay the same: ask what matters, collect the offers, put them in the same units, score them and explain the choice. You change the instructions of the agents and what the score looks at."
---

AI agents can compare products for you: they read the stores, the details and the reviews, and they tell you which one to buy. But can you trust that choice? This article follows nine agents on one search, and shows how they explain it.

If you want to build an AI shopping assistant, here is the idea in short. You give each part of the job to its own agent. One understands the need, two read the stores, and one finds the products that are the same. Others put the details in the same units, read the reviews, get the score and write the answer.

Our team is called Shopping Lab. When we first wrote about it, you had to open it in our Studio. Today it is also [an app for your phone](/apps/shopping-lab/). You type what you want in your own words, and you get a choice with its reasons.

Our search will be simple: quiet headphones under $250. In the screens below, the stores, the products, the prices and the scores are made up for the demo. The way the team works is the real one.

## What the AI agents ask you before they search

The first agent asks you only what is missing. You said "quiet headphones under $250", so it already knows the product and the budget. It still needs to know what you cannot live without. A long battery? Headphones that cover your ears? Two devices at the same time?

It also asks what matters most to you: the price, the ratings, a good discount, or a product that fits your needs. Remember this answer, because it will change the result.

Then it shows you a short summary, and it waits. No store is read before you say yes. If the summary is wrong, you correct it now, before the team works on the wrong headphones.

<figure>
<img src="/media/blog/shopping-lab/three-screens.jpg" alt="Three phone screens. First, the Needs Analyst asks for the budget and the must-haves. Then the agents work one after another. Last, the Report Writer names its choice and the reason." width="1600" height="900" loading="lazy" decoding="async" />
<figcaption>The questions, the work and the answer. Demo with made-up stores and products.</figcaption>
</figure>

## How two AI agents read the stores without inventing a price

Each store has its own agent, and that agent can only write down what it saw on the page. It reads the list on the store's search page, then it opens up to four products that could be right for you. For each one, it notes the price, the ratings, the details and the address of the page.

What happens when the page does not show a battery life? The agent leaves the box empty. This is the rule we care about most. An AI model likes to give complete answers, and a wrong battery life looks exactly like a true one. So the instructions say it clearly: if the page does not show it, there is no value.

The same honesty applies to your budget. If nothing costs less than $250, the agent does not come back with an empty hand. It brings the closest products, and they are marked "over budget". You see what exists, and you decide.

There is a limit, and you should know it. One page of results, and four products opened, is not the whole store. The team gives you the best of what it read, and it cannot promise that nothing better exists.

## How to compare two products that are not described in the same way

You compare two products by putting them in the same words and the same units first. One store writes the weight in pounds, and the other one in grams. One store uses the full name of a product, and the other one uses only its number.

Three agents do this work. The first one finds the products that are the same in both stores. It looks at the product code, then at the model number, and it does not mix two versions of the same model. You see each product once, with the best offer. The next one puts all the details in the same units. If a detail is missing, it writes "unknown". The last one reads what buyers say, and keeps what comes back often: "very light", "the case is too big".

At the end, you have a table that you can read in one minute. And you can see where it has holes.

<figure>
<img src="/media/blog/shopping-lab/compare-and-results.jpg" alt="Two phone screens. On the left, three headphones side by side with their score, price, battery, weight and rating. On the right, the team's pick and the other products." width="1600" height="900" loading="lazy" decoding="async" />
<figcaption>Three products in the same words and the same units. Green marks the better value on each line.</figcaption>
</figure>

## Why the AI does not give the score itself

An AI model should not give the score, because it can give another one tomorrow for the same product. In Shopping Lab, a small program calculates it. We did the same for [an automation that reads CVs](/blog/ai-cv-screening/). With the same facts and the same priorities, the result is always the same.

The program looks at five things: how well the product fits your needs, its price, its ratings, the number of reviews, and the discount. Your answers at the beginning decide how much each one counts. If you said that the price matters most, a cheap product goes up.

The ratings are the most interesting part. Which headphones would you choose, 5 stars with 3 reviews, or 4.6 stars with 400 reviews?

| | Headphones A | Headphones B |
|---|---|---|
| Rating in the store | 5.0 stars | 4.6 stars |
| Number of reviews | 3 | 400 |
| Rating used for the score | 3.9 stars | 4.6 stars |

Three happy buyers do not prove much. So the program moves a rating towards the average when there are few reviews, and A falls to 3.9. With 400 reviews, B keeps its 4.6.

There are other rules like this one. A product that misses one of your conditions comes after all those that meet them, even if it is very cheap. And if a store shows a discount of 50% or more, the report asks you to check that it is real.

<figure>
<a href="/media/blog/shopping-lab/how-the-score-is-made.svg" target="_blank" rel="noopener" title="Open the diagram larger"><img src="/media/blog/shopping-lab/how-the-score-is-made.svg" alt="Facts from the store pages and what matters to you go into a small program, which is not an AI model. It gives one score made of five parts: needs, price, ratings, reviews and discount." width="1200" height="675" loading="lazy" decoding="async" /></a>
<figcaption>The agents find the facts. A program calculates the score.</figcaption>
</figure>

## What you can ask after the AI has made its report

You can ask anything about the report, and the team does not start again. This is the biggest change since the first version.

Before, the nine agents worked in a line, and the report was the end. Now each agent passes the conversation to the next one, and the last agent stays with you. You can ask: "Why is the white pair second?" The agent who wrote the report answers. If your question is about the score, it asks the agent who made the calculation. That agent explains it, and changes nothing.

It is the way a good shop works. The person who advised you is still there when you have one more question. We call it a handoff, and it is one of the [five ways AI agents work together](/blog/how-ai-agents-work-together/).

<figure>
<a href="/media/blog/shopping-lab/path-of-a-search.svg" target="_blank" rel="noopener" title="Open the diagram larger"><img src="/media/blog/shopping-lab/path-of-a-search.svg" alt="The search goes from you to nine agents, one after another, and back to you. Then your question, why is the white pair second, goes only to the Report Writer and the Scoring Analyst." width="1200" height="675" loading="lazy" decoding="async" /></a>
<figcaption>The search needs nine agents. Your next question needs only two.</figcaption>
</figure>

## Why nine AI agents, and not one assistant

You can ask one AI assistant for the best headphones, and you will get an answer in a few seconds. For a small purchase, that is often enough. The problem comes when you want to know why.

Here is who does what:

| The agent | Its only job |
|---|---|
| Needs Analyst | Asks what is missing, and gets your yes |
| Query Planner | Prepares the search for each store |
| Two scouts | Read one store each |
| Product Matcher | Finds the products that are the same |
| Spec Normalizer | Puts the details in the same units |
| Customer Reviews Analyst | Reads what buyers say |
| Scoring Analyst | Gets the score from the program |
| Report Writer | Explains the choice, and answers you |

This is called [a multi-agent system](/blog/what-is-a-multi-agent-system/), and each step leaves something that you can look at. The price comes with the address of its page. The empty box says "unknown". The score comes with its five parts. If the result looks strange, you can find the step where it happened, and in the Studio you can correct the instructions of that agent only.

You also pay for this in time. Nine agents make many calls to the AI model, and the two stores are read one after the other. So keep the team for a choice that is worth a few minutes.

## How to use Shopping Lab for your own comparisons

You can take the whole team and change it. [The Template](https://synergi.agentivity.io/templates/shopping-lab) contains the nine agents and the tables where they write their results. The [code of the phone app](https://github.com/agentivity-labs/awesome-ai-vibe-apps/tree/main/shopping_and_money/shopping_lab) is on GitHub.

The first change is usually the stores. Today the team reads two stores in the United States. For another one, you copy an agent and give it the new address. Read the store's terms before, because not all stores accept it.

Then look at what else you compare at work. Three suppliers for the same paper, five offers for the office cleaning, two insurance contracts: the steps are the same. Someone asks what matters, reads the offers, puts them in the same units, and explains the choice. A person still signs, and you can choose [where the team must stop and ask](/blog/human-in-the-loop-ai/).

So take the last thing you had to compare at work, and write down the three questions you asked first. They are the instructions of your first agent. The others can wait. You can [build that first one without code](/blog/build-ai-agent-team-without-code/), or [start from our team](/start/).
