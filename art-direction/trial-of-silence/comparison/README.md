# Trial of Silence comparison and handoff

The owner visually reviewed the desks and chose **Survey Table Minimalist** as the shared baseline. The [standalone desk](../../survey-table/README.md) preserves the selected appearance and adds a component showcase. The owner then reviewed the inline correction and simultaneous animation previews and requested the [shared guidelines](../../../guide/README.md).

## The same pending decision

The writer has opened the sixth Lorekeeper conversation while the ruins conversation remains current. The new wording permits a flinch and still forbids turning. These captures show that decision at 1366 × 768. Open an image for the full-size view. The pointer and keyboard paths can leave the document at different scroll positions.

| Courier’s Folio | Midnight Register | Survey Table |
| --- | --- | --- |
| ![Illustrated folio with a correction in the conversation](folio-review.png) | ![Illustrated register with a correction under the record](register-review.png) | ![Illustrated survey chart with a strip spanning both panes](survey-review.png) |
| ![Minimalist folio](folio-minimal.png) | ![Minimalist register](register-minimal.png) | ![Selected minimalist survey table](survey-minimal.png) |

| Desk | How the writer finds the correction | Tradeoff |
| --- | --- | --- |
| [Courier’s Folio](../index.html#folio) | A slip travels with the message | Preserves the editor's height. Earlier messages can scroll the decision away |
| [Midnight Register](../index.html#register) | A footnote stays under the record | Keeps the conversation tall. The footnote shares the narrower document column |
| [Survey Table](../index.html#survey) | A foldable strip spans the editor and chat | Costs height in both panes. The full width helps the readings and rationale fit together |

The selected desk keeps the route, small landmarks, serif reading surface and gold marks visible while returning the illustrated margins to the work. The other desks remain runnable experiments. Keep the archive's people, geography and scripted replies local to the sample. See [corrections](../../../guide/corrections.md) for the distinction between checking a short suggestion beside chat and examining an inline diff.

## Browser evidence

Both [the comparison walkthrough](../walkthrough.cjs) and [the standalone checks](../../survey-table/walkthrough.cjs) passed offline in headless Microsoft Edge 159 on Windows at 1366 × 768 and 1600 × 900. The comparison ran all three desks in both views. It exercises both outcomes, resizing, focus and draft recovery, with a keyboard-only review in minimalist mode. The fit assertion waits for the opening animation to settle. See the [run instructions](../README.md#repeat-the-browser-checks) for the screenshot option.

For the separate text-size check, open the Order and the older conversation, follow the correction's passage link and set the root font size to 100%, 125% and 150% in sequence at 1366 × 768. Compare the settled review bounds with the containing transcript or note. The table gives the **review height in CSS pixels**, rounded, and indicates where part of it fell outside the visible pane.

| Desk | View | 100% | 125% | 150% |
| --- | --- | ---: | ---: | ---: |
| Folio | Illustrated | 341 | 528, scroll | 755, scroll |
| Folio | Minimalist | 322 | 402, scroll | 605, scroll |
| Register | Illustrated | 259 | 373, scroll | 626, scroll |
| Register | Minimalist | 227 | 309, scroll | 460, scroll |
| Survey Table | Illustrated | 190 | 262 | 377, scroll |
| Survey Table | Minimalist | 177 | 247 | 327, scroll |

Only Survey Table kept the entire review visible at 125% in both views in this check. At 150% its minimalist review needed 327px in a 276px pane. Root text scaling and operating system display scaling are separate tests.

## What remains to verify

- [Comparison evidence](https://github.com/Plainedge/style-guide/issues/15) still lacks a complete separate mouse-only and keyboard-only matrix, timed first-use observations, mistaken clicks and measured contrast across textured regions. The owner chose the direction by visual review. Automated timings would not describe that experience.
- The minimum comfortable window across display scales, integrated-graphics frame times, stalls, memory use and native desktop motion parity remain unverified. Treat the [motion examples](../../../guide/motion.md) as browser evidence.
- In [representative interfaces](https://github.com/Plainedge/style-guide/issues/5), check whether Atlas can retain a selected region while an inspector or chat opens, and whether an illustrated Chronicle keeps the same passage in view when panels change. Also check scanning, primary actions and feedback in dense settings and filtered tables.
