# Reading, editing and saving

## When to use it

Use this pattern when a person reads and revises a document in place. Apply the save and identity rules to other editors. Use the Markdown behavior only where the source format supports it.

## Decision

Keep the user in one reading surface. Place category and publication state above the text, aligned with its leading edge. Put Save at the opposite end of the same row. The title belongs to the document. Keep [tool spacing](layout.md) compact and give the text the [reading hierarchy](typography.md).

### Live text

Show the formatted result at rest. Reveal the source delimiters of the heading, list marker, link or emphasis being edited as the caret enters it. Keep unrelated spans formatted. Preserve the source for copying, saving and undo. Unsupported syntax stays editable.

Underlined gold links open the referenced object in preview. When editing the link, allow ordinary clicks to position the caret. In the [reference editor](../art-direction/survey-table/editor.js), Ctrl+click or Ctrl+Enter follows the link from source. Use stable destinations so renaming a target preserves existing link text. If the first heading supplies the title, update the [tab and index](navigation.md) together, with an untitled fallback.

### State and recovery

| Event | Visible result | Data to preserve |
| --- | --- | --- |
| Text differs from its saved version | Gold dot on its tab, accessible Unsaved status and enabled Save | Current text and the last saved version |
| Undo returns to the saved version | Clear the marker and disable Save | Undo history and document identity |
| Save succeeds | Announce Saved, clear the marker and disable Save | Content and independent status such as Draft |
| Switch documents or close and reopen a view | Restore the document and its actual save state | Unsaved edits and the user's place in the session |
| Apply a suggestion | Show the affected passage and the resulting save state | Other edits and an explicit save step. See [corrections](corrections.md) |

A draft can be saved while remaining a draft. When the application writes to storage, show Saved only after the write succeeds. The standalone sample keeps its saved version in memory until reset or reload.

## Example

In [Typography](../art-direction/survey-table/index.html#components/type), edit the bold phrase, then follow the link to the second entry. In the [desk](../art-direction/survey-table/index.html), rename a draft, make a second edit and undo it. The earlier name change still needs saving.

## How to check it

Edit one phrase and watch the surrounding lines. Check undo, rename, tab switching and link destinations. Close and reopen an unsaved document, save it and reopen it again. Verify the wording and publication state each time. Resize while reading and check that the original passage is still visible.
