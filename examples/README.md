# Integration examples

[Light Budget host example](vanilla-js/index.html) loads only the individual control. The separate host readout shows what an application receives, while a named hidden input demonstrates mirroring the numeric reserve headroom into a model that could be used by a form. This demo has no submit action or endpoint.

From a checkout, run `python3 -m http.server 8080 --bind 127.0.0.1` and open `/examples/vanilla-js/`. The [Pages version](https://brajesh31-dev.github.io/amber-causeway-ui/examples/vanilla-js/) uses the same relative module path. Open the page over HTTP rather than double-clicking the HTML file.

The initial configuration is 100 W supply, five 10 W fixtures and 50 W reserve. Add one watt to the reserve to see a one-watt shortfall reach the host. Then clear a field to see the widget's validation message. The host must retain the last accepted value. Enter a valid integer again and compare the new host result.

The host explicitly initializes its readout after setting the library's programmatic value, which is silent by design. If a parent app resets a form or writes a value directly, that app must refresh its mirror too. See [the interaction contract](../docs/INTERACTION.md) and [install paths](../INSTALL.md).
