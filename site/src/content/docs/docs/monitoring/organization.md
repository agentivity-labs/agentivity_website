---
title: "The Organization"
description: "The whole organization of the workspace as one drawing - teams, sub-teams, workflows and agents - read by groups, errors, tokens or latency."
sidebar:
  order: 6
editUrl: false
lastUpdated: false
---

<!-- GENERATED from agentivity_docs/en/monitoring/organization.md. Do not edit here: edit the source and publish again. -->

**Organization** draws the whole workspace as one picture, as the tab [Observation](/docs/studio/observation/) draws one team: each team, workflow and agent that nothing else holds, with everything it holds inside it.

## Open it

In the side bar, under **Monitoring**, select **Organization**. Choose the period and, if you see more than one space, the space.

## Read it

![The whole organization as one drawing, grouped by space.](images/monitoring-org.jpg)

- **The drawing.** A space or a folder has its members on a ring around it, joined by slightly curved links. A team has its members in rows, with a trunk, an arc for each row and a branch to each member. The Map and the Organization take the bar of the editors, with the title and every control at the top of the page.
- **Filter.** Tags, as on [the Map](/docs/monitoring/map-and-tags/).
- **Group by.** **Nothing**, **Space** (the default), **Kind**, **Folder**, **Team**, **Solution** or a key of your own tags. Those without the key go under "No …".
- **The reading**, at the top:
  - **Groups**: the drawing alone, to find your way.
  - **Errors**: the failed calls, in red.
  - **Tokens**: the tokens, in blue.
  - **Latency**: the usual time of a call, in purple.

The caption at the bottom says what the period holds: "1,240 calls to a model, 3.1M tokens, 12 failed, last 7 days".

A place counts what was run there, and what it holds.

## Click a box

A card opens with its kind, what it holds, and its calls to a model, errors, tokens, usual time and longest call. **Open its page** opens [its page](/docs/monitoring/agents-and-teams/).

## If it does not work

**"Nothing matches: no agent, team or workflow here."** Remove a tag from the filter, or choose another space.

## Next step

[Assets](/docs/monitoring/agents-and-teams/).
