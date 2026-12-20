# Navigation and selection

## When to use it

Use an index when people need to find an object in a collection. Use tabs when they need to return to several open objects. A short, single-purpose tool may need only one of these patterns.

## Decision

Keep the active location visible at each level. A person should be able to follow the selection from the section through the index to the open object. The position of the [gold mark](color.md) distinguishes the levels.

| Level | Selection | Behavior |
| --- | --- | --- |
| Section | Gold label, inset 2px bottom rule | Switch the index without replacing the open work |
| Item | Tone fill, ink label, inset 2px leading rule | Open the selected object or return to its existing tab |
| Open tab | Paper fill, gold label and icon, inset 2px top rule | Bring the selected tab into view and expose its active state programmatically |

### Index

Place [search](controls.md) under the section row. Filter by title across groups, show counts for the filtered items and omit empty groups. Enter opens the first match. Show an explicit [empty state](feedback.md) when nothing matches. Clearing the query restores the collection.

Use an expandable heading with a directional chevron and trailing count. Let item names wrap, keep short metadata on the trailing edge and make the whole row selectable. A panel toggle stays at the index boundary and exposes its expanded state. See [layout](layout.md) for the drawer and divider.

### Tabs

Keep tab labels on one line. The reference limits each tab to 84% of its strip, uses an ellipsis with the full title available and scrolls the strip horizontally. Reserve space for the [unsaved marker](editing.md) and a separate close button named for the object. Closing a tab removes a view. Keep the underlying object or history available and retain unsaved work.

After closing the active tab, select a neighbor and move focus to it. Where an empty pane is valid, offer a way to reopen an item. Where the pane always needs a document, disable closing its last tab.

## Example

In [Navigation](../art-direction/survey-table/index.html#components/navigation), search for “Whispers”, open the match, switch sections and return. In the [desk](../art-direction/survey-table/index.html), open a record and switch the index to Agents. The record should remain at the same passage while the index displays histories.

## How to check it

Open the same result twice and count its tabs. Try a title longer than the pane, a query with no matches and a collapsed group. Follow the whole path by keyboard. Move focus off a selected row and check that you can still identify both the selection and the keyboard target.
