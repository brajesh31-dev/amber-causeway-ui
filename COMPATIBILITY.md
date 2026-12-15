# Compatibility

The three Amber Causeway controls use browser-native custom elements, Shadow DOM, JavaScript modules, native form controls, and inline SVG. They do not require React, a server renderer, a service worker, or Canvas.

| Surface | Supported contract | Evidence and limits |
| --- | --- | --- |
| Desktop browser | Native keyboard actions, programmatic properties, and composed events | Chromium browser tests exercise gallery and isolated routes at 1024 px. |
| Narrow/touch browser | Native controls, touch/tap actions, no horizontal overflow in tested fixtures | Chromium tests use a 390 px viewport, emulated touch, and reduced motion. Not a physical-device matrix. |
| Reduced motion | Same accepted state, output and event with no staged decorative travel | Tested against the real build; visual animation frames are checked separately in normal motion. |
| Other browser engines | The implementation uses platform APIs; run the same acceptance cases before claiming support | Original evidence does not establish an exhaustive Firefox, WebKit, or assistive-technology matrix. |
| Node and bundlers | Node >=22 for building and tests; Node 24 is the hosted CI target | Import the component in a browser client, not as an SSR-rendered visual element. |
| Browser without Shadow DOM / custom elements | No automatic polyfill or legacy edition | Provide an application-owned fallback if those APIs are a deployment requirement. |

Standalone imports register only their own tag on a clean document. Umbrella imports register the whole set unless you import a specific subpath. When combining modules, pin a single version of a tag on a page. A registry guard avoids duplicate definitions but does not make two implementation versions equivalent.

Supported edits are native button, checkbox, select, and number controls. Visual changes do not replace labels, text, or keyboard operation. See [ACCESSIBILITY.md](ACCESSIBILITY.md) and [verification](docs/VERIFICATION.md) before reporting browser or assistive-technology coverage.
