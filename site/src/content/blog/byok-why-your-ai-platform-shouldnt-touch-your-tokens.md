---
title: "BYOK: why your AI agents should use your own key"
seoTitle: "BYOK for AI: Bring Your Own Model API Key, Keep Control"
description: "BYOK means your AI agents use your own API key from the AI provider. You choose the model, set the limits, and can stop everything at any time."
pubDate: 2026-06-05
updated: 2026-12-25
author: "Agentivity Team"
tags: ["cost-privacy"]
thumb: "/media/blog/thumbs/byok-why-your-ai-platform-shouldnt-touch-your-tokens.jpg"
image: "/media/blog/byok/cover.png"
imageAlt: "Three AI agents and your own API key, linked to your account at your AI provider."
lang: en
faq:
  - q: "What does BYOK mean in AI?"
    a: "BYOK means \"bring your own key\". The AI platform calls the AI model with your API key, from your own account at OpenAI, Anthropic or another provider. In cloud security, the same word means something else: your own encryption keys."
  - q: "What is an API key?"
    a: "It is a long secret code that a program shows to a service. The code tells the service which account is asking. Anyone who has your key can use your account, so keep it as you keep a password."
  - q: "Is it safe to give an AI platform my API key?"
    a: "It depends on how the platform keeps it. Ask where the key is stored, whether it is encrypted, and who can use it. Then create one key only for this platform and set a limit at your provider. If you have a doubt, you can cancel that key alone."
  - q: "Can I use my own OpenAI API key with Agentivity?"
    a: "Yes. You can also connect Anthropic, Google Gemini, xAI, DeepSeek, AWS Bedrock and others. You can keep several connections and choose which one each agent uses. If you prefer one account for many models, you can connect OpenRouter."
  - q: "Can I change the AI model with BYOK?"
    a: "Yes. You choose the model in your connection, or for one agent only. You can also move an agent to another provider. Its instructions and its tools stay the same, but test it again, because two models do not answer in the same way."
  - q: "What happens if I cancel my key?"
    a: "Your agents can no longer call the AI model, so their work stops with an error. The agents themselves are not deleted. Connect a new key, and they can work again."
---

BYOK for AI means "bring your own key". Your AI agents use your own API key, from your own account at the AI provider, and not the key of the platform. So you decide which AI models they use, how much they can use, and when it all stops. But your key does not protect everything.

If you work in cloud security, you may know another BYOK, which is about encryption keys. Here, we talk about the key that lets a program use an AI model.

## What an API key is, and what changes when it is yours

An API key is a long secret code that a program shows to a service, like a badge at the door of an office. The AI provider reads it and knows whose account to use. It does not know who is holding the badge. Our Academy has a short lesson with [what an API key is, explained](/academy/providers-models-and-keys/).

An AI agent needs this badge each time it thinks, because [the AI model](/academy/what-is-an-llm/) is not inside the agent. It runs at a provider, such as OpenAI, Anthropic or Google. So there is always a key somewhere. The question is whose key it is.

| | The platform uses its own API key | You bring your own API key |
|---|---|---|
| Whose account is it? | The platform's | Yours |
| Who chooses the AI models? | The platform makes the list | You do, among the models of your provider |
| Who has the contract with the AI provider? | The platform | You |
| Who can cancel the key? | The platform | You |

The first way is easier to start with, because there is nothing to connect. With the second one, you have an account to open and a key to look after. In exchange, the decisions are yours.

<figure>
<a href="/media/blog/byok/two-accounts.svg" target="_blank" rel="noopener" title="Open the diagram larger"><img src="/media/blog/byok/two-accounts.svg" alt="Two ways for AI agents to reach the AI provider: through the platform's account, or through your own account, where you choose the model, set the limit and can stop it." width="1200" height="675" loading="lazy" decoding="async" /></a>
<figcaption>The path is the same. The account in the middle is not.</figcaption>
</figure>

## What you decide when the AI key is yours

With BYOK, you decide which model each agent uses, how much it can use, and when it must stop.

The model comes first. An agent that sorts messages does not need the same model as an agent that reads contracts. With your own API key, you can choose the model for each job. When your provider brings out a new one, you can try it on one agent and keep the others as they are. A small model can use less energy, but not always. We explain why in [why AI agents use so much energy](/blog/how-to-make-ai-agents-use-less-energy/).

