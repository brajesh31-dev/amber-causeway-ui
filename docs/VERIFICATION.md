# Verification

Use Node 22 or newer. The hosted Pages job runs on Node 24 and keeps Chrome interaction checks separate from numeric and packaging checks.

```sh
npm ci
npm test
npm run build
npm run test:packages
CHROME_PATH=/path/to/chromium npm run test:browser
```

Set `CHROME_PATH` to the actual browser executable, or omit it if a supported system Chrome is found or Playwright's Chromium is installed. The browser suite serves `dist` on loopback. A file opened directly in the browser is not a substitute for the module-loading test.

| Gate | Evidence | What it does not prove |
| --- | --- | --- |
| Node contract tests | Unique required endpoints, invalid timing, reserve boundaries | Browser event delivery or paint |
| Chromium tests | Gallery and isolated routes, keyboard and touch, layer sequence, focus, and reduced motion | Physical-device or full assistive-technology coverage |
| Offline pack and install | Archives contain their own entries and independently register the expected tag | Current authenticated GitHub Packages availability |
| Hosted Pages and version marker | The public site serves the verified build for a specific commit | That the public site and released archives share the same version history |
| GitHub Releases, Packages, and CDN | Check each tagged asset, registry install, and delivery URL separately | Publication to npmjs.com |

For a regression, include the instrument, version or Pages commit, browser, viewport, motion preference, and the shortest sequence that reproduces it. Check the visible result and host event, not just the motion effect. Compare the served `version.json` with the [Pages workflow](https://github.com/brajesh31-dev/amber-causeway-ui/actions/workflows/pages.yml). Keep a docs-only deployment separate from the existing release tag.
