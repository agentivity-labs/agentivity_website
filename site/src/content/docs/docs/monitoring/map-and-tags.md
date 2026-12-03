---
title: "The Map and tags"
description: "See each agent, team and workflow as a hexagon, grouped, filtered and coloured by its tags. Put tags such as department:support to read the workspace your way."
sidebar:
  order: 5
draft: true
editUrl: false
lastUpdated: false
---

<!-- GENERATED from agentivity_docs/en/monitoring/map-and-tags.md. Do not edit here: edit the source and publish again. -->

**Map** shows every agent, team and workflow of the workspace as a hexagon. You group them, filter them and colour them by what you want to read: by department, by kind, by the tokens they use or the failures they have.

## Tags

Tags are what the Map groups and filters by. A tag is a word, `urgent`, or a key and its value, `department:support`. An agent, a team or a workflow has one value for each key.

Each has some tags by itself, which you cannot remove:

| Tag | What it is |
|---|---|
| `space:…` | Its space. |
| `kind:agent`, `kind:team`, `kind:workflow` | What it is. |
| `folder:…` | Its folder. |
| `team:…` | Each team it is a member of. |

Put your own tags on the panel of a hexagon, on [its page](/docs/monitoring/agents-and-teams/), or on several at once in **Agents & teams**. A tag `key:value` takes the place of the value its key had. Tags are written in lower case. Changing tags needs the right to build agents, teams and workflows; without it, you read them.

## Open it

In the side bar, under **Monitoring**, select **Map**. Choose the period and, if you see more than one space, the space. The counter says how many are shown, out of how many.

## Group, filter, colour

![The Map grouped by folder: each box is a folder, each hexagon an agent, a team or a workflow.](images/monitoring-map.jpg)

- **Group by.** Pick a key: **Space** (the default), **Kind**, **Folder**, **Team**, **Solution**, or a key of your own tags. Up to five levels, the first outermost; drag them to change their order.
- **Filter.** Pick tags, for example `kind:agent` or `team:sales`. Values of the same key are one or the other; different keys must all match. Click a chosen tag, or type `-` before it, to leave it out: `-solution`.
- **Show.** **All**, or **Those that ran** over the period.
- **Colour.** **Tokens**, **Failures**, **Latency p95** or **Calls**: from green, the least, through yellow and orange to red, the most. Grey did not run.
- **Size.** **Calls**, **Tokens**, or **The same** for all.

Scroll to zoom, drag to move. **Fit the whole map** (shortcut 1), **Zoom in** (+), **Zoom out** (-).

## A hexagon

Hover a hexagon to read its tokens, calls, failures, latency and tags. Click it to open its panel:

- its figures over the period;
- its tags, to change;
- **Its members**, for a team;
- **Its executions**;
- **Open in the Studio**.

Double-click a team to enter it: its members become the map, with what each did in the team. The path at the top, **All** › the team, takes you back. Inside a team, the latency is the longest call.

## How to know it worked

The hexagons regroup under the key you chose, and a tag you put shows on the panel.

## If it does not work

- **"Nothing matches these filters."** Remove a tag from the filter.
- **A group "Without department".** Those agents have no tag `department:…`: put one on them.

## Next step

[The Organization](/docs/monitoring/organization/).
