---
title: "Put a form on the web"
description: "Turn a Form trigger into a page on the web, at an address nobody can guess, that starts a workflow when it is sent. Who can send it, the answer, the look."
sidebar:
  order: 9
draft: true
editUrl: false
lastUpdated: false
---

<!-- GENERATED from agentivity_docs/en/workflows/put-a-form-on-the-web.md. Do not edit here: edit the source and publish again. -->

A **Form trigger** can have a page of its own on the web. Anyone you give the address to fills the form in and sends it, and the workflow starts with the values. The page is served by your workspace. It does not name Agentivity.

For the fields of the form, see [Start a workflow with a chat, a form or a call](/docs/workflows/start-a-workflow-with-a-chat-a-form-or-a-call/#describe-the-fields).

## Put it on the web

1. In the workflow, select the **Form trigger** and give it a **Title** and a **Description**, and its fields.
2. Under **Public page**, set **On the web** to **On**. It is **Off** by default: the form then opens only in the app.
3. Choose **Who can send it**:
   - **Anyone with the address**: the execution starts in the name of the person who added the form.
   - **People of the space**: the person is asked to sign in first, the execution starts in their name, and the history says **Sent by** them.
4. Choose **Once it is sent**:
   - **A message**: the page says the message you write. By default, "Thank you, it was sent."
   - **Another page**: the person is taken to an address that you give, starting with `https://`.
   - **The answer**: the page waits for the workflow, 2 minutes at most, and shows its output named `output`.
5. Under **Look**, choose a **Logo**, a **Color** for the button and the choices (for example `#0f766e`), and a **Theme**: **Light**, **Dark** or **As the device**.
6. Save the workflow.

When a setting is wrong, such as a redirect address or a color, the node says so.

## The address

Once the workflow is saved, the node shows the address of the page, of the form `/f/<id>/<token>`: a long address that nobody can guess. **Copy** copies it, **Open** opens the page, and **New address** makes another one. The old address then stops working.

## What the page does

- It checks each field, under the field, and keeps what was typed and the files.
- It protects itself from abuse without any outside service: a hidden trap field, at least 2 seconds before a form can be sent, 10 forms an hour for each network address (the address is not kept), and a limit on the size of the files.

## Follow it, pause it

The form is listed in **Monitoring** › **Triggers**, as **Form · public page**, with its history. A form that you pause says that it is closed. You can also turn **Active** off on the node. Setting **On the web** back to **Off** removes the page and its trigger.

## If it does not work

- **The page says it is closed.** Its trigger is paused: resume it in **Monitoring** › **Triggers**.
- **The old address no longer works.** You made a new address.
- **A form is refused.** A required field is empty, a file is too big, or the 10 forms an hour of the network address are used.
