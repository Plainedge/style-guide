# Survey Table Minimalist

Open the [interactive style guide](../index.html) at the package root in a desktop browser. Choose **Workspace** or press **Esc** to try the [desk](../index.html#desk). Choose **Components** to resume the showcase. Keep this folder beside the HTML file so the examples can load their scripts, styles and illustrations offline.

The owner selected this version from the [three Trial of Silence desks](https://github.com/Plainedge/style-guide/blob/main/art-direction/trial-of-silence/README.md). The [guide index](../guide/README.md) links the adopted decisions extracted from the desk and its showcase. The [corrections guideline](../guide/corrections.md) explains when to use the inline diff in the showcase and the compact comparison on the desk.

## Try the desk

Search for **Ashen Order**, open the record and find *The Trial of Silence*. Choose **Agents**, expand the Lorekeeper’s history and open the sixth conversation. Compare the proposed sentence with the original, then accept or reject it. Accepting changes the record and leaves it unsaved. Choose **Save** to keep the change for this session.

Type a reply and open **Components**. The desk keeps its draft, tabs, unsaved edits and reading position. The examples use separate sample data. **Reduce motion** applies to both views and respects the system preference. Use **?** outside a text field for desk shortcuts.

The curved arrow on the desk resets its records and chats after confirmation. Reloading starts a fresh session, including the examples. All replies are scripted. Nothing is sent or saved to disk.

## Explore the showcase

| Section | Try it |
| --- | --- |
| Typography | Edit the Markdown, open a linked record and restore the original text. |
| Controls | Create an entry, change its section and draft status, and compare button and validation states. |
| Navigation | Search, collapse groups, switch sections, open and close tabs, and resize the index. |
| Conversation | Browse history, compare Viewing with Current, send a reply and start a new conversation. |
| [Corrections](../index.html#components/corrections) | Compare the removed (−) and proposed (+) lines in context. Accept applies the edit and leaves it unsaved. Reject keeps the current passage. Restore the example to try a conflicting edit. |
| Feedback & overlays | Inspect warnings, open a dialog or popover, focus the plus icon for its tooltip and request a reply. |
| [Map & motion](../index.html#components/artwork) | Choose **Show all animations** to play the traveller and all 16 animated landmarks together. The bridge is static. Leaving the section or enabling reduced motion stops the preview. |

## Try the representative interfaces

Open **Components → Interfaces** to try the three tasks reviewed in [Phase 4](interfaces.md). The notes include expected results, a component inventory and limits of the examples.

| Interface | Try it |
| --- | --- |
| [Route settings](../index.html#components/settings) | Search for **frost**, change the limit and compare the route before saving. |
| [Illustrated Chronicle](../index.html#components/chronicle) | Read *The last crossing*, hide Contents, mark a passage and resume it from another chapter. |
| [Trade ledger](../index.html#components/ledger) | Combine filters, search by vessel, sort by silver and recover from an empty result. |

## Verify the example

With Node.js and Playwright available, run `node walkthrough.cjs --edge` from this directory for Microsoft Edge or `node walkthrough.cjs` for Playwright Chromium. The [walkthrough](walkthrough.cjs) tests both views offline at 1366 × 768 and 1600 × 900.

The [editor source](editor.js) uses CodeMirror and Lezer. The [bundle](editor.bundle.js) and [license notices](editor-licenses.txt) are included. After editing the source, run `npm ci` and `npm run build` in this directory to regenerate them.
