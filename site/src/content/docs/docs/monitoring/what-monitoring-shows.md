---
title: "What Monitoring shows"
description: "Monitoring follows every agent, team and workflow of the workspace: its calls, its tokens, where it fails and where it is slow. What you need, and how it measures."
sidebar:
  order: 1
draft: true
editUrl: false
lastUpdated: false
---

<!-- GENERATED from agentivity_docs/en/monitoring/what-monitoring-shows.md. Do not edit here: edit the source and publish again. -->

**Monitoring** shows what the agents, teams and workflows of your workspace do: how many calls they make to the models, how many tokens they use, where they fail and where they are slow. It reads the whole workspace at once, every space you can see, over a period you choose.

It is a group of the Studio's side bar, at the bottom:

| Page | What it shows |
|---|---|
| **Overview** | The figures of the period against the period before, the map of what ran, the rankings, and the executions to look at. See [The Overview](/docs/monitoring/overview/). |
| **Dashboards** | Dashboards of your own, built on expressions. Three come ready. See [Dashboards](/docs/monitoring/dashboards/). |
| **Map** | Each agent, team and workflow as a hexagon, grouped and filtered by its tags. See [The Map and tags](/docs/monitoring/map-and-tags/). |
| **Organization** | The whole organization as one drawing, read by errors, tokens or latency. See [The Organization](/docs/monitoring/organization/). |
| **Agents & teams** | Every agent, team and workflow in a table, with its figures, and a page for each. See [Agents & teams](/docs/monitoring/agents-and-teams/). |
| **Traces** | Each execution, laid out in time: what ran inside what, how long, and where it failed. See [Traces](/docs/monitoring/traces/). |
| **Errors** | What failed, the same error once, with where and since when. See [Errors](/docs/monitoring/errors/). |
| **Alerts** | What tells you when a value goes past its limit, a budget of tokens included: by e-mail, Slack, Teams or a webhook. See [Alerts](/docs/monitoring/alerts/). |

**Errors** shows a number when errors appeared for the first time in the last day, and **Alerts** the number of those triggered.

## What you need

- The **Business** or **Enterprise** plan. Without it, the group **Monitoring** does not show. The tab [Observation](/docs/studio/observation/) of a team or a workflow is a different thing, and comes with Pro.
- The right **See the executions, their steps and their results**, to read every page. The roles Administrator, Editor, Operator and Reader have it.
- The right **Make the dashboards of the monitoring, change, duplicate and delete them**, to make and change dashboards and alerts. The roles Administrator and Editor have it.
- The right to build agents, teams and workflows (**Build them: make, change, move, version and delete them.**), to change their tags. Without it, you read the tags.

Rights are given with roles, in **Administration** › **Roles**.

## What is measured

Monitoring counts the calls made to the models, and the executions:

- **Calls**: the calls to the models.
- **Tokens**: what was sent to the models (tokens in), what they wrote (tokens out), and what the cache of the provider served.
- **Failures**: the calls that failed, as a share of all calls.
- **Latency**: how long a call to a model took. p95 is the time 95 calls out of 100 stay under.

Since version 0.1.174, it also counts the executions, the calls to the tools and the questions asked to a person: see [Write an expression](/docs/monitoring/write-an-expression/).

**Everything is in tokens.** Monitoring shows no price and no currency.

An agent counts every call it made, alone or as a member of a team. A team or a workflow counts what it ran, its members included.

## How it measures

- Monitoring reads what was done in a process of its own, apart from the executions: measuring never slows them down. If it stops, the executions go on.
- It reads what is new **every 5 minutes**, and adds it up by the hour. A call shows in the figures a few minutes after it was made.
- It keeps the figures **35 days**. The periods you choose are 24 hours, 7, 14, 30 or 35 days.
- A name is read when you look: an agent renamed is renamed in the past too. One deleted since shows as "(deleted)".

## What you see

You see the spaces you can reach, and only those. When you have more than one, a picker keeps the page to one space, or **All spaces**. An execution someone else started privately stays out of your traces and errors.

Each page opens again as you left it (period, space, filter, sorting) for as long as the Studio stays open.

## What it does not do

- It shows no price: tokens only.
- An alert never stops the work, even for a budget: it only tells.
- It does not send its figures to another observability tool. To send the traces, metrics and logs of the workspace to your own collector, see [Usage, monitoring and audit journal](/docs/administration/usage-monitoring-and-audit-journal/).

## If it does not work

- **The group Monitoring does not show.** Your plan is not Business or Enterprise, or your role cannot see the executions.
- **"The monitoring does not answer now: try again in a moment."** Its process is starting or starting again. The executions are not affected.

## Next step

[The Overview](/docs/monitoring/overview/).
