# Representative interfaces

These three tasks extend the [Survey Table Minimalist showcase](README.md). Open [Components](../index.html#components) in a local desktop browser and choose an entry under **Interfaces**. The samples use fictional data and run offline. Reload the page for a fresh session.

The owner accepted these three examples for [Phase 4](https://github.com/Plainedge/style-guide/issues/5). The [guide index](../guide/README.md) records the adopted guidelines. The examples illustrate how to combine them.

As described in [project ownership](https://github.com/Plainedge/style-guide/blob/main/discovery/priority-workflows.md#design-tradeoffs), `_world` owns globe rendering and interaction. Apply the guide to the surrounding panels, controls and navigation.

## Walkthrough

### 1. [Route settings](../index.html#components/settings)

Find the ferry’s frost limit among the 12 settings. Change it to −10 °C, check the journey preview and save. Restore defaults, then discard that change. Visit another example and come back.

With the other defaults unchanged, the sample temperature of −6 °C now permits the ferry. The route drops from 86 to 68 miles and costs 2 silver more. Discard brings back −10 °C and the Saved state. Search only narrows the list. Save and Discard act on all edits, including hidden rows.

### 2. [Illustrated Chronicle](../index.html#components/chronicle)

Read past the ferry illustration into *A name in the brass*. Mark the paragraph about the twelve bells. Narrow the window, hide and restore Contents, then jump to *The twelfth cord* and read past the second illustration. Choose **Resume**.

The reader anchors the first visible block and the fraction already read. The same paragraph should stay in view through reflow and return when you resume. Chapter and progress follow the current position. Only one bookmark is kept per session.

### 3. [Trade ledger](../index.html#components/ledger)

Sort Silver twice. Combine Salt Gate, Lamp oil and Delivered, then search for **North Star**. Replace it with **missing**. Choose **Show all shipments**.

The single match is ST-4101, worth 48 silver. The empty result offers recovery. Clearing the filters brings back 168 shipments on page one and retains the sort. The value above the table totals all matches across pages.

## Inventory for the architecture discussion

The [discovery brief](https://github.com/Plainedge/style-guide/blob/main/discovery/discovery-brief.md) describes the original tasks. Use this inventory to find [reference examples](../references/README.md) for the [Phase 6 trial](https://github.com/Plainedge/style-guide/issues/7). A recurring need is a reason to try the same guidance across projects. The [roadmap](https://github.com/Plainedge/style-guide/issues/1) defers library decisions until there is evidence from the trial.

| Repeated need | Where it occurs | What remains specific to the example |
| --- | --- | --- |
| [Search, grouped rows and selection](../guide/navigation.md) | Desk index, route choices, Chronicle contents and ledger filters | Search terms, chapter names and manifest fields |
| [Controls](../guide/controls.md), [save state](../guide/editing.md) and [feedback](../guide/feedback.md) | Desk edits, controls sample, route preview and ledger recovery | Route calculation, cost assumptions and shipment totals |
| [Independent panes and reading position](../guide/layout.md) | Editor and transcript, route preview, Chronicle with contents | Journey details and the bookmark target |
| [Reading hierarchy](../guide/typography.md) and [illustration](../guide/iconography.md) | Desk, conversation, illustrated chapters, numeric ledger columns | Fiction, generated [ferry](art/ferry.png) and [bell oak](art/bells.png) illustrations and scripted replies |

Sorting, pagination and the bookmark each have one full example. Confirm a second use before deciding how much to share. Keep sample data separate from the controls that display it.

## Verification and limits

Run the [offline walkthrough](walkthrough.cjs) as described in the [run instructions](README.md#verify-the-example). It exercises the desk and all ten showcase sections at 1366 × 768 and 1600 × 900. It also checks access to the final ledger column at 150% text, passage recovery after resizing, direct links and reduced motion.

- At 1366 × 768 with 150% text, the showcase needs vertical scrolling and the ledger needs horizontal scrolling. The fixed sample has 168 local rows and gives no evidence about remote loading or much larger datasets.
- Browser checks do not establish native behavior, screen-reader usability, graphics performance on target hardware or the suitability of the illustrations for another project.

Implementation lives in [settings and ledger](interfaces.js), [Chronicle](chronicle.js) and [interface styles](interfaces.css).
