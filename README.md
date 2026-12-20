# Plainedge style guide

A shared home for style decisions that people and agents can reuse across Plainedge projects.

**Open [index.html](index.html) in a desktop browser** to explore Survey Table Minimalist, the approved visual baseline. Extract the full ZIP first and keep its folders together. The interactive reference works offline without installation or a build.

Choose a component to try its states, or explore **Interfaces** for settings, illustrated reading and a data table. Choose **Workspace** to try the [full desk](index.html#desk) with editing, conversation and change review. **Components** returns to the showcase.

| Folder | What to look for |
| --- | --- |
| [guide/](guide/README.md) | Adopted decisions and checks for applying them |
| [assets/](assets/README.md) | Standalone SVG icons and landmarks |
| [references/](references/README.md) | Screenshots paired with the corresponding examples and source |
| [examples/](examples/README.md) | Working styles, scripts, sample art and walkthroughs used by the HTML page |

![Survey Table workspace with navigation, an open document and a conversation](references/desk.png)

## Charter

Capture recurring style decisions once so agents can apply them consistently when building or updating a project. Each guideline should explain when it applies, why the choice matters, and how to check the result.

Keep decisions specific to one product, brand, or stack in the project that owns them. Shared guidance should leave room for different projects to have different needs.

## Using the guide in another project

Keep a checkout of [Plainedge/style-guide](https://github.com/Plainedge/style-guide) or an extracted copy somewhere the agent can read. For a sibling checkout, add this to the consuming project's agent instructions. Adjust the path and list local exceptions as needed.

> For UI work, read `../style-guide/guide/README.md`. Follow the relevant guidelines and compare your result with the closest example in `../style-guide/index.html` or its screenshot in `../style-guide/references/`. Use the project's existing stack and controls. Copy any needed artwork from `../style-guide/assets/`. Follow local instructions first. Report the checks you ran and any differences that affect the user.

To reproduce a result, record the guide revision with `git -C ../style-guide rev-parse HEAD` and note any local changes. For an archive, record the archive name and source revision if available. Keep references and assets from the same revision together. The application should run independently of this checkout.

## Project status

The [Phase 5 package](https://github.com/Plainedge/style-guide/issues/6) is ready for use. The [next trial](https://github.com/Plainedge/style-guide/issues/7) will test it in `_world`. The [roadmap](https://github.com/Plainedge/style-guide/issues/1) defers a shared component library until the trial shows where shared code would help.

## Adding a guideline

Use the [guideline template](https://github.com/Plainedge/style-guide/blob/main/templates/guideline.md) to draft a decision in `guide/`. Link it from the index when adopted. See [AGENTS.md](https://github.com/Plainedge/style-guide/blob/main/AGENTS.md) for instructions on maintaining this repository.
