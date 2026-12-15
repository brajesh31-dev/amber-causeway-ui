# Amber Causeway UI

A midnight bridge-light design booth: amber plates over rain-dark water. The highlighted path carries light from required entry to exit as you edit the route.

![Light being carried between plates in the standalone route editor](docs/visuals/bridge-study.png)

| Instrument | Standalone | Individual package |
| --- | --- | --- |
| Route plates | [Try](./route-plates/index.html) | `@brajesh31-dev/amber-causeway-ui-route-plates` |
| Pulse window | [Try](./pulse-window/index.html) | `@brajesh31-dev/amber-causeway-ui-pulse-window` |
| Light budget | [Try](./light-budget/index.html) | `@brajesh31-dev/amber-causeway-ui-light-budget` |

[![Pages verification](https://github.com/brajesh31-dev/amber-causeway-ui/actions/workflows/pages.yml/badge.svg)](https://github.com/brajesh31-dev/amber-causeway-ui/actions/workflows/pages.yml) [![MIT license](https://img.shields.io/badge/License-MIT-cb8b43)](LICENSE)

[Live instruments](https://brajesh31-dev.github.io/amber-causeway-ui/) · [v1.0.0 downloads](https://github.com/brajesh31-dev/amber-causeway-ui/releases/tag/v1.0.0) · [GitHub Packages](https://github.com/brajesh31-dev/amber-causeway-ui/packages)

## Contents

- [Try the three instruments](#try-the-three-instruments)
- [Run it](#run-it)
- [Install](#install)
- [Project guides](#project-guides)

## Try the three instruments

- **Route Plates:** move High span ahead of West bank, then select **Carry light**. The path redraws for the new order. Carry light plays a preview and does not edit the route. Entry and Exit stay required at either end.
- **Pulse Window:** set a 1,000 ms cycle, 250 ms on, and a 25% maximum duty. The setting is exactly within the limit. Increase the on interval by 1 ms to cross the limit; set it above 1,000 ms to see invalid timing reported separately.
- **Light Budget:** set a 100 W supply, five 10 W fixtures, and a 50 W reserve. The load is 50 W, the remaining supply is 50 W, and spare headroom after reserve is 0 W. Increase the reserve to 51 W to see a 1 W shortfall.

These are browser controls and illustrative calculations. They do not control equipment or establish a compliant electrical design. The text results remain available without watching the SVG animation.

## Run it

Use Node 22 or newer:

```sh
npm ci
npm run build
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Open `http://127.0.0.1:8080/` or one of the three standalone routes. The browser modules have no runtime dependencies. The development dependencies run the build and its verification. Use HTTP for module loading, not `file://`.

## Install

Configure the `@brajesh31-dev` scope for `https://npm.pkg.github.com` and authenticate via GitHub. Install the kit with `npm install @brajesh31-dev/amber-causeway-ui@1.0.0` or use one package from the table. Do not commit credentials. For a no-registry install, take a standalone archive from the [tagged release](https://github.com/brajesh31-dev/amber-causeway-ui/releases/tag/v1.0.0), verify it against that release's SHA256SUMS, and install the local archive or serve the included component module. Importing an umbrella subpath does not turn the umbrella into a separate package. GitHub Packages is not npmjs.com.

## Project guides

[Architecture](docs/ARCHITECTURE.md) · [Contributing](CONTRIBUTING.md) · [Release procedure](RELEASE.md) · [API and behavior](docs/INTERACTION.md) · [Accessibility](ACCESSIBILITY.md) · [Verification](docs/VERIFICATION.md) · [Security](SECURITY.md) · [Notices](NOTICE)

Original code and vector artwork © 2026 Brajesh Kumar, MIT.
