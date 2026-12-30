---
title: "Manage and rotate credentials"
description: "Add, copy or delete the keys your agents use. To rotate a key, type the new one and save: agents use it at their next execution, unchanged."
sidebar:
  order: 5
editUrl: false
lastUpdated: false
---

<!-- GENERATED from agentivity_docs/en/guides/manage-credentials.md. Do not edit here: edit the source and publish again. -->

Credentials are the keys and the accounts that your agents, teams and workflows connect with. Agentivity also calls one of them a connection. This page shows how to manage them.

For the first connection to an AI model, the shorter pages are [Connect with OpenRouter](/docs/guides/connect-with-openrouter/), for one account and no key to copy, and [Connect an AI model](/docs/guides/connect-a-model/), for a key of your own. A Google account is connected by signing in: see [Connect a Google account](/docs/guides/connect-google/). The model your agents use, the credit and the account of an AI provider are on the screen of its credential: see [A credential's own screen](#a-credentials-own-screen).

## What you need

- Agentivity running, with the Studio open.
- The key or the account of the service you want to connect.

## Open the screen

In the menu on the left, open **Administration**, then **Credentials**.

![The screen Credentials, with one connection to an AI model: its name, its provider, and its key shown as dots](images/credentials.jpg)

Every credential is in one list, grouped by what it is for: **AI models**, **Email & messaging**, **Web search**, **Data stores**, **Publishing** and **Other**. A search field and a filter by category are above the list. Each row has the logo of the service, its name, a summary (the model it uses, or the account or the host), a status and a chevron:

| Status | It means |
|---|---|
| **Never used** | No agent, team or workflow has used it yet. |
| **Used Xd ago** | The last time it was used, in days (or minutes, or hours). It is recorded when an execution uses the credential, and the window of the credential says **Last used**. |
| **To finish** | The connection is not complete. |
| **Sign in again** | The access was lost: sign in again. |

Select a row to open the screen of the credential. A secret value is never shown: it is dots.

If the workspace has no credential yet, the screen says **Connect your first AI model**, with the buttons **Choose a provider** and **I have an AI credit code**.

## Add a connection

1. Select **New credentials**. The window **New credentials** asks "Which service are they for?"

   ![The window New credentials, "Which service are they for?": a search field, the kinds of services on the left (All, AI models, Email & messaging, Web search & scraping, Data & vector stores, Publishing, Other), and the list of services on the right](images/new-connection.jpg)

2. Choose a kind on the left, or type the name of the service in the search field.

   | Kind | For example |
   |---|---|
   | **AI models** | Anthropic, OpenAI, Google Gemini, DeepSeek, AWS Bedrock |
   | **Email & messaging** | A mailbox, Slack |
   | **Web search & scraping** | A web search service |
   | **Data & vector stores** | A database for documents |
   | **Publishing** | A website to publish to |
   | **Other** | Any other service |

3. Select the service. Each one shows its logo and a plain description. At the top of **AI models**, **AI credit code** is for a code you were given. A window opens, **Connect** followed by the name of the service, with numbered steps. Which steps it has depends on the service:

   | Service | The steps |
   |---|---|
   | **AI providers** (OpenAI, Anthropic, Gemini, DeepSeek, OpenRouter and the others) | **1 Create an account**: a button **Create your … account**, or **I already have an account**. **2 Get your key**: the button opens the key page of the provider, and the text says what to select there. **3 Paste it here**: the key is checked as you type it, and the models of your key are listed. If the provider refuses it, the window says why and links to the key page again. The model is chosen in the same step. **OpenRouter** keeps its sign-in button and adds **I have a key**. |
   | **SMTP Email** and **Email Inbox (IMAP)** | **1 Your provider**: Gmail, Outlook, iCloud or Other. It fills the server, the port and the security for you. **2 Sign in**: only the e-mail address and the password. For Gmail, Outlook and iCloud, the window says that an app password is needed and gives a **Make one** link. **Other** asks for the server. The connection is tried as you type and shows what the server answered. |
   | **Services with a guide** (Slack and others) | **1 Get what is needed**: the button **How to get it** opens the guide, step by step. **2 Fill it in**. |
   | **Services with a key page** (Tavily, Firecrawl, SerpApi, Recraft, Pinecone) | The same three steps as the AI providers: an account, a key, paste it. |
   | **HTTP API** | Its own window: see [Connect any web API](#connect-any-web-api) below. |
   | **The other services** | One step, **Fill it in**, with only the fields that are required. |

4. At the top of every window, give the connection a **Name** that you will recognise, for example `Claude for reminders`, if the proposed one does not suit you, and a **Description** if you want one. Under **Advanced** you find the optional or technical fields: the server, the port, the base URL, a signing secret.
5. Select **Connect**. The button reads **Save changes** when you edit a connection, and **Save anyway** when a check failed and you want to save all the same.

For a connection to an AI model, the model is chosen in the step where you paste the key. The list shows the models that your key can use: the Studio asks the provider for it as soon as you have typed the key, at no cost, and nothing is saved by this call. If the list could not be loaded, type the exact ID that your provider gives. The **Base URL** is under **Advanced**, already filled in with the official address of the provider: change it only to go through your own proxy, or if the provider moves its API. Without a model, the Studio refuses to save, and names the missing field. See [Connect an AI model](/docs/guides/connect-a-model/) for the details.

Each field is checked while you type, and the problem is shown under the field: an address must start with `https://` or `http://`, and a numeric field must hold a number.

## A credential's own screen

Select a row of the list. The screen of the credential holds:

- for an AI provider, **Your … account is connected**, and **Model your agents use**, a list in which you change the model: it has a search field, and its height is limited;
- **Credit**: for OpenRouter, the credit, and **Add credit**, which opens the billing page of the provider. A credit code of Agentivity is entered here too;
- **Available in**: the spaces where the credential can be used;
- **What it holds**: its values that are not secret, and its secrets as dots;
- the buttons **Disconnect** or **Delete**, **Duplicate**, **Change account** or **Edit**, and **Done**.

Brand logos sit in the same neutral tile everywhere. A service with no brand logo shows the icon of its kind.

Winston opens this same form when he needs a connection.

## Change a connection or replace a key

1. Select the row of the connection, then **Edit** (or **Change account** for an account you signed in with). The window opens with its fields.
2. Change what you need. To replace a secret, type the new value in its field. To keep the secret, leave its field as it is.
3. Select **Save changes**.

Everything that uses this connection uses the new values at its next execution. You do not have to change your agents.

## Copy a connection

Open the screen of the connection and select **Duplicate**. Use a copy to keep two settings of the same service, for example two models. The copy opens in the same form.

## Delete a connection

1. Open the screen of the connection and select **Delete**, or **Disconnect** for an AI provider.
2. Read the warning: the connection "will be permanently removed and nodes using it may fail."
3. Select **Delete**, or **Cancel** to keep it.

Before you delete a connection, give another one to the agents and steps that use it. See [Choose or change the model of an agent](/docs/agents/choose-the-model/).

## For developers: the errors of the API

Creating or changing a connection through the API can answer two errors. `credentials_field_required` says that a required field is empty, and names it, for example "Fill in 'Model'". `credentials_field_invalid` says that a value does not have the right format, for example an address that does not start with `https://` or `http://`. Both come with the status 400.

To ask which models a key can use, call `POST /api/v1/credentials/models` with `templateId` and `fields` (a list of `key` and `value`), and `id` for a connection that is already saved. The answer has a `status`, a `message` and the list `models`. With a refused key, the status is `invalid_key` and the message says so. An `id` that does not exist gives 404. Nothing is saved by this call.

## Good to know

- A saved secret is never shown again, in the Studio or elsewhere. If you lost a key, create a new one at your provider and replace it here.
- In the Community edition there is no login: anyone who can open the Studio can add, change and delete connections. See [Keep your Agentivity server private](/docs/guides/keep-your-server-private/). On a workspace that asks for a sign-in, only the people whose role allows it see **Credentials**: see [Administration, who sees what](/docs/administration/what-administration-is/).
- The credentials are in your backup file. Keep that file safe. See [Update Agentivity and back up your data](/docs/guides/update-and-back-up/).

## Next step

[Share your work as a Template](/docs/guides/share-a-template/).

## Connect any web API

For a service that has no connection of its own, **New credentials** > **HTTP API** has its own window.

- **Name** and **Description**.
- **Base address**: the address of the API. The secrets are sent only there: a call to another address is refused, and a redirect that leaves it is followed without them.
- **How the API knows it is you**:

  | Choice | What you give |
  |---|---|
  | **API key or token** | The name of the header, and what goes **in front of it**: **Nothing**, **Bearer** or **Token**. Paste the key alone. |
  | **API key in the address** | The name of the parameter. |
  | **User name and password** | Basic sign-in. |
  | **Several headers** | Up to four. |
  | **No sign-in** | Nothing is sent. |

- On the right, the call as it will be sent, with the secrets as dots, and **Send a test call** (a GET or a HEAD, made from the server) that says what to check when the API refuses.

The HTTP Request step and the HTTP Request tool of an agent may then write only a path under the address of the connection, such as `/articles`. A connection made before, with one header, keeps working; editing it asks for the base address.
