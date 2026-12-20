# Motion and reduced motion

## When to use it

Use this decision for ambient illustration, brief waits and previews. It also applies when adapting a browser example to another rendering system.

## Decision

Keep editing, selection and decisions immediate. Use motion to give life to an illustration or accompany an already meaningful status. The user can keep the artwork while disabling movement. The [working preview](../art-direction/survey-table/index.html#components/artwork) demonstrates the following effects.

| Trigger | Motion in the Survey Table | Resting or reduced behavior |
| --- | --- | --- |
| Header map appears | Traveller follows the route at 16.2 CSS pixels per second, reversing at the faded ends. Walking poses update 6 times per second. | Keep the map and a planted figure |
| Traveller reaches a landmark | Pause 4.5 seconds. The figure breathes and that landmark responds, for example with turning sails, a moving bell or firelight. | Keep the resting silhouette |
| Traveller clears a stop | After 304 path units of separation, the old and next drawings crossfade over 2.25 seconds with ease-in-out timing | Leave the landmark still |
| Reply is pending | A second traveller walks in place over passing terrain beside **Responding…** | Keep meaningful status text while work is pending. Show an available result immediately |
| Preview walk or Show all animations | Loop the response preview alone or with the 16 landmark gestures together. The bridge remains static. | Disable preview playback. Stop previews on leaving their section |

The [timing code](../art-direction/survey-table/desk.js), [drawing styles](../art-direction/survey-table/map.css) and [preview controls](../art-direction/survey-table/components.js) implement these examples. Their timings describe this artwork. The scripted 1.8-second wait demonstrates a pending reply. In a live application, let the actual request determine its duration. Keep the message, draft and result independent of animation frames.

Honor either the system preference or an explicit Reduce motion choice. Apply changes during playback. Stop previews, settle the figure and preserve feedback without delay. Keep a new effect experimental until its input responsiveness, cost and reduced behavior have been checked on its intended platforms.

## Example

When an assistant prepares an answer, display a [pending status](feedback.md) beside a small moving vignette. If the answer arrives halfway through a step, replace the status with the answer immediately. A user who has disabled motion sees the same answer and keeps the same typing focus.

## How to check it

Start all animations, stop them, then switch on reduced motion mid-preview. Repeat with the operating system preference enabled before opening the page. Verify that the header remains visible and sending still works. Resize during a visit and confirm the traveller stays on the path. Compare typing, scrolling and resizing with motion on and off. Browser playback alone leaves native desktop parity and integrated-graphics cost unverified.
