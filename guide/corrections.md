# Review a suggested edit in context

## When to use it

Use an **inline diff** when the decision depends on particular words or lines. Use the **compact review strip** when someone must keep an editor and a conversation visible while comparing a short proposal. The [Corrections showcase](../art-direction/survey-table/index.html#components/corrections) demonstrates the inline view. The [desk](../art-direction/survey-table/index.html) retains the strip.

## Decision

Identify the target and show the original, proposal and reason together. Keep a suggestion pending until the user decides. Separate that choice from [saving](editing.md). A reviewer should be able to explain even a one-word change before applying it.

### Inline diff

1. Name the document and section above the passage. Keep the save state visible at the trailing edge. Include enough unchanged text on either side to establish meaning.
2. At the affected position, stack the removed line (−) above the inserted line (+). Show the source line number, a 3px leading rule and the [change colors](color.md). Give assistive technology the words Remove and Insert. Keep gutter marks out of copied text.
3. Highlight only the changed spans within each line. Strike removed spans with a 1px line at 65% of the removal accent's opacity. Underline insertions with the insertion accent, offset .16em. Keep unchanged words aligned in the comparison even when punctuation moves. The [sample](../art-direction/survey-table/components.js) gives longer shared words extra weight.
4. Set prose in the [reading face](typography.md) at 1.11rem / 1.55. Use fixed-width .8rem numbers and 1rem signs. The number and sign columns are 3rem and 2rem, shrinking to 2.1rem and 1.4rem at 48rem viewport width. Wrap long text inside its column.
5. Put the author and rationale beneath the passage. The rationale uses supporting italic .94rem / 1.5. Keep **Hide changes** at the leading edge and outlined **Reject** beside primary **Accept** at the trailing edge. Hiding the diff shows the current text, a pending count and **Show changes**.

### Compact review strip

Attach the strip across the foot of both panes. Link its heading to the source passage and keep a return action at the originating message. Use original, suggestion and reason columns in proportions 1 / 1 / 1.15 with 1.3rem gaps. The two readings use 1rem / 1.32 serif, short gold labels use .7rem with .16em tracking, and the reason uses .9rem / 1.36 supporting italic.

Keep the changed sentence visible when opening the strip. **Fold** returns focus to the message action. Reopening focuses the source link. The desk caps the strip at 36% of the visible window height, allows internal scrolling and uses a 10rem cap at heights up to 39rem. See [layout](layout.md) for narrow windows.

### Decisions and conflicts

| State or action | Required result |
| --- | --- |
| Pending | Preview without modifying the record. Keep both decisions available when the target is valid |
| Accept | Recheck that the original still identifies the intended passage unambiguously. Apply only the proposed change, show Accepted, mark the result unsaved and return focus to the passage |
| Reject | Preserve the current text, including intervening edits, and its save state. Show Rejected |
| Original changed, moved out of context or appears twice | Preserve the local version, explain the conflict and disable Accept. Keep Reject available |
| Resolved | Remove the pending actions and make the outcome readable without color. Restoring the sample is a demonstration control |

## Example

In the Trial of Silence, “must not flinch or turn” becomes “may flinch, but they must not turn.” Keep *flinch* and *turn* readable as shared anchors. The changed permission should be clear even when the viewer cannot distinguish red from green.

## How to check it

Hide and restore the changes. Accept by keyboard and verify that flinching is allowed, turning remains forbidden and saving is still pending. Restore the example and reject. Check the original wording. Simulate a conflict, verify Accept is unavailable and reject again. The local edit must survive. Test at enlarged text sizes and check access to both actions.
