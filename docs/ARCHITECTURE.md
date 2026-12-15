# Architecture

Each component owns its shadow tree, CSS, rendering and pure validation. The gallery imports the umbrella; isolated demos import only their own module. Original SVG is inline: bridge deck and towers, oil-dark water, amber checkpoint plates and separate reflected glow layers. The light animation samples actual stroke arclength, waits for launch, illuminates plates in order, then settles. Each new render cancels prior animation.

```mermaid
flowchart LR
  A[Native input] --> B[Validate ordered model]
  B --> C[Update accessible result]
  C --> D[Trace reflected SVG light]
  D --> E[Settle without changing route data]
```

The path sampler works from the displayed order, not wall-clock time. The native editors and the result stay usable if the light preview is not played.

## Model and display stay separate

| Layer | Responsibility | What not to infer |
| --- | --- | --- |
| Native buttons, selectors, and number fields | Capture route operations and bounded whole numbers | A field that is temporarily invalid has not overwritten the committed numeric state |
| Route validation | Keeps unique known checkpoints with required endpoints | Amber glow is not evidence that a different route was accepted |
| Calculator model | Computes true duty or remaining watts and reserve headroom | A full decorative bar is not the true value of an exceeded limit |
| Optional motion | Draws the route preview and animates measurement bars | Frame completion does not commit data or drive equipment |

The route editor exposes its own `value` as a defensive snapshot. User edits notify the host with a bubbling, composed `amber-change` event. Programmatic writes validate but stay silent; the host already knows what it assigned. Consumers should listen for the event or read the documented property rather than inspecting the shadow tree.

## Input-to-art behavior

```mermaid
flowchart TD
    N["User edits the native control"] --> V{"Input in permitted ranges?"}
    V -->|No| W["Display guidance; preserve committed value"]
    V -->|Yes| R["Compute state and render numeric/text result"]
    R --> H["Emit a fresh committed value to host"]
    R --> S["Draw the decorative SVG"]
    P["Carry light"] --> S
    S --> M{"Reduced motion?"}
    M -->|Yes| A["Show without decorative travel"]
    M -->|No| B["Animate then settle"]
```

An on interval larger than its cycle is an in-range editor input, but its calculated timing is invalid. In contrast, an out-of-range integer or missing value does not enter the numeric model. Testing both cases prevents a visually plausible bar from being mistaken for a valid setting.
