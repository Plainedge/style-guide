# Trial of Silence

Try the [approved Discovery walkthrough](../../discovery/discovery-brief.md#trial-of-silence) at three different desks. Each uses the same [resettable workspace](https://github.com/Plainedge/style-guide/issues/13). These are the original alternatives. See the [comparison and decision](comparison/README.md) or go directly to the [approved Survey Table Minimalist reference](../survey-table/README.md).

## Run and reset

Open [index.html](index.html) in a desktop browser. No server, installation, network connection or account is required. The records are local samples and the replies are scripted.

Choose a desk at the top of the window. **Minimalist** or **Alt+M** puts away the illustrated objects and gives more space to the text. Open **Desk options** beside Minimalist for **Reduce motion** and keyboard shortcuts. The system preference for reduced motion also suppresses animation. The curved arrow resets the sample and keeps these choices.

The owner clarified the [Discovery brief](../../discovery/discovery-brief.md#the-desk-and-the-work) after trying the first prototypes. Roughly a tenth of each edge is a guide to how much clutter to try. Objects can cross that area in either direction. In these experiments the writing belongs to the illustrated surfaces. When comparing them, check whether a writer can recognize and use the tools without first locating a separate application window.

Try narrowing the window. The objects move closer together, then navigation becomes a drawer. Press **Ctrl+B** to bring it back. On the Survey Table, the button on the sidebar’s right edge moves to the left edge of the workspace when the sidebar closes. On the other desks, click **Asterfall** itself. Both work panes stay together. In a very small window or at high zoom you may need to scroll to reach the second pane or the end of a correction.

## Three desks to try

The test for each desk is whether the writer can tell where to look for a correction after scrolling back through the conversation. Try this with the scenery hidden, too.

### [Courier’s Folio](index.html#folio)

The postmasters of Oakhaven bound incoming letters into batches and stamped each packet in red wax. Open the stitched index on the left and write directly on the clipped sheet. Drag the **quill** to make room for the letters. Press the **wax seal** beside Send to dispatch a reply. The Lorekeeper’s correction travels with the message that delivered it. Follow the underlined title on the slip to put the cursor at the disputed line.

This arrangement gives the record the full height of the desk. To reread an earlier exchange, the writer has to leave the correction. Mason could keep the slip in the message stream, with one history above it and the reply box below.

### [Midnight Register](index.html#register)

The night scribes stitched the Annals into a book of blue vellum. Read the record and correspondence on facing pages. Drag the **ribbon** to move the binding. Filter the loose index on the right with **Characters**, **Factions** or **Places**. **All** restores the index. Typing a new search looks across every section.

The Lorekeeper’s footnote stays beneath the record as the conversation scrolls. **Fold** returns that space to the text. Follow **Footnote** in the transcript to reopen it. Check the linked title before applying a note while reading another record. For Mason, the single panel could keep its history and reply field while the footnote occupies the foot of the file editor.

### [Survey Table](index.html#survey)

Search the left index by name. Write on the chart on the left and read the Lorekeeper’s parchment slips on the right. Drag the divider between the two panes to adjust their widths. Press **Enter** or click the **wax seal** to send a reply. **Shift+Enter** adds a line. The reply grows to half the conversation pane, then scrolls.

The surveyors lay the two readings and the reasoning across the bottom of both panes. This costs some height in each pane. **Fold** puts the strip away and **Compare readings** in the message brings it back. With Mason, one collapsible panel could hold history, messages and reply, with the strip spanning that panel and the file while the panel is open.

In all three versions Mason would have one **New chat** action and no agent picker or conversation tabs. The [conversation guideline](../../guide/conversation.md) describes the shared behavior.

## Edit and reset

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

The test loads all three desks offline at 1366 × 768 and 1600 × 900. It exercises both outcomes in both views, a keyboard review with motion disabled, manual and draft edits, reset, chat recovery, resizing, focus and a conflict where the original sentence has changed. It also checks that conversations older than the first ten remain reachable and switches desks with a draft at 125% text size.

## Reuse the exercise

[asterfall.js](asterfall.js) supplies the fictional records, dialogue and correction. [workspace.js](workspace.js) owns the record and conversation state. [desk.js](desk.js) connects it to the [page](index.html) and manages focus, navigation, reading positions and placement of the correction. [desk.css](desk.css) provides the baseline appearance. [directions.css](directions.css) lays out the desks. [objects.css](objects.css) attaches the [artwork](art/README.md) to the live controls and writing surfaces.

Opening a tab highlights it for 180 ms. A new correction rises a quarter of a rem over 180 ms. Both effects start with the content already available. Minimalist view and reduced motion each make the changes immediate. These effects are experimental in the browser. Desktop parity and graphics costs still need comparison.
