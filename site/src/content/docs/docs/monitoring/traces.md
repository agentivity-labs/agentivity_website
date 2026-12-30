---
title: "Traces"
description: "Each execution as a trace - what ran inside what, each step, tool call and model call in time, how long each took and where it failed."
sidebar:
  order: 8
editUrl: false
lastUpdated: false
---

<!-- GENERATED from agentivity_docs/en/monitoring/traces.md. Do not edit here: edit the source and publish again. -->

**Traces** lists every execution of the period, those that called no model too. Each one opens as a trace: what ran inside what, laid out in time, to see where the time went and where it failed.

## The list

![Traces: how the executions spread by duration, then each execution with its state, duration, time in the models, calls and tokens.](images/monitoring-traces.jpg)

In the side bar, under **Monitoring**, select **Traces**. Choose the period and, if you see more than one space, the space.

- **Filter** by the tags of what ran.
- **State**: **All**, **Failed**, **Waiting**, **Running**, **Completed**, **Stopped**.
- **Longer than**: **Any**, **10 s**, **1 min**, **5 min**, **30 min**.
- **Hide tests**: leaves out the executions made from the editor with changes that are not published. They carry the badge **TEST**: see [Start a workflow with a chat, a form or a call](/docs/workflows/start-a-workflow-with-a-chat-a-form-or-a-call/#test-without-publishing).

Above the list, how the executions spread by duration, from less than a second to more than 30 minutes; the failed ones in red.

| Column | What it shows |
|---|---|
| **Started** | When it began. The list starts with the latest. |
| **What ran** | The agent, team or workflow, and who or what started it. |
| **From** | Where it comes from: the Desk, the Studio, an App, the API… |
| **State** | Completed, failed, waiting, running, closed or stopped. |
| **Duration** | How long it took. |
| **In models** | The time spent waiting for the models. |
| **Calls** | Its calls to the models, and how many failed. |
| **Tokens** | Its tokens. |

## A trace

![The trace of a team: the team, each member inside it, and their calls to a model laid out in time.](images/monitoring-trace.jpg)

Select an execution. At the top: what ran, its state, when it started, by whom, and when it ended. Then:

- how long it took, and how much of it was in the models;
- how many runs and calls it holds, and its longest call;
- what failed: runs, steps, tool calls, model calls.

Below, the **cascade**: one line for each run, one inside the other, and in each run its workflow steps, its tool calls and its calls to a model, at their place in time. A line is red when it failed. The longest call is outlined.

- Fold or unfold a run with its arrow.
- **Drag over the time** to zoom on a moment. **Show it all** zooms back out.
- Select a line to read it on the right: its kind, state, when it began, how long it took, where, its tokens for a model call, who made it, and its error. **Open this run in the Studio** opens the run.

**Open in the Studio**, at the top, opens the whole execution in [Executions](/docs/studio/executions/).

An execution that waits for an answer is drawn up to what it last did.

## If it does not work

- **"No execution matches over this period."** Choose a longer period, or another state.
- **"This execution is no longer kept."** The history of your plan no longer holds it.

## Next step

[Errors](/docs/monitoring/errors/).
