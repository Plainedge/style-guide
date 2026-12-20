# Controls and keyboard focus

## When to use it

Use these patterns for toolbars, forms, search fields and action groups. See [Controls](../art-direction/survey-table/index.html#components/controls) for working fields and side-by-side state samples.

## Decision

Give the user a clear action for the current task. Keep alternatives nearby at lower emphasis. Use the [color roles](color.md), [type scale](typography.md) and [corner treatments](surfaces.md) consistently so the same command remains recognizable across screens.

### Buttons

| Choice | Appearance and behavior |
| --- | --- |
| Primary | Gold fill, on-gold label and icon, weight 600. Use the primary hover fill on hover. Examples include Save, Send and Accept |
| Alternative | Transparent surface, ink label and 1px trim outline. Examples include Cancel and Reject |
| Quiet tool | Plain label or named icon, quiet hover wash. Use for New, fold, close or settings |
| Disabled | Suppress activation and hover emphasis. Ordinary disabled buttons use .54 opacity. Primary buttons lose the gold fill and keep a full-opacity muted label |

Default padding is .4rem vertically and .6rem horizontally. Center the contents with a .42rem gap between glyph and label. Keep action labels explicit about the result. Repeatable controls can stay in place while disabled.

### Fields

- Put a visible label .5rem above the field. Give text inputs and selects a base fill, edge border, ink text and .55rem × .7rem padding. Leave 1.5rem between paired fields. Stack them as space tightens.
- Use a .95rem checkbox with gold accent, .38rem to the label and a clickable label. Show a meaningful state such as Draft or Canon where it helps interpret the choice.
- Give search an inset magnifier, flexible input and optional key hint. Use .48rem × .6rem padding and .4rem gaps. Keep a programmatic name when the visible prompt disappears.
- Mark invalid fields with the error border and an associated explanation. Disable an action that cannot succeed. Keep entered text available for correction. See [feedback](feedback.md).

### Focus

Use a 2px focus outline inset 2px on a keyboard target. Use the dark focus color on a gold action. Enclose the whole search field with a gold border and 2px gold outline inset 1px. The composer uses a gold boundary and the editor a gold caret with a leading focus mark. Keep focus independent of the [active selection](navigation.md).

Use ordinary keyboard activation for buttons and fields. Give shortcuts a visible path through the UI. Suppress single-character shortcuts during text entry and composition. When a control disappears, put focus on the result or the control that restores it.

## Example

Create a record with a title, category and draft checkbox. **New** focuses the title. An empty title explains why Save is disabled. Enter a name, choose a category and save. **Cancel** restores the last saved values. Saving leaves the draft choice intact.

## How to check it

Try the example with a pointer and then with Tab, Shift+Tab, Enter and Space. Identify focus on both dark and gold backgrounds. Check empty, invalid, changed, saved and cancelled states. Confirm that typing a question mark or slash into a field enters that character.
