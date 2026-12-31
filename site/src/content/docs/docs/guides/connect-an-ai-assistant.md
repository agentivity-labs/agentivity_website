---
title: "Connect an AI assistant (MCP)"
description: "Let an AI assistant such as Claude Code or Cursor run your agents, teams and workflows as tools, with a key made for it and the address of your workspace."
sidebar:
  order: 8
editUrl: false
lastUpdated: false
---

<!-- GENERATED from agentivity_docs/en/guides/connect-an-ai-assistant.md. Do not edit here: edit the source and publish again. -->

An AI assistant can use your agents, teams and workflows as tools. You ask the assistant for something in its own window, and it asks Agentivity to run the right solution and brings the answer back. Agentivity does this over [MCP, the protocol](/academy/mcp-explained/) that assistants use to connect to tools.

## What Agentivity offers

- **One address.** The server is at `/mcp` on your workspace. On a hosted workspace that is `https://yourname.agentivity.app/mcp`, with your own workspace name. It uses streamable HTTP.
- **A key.** On a workspace with sign-in, the assistant gives an API key made for it, as `Authorization: Bearer <key>`. A key with the permission **MCP** opens this server. The server shows only the Solutions the key opens, and never the tools that build.
- **Or an invitation, for an assistant that only signs in with OAuth** (ChatGPT; Claude works too). An administrator prepares the access and the person has no Agentivity account. See [Let an assistant sign in with OAuth](#let-an-assistant-sign-in-with-oauth).
- **Its space.** The key belongs to a space and reaches nothing of another space.
- **Nothing kept between two calls.** Each call is answered on its own.

The MCP server is not an extra to buy. On the hosted plans it is part of the workspace. The Community edition has no sign-in, so there it asks for no key: anyone who can reach the server can use it, as with the rest of it. See [Keep your server private](/docs/guides/keep-your-server-private/).

## Make the key

1. In **Administration** › **API keys**, select **New key**.
2. Give it a **Name** and choose its **Space**.
3. Under **What it may do**, tick **MCP**.
4. Under **What it opens**, choose the Solutions the assistant may use, or every Solution of the space.
5. Select **Make the key** and copy it. It is shown once. The window also shows the address to give to the assistant, and the header to send with it.

**Delete** stops a key at once, and **Renew** gives it a new key. How many keys a plan allows is in [Plans and their limits](/docs/hosted/plans-and-limits/). More about keys: [API keys](/docs/administration/api-keys/).

## Add the server to the assistant

Each assistant has its own way. For Claude Code, one command adds it:

```bash
claude mcp add --transport http agentivity https://yourname.agentivity.app/mcp --header "Authorization: Bearer <key>"
```

Replace the address with your own, and `<key>` with the key you copied. Cursor and other assistants that can reach an HTTP server ask for the same two things: the address and the header.

This page was written from the code. No assistant was run against a workspace to write it, so check the command with the version of your assistant.

## Let an assistant sign in with OAuth

Some assistants, ChatGPT among them, take no key: they only sign in with OAuth. For them, an administrator makes an **invitation**, and the person pastes its link when the assistant asks to sign in. The person needs no Agentivity account. This is available where the edition has MCP.

### Make the invitation

1. In **Administration** › **API keys**, open the tab **Assistants**, beside **Keys**.
2. Select **New invitation**.
3. Fill in:

   | Field | What to write |
   |---|---|
   | **For** | The name of the person. Their executions are listed under it. |
   | **Space** | The space the assistant reaches. |
   | **Solutions it opens** | The Solutions it may use, chosen one by one. |
   | **The link can be used for** | 1, 7 or 30 days. 7 by default. |

4. The window **Invitation for** (the name) shows the link, which looks like `https://your-address/connect/agi_…`. **It is shown only once**: whoever has the link can connect, once, until the date shown. Copy it and send it to the person.

The window also tells the person how to connect:

1. In the assistant, add a connector with the address `https://your-address/mcp`.
2. When the sign-in page of Agentivity opens, paste the link.

### What the person sees

The sign-in pages are served by your instance. The person pastes the link or the code and selects **Continue**. The page then says who the assistant will run for, with the space, the Solutions, who invited them, and what the assistant cannot do: build, change or delete anything, or see anything else of the workspace. They select **Connect**, or **Refuse**. An invitation that was used, has expired or was revoked says "This invitation no longer works". The link opened in a browser shows a help page with the address of the MCP server.

### Follow and stop it

The tab **Assistants** lists the invitations. Each row shows who it is for, who invited them and when, the space, the Solutions, and a status: the name of the assistant and when it was used, **Invitation not used** with the days left, or **Invitation expired**.

- **New invitation link** disconnects the current assistant: the person connects again with the new link.
- **Revoke** stops the assistant at once. It can no longer reach the Solutions. What it already started is kept.

### What it can do

Exactly what an API key with the permission **MCP** gets: the chosen Solutions, and the tools to read their results and answer, never a tool that builds. The access lasts one hour and the assistant renews it by itself. An invitation counts with the API keys toward the key limit of the plan. The audit journal records **Assistant invited**, **connected** (with the name of the assistant), **invited again** and **revoked**. An execution shows as started by the name of the access, as with an API key.

### For developers

`/mcp` without a token answers `401` with a `WWW-Authenticate` header that gives `resource_metadata`. The server publishes `/.well-known/oauth-protected-resource` and `/.well-known/oauth-authorization-server`. A client registers itself at `/oauth/register`, asks at `/oauth/authorize` (PKCE with S256 only) and gets its token at `/oauth/token` (`authorization_code` and `refresh_token`). To make invitations from your own code, the admin API has `GET` and `POST /api/v1/assistant-accesses`, `POST /api/v1/assistant-accesses/{id}/invitation` and `DELETE /api/v1/assistant-accesses/{id}`, with the permission to manage keys. The route with an API key works as before.

## The tools the assistant sees

- **One tool for each agent, team or workflow** you may run. The tool takes one text, `input`: what to ask or give it. Its name comes from the name of the solution, with the start of its id, so two solutions with the same name stay two tools. Its description is the role you wrote for it. Write a clear role: it is what the assistant reads to choose.
- **More than 50 of them:** the assistant sees two tools instead. **find** lists the ones whose name or role holds the words asked, with their id, and **run** runs the one with that id.
- **The answer.** The tool gives the answer of what it ran, and its named outputs if it has any. If the execution fails, the assistant gets the reason as an error.

## What to know

- **A sleeping workspace is slow to answer.** A hosted workspace that has been idle goes to sleep. The first call wakes it, and that took about 28 seconds on a workspace we measured. An assistant that gives up sooner will fail on that call: send it again. See [Sleeping and updates](/docs/hosted/sleeping-and-updates/).
- **An execution that waits for a person does not wait for the assistant.** If a solution asks a person, the tool answers only that it waits, with the number of the execution. The question is answered in the Studio, as for any execution. See [Let an agent ask a person](/docs/agents/let-an-agent-ask-a-person/).
- **The assistant waits for the end.** A long execution keeps the call open until it finishes. If your assistant limits how long a tool may take, start with short solutions.
- **A web page cannot call it.** A page of another site is refused. An assistant outside a browser is not.
- **An assistant that only signs in with OAuth** connects with an invitation, not with a key: see [Let an assistant sign in with OAuth](#let-an-assistant-sign-in-with-oauth). Invitations are made in **Administration** › **API keys**, so they are for workspaces with sign-in. The Community edition has no sign-in and takes no key.
