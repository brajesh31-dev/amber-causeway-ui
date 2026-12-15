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
