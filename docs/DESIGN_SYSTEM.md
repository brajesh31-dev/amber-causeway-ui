# Material and interaction design

Amber Causeway depicts a rain-dark fictional bridge workshop. Warm amber signals are meaningful as a visual guide, not as the only representation of the model. Native editor state, the written readout, and the host event remain the integration contract.

## How the instruments read

| Instrument | Geometry or material cue | Durable meaning |
| --- | --- | --- |
| Route Plates | Angular span, warm plates, a moving light and a reflected layer over dark water | Ordered checkpoints and required flags persist independently of the preview. |
| Pulse Window | A rail and amber bar make the on fraction easier to compare | Full duty, timing validity, and the requested threshold are reported in text. |
| Light Budget | A measured bar suggests occupied supply | The numerical remaining and reserve headroom can be negative even when the drawing saturates. |

Route travel starts at the beginning of the currently displayed path. The control samples its stroke by position so the glow follows actual checkpoint order. Decorative travel and helper easing are suppressed when reduced motion is requested. No illustration needs to complete before a user edit is available to application state.

The controls are visually enclosed by their shadow trees. The current palette, system fonts, SVG identifiers, exact easing values, and internal nodes are implementation details, not theming APIs. If you need a custom look, start with the surrounding page and document any new public CSS property before encouraging consumers to rely on it. Avoid relying on bright amber alone: active or required state should also be readable through text and native controls, and focus indicators should stay visible.

See [the original live workshop](https://brajesh31-dev.github.io/amber-causeway-ui/), [the architecture map](ARCHITECTURE.md), [the interaction contract](INTERACTION.md), and the [original artwork attribution](../NOTICE).
