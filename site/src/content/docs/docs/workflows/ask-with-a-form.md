---
title: "Ask a person to fill in a form"
description: "Use the Form gesture of Human Interaction to stop the workflow and show a form with several fields. The workflow continues with the values the person entered."
sidebar:
  order: 6
editUrl: false
lastUpdated: false
---

<!-- GENERATED from agentivity_docs/en/workflows/ask-with-a-form.md. Do not edit here: edit the source and publish again. -->

A question with one free answer is sometimes not enough. A form asks for several values at once, each in its own field. The workflow stops, the form appears in the chat, a person fills it in, and the workflow continues with the values.

For one question and one answer, choose **Ask** instead: [Ask a person with Human Interaction](/docs/workflows/ask-a-person-to-decide/).

## What you need

- A workflow open in its editor. See [Create a workflow](/docs/workflows/create-a-workflow/).

## Add the node and its channel

The form is asked in the chat, so the node needs **Chat Channel**.

1. In the **Nodes catalog**, open **Interactions** and drag **Human Interaction** onto the canvas.
2. Open **AI** > **Interactions** and drag **Chat Channel** onto the canvas, below the node. It appears as a circle.
3. Drag from the diamond of **Chat Channel** to the diamond under **Human Interaction**.
4. Link **Human Interaction** to the step that must run after the form.

## Describe the form

1. Right-click **Human Interaction** and select **Edit**.
2. In **What**, choose **Form**.
3. In **Title**, type the title of the form, and in **Description**, say what the person must do.
4. Under **Fields**, describe the fields: one card for each field. See the next section.
5. Select **Apply**, then **Publish**.

## Describe the fields

Under **Fields**, each field is a card with its **Name**, its **Label**, its **Type** (chosen in a list), the switch **Required**, its **Options** (for a choice), a **Hint** and a **Value** that it holds when the form opens. Select **Add a field** to add one. These are the same fields as those of the triggers: see [Start a workflow with a chat, a form or a call](/docs/workflows/start-a-workflow-with-a-chat-a-form-or-a-call/#describe-the-fields).

Behind the window, the fields are saved as a list in a format named JSON, which is also the form of an API call:

```json
[
  { "name": "customer", "label": "Customer", "type": "text", "required": true },
  { "name": "amount", "label": "Amount due", "type": "number", "required": true },
  { "name": "send", "label": "Send the reminder", "type": "boolean" }
]
```

The types:

| Type | The person enters |
|---|---|
| `text` | One line of text. |
| `multilineText` | Several lines of text. |
| `textList` | Several texts, one per line. |
| `number` | A number. |
| `boolean` | Yes or no. |
| `choice` | One of the choices you listed in `options`. |
| `date` | A date, with a date picker. |
| `file`, `files` | One file, or several. |
| `image`, `images` | One photo, or several. |

A **Slack** channel gives a warning for a field that is a file or an image. The values keep their type.

## Use the values in the next steps

After the person submits the form, the node produces:

| Output | What it holds |
|---|---|
| One output per field, with the name of the field | The value the person entered, with its type. In the example: `customer`, `amount` and `send`. |
| `reply` | The answer as a whole. |
| `outcome` | The result of the form, for example `Submitted`. |
| `responded_by` | Who answered. |

For example, link an **If** step after the form, and test the output `send`. See [Add a condition to a workflow](/docs/workflows/add-a-condition/).

## How to know it worked

1. Run the workflow. See [Run a workflow and follow each step](/docs/workflows/run-a-workflow/).
2. The workflow stops at the form. In the section **Executions**, the execution has the label **ACTION REQUIRED**.
3. In the **Execution** view of the workflow, open the tab **Chat** in the panel on the right. The form is there: fill it in and submit it.
4. The execution continues and reaches the state completed.

## If it does not work

- **The step fails, or the form has no field.** Check that each field has a **Name** and a **Type**..
- **The workflow does not stop.** Check that **Chat Channel** is plugged into the diamond of the step.
- **A field cannot be left empty.** A field is required unless you write `"required": false`.

## Good to know

- An agent can ask a person too, in the chat, when it has a **Chat Channel**. See [Let an agent ask a person before it decides](/docs/agents/let-an-agent-ask-a-person/).
- In the Community edition there is no login, so Agentivity does not check who fills in the form.

## Next step

[Add a condition to a workflow](/docs/workflows/add-a-condition/).
