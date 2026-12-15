# Accessibility and motion

The editor stays usable independently of the decorative SVG. It uses native selects, checkboxes, buttons, and number fields. The artwork is presentation; the active checkpoint names, required endpoint status, accepted numbers and calculated output remain readable without recognizing a color or watching a light pass.

| Instrument | Keyboard verification | Expected text, focus, and state |
| --- | --- | --- |
| Route Plates | Tab to a reorder button, press Enter, then toggle a required flag with Space | The checkpoint keeps a visible action or nearby checkbox focus after edit. Entry and exit are fixed and required. Carry light does not emit a new route value. |
| Pulse Window | Tab between the labeled cycle, on interval, and limit fields. Enter whole numbers. | The result distinguishes an in-range limit, above-limit duty, on time exceeding its cycle, and invalid field input. |
| Light Budget | Edit supply and reserve separately. Try a zero or short reserve case. | The status text distinguishes load, remaining supply, and reserve coverage even when the decorative bar is full. |
| Host example | Change reserve to 51 W, then clear the field | The widget reports invalid input while the outer readout keeps the last accepted shortfall. |

## Check both motion modes

Enable your system's reduced-motion preference or emulate it in a test browser. Repeat the reorder/carry sequence and compare the accepted route and status, not travel distance. On the helpers, ensure a numeric update still appears when easing is disabled. Separately test a narrow viewport and coarse pointer without relying on hover. Focus indicators must remain visible against the embedding page and the native control frame.

Respect zoom and platform color settings when embedding. Avoid forcibly recoloring native focus or clipping the editor when applying page-level CSS. Preserve visible labels and place explanatory text near the controls. If a host mirrors the result into a second readout, avoid announcing the same event twice from competing live regions.

## Known limits and reporting

Chromium checks cover representative keyboard and touched actions, focused reorder behavior, reduced-motion results, and the deployed example. This is not a full screen-reader, zoom, forced-colors, or physical device matrix, and does not establish WCAG conformance. The SVG artwork itself is not a full nonvisual description of a bridge.

Use the [accessibility issue form](https://github.com/brajesh31-dev/amber-causeway-ui/issues/new/choose) for a specific problem. Include the page/version, device, viewport, initial focus, input sequence, motion preference, and what the label or announcement did. Do not include personal medical information.
