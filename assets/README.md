# Reusable artwork

Open the [visual catalog](../references/artwork.png) to choose a drawing. Copy only the SVGs a project uses. Each file stands alone and retains the case of its name in the example. Follow [Icons and illustration](../guide/iconography.md) for sizing, labels and placement.

## Interface icons

The 18 files in [icons](icons/) come from the [desk renderer](../examples/desk.js). They use `stroke="currentColor"`. Inline the SVG to inherit a web control's color. When loading a separate image or using a native importer, check the result on a dark surface. If it renders black, use the outline as a mask or set the stroke to the control's [theme color](../guide/color.md) before import.

| Use | Files |
| --- | --- |
| Actions | [plus](icons/plus.svg), [check](icons/check.svg), [close](icons/close.svg), [save](icons/save.svg), [letter](icons/letter.svg), [reset](icons/reset.svg) |
| Tools | [search](icons/search.svg), [sidebar](icons/sidebar.svg), [options](icons/options.svg), [keyboard](icons/keyboard.svg), [collection](icons/collection.svg) |
| Content | [book](icons/book.svg), [bookmark](icons/bookmark.svg), [table](icons/table.svg), [survey](icons/survey.svg), [Characters](icons/Characters.svg), [Factions](icons/Factions.svg), [Places](icons/Places.svg) |

## Static landmarks

The 17 drawings in [landmarks](landmarks/) use the colors and framing of the [map showcase](../index.html#components/artwork). They have no animation or external dependencies. The [original SVG groups](../index.html#desk) and [motion styles](../examples/map.css) show how the example brings them to life.

| Subject | Files |
| --- | --- |
| Settlements | [village](landmarks/village.svg), [inn](landmarks/inn.svg), [smithy](landmarks/smithy.svg), [windmill](landmarks/windmill.svg), [watermill](landmarks/watermill.svg), [caravanCamp](landmarks/caravanCamp.svg) |
| Structures | [keep](landmarks/keep.svg), [watchtower](landmarks/watchtower.svg), [wizardTower](landmarks/wizardTower.svg), [stoneBridge](landmarks/stoneBridge.svg), [ruin](landmarks/ruin.svg) |
| Places | [cave](landmarks/cave.svg), [druidGrove](landmarks/druidGrove.svg), [shrine](landmarks/shrine.svg), [monastery](landmarks/monastery.svg), [standingStones](landmarks/standingStones.svg), [graveyard](landmarks/graveyard.svg) |

## What stays with the example

The archive's map composition, the [Chronicle illustrations](../references/chronicle.png) and the earlier [art direction experiments](https://github.com/Plainedge/style-guide/blob/main/art-direction/trial-of-silence/art/README.md) provide context. Use the project's own setting and story art. The [type stacks](../guide/typography.md) refer to installed fonts. This package contains no font files.

To update the exports, change the original drawing and [refresh the reference files](../references/README.md#refresh-the-files).
