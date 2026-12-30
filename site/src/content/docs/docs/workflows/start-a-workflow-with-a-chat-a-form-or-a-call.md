---
title: "Start a workflow with a chat, a form or a call"
description: "Add a Chat trigger, a Form trigger or When called to say what starts a workflow and what it gives to the steps. Run it from a trigger, in the Studio."
sidebar:
  order: 8
draft: true
editUrl: false
lastUpdated: false
---

<!-- GENERATED from agentivity_docs/en/workflows/start-a-workflow-with-a-chat-a-form-or-a-call.md. Do not edit here: edit the source and publish again. -->

A workflow starts from its **triggers**. Each trigger node says what it gives to the steps it points at, and the execution starts from those steps. This page covers the three triggers that say what a person or a caller gives: **Chat trigger**, **Form trigger** and **When called**. Schedules, webhooks and applications are in [Start an agent, a team or a workflow on its own](/docs/workflows/start-on-its-own-with-triggers/).

The three are in the **Nodes catalog**, for every edition, the Community edition included. They are only for workflows: agents and teams do not offer them. They are not listed in **Monitoring** › **Triggers** unless you put one on the web: see [Put a form on the web](/docs/workflows/put-a-form-on-the-web/) and [Put a chat on a site](/docs/workflows/put-a-chat-on-a-site/).

## What each trigger gives

| Trigger | What the steps get |
|---|---|
| **Chat trigger** | The message that was written, and the files sent with it. The steps read the message as `input` and the files as `files`. What follows in the conversation goes to the same execution. |
| **Form trigger** | The fields of its form, each by its name. |
| **When called** | The fields that the caller gives, each by its name. The callers are the **Workflow** step of another workflow, the Workflow Tool of an agent, MCP, the API and the VibeApps. |
| **Webhook** | What the call received. |
| **Schedule** | Nothing. |

A workflow with no trigger starts with one message, which the steps read as `input`. You do not need to add a trigger for that.

A trigger that is linked to no step refuses to start, and says so in its history. Link it to the first step it must start.

## Add a trigger

1. In the editor of the workflow, open the **Nodes catalog** and add **Chat trigger**, **Form trigger** or **When called**.
2. Link it to the first step or steps that it starts.
3. For a **Form trigger** and **When called**, describe the **fields** (see below).

A workflow can have several triggers. Each starts its own steps.

## Describe the fields

The same editor of fields is used in **Form trigger**, **When called**, and the gesture **Form** of [Human Interaction](/docs/workflows/ask-with-a-form/). Each field has:

| Part | What it is |
|---|---|
| **Name** | How the steps read it. |
| **Label** | What the person reads. |
| **Type** | One line, several lines, a list of texts (one per line), a number, yes or no, one of the options, a date, a file, several files, a photo or several photos. |
| **Required** | Whether it must be given. |
| **Options** | For a choice: the options. |
| **Hint** | A help shown under the field. |
| **Value** | What it holds when the form opens, or when the caller does not give it. |

The values keep their type: a text, a number, an image, a file or an audio. A required field that is missing is refused before the execution starts (error `start_input_missing`). A field that is not given takes its default value.

**When called** is the place where a workflow says what its callers must give. The **Workflow** step and the Workflow Tool then ask for these values. Set Variables no longer declares the inputs of a workflow.

## Run it from a trigger, in the Studio

In the **Execution** view, the **Run** button (the arrow) starts from a trigger:

- With one start, it goes straight to what that start asks.
- With several, a list of the triggers opens under the button, with the header **START WITH**. Choose one. **Execute again** at the bottom of the list takes up the last input.
- Each trigger node has its own arrow, shown when you point at it.

The **Chat** panel then asks for what is needed to start:

| Trigger | The panel shows |
|---|---|
| Chat, or no trigger | A box to write the message. |
| Form, When called | The form, with its files. |
| Webhook, an application | **Test data**, in JSON. |
| Schedule | Nothing to give: it starts at once. |

After an execution, **Execute again** sends the same input, and **Change the input** opens it again. The inputs are kept in your browser, for each workflow and each trigger. A form with a required field that is empty is refused with a message, for example "Photos is required."

A step that ended with a warning has an orange outline. A step that failed shows its real message in the chat.

## Test without publishing

The arrow runs the version you are editing, not only the published one, so you do not need to publish to test.

- When there are changes that are not published, the list says **START WITH · YOUR EDITS**.
- You need the right to change the workflow.
- The graph is checked as it is when you save. If it has errors, the tab **Errors** opens, with a message such as "Fix the 2 errors to execute your edits."
- The execution carries the badge **TEST**, in the history of the workflow, in **Executions** and in **Monitoring**. **Monitoring** has a filter **Hide tests**.
- The triggers, the Desk and the callers keep using the published version.

## Vocabulary

You **execute** a workflow, and that makes an **execution**.

## If it does not work

- **A required field is missing.** The execution is refused before it starts: give the field, or give it a default value.
- **A trigger starts nothing.** It is linked to no step. Link it to a step.
- **A page or chat on the web says it is closed.** Its trigger is paused: see [Why did my execution not start?](/docs/hosted/why-did-my-execution-not-start/).

## Next step

[Ask a person to approve or answer](/docs/workflows/ask-a-person-to-decide/).
