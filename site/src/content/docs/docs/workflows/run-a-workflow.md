---
title: "Run a workflow and follow each step"
description: "Start a workflow from the Studio, watch its state, read the logs, and find the execution again in the Executions section."
sidebar:
  order: 9
editUrl: false
lastUpdated: false
---

<!-- GENERATED from agentivity_docs/en/workflows/run-a-workflow.md. Do not edit here: edit the source and publish again. -->

An execution is one time that a workflow works, from its first step to its last. This page shows how to start an execution from the Studio and how to see what happened.

## What you need

- A workflow with at least one step. You can run it without publishing: see [Start a workflow with a chat, a form or a call](/docs/workflows/start-a-workflow-with-a-chat-a-form-or-a-call/#test-without-publishing). See [Create a workflow](/docs/workflows/create-a-workflow/).
- If the workflow has an AI step: a model connection that works. See [Connect an AI model](/docs/guides/connect-a-model/).

## Start an execution

1. Open **Studio** > **Agents & Workflows** and open the workflow.
2. In the switch at the top, select **Execution**. When the workflow can run, you read **Ready to run** at the top right.
3. In the bar above the canvas, select the first button, the arrow **Execute**. With one start, it goes straight to what that start asks: a message, a form or test data. With several triggers, a list opens under the button: choose the one to start from. The Chat panel then asks for what is needed. See [Start a workflow with a chat, a form or a call](/docs/workflows/start-a-workflow-with-a-chat-a-form-or-a-call/).

With changes that are not published, the arrow runs the version you are editing, marked **TEST**.

The same bar has **Pause**, **Resume** and **Stop run**. **Pause** shows while the execution runs, and **Resume** only once you paused it: it undoes your pause. An execution that waits for a person is not paused: you answer it, there is no **Resume** to select.

![The Execution view of a workflow during an execution: the bar with the buttons Run, Pause, Resume and Stop above the canvas, the state at the top right (here Waiting for input: ask), and the tab Logs with one line per event](images/run-in-progress.jpg)

## Follow the execution

The state of the execution is shown at the top right, for example **Run in progress: write**. When a step asks a person something, the state is **Waiting for input**, followed by the name of the step, for example **Waiting for input: ask**. See [Ask a person to approve or answer](/docs/workflows/ask-a-person-to-decide/).

On the canvas, a colour says the state of each step: at work, waiting, done or failed. It is the same whatever the group of the step, and the backgrounds of the groups stay, so you see which part of the workflow the execution has reached.

Below the canvas, three tabs show what happens:

| Tab | What it shows |
|---|---|
| **Inspector** | The steps of the execution. Select a step to see its inputs, its outputs and its logs. A tab can copy what it shows as indented JSON, and every value and error it shows can be selected and copied. |
| **Errors** | What went wrong. When all is well, it says "No runtime errors detected." |
| **Logs** | One line for each event, with the time: the execution started, the execution waits for a person, and so on. |

On the right, a panel has two tabs: the earlier executions of this workflow, and the **Chat** of the execution.

## See a value on the canvas

To see a value without opening the **Inspector**, add a **Console** node at the end of the workflow. It is in the **Nodes catalog**, under **Core** > **Display**. Before an execution, it says "No value yet". After an execution, it shows the value it received.

## Find an execution again

1. In the menu on the left, select **Executions**. The page **Executions** lists the latest executions of your whole workspace: workflows, agents and teams.
2. Use the list **All states** to keep only the executions in one state.
3. On the line of an execution:
   - **Open workflow** opens the workflow in its editor;
   - **Details** shows the state of the execution and the state of each step.

![The section Executions: the list All states, the Batch action bar, and four executions, one of them with the label ACTION REQUIRED](images/executions.jpg)

An execution that waits for a person has the label **ACTION REQUIRED**.

To stop or delete several executions at once, tick them, choose the action in the list **Batch action**, then select **Apply**.

To read the workflow over a period, not one execution, select **Observation** in the switch at the top: see [The Observation tab](/docs/studio/observation/).

## How to know it worked

- In the tab **Logs**, you read that the execution started.
- In **Executions**, the execution is in the list. In **Details**, every step that ran is completed.

## If it does not work

- **A step failed.** Open the tab **Errors** to read the message. Then select the step in the **Inspector** and compare its inputs with what you expected.
- **The execution stays in Waiting for input.** A person must answer. Open the **Chat** of the execution.

## Good to know

After an execution, **Execute again** sends the same input and **Change the input** opens it again.

Executions start when a person starts them, or on their own with a trigger on the hosted plans: a schedule, a webhook or an event from an application. See [Start an agent, a team or a workflow on its own](/docs/workflows/start-on-its-own-with-triggers/).

## Next step

[Add a condition to a workflow](/docs/workflows/add-a-condition/), [add an AI step](/docs/workflows/add-an-ai-step/), or [repeat steps for each item of a list](/docs/workflows/repeat-steps/).
