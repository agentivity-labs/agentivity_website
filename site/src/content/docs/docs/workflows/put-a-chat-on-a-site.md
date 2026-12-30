---
title: "Put a chat on a site"
description: "Give a Chat trigger a chat page and a bubble to paste in a site. The settings, the three ways to show it, the limits for each visitor, and how to close it."
sidebar:
  order: 10
draft: true
editUrl: false
lastUpdated: false
---

<!-- GENERATED from agentivity_docs/en/workflows/put-a-chat-on-a-site.md. Do not edit here: edit the source and publish again. -->

A **Chat trigger** can have a chat on the web. A visitor writes to your workflow in a page of its own, or in a bubble on your site. The chat is served by your workspace. The answer comes as it is written, and the questions of the workflow (see [Ask a person](/docs/workflows/ask-a-person-to-decide/)) appear in the conversation.

## Put it on the web

1. In the workflow, select the **Chat trigger**. Under **Public chat**, set **On the web** to **On**. It is **Off** by default.
2. Choose **Who can talk to it**:
   - **Anyone with the address**: whoever has the address, or visits a site with the bubble, writes to it. The execution runs in the name of the person who added the chat.
   - **People of the space**: they sign in on the page first, and it runs in their name. The bubble then only opens the page.
3. Fill in:

   | Setting | What it is |
   |---|---|
   | **Name** | The name shown at the top of the chat. |
   | **First message** | The message shown when the chat opens. |
   | **Suggestions** | Up to 6, one per line, that the person selects to start. |
   | **Files** | **Allowed** (up to 5 with a message) or **Not allowed**. |
   | **Sites** | The sites where the bubble shows, one per line, for example `acme.co`. When none is listed, no site can show it. |
   | **Messages a day** | For all the visitors together: 200 by default. Each message is paid for by the space. |
   | **Look** | A logo, a color (for example `#0f766e`) and a theme: **Light**, **Dark** or **As the device**. |
   | **Active** | **On**: the chat answers. **Off**: it says it is closed. |

4. Save the workflow. The addresses are given once it is saved.

## Show it

There are three ways.

- **A full page**, at its own address, of the form `/c/<id>/<token>`. Give the link, or put it behind a button.
- **A bubble on a site.** The card **On a site** gives a line to paste in the pages of the site:

  ```html
  <script src="https://your-workspace/c/<id>/<token>/bubble.js" async></script>
  ```

  The site must be in the list **Sites**.
- **Inside a page.** An `<iframe>` of the address of the chat shows it in the page. The site must be in the list **Sites**. The panel gives only the code of the bubble for now: write the `<iframe>` yourself.

For a page that is not built with React, the SDK also gives the chat as one element, `<agentivity-chat>`, with the attributes `workflow`, `node`, `name`, `welcome`, `suggestions`, `files`, `logo`, `accent`, `theme` and `base-url`. See [Start with the React SDK](/docs/vibeapps/start-with-the-react-sdk/).

## What the visitor sees

The answer comes as it is written. The questions of the workflow appear in the conversation, with their choices or fields. The visitor can send files, stop an answer, and start a new conversation. The conversation is found again for one day.

## The limits

| Limit | Value |
|---|---|
| Messages for each visitor | 10 a minute and 100 a day |
| Messages for the chat, all visitors together | 200 a day by default, you can change it |
| A message | 4,000 characters and 5 files |
| A conversation | 60 messages |
| New visitors | 10 an hour for each network address |

## Close it

- **Pause** the trigger in **Monitoring** › **Triggers**, or turn **Active** off: the chat says it is closed.
- A **new address**, deleting the trigger, or setting **On the web** to **Off** also cuts the visitors: their access no longer works.

Each conversation that starts is noted in the history of the trigger, as **Conversation started**.
