# Feedback and overlays

## When to use it

Use these patterns when the interface must communicate a state, explain a blocked action, expose a secondary choice or ask for confirmation. Compare [Feedback & overlays](../art-direction/survey-table/index.html#components/feedback).

## Decision

Place feedback where the user made the choice or needs to act. Give a short textual result. Use the least disruptive layer that keeps the next step clear.

| Situation | Presentation | Behavior |
| --- | --- | --- |
| Persistent state | Compact badge with .12rem × .48rem padding, or a short label beside the object | Name the state, such as Current or Viewing. Keep publication and [save state](editing.md) separate |
| Empty result | Plain explanation in the affected region | Keep the filter available or offer a way to open or create an item |
| Waiting | Short status such as “Responding…” with optional [motion](motion.md) | Keep input responsive. Replace pending feedback as soon as the result is available |
| Success | Inline status at the action or object | Announce the result without requiring dismissal |
| Warning | [Warning colors](color.md), .82rem text and .4rem × .9rem padding | Explain the risk before the affected content. Identify the blocked action if any |
| Validation error | Error-colored border and nearby message, .6rem below the field | Name the problem, associate it with the field and say how to correct it. Preserve the user's input |

### Choosing a layer

- **Tooltip** for a short explanation of a named control. Show it on hover and keyboard focus. Escape dismisses it. Keep necessary instructions visible elsewhere.
- **Popover** for attached choices such as Reduce motion. Anchor it near the trigger, with .35rem separation in the reference. Keep it within reach at the viewport edge. Support Escape and outside dismissal.
- **Dialog** for a decision that interrupts the task or a focused reference such as keyboard help. Give it a title and an explicit exit. Before a reset, name what would be lost and focus Cancel. While open, keep interaction inside the dialog.
- **Full reference view** for a large collection such as the [showcase](../art-direction/survey-table/index.html#components). Preserve the underlying work, make it inactive and restore the previous focus and reading position on return.

Use [surface and elevation treatments](surfaces.md) to express these relationships. Closing the top layer should return focus to its trigger or a logical successor. Escape should dismiss only the current layer. Avoid using color, motion or a transient message as the sole indication of an important state.

## Example

In the showcase, focus the plus icon to see its tooltip. Add an example record, open **Reset example** and cancel. The count stays unchanged. Confirm on the second attempt. The count returns to one while the desk's records stay intact.

## How to check it

Use pointer and keyboard to open and close each layer. Check the focus return, including Escape from a dialog over the showcase. Trigger an invalid field and a pending reply with reduced motion. Verify that the explanation and final result are available without a moving cue.
