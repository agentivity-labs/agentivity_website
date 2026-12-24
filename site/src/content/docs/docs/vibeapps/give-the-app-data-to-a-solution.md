---
title: "Give a solution the data your app knows (VibeApp Context)"
description: "The fields an application hands to what it runs, beside the messages: read them, fix a tool argument, try without the app, and send them from the SDK."
sidebar:
  order: 9
editUrl: false
lastUpdated: false
---

<!-- GENERATED from agentivity_docs/en/vibeapps/give-the-app-data-to-a-solution.md. Do not edit here: edit the source and publish again. -->

An application often knows something the person never types: who is signed in, which client file is open, which order is on screen. The **VibeApp Context** is how the application gives that to the agent, team or workflow it runs. The fields travel **beside the messages and never inside them**: they do not appear in the conversation, and the person cannot change them by typing.

This page has two parts. The first is for whoever builds the agent, team or workflow in the Studio. The second is for the developer of the application.

## In the Studio: read a field

Write the field where you would write any value, between two pairs of curly braces, with the word `vibeapp` and a dot before its name: `vibeapp.clientId`. It works in:

- the prompt of an agent and its system message;
- the role of each member of a team;
- the fields of a step, and the arguments of a tool;
- everything these call, at any depth: an agent that a workflow calls reads the fields given to the workflow.

The expression picker of the editors offers the fields already read.

The fields are not a list you declare first. Reading one makes it a field. The setting only completes what cannot be read from the text.

## In the Studio: set the fields

In the editors of an agent, a team and a workflow, the panel **Info** has a tab **VibeApp**. It lists every field that the element reads: those saved, those in its members and steps, and those you are editing now. For each field, it says where it is read, and you set:

| Setting | What it is |
|---|---|
| **Type** | `text`, `number`, `boolean`, `textlist` or `structured`. A text when you say nothing. |
| **Required** | On: if the application does not give the field, what reads it stops. Off: the field reads as empty. |
| **Description** | What the field is, for whoever writes the application. |
| **Demo value** | The value used to try the element without its application. |

A field set here and read nowhere is shown in red, with a button to remove it from the setting: an application that gives it is refused.

When a field is required and not given, the execution stops and names the field, with the code `vibeapp_missing_field`. A prompt or a step that reads a field does not carry on with nothing.

## Try without the application

When you run an agent, a team or a workflow from the Studio or the Desk, no application gives its fields. Each **required** field that is not given then takes its **demo value**. A field with no demo value cannot be tried: the Studio says it is needed. A demo value of the wrong type is refused with `vibeapp_demo_invalid`.

A Template that reads these fields says which application it is made for. See [Templates made for an application](/docs/guides/share-a-template/).

## Fix an argument of a tool

A tool takes arguments, and the model usually fills them. Some it must never fill: the identifier of the client whose file is open, for instance. On the node that gives tools to an agent, **Fix an argument** sets one the model never sees, and what the model gives under that name is replaced. Name it:

- `argument` to fix it for every tool of the node;
- `tool.argument` for one tool only;
- `tool.argument.field` for one field of an argument that is an object: `trips_insert.data.clientId` fixes the `clientId` column of the row a table tool writes, and the model keeps filling the other columns.

The value is read when the tool is called. It can be a field of the application, such as `vibeapp.clientId`. If that field is required and not given, the call stops and names it.

Winston knows this setting. It reads a field as `vibeapp.field`, never asks for it in the message, and can set the context with a demo value on every field needed. Its review points out a field that has no description or no demo value, or that is read nowhere. These are remarks, not blocks.

## In the application: give the fields

With the React SDK, give the fields when you start the execution. Each one has its type and its value:

```tsx
const { executionId } = await client.runs.startExecution({
  entityId: solutionId,
  input: text,
  vibeApp: { clientId: { type: 'text', value: 'lea482913' } },
});
```

A field known later, such as a client you have just made, is given without a message. A field given again takes its new value:

```tsx
await client.runs.setVibeApp(executionId, {
  clientId: { type: 'text', value: 'lea482913' },
});
```

To read what an agent, a team or a workflow expects, ask for its context. It gives the fields read in it and in what it calls, with the type, the description and whether each is required, and the fields of the setting that are read nowhere:

```tsx
const context = await client.entities.fetchVibeAppContext(solutionId);
```

To try without the application, as the Studio does, send `vibeAppDemo: true` when you start the execution. The list of executions gives, for each one, the fields the application gave it: an application finds back what it works on without writing it in a message. The Flutter SDK has the same: `vibeApp`, `setVibeApp`, `vibeAppDemo`, `fetchVibeAppContext`, and the field `vibeApp` of an item of the list of executions.

### The API

| Call | What it does |
|---|---|
| `POST /api/v1/executions` with `vibeApp` | Starts an execution with the fields. With `vibeAppDemo`, the required fields not given take their demo value. |
| `PUT /api/v1/executions/{executionId}/vibeapp` | Gives or changes fields once it is running. |
| `GET /api/v1/vibeapp-context/{entityId}` | The fields of an agent, a team or a workflow. |

The body of a field is its type and its value, for example `{"clientId":{"type":"text","value":"lea482913"}}`. The refusals say what is wrong:

| Code | When |
|---|---|
| `vibeapp_invalid` | The fields are not written as a type and a value. |
| `vibeapp_unknown_field` | The element reads no field of that name. |
| `vibeapp_wrong_type` | The type is not the one of its setting. |
| `vibeapp_missing_field` | A required field was not given: the execution stops, naming it. |
| `vibeapp_demo_invalid` | A demo value is not of its type. |

## How to know it worked

Run it from the Studio: each field takes its demo value, and the prompt that reads it says what you expect. From the application, the list of executions shows the fields each one was given.

## Next step

[List solutions and start an execution from your app](/docs/vibeapps/run-a-solution-from-your-app/).
