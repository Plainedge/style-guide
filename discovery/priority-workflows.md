# Priority workflows for creative applications

Working notes for [issue #10](https://github.com/Plainedge/style-guide/issues/10) · 16 December 2026

The owner confirmed the following order for the first iteration. This answers OQ-001 in [Discovery](https://github.com/Plainedge/style-guide/issues/2). The examples describe intended uses. The [guide index](../guide/README.md) remains the source for adopted guidelines.

## What the toolkit should make possible

An agent should be able to assemble a complete application with minimal custom styling. Start with `_world` and use Archivum to check that the same elements work in a different creative project. Keep the toolkit independent of both applications so future projects can reuse it.

The work itself gets the most prominent space. When a creator switches from editing a file to exploring a world, the globe takes the editor's place. The creator should still be able to consult an agent without losing sight of the work.

## Confirmed priorities

| Rank | Workflow | Representative task |
| --- | --- | --- |
| 1 | Inspect and edit files | In `_world` on desktop, a worldbuilder edits a generation file with Mason's help. In Archivum on the web, a writer finds a worldbuilding record, reads it and revises it. |
| 2 | Collaborate with an agent | The worldbuilder discusses a new generation feature with Mason while looking at the relevant file. The Archivum writer consults an agent while referring to the open record. Both projects need file work and chat together from the start. |
| 3 | Work with specialized creative tools | A worldbuilder drags the globe in `_world` to explore a region while asking Atlas about its history. The globe stays central. |
| 4 | Read long-form, illustrated documents | A reader follows a story across several sections and illustrations. An Archivum Chronicle is a possible example to test. |

Basic controls such as buttons and dropdowns, along with typography, spacing and other foundations, support all four priorities from the outset. The ranking guides which tasks to test first.

## Design tradeoffs

- **Density and focus.** Keep controls and spacing compact even when the user has just one panel open. Let users collapse supporting panels to reclaim space. A creator comparing a file with an agent's reply needs both visible. Someone reading a long passage may want to hide the conversation.
- **Fantasy and legibility.** Preserve the dark primary appearance, strong fantasy identity and recurring parchment from DEC-001. Begin visual exploration with an intentionally elaborate treatment. Pare back details where they make it harder to find a setting, spot an edit or follow a conversation. The right amount of ornament is still open.
- **Reuse and project ownership.** Under DEC-002, the toolkit owns reusable elements. Editor controls, file navigation and chat components are candidates. Each project owns its unique functionality and can draw on the visual guidance for custom elements. For example, the toolkit can supply the panels around a globe while `_world` owns rendering and manipulating it.

## Questions to investigate in [issue #11](https://github.com/Plainedge/style-guide/issues/11)

- How much of the file and conversation can stay visible together at different window sizes and display scales on desktop and web? Check what happens to keyboard focus when panels collapse.
- Can compact controls stay easy to identify and operate with different input methods? Compare how quickly a creator can find a setting and distinguish the selected value in heavily ornamented examples.
- Which uses of parchment and illustration preserve contrast during extended reading? Check whether decorative layers compete with the project's own content or slow down a moving view.

These are research questions. Platform limits, visual treatments and the initial component inventory remain open for [the discovery brief](https://github.com/Plainedge/style-guide/issues/12).
