---
title: "Write an expression"
description: "The expressions of Monitoring - measures, aggregates, filters, groups and functions, with examples to copy into the widgets of a dashboard."
sidebar:
  order: 4
draft: true
editUrl: false
lastUpdated: false
---

<!-- GENERATED from agentivity_docs/en/monitoring/write-an-expression.md. Do not edit here: edit the source and publish again. -->

Each chart of a dashboard reads one expression or more. An expression says what to count, how, for what, and by what:

```text
sum(tokens.in) by (model)
```

reads "the tokens sent to the models, added up, one series by model".

In the widget editor, the button beside an expression inserts a measure, a function, a dimension or a known value where the cursor is. **Examples** gives ten ready expressions.

## Measures

| Measure | What it counts |
|---|---|
| `calls` | The calls to the models. |
| `failed` | The calls to the models that failed. |
| `tokens.in` | The tokens sent to the models, what the cache served included. |
| `tokens.out` | The tokens the models wrote. |
| `tokens.cached` | The tokens the cache of the provider served. |
| `duration_ms` | How long a call took, in milliseconds. |
| `executions.started`, `executions.ended` | The executions that started, that ended. |
| `executions.failed`, `executions.cancelled` | The executions that failed, that were stopped. |
| `executions.duration_ms` | How long an execution took, in milliseconds. |
| `tool_calls.calls`, `tool_calls.failed` | The calls to the tools, those that failed. |
| `tool_calls.duration_ms` | How long a call to a tool took, in milliseconds. |
| `questions.asked`, `questions.answered` | The questions asked to a person, those answered. |
| `questions.wait_minutes` | How long an answered question waited, in minutes. |
| `questions.waiting_minutes` | How long an open question has waited so far, in minutes. Read it with `max`. |

The measures of executions, tool calls and questions are counted from version 0.1.174 on: there is nothing before. The executions are grouped by `space`, `entity_kind`, `entity` and tags; the tool calls also by `actor_kind`, `actor` and `tool`, the tool called.

## Aggregates

An aggregate is written around a measure: `sum(calls)`.

- `sum`, `count`, `avg`, `min`, `max`.
- `p50`, `p95`, `p99`: the value 50, 95 or 99 out of 100 stay under. They read the durations and the waits: `duration_ms`, `executions.duration_ms`, `tool_calls.duration_ms`, `questions.wait_minutes` and `questions.waiting_minutes`.

Measures in the same unit are added inside `sum`: `sum(tokens.in + tokens.out)`.

## Filters

Between braces, after the aggregate: a dimension, a colon, a value.

```text
sum(tokens.in){model: gpt-4o}
sum(calls){entity_kind: agent|team}
sum(calls){model: !gpt-4o}
```

- `a|b` keeps one value or the other.
- `!` leaves a value out.
- `*` is any value: `{entity: *}` keeps what was counted to an agent, a team or a workflow.
- Several filters are separated by commas. A value with spaces goes in quotes.

## Group by

`by (…)` makes one series for each value, four dimensions at most:

```text
sum(tokens.in + tokens.out) by (entity)
p95(duration_ms) by (model, provider)
```

| Dimension | What it is |
|---|---|
| `space` | The space the call was made in. |
| `entity_kind` | What was run: agent, team or workflow. |
| `entity` | The agent, team or workflow run: what the call is counted to. |
| `actor_kind` | What made the call: an agent, a team or a workflow, alone or as a member. |
| `actor` | The agent, team or workflow that made the call, wherever it worked. |
| `model` | The model called. |
| `provider` | The provider of the model. |
| `tag` | A tag of the agent, team or workflow. |
| `tag.<key>` | The value of its tag `key:value`: `tag.department` for `department:support`. |

Tags are read as they are now: change a tag, and the past follows it.

## Arithmetic

`+`, `-`, `*`, `/`, numbers and parentheses:

```text
sum(failed) / sum(calls) * 100
sum(tokens.cached) / sum(tokens.in) * 100
```

A division by zero, or a point where nothing was measured, stays empty: never an invented zero.

## Functions

| Function | What it does |
|---|---|
| `top(10, …)` | Keeps the 10 series with the most over the period (1 to 100). |
| `bottom(10, …)` | Keeps the 10 with the least. |
| `cumsum(…)` | Adds up over the period. |
| `timeshift(…, 7d)` | The same, that long before, to compare. 35 days at most. |
| `rate(…, 1h)` | So much per that long: per hour, per day. |

A duration is a whole number followed by `m`, `h`, `d` or `w`: `30m`, `1h`, `7d`, `2w`. It goes only in `timeshift` and `rate`.

## The space of the dashboard

`{space: $space}` filters on the space chosen at the top of the dashboard. **All spaces** leaves it out.

## Examples

| What | Expression |
|---|---|
| Tokens in and out, by agent, team or workflow | `sum(tokens.in + tokens.out) by (entity)` |
| The ten that use the most | `top(10, sum(tokens.in + tokens.out) by (entity))` |
| Failed calls, in % | `sum(failed) / sum(calls) * 100` |
| The slowest, p95 by agent | `p95(duration_ms){entity_kind: agent} by (entity)` |
| Calls per hour, by model | `rate(sum(calls) by (model), 1h)` |
| Calls, a week before | `timeshift(sum(calls), 7d)` |
| Tokens of the support department | `sum(tokens.in + tokens.out){tag.department: support}` |

## Limits

An expression has 2,000 characters and 10 queries at most. A chart shows 200 series at most, and 400 points: choose a shorter period or wider points past that.

## If it does not work

The editor writes the mistake in red under the expression, with the character where it is, and underlines it. For example:

- **"Unknown measure 'tokens'"**: write `tokens.in`, `tokens.out` or both, `sum(tokens.in + tokens.out)`.
- **"A percentile reads a measure whose spread is kept"**: `p95` reads a duration or a wait, not a count.
- **"A query groups by at most 4 dimensions."**
- **"The query matches more than 5000 series: narrow it with a filter."**
- **"The query took more than 2 seconds: choose a shorter period or fewer series."**

## Next step

[The Map and tags](/docs/monitoring/map-and-tags/).
