---
title: "Check a plugin against a DB graph"
description: "Try a small example before depending on an extension in your main graph."
---

> Documentation Index
> Fetch the complete documentation index at: https://docs.logseq.com/db/llms.txt
> Use this file to discover all available pages before exploring further.

# Check a plugin against a DB graph

## Install and test

1. In **Settings → Features**, check that plugins are enabled. Open command search, choose **Go to plugins dashboard**, then **Marketplace**. Search the [marketplace](https://logseq.github.io/marketplace/) for an extension that supports your host and DB graphs.
2. Read what it can access. Start with a [test graph](https://docs.logseq.com/db/start/graph/) containing a page, a child block and a tag.
3. Install the plugin. Run its command on the test page. Close and reopen the page to check the saved result. For a theme, check both light and dark backgrounds and the selected row in a table.

## If a plugin expects Markdown files

A DB graph stores blocks in the database. A plugin that edits a page by rewriting a Markdown file may need a DB-specific update. Disable it and retry the same operation with built-in commands.

For a new extension, start with the [JavaScript plugin SDK](https://logseq.github.io/plugins/). For an external tool that reads the current page, try the [desktop HTTP API](https://docs.logseq.com/db/tools/http/) first.

Source: https://docs.logseq.com/db/tools/plugins/index.mdx
