# Trial of Silence

This is the shared exercise for [issue #13](https://github.com/Plainedge/style-guide/issues/13) and the [approved Discovery walkthrough](../../discovery/discovery-brief.md#trial-of-silence). The layout is a working baseline. [Issue #14](https://github.com/Plainedge/style-guide/issues/14) covers the three visual treatments and view switches.

## Run and reset

Open [index.html](index.html) in a desktop browser. No server, installation, network connection or account is required. The records are local samples and the replies are scripted.

Click anywhere from the title to the last linked record and type Markdown directly. In Varrick’s first sentence, move the cursor from **rusted helm** to *First Emperor*. The editor reveals the marks around the phrase you’re editing and hides them when you move away.

The first `#` heading names the tab and the entry in Annals. Removing it leaves an untitled record. Under **Linked records**, click a preview link to open its record. To edit a link, place the caret next to it or move into it with the arrow keys. While its Markdown is visible, click to edit or use **Ctrl+click** or **Ctrl+Enter** to open the target. Destinations such as `order.md` are stable identifiers in this sample. Hover over a record link to see the current target name. Renaming the target preserves the wording of the link.

**Save** marks the current document as saved in this open workspace. Close and reopen a record to check it. Unsaved edits also stay available and keep their tab marker. The category and Draft or Canon status appear above the document. Saving a draft leaves it a draft.

Choose **Reset sample** and confirm to clear edits, saves, new chats and replies, and restore the starting tabs, histories and pending suggestion. Reloading the page also starts a fresh exercise. Nothing is written to disk or sent to an application.

## Try the decision

1. Start on High Warden Varrick with Oakhaven open beside it in the tab strip. The Lorekeeper’s current conversation is *The ruins of Oakhaven*.
2. Search **Annals** for `Ashen Order`. Open the result and scroll down to *The Trial of Silence*. Switch to **Agents**. The passage should stay in place.
3. Under Lorekeeper, choose **Show 8 chats**. Open the sixth chat, *The Trial of Silence*, twice. Check for a single tab, the older-context warning and the latest message. Scroll up to read the earlier exchanges. The ruins conversation should still be marked **Current**.
4. Compare the original, proposed rule and reasoning. Choose **Accept**. A novice may now flinch and still must face forward. Check for **Unsaved** on the tab. Type a sentence at the end of the change and choose **Save**. Close the record tab and reopen it. Check the wording and confirm that the marker is gone. Try saving a draft such as Elin of the North Watch too.
5. Reset and repeat steps 1–3. Choose **Reject**. Check that the original still forbids both flinching and turning.
6. Begin a reply. Drag the divider, hide and restore navigation, then narrow and widen the window. Check the reply and the passage. Send the reply. The Trial should become current. Close and reopen the conversation from history to find the reply. Start a new chat with another agent and check that it opens empty.
7. Reset again. Check the initial tabs, current conversation and history order, and recover the pending suggestion once more.

Outside text fields, press **?** for shortcuts or **/** to search. Use **Enter** to open the first match and **Alt+A** to browse agents. **Ctrl+E** focuses the record and **Ctrl+S** saves it. **Tab** and **Shift+Tab** move between controls. On the divider, use **←** and **→** to resize. **Alt+R** focuses the reply. **Ctrl+B** toggles navigation while keeping focus in the reply, and **Ctrl+Enter** sends it.

## Maintain the live preview

[editor.js](editor.js) uses CodeMirror and the Lezer Markdown parser. The preview covers headings with `#`, emphasis, bold, strikethrough, inline code, links, bullets and quotes. Only links to local sample records open in the workspace. Other syntax remains available as source. This is a prototype choice for the exercise.

The [offline bundle](editor.bundle.js) and [license notices](editor-licenses.txt) ship with the sample. After changing the editor source or dependencies, run `npm ci` and `npm run build` in this directory to regenerate both.

## Repeat the browser checks

[walkthrough.cjs](walkthrough.cjs) uses Node.js and Playwright for verification. From this directory, with `playwright` available to Node, run `node walkthrough.cjs --edge` for a locally installed Microsoft Edge or `node walkthrough.cjs` for Playwright Chromium. Add `--screenshots` to capture the starting, editing and pending states in the system temporary directory.

The test loads the local page offline at 1366 × 768 and 1600 × 900. It exercises both outcomes, manual and draft edits, reset, chat recovery, resizing, focus, keyboard navigation and a conflict where the original sentence has changed. It also checks that conversations older than the first ten remain reachable.

## Reuse the exercise

[asterfall.js](asterfall.js) supplies the fictional records, dialogue and correction. [workspace.js](workspace.js) owns the record and conversation state. [desk.js](desk.js) connects it to the [page](index.html) and manages focus, navigation and reading positions. [desk.css](desk.css) provides the baseline appearance. Keep the sample and decision behavior shared when trying other layouts.
