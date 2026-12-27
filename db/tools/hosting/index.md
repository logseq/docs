---
title: "Check a self-hosted Sync endpoint"
description: "Use a throwaway graph to verify uploads, downloads and attachments before moving working notes."
---

> Documentation Index
> Fetch the complete documentation index at: https://docs.logseq.com/db/llms.txt
> Use this file to discover all available pages before exploring further.

# Check a self-hosted Sync endpoint

## Prepare the service

Follow the [DB Sync service instructions](https://github.com/logseq/logseq/tree/refactor/lui/deps/db-sync) for the revision you deploy. For a source build, the Node adapter build command in `deps/db-sync` is `pnpm build:node-adapter`. The generated entry point is `worker/dist/node-adapter.js`.

For a container deployment, check the image’s source revision, persistent data mount and external URL. Configure authentication and a persistent data directory before starting the service. Check the public base URL used to build attachment links.

## Check both directions

1. Open **Settings → Advanced → Sync Server URL**. The app sends authentication tokens to this server. Verify the HTTPS hostname and who operates it before signing in on either test device.
2. Create a disposable graph on the first device. Add a unique sentence and a small image. [Enable Sync](https://docs.logseq.com/db/manage/sync/) for that graph.
3. Download it on the second device. Check the sentence and open the image. Edit the sentence there and wait for the edit on the first device.

If text arrives but files don’t, check the external asset URL and storage configuration. Verify persistence by reopening the test graph after a planned service restart.

Publishing has a separate server URL. Changing Sync settings won’t redirect [published pages](https://docs.logseq.com/db/tools/publish/).

Source: https://docs.logseq.com/db/tools/hosting/index.mdx
