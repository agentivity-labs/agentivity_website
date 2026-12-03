---
title: "Agents & teams"
description: "Every agent, team and workflow in one table with its calls, tokens, failures and latency. Tag several at once, and open the page of each."
sidebar:
  order: 7
draft: true
editUrl: false
lastUpdated: false
---

<!-- GENERATED from agentivity_docs/en/monitoring/agents-and-teams.md. Do not edit here: edit the source and publish again. -->

**Agents & teams** lists every agent, team and workflow of the workspace, those that did not run too, with its figures over the period.

## Open it

![Agents & teams: every agent, team and workflow with its tags and its figures.](images/monitoring-entities.jpg)

In the side bar, under **Monitoring**, select **Agents & teams**. Choose the period and, if you see more than one space, the space.

- **Search by name**, filter by tags as on [the Map](/docs/monitoring/map-and-tags/), and **Show** **All** or **Those that ran**.
- Columns: **Name**, **Calls**, **Tokens**, **Failures**, **Latency p95**, **Tokens, day by day** and **Last**, when it last worked. Click a column to sort by it, again to reverse. The list starts with the most tokens.

Under each name, its tags. Those that did not run are greyed.

## Tag several at once

1. Tick them.
2. Select **Add tag**, type a tag such as `department:support`, and select **Add**. A tag `key:value` takes the place of the value its key had.
3. Or select **Remove tag** and choose one of the tags they have.

Changing tags needs the right to build agents, teams and workflows. Only your own tags are changed: `space:`, `kind:`, `folder:` and `team:` come by themselves.

## The page of one

Select a name to open its page. At the top: what it is, its space, its folder, when it last worked, and its tags, to change. **Open in the Studio** opens it in its editor.

| Tab | What it shows |
|---|---|
| **Overview** | Its tokens, calls, failed calls and latency, each against the period before. Its tokens by model and their share, its calls and failures, the duration of its calls. For a team, where its tokens go, member by member. For an agent, where it works. For a workflow, its slowest models. |
| **Members** | For a team: its members as hexagons and as a list, by tokens. Click one to open its page. |
| **Executions** | Its executions, the latest first. Click one to open [its trace](/docs/monitoring/traces/). |
| **Dashboards** | **Create a dashboard for it**: a dashboard of its own, to complete. See [Dashboards](/docs/monitoring/dashboards/). |

An agent is measured by the calls it made, wherever it worked, alone or in a team. A team or a workflow is measured by what it ran, its members included.

## If it does not work

- **"Nothing matches."** Clear the search or a tag of the filter.
- **"It is no longer seen: deleted, or in a space you do not see."** It was deleted, or moved to a space you cannot reach.

## Next step

[Traces](/docs/monitoring/traces/).
