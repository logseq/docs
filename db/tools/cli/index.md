---
title: "Inspect a graph from a terminal"
description: "List tasks and save a backup without changing the selection in the app."
---

> Documentation Index
> Fetch the complete documentation index at: https://docs.logseq.com/db/llms.txt
> Use this file to discover all available pages before exploring further.

# Inspect a graph from a terminal

## Identify the graph

Install the CLI for your platform from [logseq releases](https://github.com/logseq/logseq/releases). Run `logseq --help` to check the installed command set and `logseq graph list` to find the exact graph name.

The examples use a graph named **Field notes**. Substitute your own graph name, including the quotes if it contains a space.

1. Check the graph with `logseq graph info -g "Field notes"`.
2. List tasks with `logseq list task -g "Field notes"`. Add `--output json` if a program will read the result.
3. Run `logseq graph backup create -g "Field notes"`. Check the result with `logseq graph backup list -g "Field notes"`.

## Edit a practice graph

Use `logseq graph create -g field-practice` with a new name. Create a page with `logseq upsert page -g field-practice --page "Equipment"`. Check it with `logseq show -g field-practice --page "Equipment"`.

Use `logseq example upsert task` to inspect the current task format. Keep status in its own field. For hierarchy, pass a block tree using the format in `logseq upsert block --help`.

## Export, validate and sync

Inspect `logseq graph export --help` and `logseq graph import --help` before choosing a format. Run `logseq graph validate -g field-practice` on a test graph. For a connected graph, start with `logseq sync status --help`. Check the remote graph name before an upload or download.

Source: https://docs.logseq.com/db/tools/cli/index.mdx
