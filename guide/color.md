# Color by purpose

## When to use it

Use these roles for the dark appearance of a Plainedge interface. Map them to the consuming project's theme so a change to one role reaches every place that uses it. The [desk](../art-direction/survey-table/desk.css) names the core roles. The [showcase](../art-direction/survey-table/components.css) supplies additional states.

## Decision

Build depth with small changes in dark teal. Reserve large differences in brightness for text, the next action and the user's position. A reader should find the passage first, then see what they can do with it.

### Core palette

| Role | Value | Where it belongs |
| --- | --- | --- |
| `--base` | `#101718` | Chrome, index, inactive tab strip, field interiors |
| `--paper` | `#192122` | Reading surface, active document tab, modal |
| `--wash` | `#151d1f` | Supporting pane, transcript, diff context |
| `--tone` | `#233234` | Selected row, user message, compact badge |
| `--edge` | `#354647` | Quiet divisions and field borders |
| `--ink` | `#e6e9e3` | Prose, control labels, selected text labels |
| `--muted` | `#a7b9b7` | Supporting text, inactive tabs, hints, surrounding diff lines |
| `--gold` | `#ffcf82` | Primary action fill, selection marks, links, caret, short identifying labels |
| `--trim` | 55% gold and 45% base in sRGB, about `#937c52` | Outlined actions, grip and highlighted boundaries |

### Interaction and content colors

| Role | Values | Example |
| --- | --- | --- |
| On gold | `#221d15` | Text and icon on an enabled primary action |
| Primary hover | `#ffe2ae` | Fill on Save or Accept |
| Quiet hover | `#ffffff0e` over the surface, white text | Plain button under the pointer |
| Focus | `#f9d18b` on dark, base on gold | Keyboard outline |
| Section heading | `#a1c9c3` | A subsection inside prose |
| Quotation | `#e0cdab` with `#b9a47c` rule | A cited passage |
| Inline code | `#10181a` with inherited text | A literal value within a sentence |
| Warning | `#eed099` on `#2b2821` | Earlier context or a stale suggestion |
| Error | `#f2b29e` text, `#e99c88` field border | Title required |

For [inline corrections](corrections.md), keep ink legible across both levels of highlighting. These are change roles. A deletion can be the right edit.

| Change | Row | Changed words | Sign and leading rule |
| --- | --- | --- | --- |
| Removal | `#362527` | `#673c38` | `#ffb7a8` |
| Insertion | `#18352e` | `#235744` | `#9be3c2` |

## Example

On a settings page, put categories on base and the open form on paper. Mark the selected category with tone and a gold leading edge. Put ink on the labels and muted text on the hints. Fill **Save** with gold when there is an applicable change. Give **Cancel** a trim outline.

## How to check it

- Compare a typical screen with [Controls](../art-direction/survey-table/index.html#components/controls). Find the selected item and enabled action without hovering.
- Check foregrounds against their actual backgrounds, including highlighted words, focus outlines and hover states. Check selection, warnings and changes again in grayscale. Labels, symbols or position must still explain the state.
- Check a screen with several panels. If every surface has a bright outline, return ordinary boundaries to edge. See [surfaces](surfaces.md) and [control states](controls.md).
