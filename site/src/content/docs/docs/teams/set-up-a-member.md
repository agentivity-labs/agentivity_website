---
title: "Group team members and set how they look"
description: "Make a team easy to read. Put each member in a group so the parts show at a glance, and set the picture or icon that shows each agent, team and workflow."
sidebar:
  order: 3
editUrl: false
lastUpdated: false
---

<!-- GENERATED from agentivity_docs/en/teams/set-up-a-member.md. Do not edit here: edit the source and publish again. -->

A team of a dozen members is hard to read when it is only a dozen hexagons. Put the members in groups, and you see at once who does what: the parts of the team show on the drawing, here and in the VibeApp you deliver. Each agent, team and workflow also has one look, the same everywhere. This organises the drawing only: it does not change how the members work. It does not change what a member gives to the team either: its answer, and its named outputs. See [Use a team or a workflow as a member](/docs/teams/put-a-team-in-a-team/).

The name of a member is shown in the answer of a **Concurrent** team: each answer comes after the name of its member.

## What you need

- A team open in its editor, with its members. See [Create a team of agents](/docs/teams/create-a-team/).

## Open the window of a member

1. On the canvas, right-click the hexagon of the member.
2. Select **Edit**.

![The menu of a team member, opened with a right-click on its hexagon: Explain with the assistant, Improve with the assistant, Edit, Copy and Delete](images/member-menu.jpg)

A window opens with the name of the member and the line "How this member looks in this team."

The same menu has **Copy**, **Delete**, and two entries that open Winston on this member.

## Put members in a group

A group says which part of the work a member belongs to. In a team that follows unpaid invoices: one group `Writing`, one group `Checks`. Members of a group are drawn together, in the colour of the group, with its name and the number of its members. The colour is there to carry this meaning. To choose good groups, see [Organise a team or a workflow with groups](/docs/teams/organise-with-groups/).

1. In the window of the member, under **Group**, type the name of the group in **Name**, or select a group in the list **Groups in this team**.
2. Choose the colour of the group. See [Choose a colour](#choose-a-colour).
3. Select **Save**.
4. Do the same for each member of the group. Select the group in the list, or type the same name: capital letters do not matter.

![The window of the member Reminder Writer: under Group, the name Writers and a row of colours with the colour chosen](images/member-window.jpg)

Leave **Name** empty for a member that belongs to no group.

The colour belongs to the group: change it from one member, and it changes for all the members of the group. A group with no colour chosen takes a default colour.

## Create a group

1. Type the name of the new group in **Name**, up to 32 characters. It appears in the list with a dashed outline.
2. Press Enter, select the small arrow in the field, or select the dashed group. The group is created.

To delete a group you have just created, right-click it and select **Delete**. This works only while nothing uses the group. A group in use cannot be deleted: its menu says **Delete (in use)**.

Typing another name for a member moves this member to that group. It does not rename the group: the other members stay where they are.

## Choose a colour

Once the group has a name, a line appears below the list: on the left a square with the colour of the group, on the right the list of palettes.

1. Open the list of palettes. There are 24, in families: Modern, Corporate, Soft, Futurist and others. The first one is **Modern — Red Blue Mauve**.
2. Select a colour directly in the list.

For any other colour, select the square. It opens a colour picker and the field **Hex**, for a value such as `#2563EB`.

A palette only proposes colours. It is never saved: what is saved is the colour you chose. To compare them on real teams, see [See the colour palettes on real teams](/docs/teams/see-the-colour-palettes/).

## Choose how an agent, a team or a workflow looks

An agent, a team and a workflow have **one look**, the same everywhere: its picture, or else its icon, or else a pattern drawn from its identifier. It shows on the hexagons of a team, on the Map and the Organization of Monitoring, in the lists of the Studio home and on the home of the Desk.

1. Open the agent, the team or the workflow, and in its panel **Info**, find the section **Appearance**.
2. Select **Change**. In the window, choose:
   - **Automatic**: the pattern drawn from its identifier;
   - **Icon**: an icon of the catalogue;
   - **Picture**: a square picture, PNG, JPEG or WebP, 300 KB at most.
3. Select **Apply**.

**Remove** goes back to **Automatic**.

The window of a member of a team (double click on its hexagon) no longer has an icon of its own: it shows the look of the agent, and says that it is changed in the editor of the agent. The group and its colour stay those of the team. Icons that members carried in a team move onto the agent, the team or the workflow when it has none (the first team wins).

## Remove a member

1. Right-click the hexagon.
2. Select **Delete**.

This removes the member from the team. The agent itself stays in your workspace.

## Save

Select **Publish**, at the top right.

## How to know it worked

On the canvas, the hexagons of a group take its colour, and the members of a group are drawn together on a soft tint, with the name of the group. The manager is in the zone of its group, or in a zone of its own when that zone would pass over other members. Each member shows its icon.

![The team on the canvas: the hexagon of Reminder Writer is orange, the colour of its group, and the hexagon of Reminder Reviewer keeps the default colour](images/member-group.jpg)

## Next step

[Use a team or a workflow as a member](/docs/teams/put-a-team-in-a-team/).
