# Fantasy UI design system · Discovery brief

**Approved by the owner · 16 December 2026**

[Project brief](https://github.com/Plainedge/style-guide/issues/1) · [Discovery](https://github.com/Plainedge/style-guide/issues/2) · [Review task](https://github.com/Plainedge/style-guide/issues/12) · [Art Direction](https://github.com/Plainedge/style-guide/issues/3)

**Can a writer feel seated at a desk in a fantasy archive and still spot a small, consequential edit while talking to the Lorekeeper?** Give the owner several distinct, working interpretations of that desk. In each one, let them find the same conversation, judge the same edit and strip away the scenery while they work.

The longer-term goal is an independent toolkit that lets an agent assemble a complete creative application with very little custom styling. This comparison should reveal which parts of the experience can travel between applications and which belong to the archive.

**Decision status.** The owner approved this brief as the basis for Art Direction. Use the [comparison exercise](#trial-of-silence) and [review procedure](#how-to-compare-directions) for the first prototypes. The sample content and test sizes are specific to the exercise. No visual direction or shared guideline has been adopted. See the [handoff](#handoff-to-art-direction) for next steps.

## Creative intent

Imagine sitting down at a desk that other archivists have used for generations. You can tell which index they reached for most often, where they left a correction for the next reader and which tools they took the trouble to repair. The writer should feel that the objects were here before they arrived and that they can put them to use.

**Let the objects explain the work.** For example, a projecting index tab might open a section of the Annals. A slip tucked beside a passage might carry a proposed correction. Accepting it could put the words into the record while leaving a clear sign that the change still needs saving. The tab helps the writer find something. The slip connects a suggestion to the words it affects. Their shape, placement and behavior should make sense together.

**Start extravagantly.** Give the first ornamented version enough illustration, texture, craftsmanship and detail to discover where the illusion becomes convincing. Try the work before simplifying it. If the writer misses a pending correction, first change what competes with it, perhaps the brightness of a neighboring border. If the writer can find the correction but misreads a word, try changing the lettering there. Preserve the details that help the place feel inhabited.

**Keep the objects understandable.** A worn spot can suggest years of use. A raised clasp beside the text may invite a click. If people repeatedly try to operate the clasp, give it a clear purpose or change its appearance. Familiar labels, visible focus and keyboard shortcuts should let an experienced writer move quickly without having to puzzle out a ritual.

These examples illustrate the reasoning. Invent other objects, histories and interactions for each direction. The world, visual vocabulary and amount of ornament are still open.

## What the first comparison needs to prove

**Why Archivum goes first.** In the desktop application `_world`, a worldbuilder edits generation files with Mason. In Archivum on the web, a writer revises worldbuilding records with the Lorekeeper. Both need precise editing and sustained conversation in limited space. Archivum already has a substantial faction record, a conversation about its creation and an agent selection flow the owner wants to keep. That gives us a credible way to test both priorities together, including how the writer returns to earlier work.

This choice replaces the frost threshold exercise proposed in the [research](references-and-constraints.md). It leaves the [workflow ranking](priority-workflows.md) intact. Preserve the desktop use case when deciding which parts can be reused.

| Priority | When to test | Observable success |
| --- | --- | --- |
| 1. Inspect and edit files | Every direction | A writer finds the right record, explains the proposed change, accepts or rejects it and can tell what is saved. |
| 2. Collaborate with an agent | Every direction | The writer finds an older chat, distinguishes it from the current one and continues it while keeping the relevant passage visible. |
| 3. Explore a globe with Atlas | After narrowing the directions | A worldbuilder moves the globe, selects a region and asks Atlas about it without losing the selection or obscuring the region. |
| 4. Read an illustrated Chronicle | After narrowing the directions | A reader follows a passage across an illustration, hides and restores supporting panels and resumes at the same passage. |

## The desk and the work

Applications should feel like **different places in the same world**. Begin with a dark appearance, a strong fantasy identity and recurring parchment (DEC-001). Consider which materials, lettering and marks of craftsmanship would be recognizable elsewhere. A brass fitting on a document case might bear the same maker's mark as an instrument beside Atlas's globe.

A book with separate sections for Mason, Generation and Atlas is one idea for `_world`. Archivum can stay at a single desk while its contents change. The archive, the book and the instruments all leave room for the work itself to be the largest and clearest thing in view.

- **Ornamented view.** Start with the illustrated desk and surrounding objects in a band occupying 10% of the window on each edge. That leaves 80% of the width and height for work. Keep the document and conversation visually dominant.
- **As space tightens.** Shrink the band to zero as needed, then collapse navigation and other secondary panels before separating the editor and chat. Keep controls compact and make hidden panels easy to reopen.
- **Minimalist view.** Let the user remove the environment, elaborate frames and decorative effects at any window size. Give the space back to the work. Keep the same controls, fantasy typography, palette and restrained materials. Switching views must preserve the user's place.

The two views answer different questions. The ornamented view shows how far immersion can go. Minimalist mode gives the writer more room during sustained work and reveals which functional details carry the fantasy identity on their own. A wide window can be minimalist by choice. A narrow window can lose the outer band without changing the user's chosen mode.

**Build the interface in code.** Image generation is welcome for individual assets such as textures, fittings and illustrations. Text must reflow, controls must respond and panels must resize. A picture of a completed interface with clickable regions would prevent the owner from testing those behaviors.

Both views need readable contrast, scalable text, visible keyboard focus and reduced-motion support from the start. Keep reduced motion independent of minimalist mode. A writer should be able to enjoy a fully illustrated desk with a stationary candle and an immediate page change.

## How chat fits each workspace

Each chat pairs the user with exactly one agent. Reuse the components for browsing history, reading messages and writing replies. Each application chooses where they appear (DEC-002).

**Archivum · use in every comparison.** Writers move among records and several agents, sometimes returning to a discussion after the record has changed. Preserve the existing selection flow while exploring its visual treatment.

1. One sidebar switches between **Agents**, **Annals** and **Chronicles**. Annals contains the searchable record tree. The initial exercise only needs the Chronicles section to be identifiable.
2. In Agents, show Lorekeeper, Weaver, Bard and Wanderer together. Each group has a role description, its own new-chat action and its own history. Show five recent conversations per agent by default. Let the writer expand one group to as many as ten, then collapse it again.
3. Show titles and recency. Distinguish the tab the writer is **viewing** from the one conversation marked **current** across the workspace. Opening an older chat lets the writer consult it without changing which conversation is current. Sending a reply there makes it current.
4. Open the full transcript at its latest message. Warn that older context may predate changes to the record. Focus an existing tab if the chat is already open. Closing a tab leaves the history available. Keep the record visible in the other pane.

**Mason · preserve for reuse.** A worldbuilder stays with a generation file while consulting one agent. Use a dedicated, collapsible chat panel beside the editor, with a new-chat action and a single history. Mason needs neither an agent picker nor chat tabs. When reviewing a direction, identify how the same message, history and input controls would fit that side panel. A second working application is outside this comparison.

## Trial of Silence

**Comparison exercise.** Build one standalone Asterfall sample and reuse it across directions. The setting and original rule below come from Archivum. The expanded records, chat titles, dialogue and pending edit are illustrative. The edit review combines Archivum's writing workflow with a decision a worldbuilder also makes in Mason.

### Enough background to build the sample

In Asterfall, a dying empire teaches its heirs to mistake memory for destiny. The Ashen Order believes that observing ancient laws can arrest the decline. Founded in Year 412 of the Fall, it controls trade routes through the Cinderlands. Its stronghold, Oakhaven, lies in ruins. High Warden Varrick wears the rusted helm of the First Emperor. The Order seeks the Imperial Heart, which it believes could revive the empire.

The Ashen are novices. During the Trial of Silence they walk the Hall of Whispers, lined with ancestral armor. They must stay silent and face the exit for an hour, even if they hear a familiar voice. Afterward Varrick offers the Quill to those who will become Keepers and the Sword to those who will become Wardens. The proposed edit changes what disqualifies a novice.

Use those relationships to populate the workspace. For example, link Varrick's character record to the Order, the Order to Oakhaven and Oakhaven to the Cinderlands. Include substantive passages, short notes, similar names and long titles so search, selection, wrapping and scrolling all have real work to do. Keep additions inside the sample.

### Starting state

Populate the Annals with 30–50 linked draft and canonical records across characters, factions and places. A draft can be saved without becoming canon. Open several tabs, including High Warden Varrick and Oakhaven. Include a compact toolbar and a dropdown. Show Varrick's record with the current Lorekeeper chat, *The ruins of Oakhaven*, beside it.

Give the Lorekeeper eight saved chats. Put *The Trial of Silence* sixth so the writer has to expand the list. Include enough back-and-forth about the rite to scroll through earlier exchanges. Give the other agents distinct histories so selecting the right agent matters.

| Agent | What the writer consults them about | Example conversation |
| --- | --- | --- |
| Lorekeeper | Consistency with established lore | Which novices become Keepers? |
| Weaver | Plot, pacing and consequences | What follows Varrick's refusal? |
| Bard | Voice and phrasing | A refrain for the fallen |
| Wanderer | Places and unexpected connections | The road through the Cinderlands |

### The decision

Ask the writer to find the old discussion and decide whether an involuntary reaction should cost a novice their place.

| In the Ashen Order record | Pending Lorekeeper suggestion |
| --- | --- |
| “If they hear their name called by the echoes (the wind moving through the armor), they must not flinch or turn.” | “If the echoes call their name, they may flinch, but they must not turn.” |

> **Lorekeeper** · A flinch tells us the novice heard a familiar voice. Turning tells us they chose to follow it. Which of those should the Order judge?

### Walkthrough and expected results

1. **Find the passage.** Search for the Ashen Order, open its record and locate the rite. The selected row and active document agree. Switching from Annals to Agents leaves the passage in view.
2. **Recover the conversation.** Expand the Lorekeeper's history and open *The Trial of Silence* twice. Expect a single tab with the previous messages and a warning about older context. *The ruins of Oakhaven* stays current until the writer sends a reply in the resumed chat.
3. **Review the edit.** Keep the original, suggestion and reasoning visible together. Ask what now counts as failure. The writer should be able to explain that flinching becomes permissible and turning still disqualifies the novice.
4. **Try both outcomes.** From the pending state, choose **Accept**. The text changes and the record is marked unsaved. Make a manual edit, choose **Save** and check that the marker clears. Reopen the record to verify the wording. Restore the pending state and choose **Reject**. The original should remain intact. Make each outcome clear without relying on color alone.
5. **Keep working.** Leave a reply half written. Resize the panes, narrow the window and toggle minimalist mode. Restore the sidebar and check the draft, document position and keyboard focus. Send the reply, close the chat tab and reopen it to verify the reply is there. Start a fresh chat and check that it contains no prior exchanges.

## How to compare directions

Reset the sample for each run. Use identical content, actions and window sizes across directions. Try **1600 × 900** and **1366 × 768**. At the smaller size, keeping the full band would leave about 1093 × 614 for work. Watch when the writer needs more room and which elements yield it. Run both views with a mouse and again by keyboard, including shortcuts.

| Check | Evidence to collect |
| --- | --- |
| Sense of place | Before explaining the controls, ask where the owner feels seated and what looks usable. Record which details suggest a history, which invite mistaken clicks and what still feels like fantasy in minimalist mode. |
| Readability and control | Record time to find the edit, wrong selections and any lost work or focus. Increase text size, check contrast over uneven parchment and verify focus stays visible when panels close. |
| Motion and performance | On an ordinary laptop with integrated graphics, compare typing, scrolling and resizing in both views. Record stalls, frame times and memory use. Check that reduced motion preserves feedback and that decoration never delays input. |

**How to weigh the evidence.** Fix a lost draft, a misleading edit or an unreachable action before recommending a direction. If the work succeeds but the owner feels the archive disappears in minimalist mode, revisit the functional objects, materials and lettering. Where several treatments work, take the richest convincing version back to the owner. Record what changed and rerun the affected step.

**Motion has two constraints.** An ordinary laptop with integrated graphics should have resources left for the application's own work, such as rendering a globe. A shared effect should also look and behave consistently on desktop and web. Document its trigger, timing, result and reduced-motion alternative with a working example. Leave implementation to each platform. If an effect has only been tried on one platform, flag it as experimental.

## Handoff to Art Direction

Read the [project brief](https://github.com/Plainedge/style-guide/issues/1) and [Art Direction scope](https://github.com/Plainedge/style-guide/issues/3). Propose the tasks for that phase to the owner. Use the following plan as a starting point.

1. **Build one resettable exercise.** Use local sample data and scripted replies so the owner can repeat the walkthrough without live agents or access to either application. Make the actions above work. Keep changes in the prototype. A reset should restore the original record, open tabs, history order and pending suggestion.
2. **Develop several distinct interpretations.** For each, explain who made the tools, how the writer finds a record and where a correction appears. Vary the objects, composition, type, illustration, materials and interaction cues. For example, a case of indexed folios might invite pulling out a marked leaf. A bound register might collect correspondence in its margins. If changing the palette and font makes two directions interchangeable, explore further.
3. **Present the alternatives together.** Give the owner a working way to switch directions and toggle both views in each. Compare the same task states side by side. Include what stayed readable, what became crowded, what felt convincing and which performance or accessibility checks remain untested.
4. **Review before choosing.** Ask which details to keep, combine, revise or discard. Record the owner's decisions, rationale, working examples and unresolved questions on the phase issue. Keep experiments separate from approved principles.

### References for the next agent

The [reference study](references-and-constraints.md) links examples and their failure modes. Look at the Black Hours for dark parchment, the Hours of Catherine of Cleves for borders that relate to the passage, and Pentiment for changes in lettering that retain the setting. Use the VS Code, Spectrum and Carbon examples to examine panel behavior, grouping and density. Where the earlier study proposes other exercises or devices, follow this brief's scope.

The following paths are relative to the named application. They are optional evidence. The sample and behavior above are sufficient if the files are unavailable.

| Source | What to inspect |
| --- | --- |
| Archivum · `src/workspace-ui/build-workspace-ui-document.ts` and `test/workspace-ui.test.ts` | Look for `renderAgentCard`, `buildResumeCoreAgentSessionHref` and the tests for recent sessions, reopening tabs and current markers. Preserve those behaviors. Explore new styling and responsive layouts. |
| Archivum · `docs/CONTEXT.md`, `agents/<agent>/persona.md` and `skills/lorekeeper/discover/record-type-templates/` | Check how sessions resume, how each agent speaks and which fields make character and faction records believable. |
| Archivum · `worlds/asterfall/timelines/prime/annals/factions/ashen-order.md` | The original rite and faction history are local user content excluded from Git. Use the summary and excerpt above when working elsewhere. |
| `_world` · [MasonWorkspace.cs](https://github.com/Plainedge/_world/blob/main/src/World.Viewer/MasonWorkspace.cs) | Inspect the file list, central editor, change review and side chat. The proportions belong to that application. |

### Boundaries and open questions

Desktop and laptop use with mouse and keyboard sets the baseline. Defer mobile layouts, touch optimization, formal accessibility certification, production components and technology choices. The toolkit owns reusable controls and patterns. Applications own their content, agent behavior and specialized rendering.

**Still open.** The test sizes are examples. Determine the smallest usable window and display scales by observing when comparison breaks down. Record the laptop used before setting performance limits. The final world details, palette, typefaces, ornament and motion remain open for Art Direction.

**Discovery coverage.** [Workflows and tradeoffs](priority-workflows.md) cover REQ-001–002 and resolve OQ-001. [References and constraints](references-and-constraints.md) cover REQ-003–004, including the evidence for compact panels, dark parchment and scalable artwork. The input, accessibility and hardware decisions above narrow OQ-002. Its remaining measurements carry forward.

**Owner review complete (REQ-005).** The owner approved the expanded brief on 16 December 2026. [Discovery #2](https://github.com/Plainedge/style-guide/issues/2) records the revisions, approval and remaining questions.
