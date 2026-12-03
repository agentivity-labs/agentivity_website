---
title: "The Overview"
description: "The first page of Monitoring - the figures of the period against the one before, the map of what ran, the rankings and the executions to look at."
sidebar:
  order: 2
draft: true
editUrl: false
lastUpdated: false
---

<!-- GENERATED from agentivity_docs/en/monitoring/overview.md. Do not edit here: edit the source and publish again. -->

**Overview** is the first page of Monitoring. In one screen, it says how the workspace did over the period, and what deserves a look.

## Open it

![The Overview: five figures against the period before, the map of what ran, tokens by model, the rankings and the executions to look at.](images/monitoring-overview.jpg)

In the Studio's side bar, under **Monitoring**, select **Overview**. It opens on **Last 7 days** and **All spaces**. Change the period or the space at the top. **Read again** reads the figures now; the page also reads them again every 5 minutes. The line under the title says how fresh they are: "Up to date · 3 min ago".

## The figures

Five figures, each with its curve over the period:

| Figure | What it is |
|---|---|
| **Calls** | The calls to the models. |
| **Tokens** | Tokens in and out. |
| **Failed calls** | The share of the calls that failed. |
| **Latency p95** | The time 95 calls out of 100 stay under. |
| **Served by the cache** | The share of the tokens in that the cache of the provider served. |

Each figure is compared with the period before, of the same length: `+12%`, `+1.2 pt` for a share, `+120 ms` for the latency. Green is good news, red is not: more calls or more served by the cache is good; more tokens, more failures or slower calls are not.

## Agents, teams and workflows

Every agent, team and workflow that ran, as a hexagon, grouped by space. Its size follows its calls. Its colour follows what you choose: **Tokens**, **Failures**, **p95** or **Calls**, from the least to the most. Hover a hexagon to read its figures, click it to list its executions. **Open the map** opens [the Map](/docs/monitoring/map-and-tags/).

## Tokens over time

The tokens of each model over the period, with a line **A week before** to compare. Under it, the share of each model.

## The rankings

Three lists of five, each name opening its executions:

- **Use the most**: by tokens.
- **Slowest**: by the p95 of a call.
- **Fail the most**: by failed calls.

A letter says what each is: A for an agent, T for a team, W for a workflow.

## Executions to look at

The executions that **failed, or went far from their usual**, the latest first:

- **A call failed**: "2 calls failed".
- **Too many tokens**: it used at least 3 times the usual tokens of the same agent, team or workflow: "3.4× its usual tokens".
- **Too long**: it spent at least twice the usual time in the models: "2.1× its usual time".

The usual is the median of that agent, team or workflow over the period. It counts once it ran at least 5 times: before that, only failures show. Select an execution to open [its trace](/docs/monitoring/traces/).

## Dashboards

Up to five dashboards, with **See all** to open [the dashboards](/docs/monitoring/dashboards/).

## How to know it worked

The figures show, and the line under the title says "Up to date".

## If it does not work

- **"Nothing ran over this period."** No agent, team or workflow called a model over the period. Choose a longer one.
- **"Nothing to look at: no execution failed or went far from its usual."** All is well.

## Next step

[Dashboards](/docs/monitoring/dashboards/).
