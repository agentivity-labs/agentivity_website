---
title: "The archive of conversations, then their erasing"
description: "How conversations nobody touches go to an archive, then are erased, after how many days on each plan, and how to restore or erase them from Administration."
sidebar:
  order: 6
draft: true
editUrl: false
lastUpdated: false
---

<!-- GENERATED from agentivity_docs/en/administration/archive.md. Do not edit here: edit the source and publish again. -->

A workspace does not keep every conversation for ever. A conversation that nobody touches goes to an **archive**, then it is **erased**. Both delays count from the **last activity** of the conversation. The screen **Archive**, in the group **Activity** of [Administration](/docs/administration/what-administration-is/), shows what the archive holds and lets you restore or erase.

This archive is not the **Archive** of the Desk, where a person puts away their own conversations: see [Find and manage your conversations](/docs/desk/find-and-manage-conversations/). The Desk archive is a choice of one person. This one is the rule of the workspace.

## The delays

| Plan | Archived after | Erased after |
|---|---|---|
| Personal | 15 days | 45 days |
| Pro | 15 days | 45 days |
| Business | 30 days | 60 days |
| Enterprise | 30 days | 60 days, or up to 90 days when the workspace sets it |

Without a licence (the Community edition), the defaults are 15 and 45 days. They are set by `WorkflowRunRetention__ArchiveAfterDays` and `WorkflowRunRetention__EraseAfterDays`: see [Configuration](/docs/reference/configuration/#how-long-the-execution-history-is-kept).

## What the archive does

Once a month, the archive pass takes every conversation that has not been active for the days of the plan, whether it is finished or waiting. An archived conversation is changed in nothing. It only disappears from:

- the executions;
- the questions that wait, and **Needs you**;
- the Desk;
- **Monitoring** › **Executions**.

The figures of Monitoring keep counting it.

A conversation comes back by itself as soon as it moves: a message, an answer, a change of state. An administrator can also **Restore** it. In both cases its days start again.

A conversation stays in the archive for at least the gap between the two delays, for example 30 days in Business, even an old one. So the first archive of old conversations does not lead to their erasing at the next pass.

## What the erasing does

The cleanup runs every hour. On its erasing day, it erases what is finished or in the archive, with:

- its messages;
- its answers;
- the files it produced or was given, at once.

The figures of Monitoring are kept. An execution left active whose run no longer works takes, after a day, the state its run says, or **Failed** (**Interrupted**) when it has none or when a restart cut it.

A file sent in a message, or attached to the answer to a question, is kept with its execution and erased with it.

## The screen Archive

You need the permission **Manage settings**.

- **The rule of your plan** (**The rule of this workspace** where you set the days): a bar from the last activity, through the archive, to the erasing.
- **In the archive**: how many conversations it holds, and the date of the first erasing.
- **The passes**: the last archive, the next one, the hourly erasing, and **Space it holds**: its records and its files.
- **The list**, with the columns **What ran**, **From**, **State** (the state in which it was left), **Last active** and **Erased on**. Within 7 days of its erasing, the date turns orange with a triangle. At the bottom, **Load more**.
- **Chips by origin** (Desk, Studio, App, API, and others) count the conversations and filter the list. **Search** looks in what ran, in who started it and in what it is about.

When the archive holds nothing, the screen says **Nothing in the archive** and gives the date of the next archive.

### Restore

**Restore** brings back one conversation, a selection, or a whole origin (a chip chosen, no row ticked). It asks no confirmation: it is harmless.

### Erase

**Erase now…** erases one conversation, a selection or a whole origin. An orange warning says **This cannot be undone**. For a whole origin, you type `erase` to confirm. Erasing cannot be undone: the conversation, its answers and its files are gone.

### The days of this workspace

Where the plan allows it (Enterprise), the screen has **The days of this workspace**: **Archive after** (15 days at least) and **Erase after** (from 60 to 90 days). A value that is not allowed is refused under its field, and **Save** stays grey. Before you save, the screen says how many conversations the new days would erase at the next pass.

Each restore, each erasing and each change of days is noted in the [audit journal](/docs/administration/usage-monitoring-and-audit-journal/#audit-journal).

## For developers

The API has `GET /archive`, `POST /archive/restore`, `POST /archive/erase`, `GET /archive/days/effect` and `PUT /archive/days`. The list of executions takes `archived=true` and gives `archivedAt` and `erasesOn`. `POST /executions/{id}/restore` brings one back. See the [API reference](/docs/reference/api/).
