---
title: "Dashboards"
description: "Make dashboards of your own in Monitoring, from 13 kinds of charts built on expressions. Three come ready, and templates make them again."
sidebar:
  order: 3
draft: true
editUrl: false
lastUpdated: false
---

<!-- GENERATED from agentivity_docs/en/monitoring/dashboards.md. Do not edit here: edit the source and publish again. -->

A dashboard puts the charts you want to follow on one page: the tokens of a department, the failures of a model, the slowest agents. Each chart reads an expression, see [Write an expression](/docs/monitoring/write-an-expression/).

Dashboards belong to the workspace: everyone who reads Monitoring sees them. The figures in them follow the spaces each person can see.

## What you need

- To read them, the right **See the executions, their steps and their results**.
- To make, change, duplicate and delete them, the right **Make the dashboards of the monitoring, change, duplicate and delete them**. Administrators and Editors have it. Without it, dashboards are read only.

## The list

![The list of dashboards, with the three that come ready.](images/monitoring-dashboards.jpg)

In the side bar, under **Monitoring**, select **Dashboards**.

- **All dashboards**, **Favorites**, **Created by me**, **From templates** and **Recently viewed** sort them. Click the star of a dashboard to add it to your favorites: your favorites and what you opened follow you from one browser to another.
- Search by name, description or author.
- Hover a dashboard to **Duplicate**, **Rename** or **Delete** it.

## The three that come ready

![The dashboard Health: calls, failed calls, durations, calls per hour by model, and calls against the week before.](images/monitoring-dashboard.jpg)

| Dashboard | What it shows |
|---|---|
| **Model usage** | What each model is used for: tokens, calls, the cache, and the models side by side. |
| **Agents, teams and workflows** | Each agent, team and workflow at a glance: what uses the most, what is slow, what fails, and when. |
| **Health** | Failures, durations and calls over time, against the week before. |

They are ordinary dashboards: change them, or delete them. **From a template** makes one of them again, as it came.

## Make a dashboard

1. Select **New dashboard**, give it a name, and select **Create**. It opens.
2. Select **Edit**, then **Add widget**.
3. Fill in the widget, see below, and select **Done**.
4. Drag a widget by its title to move it, by its corner to resize it. The widgets in the way move down.
5. Select **Save**. The Studio says "Dashboard saved."

**Cancel** gives up the changes. A dashboard holds 40 widgets at most.

At the top of a dashboard, choose the period (24 hours to 35 days) and, if you see more than one space, the space. The dashboard is computed again every 5 minutes; **Compute again** does it now.

## A widget

| Field | What it is |
|---|---|
| **Title** | Its name. |
| **Shown as** | One of 13 kinds, below. |
| **Unit** | **Number**, **Tokens**, **Duration** or **Percent**. |
| **Points** | For a chart over time: **Auto**, **By hour**, **By day** or **By week**. Auto is by hour up to 7 days, by day beyond. |
| **Expressions** | From 1 to 4, each with an optional **Legend**. **Examples** gives ready ones. |

Each expression is checked as you type. The preview, on the right, reads the period and the space of the dashboard.

Seven kinds show the period point by point: **Line chart**, **Stacked bars**, **Bars side by side**, **Area**, **Stacked area**, **Dots**, **Heatmap**.

Six show one value for the whole period: **Value**, **Table**, **Top list**, **Donut**, **Hexagon map**, **Radar**. A **Value** with a second expression shows it under the first, to compare. A **Radar** needs three values or more.

In a chart, click an agent, team or workflow to list its executions.

## A dashboard for one agent, team or workflow

On the page of an agent, a team or a workflow, in **Agents & teams**, the tab **Dashboards** has **Create a dashboard for it**, for those who may make dashboards: its tokens by model, their share, its calls and failures and the duration of its calls, all filtered on it. Complete it with what you want to follow.

## How to know it worked

The dashboard shows in **All dashboards** and in **Created by me**, and its widgets show their figures.

## If it does not work

- **"Nothing measured over this period."** Nothing matches the expression over the period: choose a longer one, or check the filter.
- **"More series than shown: add top(…) or a filter."** Keep the series you want with `top(10, …)` or a filter.
- **You cannot see Edit or New dashboard.** Your role cannot make dashboards.
- **Done stays grey.** Give the widget a title, and correct the expression shown in red.

## Next step

[Write an expression](/docs/monitoring/write-an-expression/).
