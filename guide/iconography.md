# Icons and illustration

## When to use it

Use icons to identify recurring objects or actions. Use illustration where the interface has room to convey a setting. Preserve the distinction between a usable control and scenery.

## Decision

### Working icons

Use simple outlined silhouettes. The [icon paths and renderer](../examples/desk.js) draw a 24 × 24 coordinate grid at 17 × 17 CSS pixels with a 1.65-unit stroke, round caps and joins, no fill and inherited color. The sidebar toggle enlarges the glyph to 1.35rem. Size the surrounding [button](controls.md) separately. The [asset directory](../assets/README.md) provides standalone SVGs.

- Repeat one symbol for the same meaning. The reference uses a plus for New, a check for acceptance, a cross for closing or rejection, a curved arrow for reset, and a magnifier for search. Give the cross a name specific to its context.
- Give important or ambiguous actions a visible verb. The quill accompanies **Save** and the envelope accompanies **Send**. Supply an accessible name for an icon-only action. Hide a redundant glyph from assistive technology.
- Let icons inherit the [text or state color](color.md). A category icon can identify the object in a tab while its title stays legible. A long index can omit repeated icons.

### Illustration and ornament

Give dense controls the least ornament. Use small, purposeful marks next to names and reserve detailed drawing for an area with its own space, such as the header. Reduce decoration first when text or actions become crowded. Keep illustrations out of pointer and keyboard navigation unless they actually perform an action.

The [map](../index.html#components/artwork) is a worked example. Fine muted contours, tiny outlined landmarks and a dotted warm route sit between identity and tools. The edges fade before the controls. The map uses a 52-unit vertical view, reframes with available width and moves to its own 2.4rem row below a 37rem header width. The marks and landscape remain recognizable at rest. See [motion](motion.md) for playback.

The archive's geography, insignia and named people belong to the sample. Reuse its level of detail, line quality and separation of drawing from text. The [inline SVG](../index.html#desk) contains the original shapes.

## Example

A navigation tool could identify its selected region with a small compass and keep contour lines inside a header illustration. A reader examining coordinates should see ordinary, high-contrast type on a [solid surface](surfaces.md). The compass needs a label and control styling only if it performs an action.

## How to check it

Compare an icon beside a label, on an active tab and inside a primary action. Check each outline at its displayed size. Tab through the screen and point at the illustration. No decorative mark should take focus, block a click or promise a tool. Disable motion and check that the place still feels recognizable.
