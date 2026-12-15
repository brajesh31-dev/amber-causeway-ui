# Limits of the instruments

Amber Causeway is a browser UI library and fictional lighting-design workspace. Route Plates organizes a small list of demo checkpoints; it does not route people, assess real-world structures, or dispatch equipment. Pulse Window compares cycle length and on duration. Light Budget multiplies fixture count by watts and compares the result to a supplied allowance and reserve. Neither is an engineering safety assessment or hardware-control interface.

The budget model does not account for voltage, inrush current, power factor, wiring, protection, local codes, or the characteristics of a real fixture. The pulse model does not establish compatibility with an electrical system or safe use in a real installation. The route graph does not know actual accessibility or traffic conditions. Do not use these results as the sole basis for safety, compliance, dispatch or electrical decisions.

The decorative SVG can saturate or stop moving while numeric values remain outside a chosen limit. Interpret the labeled value and status instead of relying on the picture. For supported ranges see [the interaction contracts](docs/INTERACTION.md). The [MIT license](LICENSE) supplies its own warranty terms; this guide explains application scope and does not replace the license.
