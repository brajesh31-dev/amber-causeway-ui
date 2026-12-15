# Performance and motion

The runtime is three native ES modules and inline SVG, with no runtime package dependencies or background network operation. The route scene schedules temporary animation frames for the light pass. It cancels the previous frame chain when a new draw or pass supersedes it, and cancels its frame on disconnect. Numeric helper bars use CSS transitions instead of a persistent JavaScript render loop. Reduced motion shows the result without decorative travel or easing.

## Exercise a realistic comparison

1. Load Route Plates directly, then from the gallery at the same viewport. Compare startup and the first usable click, not only total transferred markup.
2. Set the same route and use **Carry light** twice in quick succession. Look for one accepted sequence and no duplicate news from the host event. Repeat after changing the route mid-preview.
3. Repeat with reduced motion. Read the same ordered records and final label, even though there is no traveling light. For the numeric helpers, verify the text and accepted value before judging a transition.
4. Remove and remount a component in the consuming application. Measure with the same input and environment; don't assume an idle page that is hidden by the browser proves cleanup.

Record browser, hardware, viewport, motion preference, and whether the umbrella or standalone entry was used. Separate uncompressed module sizes, network transfers under the current server, and meaningful responsiveness measurements. Do not quote a universal FPS or claim a device benchmark from local Chromium. Treat a report of repeated frames after unmount or a delayed state event as an actionable regression and test it explicitly.

See [test evidence](VERIFICATION.md), [compatibility](../COMPATIBILITY.md), and the [support checklist](../SUPPORT.md).
