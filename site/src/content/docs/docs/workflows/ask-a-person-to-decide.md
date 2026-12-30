---
title: "Ask a person with Human Interaction"
description: "One node asks a person, shows a form, offers choices or sends a message. Pick Ask, Form, Choice or Send, link the channel that carries it, and read the answer."
sidebar:
  order: 5
editUrl: false
lastUpdated: false
---

<!-- GENERATED from agentivity_docs/en/workflows/ask-a-person-to-decide.md. Do not edit here: edit the source and publish again. -->

Some decisions must stay with a person. **Human Interaction** is the one node that talks to a person from a workflow. It has four gestures, chosen in its setting **What**:

| Gesture | What it does |
|---|---|
| **Ask** | Asks a question, waits, and gives the answer. |
| **Form** | Shows fields to fill in. See [Ask a person to fill in a form](/docs/workflows/ask-with-a-form/). |
| **Choice** | Shows a recap and buttons, and gives the button that was chosen. |
| **Send** | Sends a message and does not wait. |

**Form Interaction** and **Card**, the nodes that did this before, no longer exist. Human Interaction replaces them.

## What you need

- A workflow open in its editor. See [Create a workflow](/docs/workflows/create-a-workflow/).

## Add the node and its channel

The node needs two things: the node itself, and the channel that carries the request to the person.

1. In the **Nodes catalog**, open **Interactions** and drag **Human Interaction** onto the canvas.
2. Open **AI**, then **Interactions**, and drag **Chat Channel** onto the canvas, below the first node. **Chat Channel** is the chat inside the Studio. It appears as a circle.
3. Drag from the diamond of **Chat Channel** to the diamond under **Human Interaction**. A dotted line links them, with the label **Channel**.
4. Link **Human Interaction** to the step that must run after the answer.

![A workflow on the canvas: the step Human Interaction, with the circle Chat Channel linked to its diamond, and an arrow to the next step](images/workflow-linked.jpg)

The channel decides where the request goes. The Studio checks the channel when you design: it is an error if the channel cannot wait for an answer (**Ask**, **Choice**) or cannot send (**Send**), and a warning if **Slack** receives a field that is a file or an image. Other channels exist: **Email Channel** and **Slack Channel**.

## Write the request

1. Right-click **Human Interaction** and select **Edit**.
2. In **What**, choose the gesture.
3. Fill in what the gesture needs:
   - **Ask**: the **message**, which is the question. For example: `Can this payment reminder be sent to the customer? Answer yes or no.`
   - **Choice**: a **title**, the **rows** of the recap (a label and a value, which can read an earlier step, with an optional section to group them), a short **message** under it, and the **choices**: the buttons, one per choice, for example Continue and Change.
   - **Send**: a **title** and a **message**, with rows if you want.
   - **Form**: see [Ask a person to fill in a form](/docs/workflows/ask-with-a-form/).
4. **Files** shows files with the request: the photos, the PDF to approve. The chat shows the images and opens the documents.
5. Select **Apply**, then **Publish**.

On the graph, a small tag under the name of the node says the gesture.

## What happens when the workflow runs

1. With **Ask**, **Form** or **Choice**, the workflow reaches the node and stops. The state is **Waiting for input**, followed by the name of the node.
2. The request is sent to the chat of the execution. In the **Execution** view, open the tab **Chat**, in the panel on the right.
3. The person answers, and the workflow continues with the next step. With **Send**, it does not wait.

A request that waits can wait for a long time: the workflow is paused, and it continues when the answer arrives.

## Use the answer in the next steps

| Output | What it holds |
|---|---|
| `reply` | The answer of the person. |
| `choice` | The button that was chosen, with **Choice**. |
| `responded_by` | Who answered. |
| `outcome` | The result of the interaction. |
| `thread_id`, `conversation_id` | The thread, to answer in the same one later, for example in Slack. |

A **Form** also gives each of its fields by its name, with its type.

For example, link an **If** step after it to take one path when the choice is Continue and another when it is Change. See [Add a condition to a workflow](/docs/workflows/add-a-condition/).

## How to know it worked

- When you run the workflow, the state becomes **Waiting for input**.
- In the section **Executions**, the execution has the label **ACTION REQUIRED**.

![The section Executions: four executions, one of them of the workflow Reminder Approval with the label ACTION REQUIRED and the buttons Open workflow and Details](images/executions.jpg)

- After the answer, the execution continues and reaches the state completed.

## If it does not work

- **The workflow does not stop.** Check that **What** is **Ask**, **Form** or **Choice**: **Send** does not wait.
- **The step fails.** Check that a channel is linked to the diamond of **Human Interaction**, and that the channel can do the gesture.
- **A step uses Update, Delete, Search or Receive.** These operations no longer exist. For Slack, use the Slack application step: see [Use an application in a workflow](/docs/workflows/use-an-application/).

## Good to know

- A workflow that already used the old operations is read as follows: **Send and Wait** is **Ask**, **Send** is **Send**.
- Agentivity has no login in the Community edition, so it does not check who answers there.
- A question can also come from a visitor on the web: see [Put a chat on a site](/docs/workflows/put-a-chat-on-a-site/).
