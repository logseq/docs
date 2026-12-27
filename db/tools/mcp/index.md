---
title: "Connect an MCP client to logseq"
description: "Verify the active graph with a read-only request before letting a client write."
---

> Documentation Index
> Fetch the complete documentation index at: https://docs.logseq.com/db/llms.txt
> Use this file to discover all available pages before exploring further.

# Connect an MCP client to logseq

## Configure the connection

1. Open a practice graph. Under **Settings → Developer**, enable **MCP Server**. This also enables the [HTTP API server](https://docs.logseq.com/db/tools/http/).
2. If your build has **Agent access**, select the source pane, grant **Read committed notes** and choose **Create and copy MCP token**. This token works only with MCP. For builds with server-wide tokens, use **Authorization tokens** in the [HTTP API server](https://docs.logseq.com/db/tools/http/) panel and limit testing to a practice graph. Use the MCP URL shown by logseq. With the default port the endpoint is `http://127.0.0.1:12315/mcp`.
3. Choose Streamable HTTP in the client. Set the `Authorization` header to `Bearer` followed by a space and the token. Store the token in the client’s secret settings.

## Verify the result

Ask the client to find one uniquely named page and report its title without editing it. Compare the answer with logseq. Inspect the client’s list of available tools before requesting a write.

With scoped access, enable **Propose edits for my approval**. Ask for one block on the practice page and inspect the proposed change in logseq before approving it. Check the destination and parent in logseq. If you no longer use the client, revoke its token and turn off the server.

Source: https://docs.logseq.com/db/tools/mcp/index.mdx
