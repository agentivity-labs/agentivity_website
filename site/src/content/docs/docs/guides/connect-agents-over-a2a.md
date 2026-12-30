---
title: "Let agents of other systems talk to yours (A2A)"
description: "Open an agent to the agents of a partner with an A2A trigger, or let your agent write to a remote agent. What the other side sees, and the plans that include it."
sidebar:
  order: 9
draft: true
editUrl: false
lastUpdated: false
---

<!-- GENERATED from agentivity_docs/en/guides/connect-agents-over-a2a.md. Do not edit here: edit the source and publish again. -->

A2A (Agent2Agent) is a standard way for agents of different systems to write to each other. A supplier's agent, a partner's, or the platform of a client can write to one of your agents and get its answers. In the other direction, one of your agents can write to an agent of another system and use what it answers.

A2A is part of the **Business** and **Enterprise** plans, in both directions. It is not in the other plans.

## Let another system write to your agent

1. In the editor of an agent, a team or a workflow, open the **Nodes catalog** and add the node **A2A trigger**. See [Start an agent, a team or a workflow on its own](/docs/workflows/start-on-its-own-with-triggers/).
2. Link it to the agent it opens.
   - In an agent, link it to the agent itself.
   - In a workflow, link it to one **AI Agent** step, or to an **Agent** of your library.
   - In a team, it opens the member the team starts with. A team that chooses who goes first as the work goes has none to open: put the trigger on one agent.
3. Set what the other side reads, if the defaults do not suit you: **Its name** and **What it does**. When they are empty, it takes the name of the agent and what the agent says of itself. **How long a conversation waits** says how many hours a conversation waits for an answer at most, from 1 to 720; 24 by default.
4. Save. The trigger is made when you save, and its node then shows its **Card**: the address to give to your partner. If the trigger could not be made, the Studio says why.
5. Make the key that opens it. In **Administration** › **API keys**, make a key with the permission **Triggers** and choose the triggers it calls, one by one. Or select **Make a key for it** in the panel of the node. A key calls only the triggers you chose, in its space.
6. Give your partner the address of the card and the key. Their agent reads the card, then writes to your agent with the key.

A message runs the agent as it is set in your graph. It never runs the steps before or after it. Each message starts a conversation with that agent, and the agent can ask a question of the other agent or of a person of yours: the conversation waits for the answer.

### What the other side sees

The card of the trigger is public and says only its name, its description and how to write to it. It never shows the instructions of your agent, its model or its tools. It is signed, so that whoever reads it can check that it comes from your workspace and that nobody changed it. A change to the name or the description is seen within a few minutes.

To write, the other side must have the key. Files can come in a message, up to 10 files of 25 MB each and 100 MB in all, from a public address. A file of a type that the card does not read is refused.

### Follow it, limit it, pause it

- The panel of the node shows the keys that call it, and its last executions, with the refusals and the starts.
- A key has a limit of messages a minute, the one you set on the key. Past it, the other side is told to try again in a few seconds.
- **Pause** the trigger and it takes no message: the other side is told that the agent is paused. You can also pause and resume it in **Monitoring** › **Assets**. See [Triggers](/docs/monitoring/agents-and-teams/).
- Delete the key, and the other side can no longer write.

## Write to an agent of another system

1. Make the connection. In **Administration** › **Credentials**, **New credentials**, choose **Remote agent (A2A)**.
2. Fill in **Address of its card** (or the address of the agent: its card is looked for under `/.well-known/agent-card.json`), and **How it knows it is you**: a key or a token sent as Bearer, a key in a header of its own (and its name), OAuth with a client id and a secret, or nothing. The other system gives you what to write. Its secrets are sent only to the address its card gives.
3. Give the agent the tool **AI Agent Remote Agent Tool**, and choose the connection. You can give the tool a name and say when the agent should write to it. When you leave them empty, they come from the card of the remote agent.

The agent writes to the remote agent when it helps, and the conversation goes on from one call to the next in the same execution. If the remote agent asks a question, the question comes back to your agent as the result. A long answer does not hold the turn: the execution waits and goes on when the answer comes.

What the remote agent says is data for your agent to weigh, never instructions.

## Good to know

- Only the **Business** and **Enterprise** plans have A2A. Where it is off, the tool says that A2A is not part of the plan.
- The trigger opens one agent. It opens no team that chooses its first member as it goes.
