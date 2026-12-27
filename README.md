# logseq field guide

Read the [guide](https://logseq.github.io/docs/db/) or inspect the [Handbook catalog](https://docs.logseq.com/db/handbooks.edn).
The existing Pages domain redirects the GitHub URL to docs.logseq.com.

## Local preview

Use Node 24.24 or newer in the 24 series. Run `npm ci`, then `npm run dev`. Open the printed URL under `/db/`.
Run `npm test` before publishing. To test the built search index, run `npm run preview` after the build.

## Write a topic

Edit one MDX file in `src/content/docs/<group>/`. The directory and filename form the stable Handbook key. Preserve them when updating titles. Set the sidebar order, link the topic from the home page, and register any new group in `src/guide.json`.

Add alternative names and shortcuts to `aliases` in `src/guide.json`. Use `mod+shift+p` for a shortcut shared by macOS and Windows. The sidebar label is already searchable. Use descriptive section headings so readers can jump to a step in the Handbook.

Each example starts with `<PracticeGraph />` and includes a manual download. Keep the topic key and pinned sample in sync with the desktop importer. The app verifies the file before importing it into a new graph.

The build reads each rendered article into `dist/handbooks.edn`. Links to other topics stay inside the Handbook. Screenshots use absolute URLs. Video links open the original MP4 so the same steps work on clients without embedded playback. Keep every instruction in the article itself.

- Start with a specific task. Name the menu item, show what changes, and explain how to check or correct the result.
- Rehearse in a disposable graph. Check the labels in the current app. Use a compact screenshot with descriptive alt text and inspect all four edges at phone width.
- For a silent recording, add an MP4 and matching WebP poster in `public/media`. Use the Demo component and a labelled Markdown link with the running time, as in `start/links.mdx`. Verify playback and seeking. Never record personal graphs or credentials.
- Check light and dark themes, keyboard navigation, search, and the corresponding article in the native reader.

## Publish

Build from a clean checkout of `db` with `npm ci && npm test`. Clone `gh-pages` separately. Replace only its `db/` subtree with the contents of `dist/`, including dotfiles. Review the staged paths and push a normal commit to `gh-pages`. Leave the root site, CNAME and .nojekyll in place. The main site workflow must exclude `/db/` from cleanup.

After GitHub Pages finishes, follow the GitHub URL above and check a nested article, a video, search and the catalog from a different origin. For native verification, run the Logseq UI's `handbook_data_test.exe` with the downloaded EDN file.

Built with [Cloudflare Nimbus](https://github.com/cloudflare/nimbus). See LICENSE-NIMBUS for the starter license.

## Source material

[Guide coverage](COVERAGE.md) maps the earlier English site to these tutorials. The five example downloads link to the original exports at the pinned revision. The numbered and `ps-` demonstrations come from [the same revision](https://github.com/logseq/docs/tree/c3b764cdd5b7bd29e63d7482694e4d9a7c496101/site/public/videos) with local poster frames. The journal, task, field and filter clips use a disposable local graph. Keep recordings silent and supply the steps as text alongside each video.
