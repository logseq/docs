---
title: "Check five queries against a reading log"
description: "Run each example on the same set of books and compare the results with the original notes."
---

> Documentation Index
> Fetch the complete documentation index at: https://docs.logseq.com/db/llms.txt
> Use this file to discover all available pages before exploring further.

# Check five queries against a reading log

[Download and import the reading log](https://docs.logseq.com/db/examples/personal/). Leave the sample entries unchanged for the first run. The counts below describe that fresh copy.

Open a terminal and run `logseq graph list` to check your graph name. If you named it `sample-personal`, run the first example with this command. For the remaining examples, replace only the expression inside the single quotes.

`logseq query -g sample-personal --query '[:find ?title :where [?p :block/name "exhalation"] [?b :block/refs ?p] [?b :block/title ?title]]'`

## Follow a reference

The first query finds the page by its lower-case name, then looks for blocks whose **refs** include that page. Expect two results, a note about finishing the book and a list of five-star books. Compare them with **Linked references** on the **Exhalation** page.

## Find words without following a link

`[:find ?title :where [?b :block/title ?title] [(clojure.string/includes? ?title "Exhalation")]]`

Expect three distinct titles. This time the page title itself matches. A text match can also find a plain mention that has no link. Try a different capitalisation to see how the comparison works.

## Read a numeric property

`[:find ?title ?stars :where [?t :block/title "Book"] [?b :block/tags ?t] [?b :block/title ?title] [?field :block/title "rating"] [?field :db/ident ?attr] [?b ?attr ?v] [?v :logseq.property/value ?stars] [(>= ?stars 4)]]`

Expect **Exhalation**, **The Dispossessed** and **The Left Hand of Darkness** at five stars and **Project Hail Mary** at four. Change the threshold to five and the four-star book drops out.

Why the extra clauses? The property’s internal name can differ between graphs. The query looks up the name using **rating**. The stored reference points to a value node. The internal ID in `?v` identifies the node. Its star count, `?stars`, is the number to compare.

## Find journals in a date range

`[:find ?day :where [?p :block/journal-day ?day] [(>= ?day 20260901)] [(<= ?day 20260930)]]`

The result includes **20260925**. Journal dates use eight digits in year, month, day order. The two comparisons include both endpoints.

## Check when a page was created

`[:find ?name :where [?p :block/name ?name] [?p :block/created-at ?ms] [(>= ?ms 1790294400000)]]`

Look for **exhalation** in the output. Creation times count milliseconds since the Unix epoch. The cutoff here is midnight UTC on 25 September 2026. A journal’s date and the time someone created that journal can differ.

For a live list inside the app, start with the [query builder](https://docs.logseq.com/db/organize/queries/). For [advanced queries](https://docs.logseq.com/db/organize/syntax/) that should render as blocks, return the matching entities with `(pull ?b [*])`.

Source: https://docs.logseq.com/db/organize/recipes/index.mdx
