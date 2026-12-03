---
title: "Errors"
description: "What failed in the executions, the same error once - where, in how many executions, since when, and whether it is new or rising."
sidebar:
  order: 9
draft: true
editUrl: false
lastUpdated: false
---

<!-- GENERATED from agentivity_docs/en/monitoring/errors.md. Do not edit here: edit the source and publish again. -->

**Errors** gathers what failed in the executions of the period: runs, steps, tool calls and calls to a model. The same error shows once, with where it came, how many executions it touched, and since when.

## The list

![Errors: an error with where it came, in how many executions, when it was first and last seen, and its mark new.](images/monitoring-errors.jpg)

In the side bar, under **Monitoring**, select **Errors**. The number beside it in the side bar counts the errors seen for the first time in the last day.

Choose the period and, if you see more than one space, the space. Filter by tags, and by **What failed**: **All**, **Runs**, **Steps**, **Tool calls**, **Model calls**.

| Column | What it shows |
|---|---|
| **Error** | What it said, and where: a model, a tool, a step. |
| **Where** | The agents, teams and workflows it came in. |
| **Times** | In how many executions. |
| **Over the period** | Its bars, by day, or by hour over 24 hours. |
| **First seen**, **Last seen** | When. The list starts with the last seen. |

Two marks:

- **new**: seen for the first time in the last day.
- **spike**: it came in at least 3 executions in the last day, and at least 3 times as often as on a usual day of the period. Never over 24 hours.

## The same error once

Two errors are the same when they say the same thing at the same place, once their numbers, identifiers, addresses and dates are set aside: "Invoice 4821 not found" and "Invoice 5310 not found" are one error. Status codes stay: a 429 is not a 500.

An error is counted once in each execution. One that only repeats an error deeper down, a step failing because its tool failed, is not counted again.

**First seen** looks over all that Monitoring keeps, 35 days, not only the period.

## An error

Select an error. Its page shows what it said, where, in how many executions, when it was first and last seen, and how it was grouped. Then its bars over the period, where it came, and its **executions**: when, what ran, its state and what the error said. Select one to open [its trace](/docs/monitoring/traces/).

## How to know it worked

A green check and "Nothing failed over this period." Nothing failed.

## Next step

[Alerts](/docs/monitoring/alerts/).
