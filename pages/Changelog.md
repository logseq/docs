## Beta 2.0.4
id:: 8cd5ae81-e41e-4784-9a98-bc342d58fbb7
Desktop downloads: <https://github.com/logseq/logseq/releases>
	- [[Features]]
		- **Create access tokens for self-hosted graphs.** Graph owners can create, list, and revoke graph-scoped personal access tokens in Settings.
	- [[Thanks]]
		- Thanks to [@prithvihv](https://github.com/prithvihv), [@VictorVow](https://github.com/VictorVow), and [@yuk1-kondo](https://github.com/yuk1-kondo) for their fixes and translations. Thanks to everyone who reported issues and tested this beta.
	- [[Enhancement]]
		- **Open downloaded graphs sooner.** Logseq opens the graph while up to four attachments download at a time in the background. It rebuilds the search index after switching. Temporary download graphs stay out of the graph switcher. If you switch away, Logseq fetches any remaining attachments when you reopen the graph.
		- **Reuse the password for encrypted graphs.** Electron saves the password in its Keychain entry and reuses it for other downloads on the same account. Press Enter or click Submit to unlock a graph.
		- **Fill gaps in Japanese translations.** More editor, graph, and publishing controls are now available in Japanese.
	- [[Fixed issues]]
		- **Preserve block structure during sync.** Keep child blocks moved by a merge and retain the graph snapshots needed for incremental checksum validation.
		- **Apply the preferred date format to all journal headings.** Changing the date format updates existing journal headings and preserves journal links.
		- **Open pages that contain Markdown links to `#`.** Bare-anchor links now keep their labels and no longer crash the page.
		- **Fix responsive images on published pages.** Pages use successfully uploaded image variants and report their actual widths so browsers can choose an appropriate size.
		- **Improve password-protected publishing.** Keep the unlock dialog open when a password submission is rejected.
		- **Sync upgraded journals.** Recover missing creation timestamps from existing modification timestamps and keep journal migrations in sync across devices.
		- **Stop repeating rejected block-order repairs.** Logseq rolls back the rejected repair and keeps later edits.
		- **Simplify the sync indicator.** The indicator focuses on current sync activity. Failed sync changes are still available for recovery and are reported by the CLI.
		- **Preserve references in encrypted graphs.** Deleting content through the API checks what will actually be removed, including comment replies.
		- **Fix CLI output and shell completion.** Block and property creation return the correct IDs, and zsh completion escapes text correctly. Inserting a sibling after an untitled block preserves the original block.

## Beta 2.0.3
id:: 08f19461-830b-4e6d-9a97-7ca21ba16c22
Desktop downloads: <https://github.com/logseq/logseq/releases>
	- [[Features]]
		- **Preview imports before creating a DB graph.** Import a Logseq file graph or a plain Markdown folder. Review the expected page, journal, and block counts before confirming, and download a report of skipped items after the import.
		- **Use graph-scoped personal access tokens.** Create tokens in Settings for the Logseq REST API, including for end-to-end encrypted graphs.
		- **Sync larger attachments.** DB graph sync supports assets up to 200 MiB.
	- [[Thanks]]
		- **Thank you to everyone who contributed to this release.** Your fixes, translations, and reviews helped make this beta better. Contributors include [@btw04](https://github.com/btw04), [@DandelionSprout](https://github.com/DandelionSprout), [@Durbatuluk1701](https://github.com/Durbatuluk1701), [@ivan-danilov](https://github.com/ivan-danilov), [@LZong-tw](https://github.com/LZong-tw), [@pimarti](https://github.com/pimarti), [@PlunderStruck](https://github.com/PlunderStruck), [@RaphaelFakhri](https://github.com/RaphaelFakhri), [@Sanilas-ai](https://github.com/Sanilas-ai), [@SiddheshP2709](https://github.com/SiddheshP2709), [@VictorVow](https://github.com/VictorVow), [@YusufBeratZengin](https://github.com/YusufBeratZengin), and [@yuxi-liu-wired](https://github.com/yuxi-liu-wired).
		- **Thank you to everyone testing the DB beta.** Your bug reports, reproduction steps, feedback, and follow-up testing helped us improve Logseq for real-world graphs and workflows.
	- [[Enhancement]]
		- **Find pages and commands faster.** Search ranks matching page-title prefixes more reliably. Slash-command search matches command groups, and Tab completes the selected command.
		- **Update the Markdown mirror more efficiently.** Editing a block updates the affected parts of the page when writing the desktop Markdown mirror.
	- [[Fixed issues]]
		- **Open local graphs, links, and assets.** Add an existing local DB graph from the desktop app, open graph links when Logseq starts, and open or preview local file links. Clicking a PDF annotation reference opens the PDF at the highlight.
		- **Keep edits and block structure intact.** Fix rapid paste and Backspace cases, preserve selected blocks' order through EDN export and import, and keep descendants attached when converting a page to a block.
		- **Keep task dates and journal links consistent.** Clearing a date with the trash button keeps the task's repeat rule intact, and custom journal date formats preserve journal identity.
		- **Make tables and queries more reliable.** Keep table search open as data refreshes, restore horizontal scrolling in grouped and query tables, and isolate query errors so other blocks can render.
		- **Improve graph and asset sync.** Download snapshots from the configured self-hosted server, show graph download failures, and preserve recovered references when replaying sync changes.
		- **Fix publishing and unpublishing.** Render LaTeX on published pages, keep private blocks out of all-pages-public exports, and use the stored URL to unpublish a page.

## Beta 2.0.2 [[Oct 7th, 2026]]
id:: 6ac64cef-100d-4cc6-add7-eb20df7aeec1
Desktop app and Android App download link: <https://github.com/logseq/logseq/releases/tag/2.0.2>,
iOS testflight: https://testflight.apple.com/join/eBcJ9Hpc,
Web app: https://app.logseq.com/
	- [[Features]]
		- Gallery cards can now use URL properties as covers.
		- Added a "Clear heading" slash command.
		- Improved video embeds, with resizable desktop players and clickable YouTube timestamps.
	- [[Thanks]]
		- **Special thanks to our community PR contributors!** Your fixes, performance improvements, translations, and careful reviews helped make this beta better. Contributors include [@yuxi-liu-wired](https://github.com/yuxi-liu-wired), [@ChipNowacek](https://github.com/ChipNowacek), [@Mancn-Xu](https://github.com/Mancn-Xu), [@hahaArthur17](https://github.com/hahaArthur17), [@maksym-dilanian](https://github.com/maksym-dilanian), [@qwist1233-cpu](https://github.com/qwist1233-cpu), and many others.
		- **A heartfelt thank-you to everyone testing the DB beta.** Your bug reports, reproduction steps, feedback, and retesting of fixes have been invaluable. Thank you for helping us improve Logseq with your real-world graphs and workflows!
	- [[Fixed issues]]
		- **1. Preserve unsaved edits:** Save pending text before following page or block references, switching blocks, or setting Deadline/Scheduled. Pasting multiple blocks no longer lets a stale editor buffer erase the first pasted title.
		- **2. Restore deleted content with undo/redo:** Restore deleted blocks and pages that reference each other, along with property schemas and values. Undoing block moves now preserves their original order and nested structure.
		- **3. Keep block trees intact when copying or moving:** Selecting an ancestor together with its descendants no longer pulls grandchildren out of their subtree. Copy/paste preserves the original child blocks, and embed actions operate on the embed rather than its source.
		- **4. Keep graph and asset downloads running:** One failed asset download no longer stops the remaining asset queue or fails the graph download. Sync also keeps property-value replacements together instead of splitting them across requests.
		- **5. Fix Windows installation:** Fix the NSIS installer crash affecting Windows 11 24H2 and newer, so the desktop app can be installed normally.
		- **6. Improve file-to-DB import fidelity:** Preserve headings, icons, journal timestamps, and PDF annotation identities/order. Asset links in property values are converted into asset references, and same-title classes and properties remain distinct.
		- **7. Correct scheduled dates and repeating tasks:** Deadline/Scheduled repeats now advance in the local calendar. Monthly repeats no longer drift permanently after a shorter month; date filters use local days, and clearing dates removes stale journal references.
		- **8. Prevent query errors from crashing the graph:** Incomplete query syntax, invalid regular expressions, and query-function rendering errors are isolated. Query-builder filters again show property/tag names and include custom Status and Priority choices.
		- **9. Fix property editing and choice selection:** Selected node values remain visible in property pickers, choice identities resolve consistently, and configuration toggles save the newly selected value. Empty multi-value slots and date values can be cleared without errors.
		- **10. Restore readable search results and references:** Resolve UUID references in search titles, breadcrumbs, and nested page references. References to deleted nodes remain visible as broken links, and opening search no longer clears its results.
		- **11. Restore settings and HTML publishing:** Settings can be saved when config.edn is missing or invalid, and the first export.css edit creates the file correctly. HTML exports no longer open as a blank page and honor the configured home page.
		- **12. Make desktop editing and keyboard input reliable:** Clicks during scrolling now open the editor. A click after Escape or Shift+Up/Down keeps the newly opened editor, and fixes cover international dead-key input and IME confirmation in search.
		- **13. Fix Android popup and layout issues:** Nested popups reuse the presented native sheet, sheet dismissal avoids re-entry, and the layout respects the status-bar safe area. Mobile cloud-graph download and sync triggers work again.
	- [[Enhancement]]
		- **Faster startup and smoother editing:** Improved desktop startup, journal loading, large-page rendering, table scrolling, and search, with fewer unnecessary updates while typing.
		- **Better everyday workflows:** Improved flashcard practice, date and repeating-task handling, international keyboard input, plugin APIs, CLI behavior, and translations.