---
title: "Shopping Lab, nine agents that hand the work over"
description: "The Shopping Lab showcase compares a product across two stores. A Handoff team of nine agents that pass the work to each other and keep it in data tables."
sidebar:
  order: 3
editUrl: false
lastUpdated: false
---

<!-- GENERATED from agentivity_docs/en/showcases/shopping-lab.md. Do not edit here: edit the source and publish again. -->

Shopping Lab helps a shopper choose a product. It clarifies the need, reads the pages of two online stores, compares the offers, scores them and writes a report with the best picks. It is a **Handoff** team: nine agents, one at a time, each passing the work to the next one that has to act. After the report, the shopper can ask about it without a new search.

## What it contains

| Element | What it is |
|---|---|
| The team **Shopping Lab** | A Handoff team of nine members. |
| Nine agents | One per step of the work. |
| Five data tables | Where the agents keep and pass their results. |

![The team Shopping Lab in its editor: nine hexagons in a row, one per member, gathered in four tinted groups (Intake, Stores, Analysis and Report), and the pill Handoff beside the name](images/shopping-lab.jpg)

## The nine members, in the order of the work

| # | Member | What it does |
|---|---|---|
| 1 | **Needs Analyst** | Turns a vague wish into a precise brief: product, budget, must-haves. It is the only member that asks the shopper questions. |
| 2 | **Query Planner** | Prepares the search for each store from the brief. |
| 3 | **Quill Scout** | Reads the pages of the first store and reports prices, ratings, reviews and specifications. |
| 4 | **Staples Scout** | Does the same for the second store. |
| 5 | **Product Matcher** | Merges the same product found in both stores, and checks the must-haves. |
| 6 | **Spec Normalizer** | Builds a side-by-side comparison in the same units. It never fills a gap with a guess. |
| 7 | **Customer Reviews Analyst** | Says what customers think, from the reviews collected. |
| 8 | **Scoring Analyst** | Scores every product with a script, never by estimation. After the report, it answers the questions about the scoring. |
| 9 | **Report Writer** | Writes the final report: verdict, top picks, charts, comparison, sources. It sends the report without asking anything, and the job is then done. |

## What to look at

- **One job per agent.** Each role is one sentence. Read the roles in the team, then open two or three agents and read their instructions.
- **One member asks the questions at the start.** The **Needs Analyst** asks the shopper before the search. The **Report Writer** shows the report at the end, without asking anything. The others work only from what is in the tables.
- **The shopper can ask after the report.** A later message that is about the scoring of the report (why a product scored as it did, the weights, a what-if on the weights or on the budget) is handed to the **Scoring Analyst**, which answers and hands the conversation back. Nothing is searched again, and the report is not written again. Any other later message does not start a new job.
- **The tables carry the work.** In a Handoff team, one member works at a time and hands over to another. The messages between members are only short summaries, so the agents write their results in tables, and the next ones read them. Open **Resources** > **Data Tables** to see the five tables.
- **A script for the scores.** The **Scoring Analyst** has a tool that runs a small program. The same inputs always give the same score. This is how to get a result that does not vary from an AI team.
- **Groups.** The members are sorted in four groups: Intake, Stores, Analysis and Report. See [Group team members and set how they look](/docs/teams/set-up-a-member/).
- **Reading web pages.** The two scouts have the tool **AI Agent Web Scraper Tool (Direct)**, which reads a page without a paid service.

## Try it

1. Open **Studio** > **Agents & Workflows** and open the team **Shopping Lab**.
2. In the switch at the top, select **Execution**.
3. Ask for a product, with a budget. The **Needs Analyst** asks you questions first.

See [Run a team and read its work](/docs/teams/run-a-team/).

An execution uses the AI model many times: nine agents work, and several of them make several calls.

## Make it yours

- To compare other stores, copy a scout and change its instructions. Check first that the terms of use of the store allow its pages to be read this way.
- To compare something other than products, keep the shape: clarify, collect, match, compare, score, report.

## Good to know

- The stores are real websites. Their pages can change, and a scout can then find nothing.
- The showcase is written for stores in the United States, and it works in English.

## Next step

[Trip Agency](/docs/showcases/trip-manager-team/).
