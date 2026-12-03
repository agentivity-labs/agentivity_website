---
title: "Tell another system when work ends, with webhooks"
description: "Make a webhook that calls your system when an execution ends or a question waits for a person. Verify its signature, know the retries and read what was sent."
sidebar:
  order: 15
editUrl: false
lastUpdated: false
---

<!-- GENERATED from agentivity_docs/en/guides/tell-another-system-with-webhooks.md. Do not edit here: edit the source and publish again. -->

A webhook lets your own system learn, at once, that an execution of your workspace ended, or that a question waits for a person. Agentivity calls an address you give, with a signed message. You do not have to ask again and again.

## What you need

- The right **Make the webhooks that tell another system when an execution ends or a question waits, change and delete them, and read what was sent**. It is a right of a role, given in **Administration** › **Roles**. The Administrator has it.
- A person who is signed in. A webhook is made and read by a person, never by an API key: it is told of every execution of its space, which is more than a key reaches.
- An address of your own system, starting with `https://`, that answers on the public web. An address on a private network is refused.

A webhook belongs to the space you work in, and is told of the executions of that space.

## The events

| Event | When it is sent |
|---|---|
| `execution.completed` | An execution of the space ended well. |
| `execution.failed` | An execution failed. |
| `execution.cancelled` | An execution was stopped. |
| `question.waiting` | A question waits for the answer of a person. |

## Make a webhook

Call the API with your session as a person who has the right. Give a name, the address, and the events it is told of:

```bash
curl -X POST https://YOUR-WORKSPACE/api/v1/webhooks \
  -H "Content-Type: application/json" \
  --cookie "…your session…" \
  -d '{"name":"ERP","url":"https://erp.example.com/agentivity","events":["execution.completed","execution.failed"]}'
```

The answer is `201`. It holds the webhook, and its **secret** (`whsec_…`). **The secret is shown this once**: keep it on your server. A call without a name, with an address that is not `http` or `https`, or with an event that is not in the table is refused with `400` and `webhook_invalid`, and the message says what to fix.

To read your webhooks, `GET /api/v1/webhooks`. Their secrets are never shown again. `PUT /api/v1/webhooks/{id}` changes the name, the address, the events, or turns it on and off with `"active": false`: what you do not give stays as it is.

## What your system receives

A `POST` with a JSON body:

```json
{
  "id": "dlv_…",
  "type": "execution.completed",
  "createdAt": "2026-11-23T12:01:00+00:00",
  "spaceId": "default",
  "data": {
    "executionId": "…",
    "runId": "…",
    "entityId": "…",
    "entityKind": "workflow",
    "state": "completed"
  }
}
```

Three headers come with it:

| Header | What it holds |
|---|---|
| `X-Agentivity-Event` | The event, for example `execution.completed`. |
| `X-Agentivity-Delivery` | The ID of the delivery, the same at each retry. |
| `X-Agentivity-Signature` | `t=<unix seconds>,v1=<hex>`. |

## Verify the signature

Check every call before you trust it: anyone can call your address.

1. Read `t` and `v1` in `X-Agentivity-Signature`.
2. Compute the **HMAC-SHA256** of the text `<t>.<body>`, with the secret of the webhook as the key. `<body>` is the body exactly as you received it, before any parsing.
3. Compare the result, in hexadecimal, with `v1`. Refuse the call if they differ.
4. Also refuse a `t` that is too old, a few minutes for example, so that a copy of an old call is not played again.

For example, in Node.js:

```js
import crypto from 'node:crypto';

function isFromAgentivity(rawBody, header, secret) {
  const parts = Object.fromEntries(header.split(',').map((p) => p.split('=')));
  const expected = crypto.createHmac('sha256', secret).update(`${parts.t}.${rawBody}`).digest('hex');
  return expected.length === parts.v1.length
    && crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(parts.v1));
}
```

## Answer, and the retries

Answer with any `2xx` status within 10 seconds. Anything else, or no answer in time, is a failed try. Agentivity tries again after **1 minute, 5 minutes, 30 minutes, 2 hours and 8 hours**, then gives up. Because of the retries, your system may receive the same delivery more than once: use `X-Agentivity-Delivery` to ignore one you already handled.

## Read what was sent

`GET /api/v1/webhooks/{id}/deliveries` lists what was sent to a webhook, the last first. Each delivery has its event, its time, its **status** (`pending`, `delivered` or `failed`), the time of the next try, and **every try** with the HTTP status your address answered, the error if it could not be reached, and how long it took.

## Try it, renew the secret, delete it

- `POST /api/v1/webhooks/{id}/test` sends a `ping` event, signed like the others, to try the address. The answer is `202` with the ID of the delivery, which you then find in the log.
- `POST /api/v1/webhooks/{id}/secret` gives the webhook a new secret, shown this once. The calls are signed with it from then on.
- `DELETE /api/v1/webhooks/{id}` deletes a webhook and what was sent to it.

A webhook that does not exist answers `404` with `webhook_not_found`.

## How to know it worked

Send a test, then read the deliveries: the last one says `delivered`, with the status `200` of your address.

## If it does not work

- **`webhook_invalid`.** Give a name, a full address that starts with `https://`, and events from the table.
- **Your address is refused.** It is on a private network. Use an address that answers on the public web.
- **The delivery stays `pending`.** Your address did not answer `2xx` within 10 seconds. The next try is at the time shown. After the last one, the status becomes `failed`.
- **The signature never matches.** You parsed the body before you computed it, or you use the secret of another webhook. Compute it on the raw body, with the secret you kept.

## Next step

[The routes of the server](/docs/reference/api/).
