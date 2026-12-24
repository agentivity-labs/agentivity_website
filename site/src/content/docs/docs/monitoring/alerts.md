---
title: "Alerts"
description: "Be told by e-mail, Slack, Teams or a webhook when a failure rate, a duration or the tokens go past a limit, or start an agent to act on it. A budget is an alert too."
sidebar:
  order: 10
editUrl: false
lastUpdated: false
---

<!-- GENERATED from agentivity_docs/en/monitoring/alerts.md. Do not edit here: edit the source and publish again. -->

An **alert** watches a value for each agent, model or space, a failure rate, a duration, tokens over a month, and tells when it goes past its limit, then when it comes back.

A **budget** is an alert too: it counts the tokens of today, this week or this month, warns before the limit, and can say when the limit will be reached at this pace.

**An alert never stops the work: it tells.**

## What you need

- To see the alerts, the right **See the executions, their steps and their results**.
- To make, change, mute, check, test and delete them, the right **Make the dashboards of the monitoring, change, duplicate and delete them**. Administrators and Editors have it.
- To post in Slack, a Slack connection in the workspace.
- To start an agent, a team or a workflow when it tells, the right to start it in its space.

## The list

![The alerts, with the four counts at the top and each alert with its state, limit, value now and who it tells.](images/monitoring-alerts.jpg)

In the side bar, under **Monitoring**, select **Alerts**. The number beside it counts the alerts that are triggered and not muted.

At the top, four counts: **Triggered**, **Warning**, **OK** and **No data**. Click one to keep only those. **Find an alert** searches them.

| Column | What it shows |
|---|---|
| **State** | Green for **OK**, orange for **Warning**, red for **Triggered**, grey for **No data**. |
| **Alert** | Its name and what it watches. |
| **Limit** | Its limits. |
| **Now** | Its value now: the worst series. A budget shows as a gauge, with when it will be used up at this pace. |
| **Tells** | The people, Slack, Teams or a webhook. |

