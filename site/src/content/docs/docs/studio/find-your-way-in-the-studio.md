---
title: "Find your way around the Studio"
description: "A tour of the Agentivity Studio. What each entry of the menu is for, and what the home page shows: shortcuts, counters, executions that need you."
sidebar:
  order: 1
editUrl: false
lastUpdated: false
---

<!-- GENERATED from agentivity_docs/en/studio/find-your-way-in-the-studio.md. Do not edit here: edit the source and publish again. -->

The Studio is the visual editor of Agentivity. It runs in your browser. This page shows where things are, so that the other pages are easier to follow.

## What you need

- Agentivity running, with the Studio open in your browser. See [Install Agentivity with Docker](/docs/getting-started/install-community/).

![The home page of the Studio: the figures at the top, the box What should we build? in the middle, and Most used and Needs you at the bottom](images/home.jpg)

## The menu on the left

At the top of the menu, the logo and two small arrows (**«**) fold the menu into a column of icons. Select **»**, or the logo of the folded menu, to open it again. **Ctrl+B** (**Cmd+B** on a Mac) does the same. The Studio remembers your choice.

The groups **Studio**, **Resources**, **Desk** and **Monitoring** fold with the arrow on their right, and the Studio remembers which are folded. The page that is open stays shown under a folded group.

Under the logo, the **Space** switcher says which space you work in: see [People, groups, roles and spaces](/docs/administration/people-groups-roles-spaces/). It is there in every edition: the Community edition has one space, **General**.

| Entry | What you do there |
|---|---|
| **Home** | See what is running and what is waiting for you, and start something new. |
| **Winston** | Describe what you need in your own words. Winston, your AI builder, builds an agent, a team or a workflow as a draft. See [Build your first team with Winston](/docs/getting-started/build-your-first-team-with-the-assistant/). |
| **Templates** | Ready-made solutions to import, and **Import from file** for a Template you received. |
| **Studio** > **Agents & Workflows** | The list of your agents, your teams and your workflows. Open one to change it or to run it. |
| **Studio** > **Prompts** | The prompts you write and test. A prompt is the text of instructions that is sent to an AI model. |
| **Studio** > **Executions** | The executions: each time an agent, a team or a workflow worked on a request. |
| **Resources** > **Data Tables** | Tables of data that your agents and workflows can read and fill. |
| **Resources** > **Knowledge Bases** | Your documents, pages and feeds, kept so that agents can search them by meaning. See [What a Knowledge Base is for](/docs/knowledge-bases/what-a-knowledge-base-is/). |
| **Administration** | **Credentials**, where you keep the keys and accounts your agents connect with, **Configurations**, and, when the workspace asks for a sign-in, the people, the roles and more. See [Administration, who sees what](/docs/administration/what-administration-is/). |

If you do not know the difference between an agent, a team and a workflow, read [Choose between an agent, a team and a workflow](/docs/introduction/agent-team-or-workflow/).

Just above that card, **Getting started** opens a short tour of the Studio again: what it is, then workflows, agents, teams, connections, Winston and the Desk.

At the bottom of the menu, a card shows your name and your edition (for example **Business · Owner**). Select it to open your account menu:

- **Your account**: see [Your account](/docs/administration/your-account-and-api-keys/);
- **Appearance**: the sun and the moon switch between a light and a dark screen, and a list changes the accent colour;
- **Setup guide** opens the [welcome guide](/docs/getting-started/welcome-guide/) again;
- **Sign out**, on a workspace that asks for a sign-in.

## The home page

The home page is the first screen of the Studio. It greets you by your first name ("Good morning, Alex"). It has three zones, from top to bottom.

### The top: the figures

- **Saved this year**, large, then **Saved this week**: an estimate of the time these executions saved.
- **Waiting for you**: what waits for your answer. Select it to go to the questions.
- A line says "N executions this week · N this year · N % of the plan used". On a hosted workspace, the plan used shows to the people who manage the plan.
- A curve shows the time saved over the last 14 days, and a grid shows the activity of the month, one square per day, today outlined. Move the pointer over a square to read the date and the time saved.
- At the top right, "N running now", with a green dot, counts the executions that are in progress.

### The middle: what should we build?

A box asks "What should we build?". Its band says "Winston builds the team, agent or workflow for the job you describe". Write the job in your own words and press Enter (Shift and Enter for a new line): a conversation with Winston begins, and he chooses what it becomes. See [Build your first team with Winston](/docs/getting-started/build-your-first-team-with-the-assistant/).

Under it, the ways to make something by hand: **New agent**, **New team**, **New workflow** (see [Create a workflow](/docs/workflows/create-a-workflow/), [Create an agent](/docs/agents/create-an-agent/) and [Create a team of agents](/docs/teams/create-a-team/)), and **From a template**, which opens the [Templates screen](/docs/studio/templates/).

### The bottom: most used, and what needs you

Two columns:

- **Most used**: the agents, teams and workflows executed most over the last 30 days, with their executions and the time they saved. Select one to open it.
- **Needs you**: the five most pressing, one line each, with **Answer** or **Open**. Only what waits for you: a question asked to you by name, or waiting in an execution of yours or of nobody. A question for a visitor, a Desk user or an App does not count. The executions of one same agent, team or workflow make one line, with how many wait for you, failed or are running. **See all** opens the full list, with the filters **All**, **Questions**, **Failed** and **Running**.

Of what failed, the home keeps the last seven days. Older failures are found in **Executions**.

## The list of agents and teams

![The list Agents & Workflows: the title, the button New and the filter All types on the first row, the search field and the tools on the second, and one line per agent, team or workflow with its type and its description](images/agents-list.jpg)

**Studio** > **Agents & Workflows** shows agents, teams and workflows in the same list. The column **Type** says which one each line is.

- **New** creates one, at the top right. It asks which: agent, team or workflow.
- The type filter beside it shows one type only.
- The search field, on the second row, finds an item by its name.
- The panel on the left holds folders, to keep your work in order.

## An editor

When you open an agent or a team, its editor takes the place of the list. Every editor has the same parts:

- a bar at the top: on the left, the path (for example **Agents & Workflows** > the name), in the middle a switch **Editor** | **Execution** (**Editor** to build, **Execution** to run and to see what happened, and in a team or a workflow **Observation** to read a whole period), and on the right the state of the work and **Publish**, which saves your changes;
- a canvas in the middle, a white box where the agent, the team or the workflow is drawn;
- a panel on the right, with icon tabs: **Info** has the name and the role.

## Each screen in detail

- [The lists of agents, teams and workflows](/docs/studio/lists-of-agents-teams-and-workflows/)
- [An editor, its canvas, panels and buttons](/docs/studio/editor/)
- [The Executions screen](/docs/studio/executions/)
- [The Templates screen](/docs/studio/templates/)
- [Settings, theme and the small controls of the Studio](/docs/studio/settings-theme-and-controls/)

## How to know it worked

You can open **Home**, **Winston**, **Studio** > **Agents & Workflows** and **Administration** from the menu, and each one shows the screen described above.

## Next step

[Build your first team with Winston](/docs/getting-started/build-your-first-team-with-the-assistant/), or [try a ready-made solution](/docs/getting-started/try-a-ready-made-solution/) first.
