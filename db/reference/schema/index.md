---
title: "Give every recording the same fields"
description: "Share a field across a tag and specialise it for a smaller group."
---

> Documentation Index
> Fetch the complete documentation index at: https://docs.logseq.com/db/llms.txt
> Use this file to discover all available pages before exploring further.

# Give every recording the same fields

## Add fields to a tag

Open the **Recording** tag page and choose **Add tag property**. Select the existing **Microphone** property. Add a second property, **Location**, with type **Node** if you want to link each location to its page. Open a tagged block and check the fields there.

![The microphone property type picker offers Text, Number, Date, DateTime, Checkbox, URL, Node and Asset.](https://docs.logseq.com/db/media/field.webp)

Use **DateTime** for an exact start time, **Date** for a day, **URL** for a source, **Asset** for a file and **Checkbox** for a yes-or-no answer. Choose **Multiple values** where available if a recording uses several microphones.

## Link the recording to a place

Create a page for **North Pier** and tag it **Place**. Click the **Location** property name to configure it. Under **Specify node tags**, select **Place**. Choose **North Pier** as the location of **Pier at dawn**.

For a list of recordings on the place page, turn on **Enable bidirectional properties** for the **Recording** tag. Reopen **North Pier** and check the reverse links. A plain text location has no target page.

## Keep spelling consistent

For a short list such as **Indoor**, **Street** and **Water**, create a Text property called **Setting**. Open its configuration and add those values as choices. If values already exist, review the proposed choices for near-duplicates. Set a default only when it’s correct for most new recordings.

You can reorder choices, give them descriptions and limit which choices a particular tag offers. Check **UI position**, **Hide by default** and **Hide empty value** if a field exists in the table but seems to be missing on the block.

## Tick a choice

For a two-state choice property such as **Checked** with values **Pending** and **Verified**, open **Checkbox state mapping**. Assign **Pending** to unchecked and **Verified** to checked. Try the checkbox on one recording and compare the value in the table.

## Inherit the shared fields

Create a tag called **Underwater**. On its tag page, set **Extends** to **Recording**. Add a Number property called **Depth in metres** to **Underwater**. Tag a test block **Underwater** and check for both the shared fields and depth.

Use **Apply template to tags** on a [template block](https://docs.logseq.com/db/practice/templates/) to give new recordings a standard set of child blocks as well.

Source: https://docs.logseq.com/db/reference/schema/index.mdx
