---
title: "Assets"
description: "Every agent, team, workflow and trigger in one table with its health, executions and failures. Tag several at once, and open the page of each."
sidebar:
  order: 7
editUrl: false
lastUpdated: false
---

<!-- GENERATED from agentivity_docs/en/monitoring/agents-and-teams.md. Do not edit here: edit the source and publish again. -->

**Assets** lists every agent, team, workflow and trigger of the workspace, those that did not run too, with its figures over the period. It was called **Agents & teams** before it listed the triggers.

## Open it

![Assets: every agent, team and workflow with its tags and its figures.](images/monitoring-entities.jpg)

In the side bar, under **Monitoring**, select **Assets**. Choose the period and, if you see more than one space, the space.

- **Counters by health** over the table: **needs a look**, **paused**, **healthy** and **didn't run**. Select one to keep the table to those assets. A chip by kind (**Agents**, **Teams**, **Workflows**, **Triggers**) does the same by kind.
- **Search by name**, filter by tags as on [the Map](/docs/monitoring/map-and-tags/), and **Show** **All** or **Those that ran**.
- Each row says its health, its executions, its failures and when it last worked. Select a row: a panel opens beside the table with its details (what starts it, or what it starts), its figures, its tokens day by day and its tags, and a button that opens its own page. The count of executions of an agent, a team or a workflow is over the period; an agent counts those it was run in itself.
- Columns: **Name**, **Calls**, **Tokens**, **Failures**, **Latency p95**, **Tokens, day by day** and **Last**, when it last worked. Click a column to sort by it, again to reverse. The list starts with the most tokens.

Under each name, its tags. Those that did not run are greyed.

## Tag several at once

1. Tick them.
2. Select **Add tag**, type a tag such as `department:support`, and select **Add**. A tag `key:value` takes the place of the value its key had.
3. Or select **Remove tag** and choose one of the tags they have.

Changing tags needs the right to build agents, teams and workflows. Only your own tags are changed: `space:`, `kind:`, `folder:` and `team:` come by themselves.

## Triggers

A trigger is listed like the others, with a bolt: the times it was due or called, the failures of what it started and their p95, day by day. Its page shows what it starts, its last starts counted, each with the trace of its execution, and the buttons **Run now**, **Pause** and **Edit**. A start can be started, refused, missed, skipped or received twice.

Every execution is noted with the trigger that started it, so in the traces and the errors you can tell which one it was, and in an expression the dimension `trigger` filters the executions. Two alerts are ready, **a trigger that does not start** and **the executions of a trigger that fail**, and a dashboard **Triggers** is among the templates. See [Alerts](/docs/monitoring/alerts/) and [Dashboards](/docs/monitoring/dashboards/). Triggers are not on the Map nor in the Organization.

A trigger is added in what it starts: see [Start an agent, a team or a workflow on its own](/docs/workflows/start-on-its-own-with-triggers/).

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
