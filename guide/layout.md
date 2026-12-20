# Space for the work

## When to use it

Use this layout for desktop and laptop workspaces where someone edits or inspects an object while consulting another pane. Use the spacing relationships on simpler screens. A single form can occupy the reading surface on its own.

## Decision

Align related tools in compact horizontal bands. Spend the recovered space on readable lines and a persistent view of the object. Let navigation yield space before separating the work from its explanation.

### Spacing and density

The [desk](../art-direction/survey-table/index.html) uses the [root text size](typography.md) for spacing and border-box sizing. Paired measurements below give vertical then horizontal padding.

| Region | Reference measurement | Purpose |
| --- | --- | --- |
| Header | .46rem × .85rem, .3rem gap | Keep identity, illustration and tools on one band when space permits |
| Navigation and tab strips | 2.55rem high | Align the top of every working pane |
| Tool row | Minimum 2.65rem, .2rem × .9rem, .4rem gap | Let actions wrap while keeping them next to their subject |
| Index and history rows | .42rem × .5rem, .42rem leading inset for the tree | Keep a long list scannable |
| Document | .45rem above text, 7% on either side, 1rem below, 4rem end space in the scroller | Align metadata and text. Let the last line scroll clear of controls |
| Related examples | .85rem gap | Keep actions together |
| Separate groups | 2rem above the heading and 1rem below | Distinguish an example from its neighbors |

See [controls](controls.md) and [conversation](conversation.md) for local spacing. Preserve relative density if the target platform uses different units.

### Resizing

- Keep the index, content and supporting pane independently scrollable. The desk fills the visible window. The index width is `clamp(16rem, 18vw, 19rem)`, with a 1.75rem toggle at its edge.
- Give the divider a .65rem interaction area and a centered 2px × 2.7rem grip. Support dragging, visible focus and left/right arrows. Expose the separator's orientation, current size and bounds. The desk moves 24 CSS pixels per keypress.
- The desk starts its supporting pane at 44.5% of the width left after navigation and divider. For available width W, constrain it between `min(.45 × W, 340px)` and `W − min(.50 × W, 385px)`. Retain the user's preferred proportion as space changes.
- At 66rem viewport width or less the index becomes a drawer. Keep its toggle reachable, close it when work regains focus and respect a deliberate collapse on widening. Reduce header padding to .25rem and transcript padding to .5rem.
- At 49rem or less the desk tightens tool rows to .35rem side padding and stacks the compact review. Its 38rem minimum width and 29rem minimum height on short screens can require scrolling. These are prototype limits. Determine the usable minimum for each project from its content.

Maintain the visible passage across reflow using a content anchor and position within it. Preserve drafts, selection and focus. When a focused panel closes, move focus to a visible control that can restore it.

## Example

Put a region map in the main pane with a collapsible inspector beside it. When the index opens over the map, retain the selected region. Restoring the inspector should reveal the same region's details. The [Navigation example](../art-direction/survey-table/index.html#components/navigation) shows a divider sizing the left pane instead.

## How to check it

Start at 1600 × 900 and 1366 × 768. These are comparison points. Enter a draft, resize by pointer and keyboard, collapse navigation, narrow and widen the window, and restore the panel. Check the passage, draft, focus and access to actions. Increase text size and record where scrolling becomes necessary. At 1366 × 768 with 150% text the reference's compact correction needs internal scrolling.
