# Survey Table visual references

Choose the closest task. Open a PNG for a quick comparison or follow **Try it** from a local copy to exercise the controls. On GitHub, HTML links show source. The [guide index](../guide/README.md) identifies the adopted decisions. The screenshots show one way to apply them.

## Complete interfaces

| Task and captured state | Try it | Read |
| --- | --- | --- |
| [Edit beside chat](desk.png) · selected record and current conversation | [Desk](../index.html#desk) | [Layout](../guide/layout.md), [editing](../guide/editing.md), [conversation](../guide/conversation.md) |
| [Review a suggestion](review.png) · older chat, pending comparison under both panes | [Recover the chat](../examples/README.md#try-the-desk) | [Corrections](../guide/corrections.md), [feedback](../guide/feedback.md) |
| [Edit settings](settings.png) · −10 °C selected, updated preview, one unsaved change | [Route settings](../index.html#components/settings) | [Controls](../guide/controls.md), [saving](../guide/editing.md), [feedback](../guide/feedback.md) |
| [Read across an illustration](chronicle.png) · contents and first crossing | [Chronicle](../index.html#components/chronicle) | [Typography](../guide/typography.md), [layout](../guide/layout.md), [illustration](../guide/iconography.md) |
| [Filter a table](ledger.png) · Salt Gate selected, matching totals and page controls | [Trade ledger](../index.html#components/ledger) | [Navigation](../guide/navigation.md), [controls](../guide/controls.md), [feedback](../guide/feedback.md) |

## Individual patterns

| Captured state | Try it | Read |
| --- | --- | --- |
| [Reading and interface text](type.png) | [Edit the passage](../index.html#components/type) | [Typography](../guide/typography.md) |
| [Button states and field validation](controls.png) | [Change a field](../index.html#components/controls) | [Controls and focus](../guide/controls.md) |
| [Grouped results and selected tab](navigation.png) | [Search and resize](../index.html#components/navigation) | [Navigation](../guide/navigation.md) |
| [Viewing an older conversation](conversation.png) | [Resume a chat](../index.html#components/conversation) | [Conversation](../guide/conversation.md) |
| [Pending inline diff](corrections.png) | [Accept, reject or simulate a conflict](../index.html#components/corrections) | [Corrections](../guide/corrections.md) |
| [Status, warnings and errors](feedback.png) | [Open overlays](../index.html#components/feedback) | [Feedback](../guide/feedback.md) |
| [Stationary landmarks and icons](artwork.png) | [Preview motion](../index.html#components/artwork) | [Assets](../assets/README.md), [motion](../guide/motion.md) |

## Inspect the source

The [page](../index.html#desk) contains the markup and map drawing. Follow the matching pair for appearance and behavior.

| Area | Styles | Behavior |
| --- | --- | --- |
| Workspace | [Desk](../examples/desk.css) | [Desk](../examples/desk.js), [state](../examples/workspace.js), [editor](../examples/editor.js) |
| Individual patterns | [Showcase](../examples/components.css), [map](../examples/map.css) | [Showcase](../examples/components.js) |
| Complete interfaces | [Interfaces](../examples/interfaces.css) | [Settings and ledger](../examples/interfaces.js), [Chronicle](../examples/chronicle.js) |

For example, when styling a settings editor, compare the alignment of the field labels and values in [Route settings](settings.png). Change the frost limit to −10 °C in the working example, filter the changed row out of view and check the unsaved indicator. Compare the same interaction in the target project using its own setting and preview. The [walkthrough notes](../examples/interfaces.md) give the expected results for the sample data.

## Refresh the files

These are offline Edge captures on Windows at 1600 × 900 with reduced motion. The artwork sheet uses 1600 × 1050 to fit the last row. Font availability can change line breaks. Compare hierarchy, spacing and state cues at the target project's display scale.

From the repository root with Node and Playwright available, run the [capture script](capture.cjs) and the [walkthrough](../examples/walkthrough.cjs). Omit `--edge` for Playwright Chromium.

```sh
node references/capture.cjs --edge
node examples/walkthrough.cjs --edge
```

The first command replaces the PNGs and exports the [SVGs](../assets/README.md) from the same example. Review the changed files together, including any old exports whose source was renamed or removed.
