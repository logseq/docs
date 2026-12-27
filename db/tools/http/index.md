---
title: "Read the active desktop page over HTTP"
description: "Use the native app’s loopback server to test a local integration."
---

> Documentation Index
> Fetch the complete documentation index at: https://docs.logseq.com/db/llms.txt
> Use this file to discover all available pages before exploring further.

# Read the active desktop page over HTTP

## Start the server

Open **Settings → Developer**. Enable **HTTP API server**, then click its icon in the main window. Under **Authorization tokens**, create a token for your client. Check the host and port under **Server configurations**. The default local address is `127.0.0.1:12315`. Choose **Start server** and open a named page in the graph you intend to read.

## Ask for the page

Send a **POST** request to `http://127.0.0.1:12315/api` with the port shown in **Server configurations**. Use `Content-Type: application/json` and an `Authorization` header containing `Bearer`, a space and the token.

Use this JSON request body.

`{"method":"logseq.Editor.getCurrentPage","args":[]}`

Compare the returned page with the one in the app. Open another page and repeat. If the request fails, check the server status, port and token. Stop the server when you finish.

## Pick the right endpoint

The desktop endpoint serves the open app. The Sync service has a separate REST API and graph-scoped personal access tokens. Check the server’s OpenAPI description for those routes. For terminal jobs on a named graph, use the [CLI](https://docs.logseq.com/db/tools/cli/).

Source: https://docs.logseq.com/db/tools/http/index.mdx
