# Contributing to Amber Causeway UI

Amber Causeway is a three-instrument browser workshop, not a hardware controller. A useful contribution makes a control easier to operate or integrate, tightens a release check, or removes a real documentation gap. Read the [interaction contract](docs/INTERACTION.md) and [design guide](docs/DESIGN_SYSTEM.md) before changing any visuals or public state.

## Reproduce on the right entry point

Start with the [live gallery](https://brajesh31-dev.github.io/amber-causeway-ui/). Open the affected instrument directly as well. If the isolated route works but the gallery does not, check the umbrella registration and page styling before touching the instrument. If installed code differs from Pages, name the channel and exact version; Pages follows main and does not prove anything about the pinned package.

For behavior reports, include what happened to the value, focus, accompanying text, and public event. A video helps explain choreography but cannot show whether an incorrect event was emitted. For an install report, include the scoped package name or tarball filename, Node version, and nonsecret error. Do not send real credentials or put a vulnerability in a public issue.

## Development setup

From the repository root, use Node 22 or newer. CI uses Node 24 for the hosted browser, packaging and deployment checks.

~~~sh
npm ci --ignore-scripts
npm test
npm run build
npm run test:packages
CHROME_PATH=/path/to/chromium npm run test:browser
~~~

Use the actual Chromium executable, or omit `CHROME_PATH` when a supported browser is installed. See [INSTALL.md](INSTALL.md) for static and package use. Do not commit `node_modules`, temporary release bundles, npm tokens, or `dist`. The source folder for each control is canonical; the generated site and package contents are checked separately.

## Preserve the interaction

1. Use native actions for design decisions. Route Plates must remain usable without dragging; an optional enhancement must not replace reorder buttons or required-endpoint text.
2. Keep validation before commit. An empty or fractional number must not overwrite the last accepted numeric value. An on-window longer than its cycle is different: its values are in range, but its calculated timing is invalid.
3. Make a programmatic write silent unless a new, documented API explicitly says otherwise. User edits dispatch the current snapshot, not a frame from an in-progress drawing.
4. Test the same workflow with keyboard, touch, and reduced motion. A Route Plates preview may be cancelled or replaced without changing the selected order.
5. Verify the individual package registers one tag on a clean page. Do not import the umbrella from inside an independent entry.

## Review and submit

Keep **one changed file per meaningful commit** and continue through the whole change without waiting between commits. In the PR, describe the observed behavior, the expected behavior, and the exact checks run. Say whether a public event, browser path, package export, or asset license changed. Include screenshots only when they add evidence and give text context so the report is still actionable without them.

Read the [Code of Conduct](CODE_OF_CONDUCT.md) for community expectations, the [verification guide](docs/VERIFICATION.md) for the full test sequence, and [SECURITY.md](SECURITY.md) for private reporting. Maintainers use the [release checklist](RELEASE.md); merging a change does not authorize retagging or republishing an existing version.
