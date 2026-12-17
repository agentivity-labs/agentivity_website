---
title: "Connect a Microsoft account"
description: "Connect a Microsoft work, school or personal account for Outlook, OneDrive, Excel and Teams, and sign in to Agentivity with Microsoft. Taking the access back."
sidebar:
  order: 10
editUrl: false
lastUpdated: false
---

<!-- GENERATED from agentivity_docs/en/guides/connect-microsoft.md. Do not edit here: edit the source and publish again. -->

A **Microsoft connection** is made by signing in with Microsoft, not by pasting a key or a token. It serves the Microsoft 365 steps: Outlook, Outlook Calendar, OneDrive and SharePoint, Excel and Microsoft Teams. See [Use an application in a workflow or as a tool](/docs/workflows/use-an-application/). One connection, named **Microsoft**, is the same for the five steps, as the Google connection is for the Google steps.

> Tested so far with a free personal outlook.com account: Outlook (list and send e-mails), Outlook Calendar (list and create events) and OneDrive (make and list a folder). Excel, Microsoft Teams and SharePoint are not tested yet, because they need a work or school account with Microsoft 365. The triggers are not tested on a real account either.

## What you need

- A Microsoft account: work, school or personal (outlook.com, hotmail.com).
- The right to manage credentials. See [Manage credentials](/docs/guides/manage-credentials/).

## Connect Microsoft

A hosted workspace needs nothing more: it uses the Microsoft app of Agentivity.

1. In **Administration** › **Credentials**, select **New credentials** and choose **Microsoft**.
2. In the window **Connect Microsoft**, select **Connect with Microsoft**. A Microsoft window opens. Agentivity never sees your password.
3. In the Microsoft window, choose the account (a personal account may have to choose **Use another account**), sign in, and allow the permissions Agentivity asks.
4. While you sign in, the window says "Waiting for Microsoft. Complete the sign-in in the window that opened." Then the Studio says **Connected.** The connection is named after the account, for example "Microsoft (name@example.com)".

The field **Name** is filled in with the account once you sign in. The link **Use your own Microsoft app** is for an installation of your own, below.

## What each kind of account allows

| Account | What works |
|---|---|
| **Work or school** | Outlook (mail and calendar), OneDrive, SharePoint, Excel and Microsoft Teams. |
| **Personal** (outlook.com, hotmail.com) | Outlook (mail and calendar) and OneDrive. |

Teams, SharePoint and Excel need a work or school account: Microsoft's API does not offer them to personal accounts. The Excel workbooks of a personal OneDrive cannot be opened.

- **A work account without a Microsoft 365 licence** connects, but has no mailbox, calendar or OneDrive. A step then fails with "This Microsoft account has no Outlook mailbox… connect with an account that has one", or the same for OneDrive.
- **A brand-new personal account**: its OneDrive answers "not found" until its first write, or until you open onedrive.live.com once.

## When your organization asks an administrator

By Microsoft's default, nothing Agentivity asks needs an administrator's consent. An organization may still keep its users from allowing apps. Its administrator then allows Agentivity once, for everyone, and each person can connect.

## Take the access back

- Work or school account: at https://myapps.microsoft.com.
- Personal account: at https://account.live.com/consent/Manage.

Deleting the connection in Agentivity does not replace taking the access back at Microsoft.

## On an installation of your own

If you install Agentivity yourself, register your own Microsoft app in the Entra admin center and give it the permissions the guide of the connection lists. The guide in the Studio says how.

## Sign in to Agentivity with Microsoft

Microsoft is also a way to sign in to Agentivity itself, not only a connection for steps. It shows only where your workspace offers it.

- **Sign-in page of the Studio:** **Sign in with Microsoft**, under "or", below the password form.
- **Invitation page of the Studio:** **Join with Microsoft**. The person joins with no password to choose. An account already linked to someone else is refused: "This account already signs someone in to this workspace: sign in with it instead."
- **Your account**, in **Profile** › **Security**: a line **Microsoft** with **Link** ("Sign in with your Microsoft account as well as your password."). Once linked, it says "You sign in with your Microsoft account" followed by the address, and offers **Unlink**. Unlink is refused when Microsoft is your only way in.
- **No password:** someone who joined with Microsoft has none. On a hosted workspace, to have one as well, sign out and choose "Forgot your password?".
- **The Desk** keeps the sign-in by password for now, and so do the invitations to a seat of the Desk.

Link, unlink, the line about the password and the claim of a trial's workspace by its owner with Microsoft are built but not tested from end to end.

## Next step

[Use an application in a workflow or as a tool](/docs/workflows/use-an-application/).
