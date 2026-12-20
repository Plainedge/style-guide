# Typography for reading and scanning

## When to use it

Use this hierarchy wherever sustained reading, navigation and controls share the screen. Apply roles according to what a person is doing. A configuration value may be code even if the explanation around it is prose.

## Decision

Give the work a book face and the tools a compact sans serif. A writer can then move between a sentence, a heading and a command without losing the line. Use capitals and wider tracking sparingly for short landmarks.

### Families

| Role | Reference stack | Use |
| --- | --- | --- |
| Reading | Cambria, Georgia, serif | Documents, names, titles, compared prose |
| Interface | Bahnschrift, Segoe UI, sans-serif | Controls, index, transcript, section labels |
| Supporting | Segoe UI, sans-serif | Hints, key labels, captions, explanations |
| Fixed width | Consolas, monospace | Source fragments, diff numbers and signs |

Use the user's default text size as the root. The reference uses `100%` with a 1.45 line height. A rem is one root text size. Tracking in em scales with the text it accompanies. If a face is unavailable, check the fallback's width, weight, line breaks and glyph coverage on the target platform.

### Hierarchy

Sizes are in rem with unitless line heights unless marked otherwise. Use regular weight unless specified.

| Role | Family and size | Treatment |
| --- | --- | --- |
| Document or showcase title | Reading, `clamp(1.95rem, 2.6vw, 2.9rem)` / 1.15 | Ink, small caps, .04em tracking |
| Product name | Reading, 1.55 | Gold, small caps, .055em tracking |
| Dialog title | Reading, 1.36 / 1.35 | Gold |
| Document section | Interface, 1.12 | Section heading color, .05em tracking |
| Lower document heading | Reading, 1.17 / 1.35 | Gold |
| Record body | Reading, 1.11 / 1.65 | Ink, normal case |
| Person or agent name | Reading, 1.15 | Gold |
| Message or reply | Interface, .95 / 1.52 for messages | Preserve line breaks |
| Control and list text | Interface, .875 / 1.45 | Primary actions use weight 600 |
| Group, sender or short metadata label | Interface, .8 | Uppercase, .14em tracking |
| Badge | Interface, .78 | Normal case |
| Hint, key or caption | Supporting, .77 / 1.45 | Muted |
| Inline code | Fixed width, .92em | Use the inline code surface |

Use the [palette](color.md) for text roles. [Corrections](corrections.md) specifies the tighter comparison settings. Preserve semantic heading levels even when two levels look alike.

## Example

In a field notebook, set the entry title in reading small caps, a subsection such as “Observations” in the section face and the account itself in reading text. Use a tracked label for the entry category, a compact label for **Save** and supporting text for the last edit time. Compare [Typography](../art-direction/survey-table/index.html#components/type).

## How to check it

Read a paragraph, find the next section and return from a tool to the same line. Try a long title, a linked phrase, bold and italic text, and a literal value. Increase text size to 125% and 150%. Check that headings wrap, controls remain reachable and marks such as a minus sign or an apostrophe remain distinct.
