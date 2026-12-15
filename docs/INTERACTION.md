# Interaction contracts

Load the umbrella or exactly one component module in a browser client. The elements are native custom elements; there is no custom network protocol or companion service. Use properties after the element is defined. Do not depend on internal shadow nodes, decorative SVG identifiers, or animation duration.

| Element | Property assignment | User event details |
| --- | --- | --- |
| `amber-route-plates` | Array of two to six records `{id, required}` | Fresh array of accepted records in display order |
| `amber-pulse-window` | Three in-range integers: cycle ms, on ms, max duty percent | Snapshot with `inputs, duty, valid, withinLimit, ratio, text` |
| `amber-light-budget` | Four in-range integers: supply watts, fixture count, watts per fixture, minimum reserve watts | Snapshot with `inputs, load, remaining, headroom, ratio, text` |

## Route Plates

`enter` and `exit` are fixed, required and always first/last. You can use each of `bank`, `lock`, `span` and `yard` at most once between them. Invalid programmatic writes throw `RangeError` before mutation. The public getter returns a copied array of copied records, so editing it will not change the control. Adding inserts before exit. Moving, setting required, adding or removing commits immediately. **Carry light** previews the current selection without changing route data or firing another change event.

## Pulse Window

Cycle is 1–60,000 ms. On duration is 0–60,000 ms. The chosen limit is 0–100%. Duty is `on / cycle * 100`. Equality with the maximum is within limit. An in-range on duration larger than the cycle commits an invalid timing result (`valid=false`, `withinLimit=false`), because the numeric fields are individually valid. An empty, fractional or out-of-range field instead produces guidance and preserves the last accepted snapshot.

## Light Budget

Supply and reserve are bounded at 0–100,000 W; fixture count and watts per fixture at 0–1,000. Load is count times watts. Remaining is supply minus load. Headroom is remaining minus required reserve. A negative number is meaningful and is preserved in the readout and event. A zero supply uses a finite bar ratio, and the drawing saturates at full width even if the number indicates over-budget. Use text and accepted state rather than estimating watts from bar geometry.

## Subscribe and reset

All accepted user edits emit `amber-change` with `bubbles: true` and `composed: true`. Property assignments are silent and can throw for invalid input. Under reduced motion the same state is presented without decorative travel. For host-side forms or state, explicitly read the current value after initialization and mirror later user events. After a host reset, assign and resynchronize instead of expecting the library to emit an event.

See the [live host example](https://brajesh31-dev.github.io/amber-causeway-ui/examples/vanilla-js/) and the [validation cases](VERIFICATION.md). The instruments work with illustrative browser data only; none drives equipment.
