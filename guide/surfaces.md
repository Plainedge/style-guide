# Surfaces, edges and elevation

## When to use it

Use these materials for persistent panes, attached tools and temporary layers in the minimalist appearance. They give a dense interface the character of an illustrated object while keeping fine detail readable.

## Decision

Use flat [dark surfaces](color.md) for work. Suggest paper with a slightly lighter reading plane, [serif text](typography.md) and a generous text inset. Carry warmth through ink, quotation marks, gold rules and small illustrations. Keep texture out of text, input and comparison backgrounds. The approved minimalist desk uses solid fills throughout those areas.

### Geometry

| Element | Edge and shape |
| --- | --- |
| Adjacent panes, tool rows, tabs | Square joins with a shared 1px edge between neighbors |
| Input, search, composer, user message, marked words | 2px corner radius |
| Key label or inline code | 3px corner radius |
| Button | 4px corner radius, square where part of a tab strip |
| Status badge | .25rem corner radius |
| Unsaved marker | .75rem circle, gold fill, accessible state text |
| Modal | 6px corner radius |

Use [selection marks](navigation.md) for persistent location and [focus outlines](controls.md) for the current keyboard target. Both should remain visible when they coincide.

### Layers

| Layer | Treatment | Why |
| --- | --- | --- |
| Persistent surfaces | Base, wash and paper, separated by edge, no floating shadow | Keep adjoining regions visually connected |
| Inline emphasis | Tone fill or a trim rule | Distinguish a selection, message or review without lifting it above the work |
| Drawer | Base with a `1rem 0 2rem #0005` shadow toward the work | Indicate that temporarily covered content continues behind it |
| Popover or tooltip | Base, 1px trim border, .55rem padding, `0 5px 16px #0009` shadow | Attach an explanation or choice to its trigger |
| Modal | Paper, 1px `#655b44` border, 1.5rem padding, maximum width 26rem, `#060d11b8` backdrop | Set a decision apart from the inactive workspace |

The shadow values specify horizontal offset, vertical offset, blur and color. The last hex digit or pair gives opacity. For the behavior of each layer see [feedback and overlays](feedback.md).

## Example

In a configuration editor, give the tree a base surface and the open file a paper surface. Put contextual settings in a popover next to their trigger. Use a modal to confirm clearing local edits. Compare the [working layers](../art-direction/survey-table/index.html#components/feedback).

## How to check it

Read the smallest label across the full width of each pane. Look for doubled rules, shadows between permanent neighbors and changes in texture under text. Open each temporary layer. Its boundary and relation to the underlying screen should be apparent even with [illustrations](iconography.md) hidden.