Hover an alert to **Check now**, **Mute** or **Unmute**, or **Delete** it. A muted alert is still checked, but nobody is told. For an alert that is triggered, in warning or without data, **Resolve** is there too: see [Resolve an alert](#resolve-an-alert).

## Make an alert

![New alert: the eight templates, and From nothing.](images/monitoring-alerts-gallery.jpg)

Select **New alert**. Start from what is most often watched, or select **From nothing**:

| Template | What it watches |
|---|---|
| **Model calls failing** | The share of the calls to the models that fail, for each agent, team or workflow. |
| **Executions failing** | The share of the executions that fail, for each one. |
| **A tool failing** | The calls to a tool that fail, for each tool. |
| **New error** | An error never seen before. |
| **Token spike** | The tokens of today, against the same day a week before. |
| **Token budget** | The tokens of the month, with a warning and a forecast. |
| **Slow model answers** | The p95 of a call, for each model, in seconds. |
| **A question waiting** | The longest wait of a question to a person, in hours. |
| **A trigger not starting** | A trigger due or called that could not start what it starts (refused or missed), for each trigger. |
| **A trigger's executions failing** | The share of the executions a trigger started that fail, for each trigger. |

### What it would have done

![The editor of a token budget: the preview of the last week at the top, with its critical and warning limits and its states, then the steps.](images/monitoring-alert-editor.jpg)

At the top of the editor, the **preview** shows what the alert would have read over the last day, week or month: one curve for each series, its limits, the hours it would have fired, and its states. "Would have fired 3 times" sums it up. It follows each change you make.

### 1 · What it watches

- **A value**: an expression of the monitoring, see [Write an expression](/docs/monitoring/write-an-expression/). With `by (…)`, each series, each agent, model or space, has its own state.
- Or **New errors**: an error never seen before, in a run, a step, a tool or a model call, kept to a space, to tags, and to the kinds you choose. Each one is told once.
- The window: **The last hour**, **The last 6 hours**, **The last day**, **Today so far**, **This week so far** or **This month so far**. Days, weeks and months are in UTC; a week starts on Monday.
- **Read as**: **Its total over the window**, **The average of its hours**, **Its highest hour** or **Its lowest hour**.

### 2 · When it alerts

- **Alert when the value is** **Above**, **At least**, **Below** or **At most**.
- **Critical**: the limit that triggers it.
- **Warning (optional)**: a first limit, before the critical one.
- **Back to normal past (optional)**: a series past a limit comes back only once it has passed this value, so it does not come and go around the limit.
- For a window of today, this week or this month: **Say when the critical limit will be reached at this pace (a budget)**.
- **A series that has no value**: **Stays as it was**, **Comes back to OK**, or **Says it has no data**, and can tell it.

Durations are in milliseconds unless the expression divides them.

### 3 · Who it tells

- **People, by e-mail.** The link of the e-mail opens the alert.
- **Slack.** A Slack connection and a channel.
- **Webhook.** An address called with what changed, in **JSON** signed with `X-Agentivity-Signature`, as the webhooks of a space: see [Tell another system when work ends, with webhooks](/docs/guides/tell-another-system-with-webhooks/). The secret shows to those who manage the alerts.
- **Microsoft Teams.** The address of a Teams workflow "When a Teams webhook request is received": it posts a card in its channel.
- **Then**: start an agent, a team or a workflow, with what changed as its input: to open a ticket, tell the support, look into it. It runs in the name of the person who made the alert, with their rights.
- **Tell again while it stays past its limit**: **Never**, **Every hour**, **Every 4 hours** or **Every day**.

### 4 · Its name and what it says

A **Name**, and a **Message (optional)**. Without a message, the alert writes its own sentence. In the message, these names, each between two pairs of curly braces, are replaced: `alert`, `state`, `value`, `threshold`, `series`, `window`, `link`.

Select **Send a test** to try who it tells, then **Create**.

## The page of an alert

![The page of a token budget: what it read over the week, its states hour by hour, and its events.](images/monitoring-alert-page.jpg)

Select an alert to open its page.

- **Check now**, **Mute** or **Unmute**, **Resolve**, **Edit**, **Delete**.
- **Send a test**: tells everyone as if it fired, its name starting with "[Test]".
- **What it read**: its chart over a day, a week or a month, with its changes of state.
- **Status & history**: the states of each series hour by hour, under the same hours as the chart.
- **Events**: each change, its value, and what was told, to whom, or what failed: "Told: …", "Not told: …".

## Resolve an alert

**Resolve** is on the page of an alert and in the list, for an alert that is triggered, in warning or without data. The alert goes back to OK at once, and nobody is told. Its history keeps an event "resolved by (your name), nobody told". It goes over its limit again only if the value gets worse than it was when you selected **Resolve**: a new failure, or the same error seen again. It needs the right to make the dashboards of the monitoring. Through the API, `POST /api/v1/monitoring/alerts/{id}/resolve` does the same, and answers `409` with `alert_not_resolvable` when there is nothing to resolve.

## When it is checked

Every 5 minutes, and at once when you make or change it. The monitoring keeps its figures by the hour: an alert reads hours, not minutes.

A hosted workspace that goes to sleep is never kept awake by its alerts: they are checked one last time before it sleeps, and again when it wakes. Nothing runs while it sleeps, so nothing that runs is missed.

## How to know it worked

The alert shows in the list with its state and its value **Now**. **Send a test**, then read its **Events**: each one told is there.

## If it does not work

- **No data.** Nothing was measured over its window: nothing ran, or the filter keeps nothing.
- **"No Slack connection in this workspace: add one in Connections."** Make a Slack connection first.
- **"Not told: …" in its events.** The address, the channel or the e-mail failed: the event says why.
- **An alert has no variable.** Write the value itself, `{space: sales}`, not `{space: $space}`.

## Next step

[What Monitoring shows](/docs/monitoring/what-monitoring-shows/).
