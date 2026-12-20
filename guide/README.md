# Guide index

Survey Table Minimalist is the approved visual baseline for Plainedge projects. Use the decisions below for the parts of the interface you are building. Follow the user's request and local project instructions first. Keep existing conventions where this guide is silent.

## Foundations

| Guideline | Use it to |
| --- | --- |
| [Color by purpose](color.md) | Map the dark palette to surfaces, text, actions, feedback and changes |
| [Typography](typography.md) | Distinguish reading, scanning, editing and supporting text |
| [Space for the work](layout.md) | Set density, align tools and resize panes without losing the user's place |
| [Surfaces, edges and elevation](surfaces.md) | Choose materials, borders, corners and temporary layers |
| [Icons and illustration](iconography.md) | Give controls recognizable symbols and keep scenery separate from actions |
| [Motion and reduced motion](motion.md) | Add ambient movement or waiting feedback with a stationary equivalent |

## Components and behavior

| Guideline | Use it to |
| --- | --- |
| [Controls and keyboard focus](controls.md) | Build actions, fields, checkboxes and visible keyboard states |
| [Navigation and selection](navigation.md) | Connect search, groups, selected rows and open tabs |
| [Reading, editing and saving](editing.md) | Handle formatted text, document identity and unsaved work |
| [Conversation beside the work](conversation.md) | Keep history, messages and reply drafts alongside the current task |
| [Review a suggested edit](corrections.md) | Show an inline diff or compact comparison and handle decisions and conflicts |
| [Feedback and overlays](feedback.md) | Communicate progress, errors and outcomes or choose an appropriate overlay |

## Applying the guide

1. Identify the task and the states a user can reach. Pick the closest [visual reference](../references/README.md) and read the linked decisions. For a new screen, also start with color, typography, layout and surfaces.
2. Map the roles to the project's own theme and controls. Reuse existing project components and [copy any needed SVGs](../assets/README.md). Keep the application's data, persistence and domain logic in the project. Flag conflicts with adopted behavior before changing what an action does.
3. Compare the result at a similar size and follow each relevant guideline's checks. Try real labels, keyboard navigation, resizing and enlarged text. Report what you verified, any local exceptions and checks that remain pending. If a pattern is missing, combine existing ones and identify any new choice as a local decision.

The measurements describe the reference at its default desktop density. Adapt dimensions to the platform's text scaling while preserving visual hierarchy and observable behavior. The fictional archive, its data, full map, story illustrations, keyboard bindings and editor dependencies belong to the example.

Open the [working desk](../index.html#desk) or [component showcase](../index.html#components) from a local checkout. The [automated walkthrough](../examples/README.md#verify-the-example) covers the desktop browser reference. Verify native rendering, assistive technology and performance in the target application.

[Project charter](../README.md) · [Guideline template](https://github.com/Plainedge/style-guide/blob/main/templates/guideline.md)