Then you can set a limit, and this is the part that people forget. An agent can repeat the same work all night because of a bad instruction. At OpenAI, you can [set a monthly limit](https://developers.openai.com/api/docs/guides/spend-limits) for one key, and the calls are refused when you reach it. At Anthropic, you set it for [a workspace](https://support.claude.com/en/articles/9796807-creating-and-managing-workspaces), which is a group of keys. A simple alert is not enough, because it warns you but it does not stop anything.

And you can cancel the key. You do it on the provider's website, without asking us. From that moment, nobody can use that key, whatever happens on the platform.

## Where your text goes when an AI agent works

Your text goes to the AI provider each time an agent works, even when the key is yours. Let's follow one e-mail.

A customer writes to say that her order is late. Your agent must prepare an answer. It sends the AI model its instructions, the e-mail, and the lines of your order table that it needs. The model writes an answer and sends it back. The provider has received all of this, because the model cannot work on a text that it does not see.

Before the provider, there is one more place to look at: the server where your agents run. If you installed Agentivity on your own server, the text goes from there to the provider. It does not pass through our servers. If you use a workspace that we host, your agents run on our servers. The text passes through them, and then goes to the provider.

Your own key does not change this path. It changes whose account is used at the end. These are two different questions, and it is easy to mix them up.

<figure>
<a href="/media/blog/byok/path-of-an-email.svg" target="_blank" rel="noopener" title="Open the diagram larger"><img src="/media/blog/byok/path-of-an-email.svg" alt="The path of one e-mail. On your own server, it goes from your server to the AI provider. In a workspace we host, it goes from Agentivity's server to the AI provider. Your key is used in both cases." width="1200" height="675" loading="lazy" decoding="async" /></a>
<figcaption>Your key is the same in both cases. The server is not.</figcaption>
</figure>

## What your own AI key does not protect

Your own key does not hide anything from the AI provider. So read what your provider does with your texts, because the contract is now between you and them.

OpenAI says that it [does not train its models](https://developers.openai.com/api/docs/guides/your-data) on what you send with an API key, unless you agree to it. Anthropic [says the same](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training) for its API. Both normally keep the texts for up to 30 days, with some exceptions.

Be careful with keys that cost nothing. In many countries, Google can use what you send to the [unpaid Gemini service](https://ai.google.dev/gemini-api/terms) to improve its products, and people may read it. Google itself asks you not to send anything personal or confidential there. The rule is different in Europe and in the United Kingdom.

Your agent's tools receive data too. If an agent searches the web, the search service sees the question. If it sends an e-mail, the mail service sees the e-mail. For each agent, ask what it really needs to read, and do not give it the rest.

## How to keep other people from using your AI key

Create one key for each use, and never send it by e-mail or in a chat. If the same key is in five tools and one of them has a problem, you must change it in all five. With one key for each tool, you cancel one, and the others continue.

Set the limit on the same day, before the first agent works. Choose a low one. You can raise it next week, when you know what your agents really use.

Then look at who can use it. In Agentivity, a saved key is shown as dots, and nobody can read it again on the screen. But a colleague who can build agents can build one that uses your key. This is normal, because it is what the key is for. So give this right only to people you trust. If your work is divided into spaces, keep the key in the space that needs it. If you run Agentivity on your own server without a sign-in, [keep that server private](/docs/guides/keep-your-server-private/).

If you think that somebody has copied your key, do not wait to be sure. Cancel it at the provider, create a new one, and put it in your connection.

## How to connect your key to your AI agents

BYOK takes a few minutes to set up: you connect your key once, and then your agents can use it. First, create the key on the website of your AI provider. In Agentivity, open **Administration**, then **Credentials**, and select **New credentials**. Choose your provider, paste the key, and choose a model from the list. Agentivity checks the key with the provider before it saves it.

<figure>
<img src="/media/blog/byok/credentials.jpg" width="1600" height="904" alt="The Credentials screen in Agentivity, with one connection to an AI model: its name, its provider, its model, and its key shown as dots." loading="lazy" />
<figcaption>One connection, with its key shown as dots. Demo workspace.</figcaption>
</figure>

You can add a second connection later, with another provider, and choose which one each agent uses. The documentation shows [how to connect a model](/docs/guides/connect-a-model/), screen by screen. If you have no agent yet, you can [open a workspace](/start/) and [build your first one without code](/blog/build-ai-agent-team-without-code/).

Before that, do one small thing today. Open your account at your AI provider and look at the list of your keys. If you cannot say what one of them is for, start with that one.
