# References and constraints for creative workspaces

Working research for [issue #11](https://github.com/Plainedge/style-guide/issues/11) · [Discovery](https://github.com/Plainedge/style-guide/issues/2) · 16 December 2026

[Project brief](https://github.com/Plainedge/style-guide/issues/1) · [Confirmed workflows from #10](https://github.com/Plainedge/style-guide/issues/10#issuecomment-7787428610) · [Local workflow notes](priority-workflows.md)

## What the owner wants

**Start as if the creator is handling an object that exists in the fantasy world. Push that idea deliberately far, then pare it back until the work feels usable.** The owner confirmed this direction during the research discussion. It describes how to begin exploring designs. The particular object, world, palette, typefaces and level of detail are still open.

The distinction matters during interaction. A painted border gives a file editor a fantasy appearance. A working manuscript might let the creator find a section by its projecting index tab, read an agent's suggestion in the margin beside the relevant line and see the correction enter the text when accepted. The object explains where things are and what changes when the creator acts. This manuscript is one possible experiment.

Carry these priorities into the next phase, even if the receiving agent has no access to either application.

1. **Inspect and edit files.** Keep the work front and center. In the desktop application `_world`, a worldbuilder edits generation files. In the web application Archivum, a writer inspects and revises worldbuilding records.
2. **Collaborate with an agent.** Keep the file and the conversation available together. Mason helps with generation rules. An Archivum agent helps the writer with the open record.
3. **Support a specialized workspace.** A creator can move a globe while asking Atlas about a region's history. The globe takes the editor's place as the main object of attention.
4. **Read illustrated long-form content.** A writer can hide supporting panels and read a chapter without losing their place.

The long-term goal is a complete toolkit that an agent can use with minimal custom styling. Basic controls such as buttons, tabs and dropdowns matter from the first comparison. Keep two decisions from Discovery intact.

- **DEC-001.** Start with dark mode, a strong fantasy identity and recurring parchment.
- **DEC-002.** Keep the toolkit independent of any one application. It can provide navigation, editor controls, chat, panel behavior and places for artwork. Each project owns its distinctive content, agent behavior and specialized tools such as globe rendering.

## What the research suggests

The references support trying a richly illustrated, compact workspace. They do not establish that this combination will be usable. The following are design hypotheses for the next agent to test.

### Let the material and the interaction tell the same story

The Black Hours shows how parchment can belong in a dark setting. Dark vellum can carry the main document, leaving lighter aged paper for an inserted note. A leather binding, illuminated capitals or engraved fittings could help distinguish the document, its sections and its controls. Try an extravagant version in which opening, marking and putting away the object all make sense together.

The Catherine of Cleves example suggests a second use for ornament. A border can refer to what the creator is doing or reading. That gives an application room for its own identity while the meaning and placement of shared controls stay consistent.

| Illustrative treatment | What the user does | What to preserve across projects |
| --- | --- | --- |
| Mason's drafting tools and engraved measuring marks | Compare a proposed change with the current value as if checking a drawing against a ruler. | Show the exact change, its reason and clearly labeled Accept and Reject actions. |
| Atlas's brass instrument and celestial markings | Turn the globe and consult a note about the selected region. | Keep the selected subject clear and the conversation accessible while the central view moves. |
| Archivum's bound volume, index tabs and marginal ink | Find a record, follow an annotation and return to the same passage. | Preserve search, selection and reading position when panels close or reopen. |

These examples are optional. A seal, tab or dial that looks operable should have an understandable action and visible state. Keep a familiar label and keyboard path available during the experiment. If users have to decipher the metaphor to save their work, simplify that interaction first.

### Make density and collapsibility independent

VS Code shows how to reclaim space by hiding a panel. Spectrum and Carbon suggest how to use space efficiently while it is visible. A compact toolbar should stay compact after both sidebars close. Give the newly available space to the work.

Treat an icon's visible size, its clickable area, the gap between related controls and the gap between groups as separate choices. For example, keep navigation arrows close together, give each a generous target and separate them from review actions. When space runs out, try collapsing the file tree first. The creator still needs the proposed edit and its explanation together. Leave an obvious way to reopen the tree.

### Find out which details carry the identity

Pentiment offers a way to test lettering independently of the rest of the art. Keep the elaborate composition and switch only the text used for filenames, changed values and long replies to a plain, legible face. If the object still feels convincing and the creator can now spot a one-character change, the surrounding materials and illustrations are doing useful work. Repeat this approach with texture, border brightness and motion before simplifying the whole design.

## Reference evidence and possible failure modes (REQ-003)

| Reference | Technique worth trying | Where it could fail |
| --- | --- | --- |
| [VS Code · Custom layout](https://code.visualstudio.com/docs/configure/custom-layout) | Explorer and chat can sit on opposite sides of the editor. Separate toggles and keyboard commands let the creator reclaim space without changing the file. | Two persistent sidebars can squeeze the changed line out of view. Test a long filename and a multi-line edit with both open. |
| [Adobe Spectrum · Component spacing](https://spectrum.adobe.com/foundations/layout-and-structure/spacing/component-spacing) | Adjust the gap between related controls separately from button size. Try compact toolbar groups with larger gaps between unrelated actions. | Crowding Accept and Reject together makes a mistaken click more costly. Check their hit areas and labels, including on touch. |
| [IBM Carbon · Data tables](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines) | Pair short rows with a matching header and small toolbar. Useful for scanning a list of settings beside a preview. | Carrying the same tight rhythm into a long agent reply or a chapter makes paragraphs harder to follow. Test those separately. |
| [The Morgan Library · The Black Hours](https://www.themorgan.org/collection/Black-Hours) | Dark vellum, silver and gold writing, and illuminated borders offer a precedent for parchment within a dark interface. Try a lavish frame on the active document. | Repeating equally bright borders on every panel could make the active one hard to find. Check focus and change markers against the ornament. |
| [The Hours of Catherine of Cleves · pp. 244–245](https://www.themorgan.org/collection/hours-of-catherine-of-cleves/315) | A crab and mussels sharing a border echo the story of reconciliation. Try a chapter illustration in the margin that tells the reader something about the passage. | A bespoke illustration for every row would consume space and require new artwork for each project. Let the application supply optional story imagery. |
| [Pentiment · Font comparison](https://news.xbox.com/en-us/2022/10/13/xbox-accessibility-showcase-2022/) | See the side-by-side example under Pentiment. The game can simplify lettering and writing effects while preserving its manuscript setting. Test whether the surrounding art still carries the identity with plain text. | Distinctive handwriting in filenames, changed values or lengthy replies can obscure a one-character difference. Compare the same passage and edit in both treatments. |

## What the two applications tell us

Source inspection on 16 December 2026. These are examples of existing layouts. Their dimensions are not shared requirements.

- **Desktop.** In `_world`, `project.godot` specifies a 1100 × 720 viewport. `MasonWorkspace.cs` gives files, editor and chat stretch weights of 18, 54 and 28. Their explicit minimum widths add to 584 units before dividers, padding and any larger minimum imposed by controls. The review toolbar can be the limiting factor even when the three panes technically fit.
- **Web.** Archivum’s `build-workspace-ui-document.ts` defaults to a 460 CSS pixel sidebar and a 51/49 split when two panes are open. At 1220 CSS pixels or below, the layout stacks and hides the resize handles. At 1280, a simple width estimate leaves about 418 and 402 pixels before other spacing. A small change in usable width can change how a writer compares two passages.
- **Implication.** Compare which content remains visible at the same task step. A desktop viewport and a browser’s CSS width are different measurements. Carry the priorities across applications and let the available space determine the arrangement. A project can replace the editor with a moving preview and retain the same chat and panel controls. Rendering the preview remains the project's responsibility.

## Technical constraints and checks (REQ-004, OQ-002)

Use WCAG 2.2 AA as a proposed web benchmark. Desktop behavior needs separate verification.

| Constraint | Evidence and consequence | What to check |
| --- | --- | --- |
| Display scaling and reflow | [Godot scaling](https://docs.godotengine.org/en/stable/tutorials/rendering/multiple_resolutions.html) depends on platform and configuration. Web guidance covers [200% text resizing](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html) and [reflow at 320 CSS pixels](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) for ordinary vertically scrolling content. A map may need two dimensions. Its surrounding prose and controls still need to adapt. | Try desktop scaling at 100%, 150% and 200%. Test the web view on both sides of 1220, then at 320 CSS pixels. Check for clipped review actions, lost drafts and horizontal scrolling in chat. |
| Compact controls and input | Web [pointer targets](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) generally need 24 × 24 CSS pixels or an applicable exception, including sufficient spacing. [Dragging](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html) generally needs a non-drag pointer alternative. Keyboard operation is a separate check. | Try a mouse, keyboard alone and touch. Give the divider clickable width controls as well as keyboard adjustment. Confirm a small visible icon has a usable hit area. |
| Focus and chat | The [web disclosure pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/) exposes expanded state and supports Enter and Space. [Godot controls](https://docs.godotengine.org/en/stable/classes/class_control.html) lose focus when hidden. | Collapse while typing in chat. Return focus to a visible toggle if the focused control disappears. Reopen and check the draft and caret. Verify with a screen reader that incoming replies can be discovered without interrupting editing. |
| Parchment and contrast | [Ordinary text](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) needs 4.5:1 and [required visual cues for controls and states](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) generally need 3:1 against adjacent colors. | Measure across the rendered texture, including selected rows and focus rings. Pair color with a symbol or label for additions and deletions. |
| Artwork and rendering | [Godot](https://docs.godotengine.org/en/stable/classes/class_styleboxtexture.html) and [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/border-image-slice) can divide a frame into corners, edges and a center. [Overlapping transparency](https://docs.godotengine.org/en/stable/tutorials/performance/gpu_optimization.html) and [repainting blur](https://web.dev/articles/animations-guide) can be expensive. | Resize one ornate frame from a dropdown to a panel. Check seams and corner distortion at fractional scale. Compare frame times, browser paint work, asset bytes and memory with ornament enabled and disabled while scrolling chat and moving a preview. Check font and artwork redistribution rights before packaging. |

### Why texture needs a separate check

These are calculated examples using the [WCAG relative luminance formula](https://www.w3.org/TR/WCAG22/#dfn-relative-luminance). The colors illustrate a risk. The palette remains open.

| Same lettering | Background patch | Contrast | Ordinary text at the proposed 4.5:1 benchmark |
| --- | --- | ---: | --- |
| `#DCC495` | `#272019` | 9.47:1 | Pass |
| `#DCC495` | `#574631` | 5.32:1 | Pass |
| `#DCC495` | `#65533F` | 4.32:1 | Fail |

A label that passes on the base color can fail over a single highlight in the parchment. Check the least favorable patch behind the letters as text moves or wraps. If a highlight interferes, try moving the strongest grain toward the edge or placing a more even layer beneath the text. Keep the rest of the material intact and measure again.

### Why elaborate frames are worth testing

Both platforms can preserve four illustrated corners while repeating or stretching the edges and filling the center separately. That makes it plausible to reuse one frame across several panel widths. A small button may still need a simpler version if the corners crowd its label. Test the smallest control and largest panel before commissioning a set of sizes.

An intricate static border and a stack of translucent, animated layers can look similar in a still image. Their costs may differ substantially during scrolling or globe movement. Compare the same movement with the layers on and off. If performance drops, isolate blur, transparency and animation one at a time before discarding the illustration.

## Handoff to [issue #12](https://github.com/Plainedge/style-guide/issues/12)

**Proposed comparison for owner review.** Use one file review to exercise the two highest priorities together. This gives every art direction the same content, actions and visible states. The sample is fictional and can be built independently of either project.

1. **Find the file.** Start with a compact toolbar, a profile dropdown, a searchable file tree, two editor tabs and an open chat panel. Include `north-marsh-01` and `north-marsh-10`. Ask the creator to open `north-marsh-01`. Check that the active tab, selected row and chat context agree.
2. **Understand the proposal.** The editor shows a frost threshold of `−12 °C`. The agent proposes `−17 °C` and explains that frost should begin only on colder nights. Ask the creator to identify both values and explain the change before acting. Keep the original, proposal and reason available together.
3. **Make the decision.** Show a pending change with labeled Accept and Reject buttons. Try each path from the same starting state. Acceptance should display the new value and an unsaved marker. Rejection should retain the original. Verify that the outcome is clear without relying on color alone.
4. **Recover space.** Leave a draft reply, collapse and reopen the supporting panels, then continue editing by keyboard. Check the file, cursor position, draft, focus and ability to find the controls again.
5. **Check reuse.** Replace the editor with a moving preview and ask about a selected region. Then try a chapter with a marginal illustration and a long passage. Check whether the same surrounding controls still work and whether the central content remains prominent.

### How to decide what to pare back

Begin with the most convincing in-world version. Ask the creator what they think the object is and how they would use it before explaining any controls. Record what they try first. Then run the tasks above and change one detail at a time.

| If the creator… | Try this first | Check again |
| --- | --- | --- |
| Clicks decorative marks or misses a real control | Give actionable parts a distinct shape, label and focus treatment. | Can they identify the action before clicking? |
| Misreads the filename or changed value | Simplify lettering in that field, keeping the illuminated heading. | Can they distinguish the similar names and read both values correctly? |
| Loses the active file among equally ornate panels | Reduce the brightness of secondary borders. | Can they point to the active file and pending edit at a glance? |
| Has to dismiss the agent's explanation to read the change | Collapse navigation first and preserve the file and reply. | Can they compare both and restore navigation without losing their place? |
| Waits for a page turn on every edit | Let the edit take effect immediately and shorten or remove the repeated motion. | Can they continue typing and still recognize what changed? |

For each version, record time to locate the change, wrong actions, lost focus or context, and which details made the object feel believable. Keep the richest version that supports the task. Bring the comparison and any remaining tradeoffs to the owner before choosing an art direction.

**Still open.** Confirm the smallest supported workspace, input devices and target hardware. Determine acceptable rendering cost on those devices. The layout evidence comes from source inspection and the contrast example is calculated. Task times, accessibility behavior, visual preference and rendering performance have yet to be measured.
