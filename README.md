# Amber Causeway UI

A midnight bridge-light design booth: amber plates over rain-dark water. The highlighted path carries light from required entry to exit as you edit the route.

![Light being carried between plates in the standalone route editor](docs/visuals/bridge-study.png)

| Instrument | Standalone | Individual package |
| --- | --- | --- |
| Route plates | [Try](./route-plates/index.html) | `@brajesh31-dev/amber-causeway-ui-route-plates` |
| Pulse window | [Try](./pulse-window/index.html) | `@brajesh31-dev/amber-causeway-ui-pulse-window` |
| Light budget | [Try](./light-budget/index.html) | `@brajesh31-dev/amber-causeway-ui-light-budget` |

[Live instruments](https://brajesh31-dev.github.io/amber-causeway-ui/) · [Versioned downloads](https://github.com/brajesh31-dev/amber-causeway-ui/releases)

## Contents

- [Run it](#run-it)
- [Install](#install)
- [Project guides](#project-guides)

## Run it

`npm ci && npm run build`; serve `dist/` with any static HTTP server. Load the kit or each individual component as an ES module. No runtime dependencies.

## Install

Configure the `@brajesh31-dev` scope for `https://npm.pkg.github.com` and authenticate via GitHub. Install the kit with `npm install @brajesh31-dev/amber-causeway-ui@1.0.0` or use one package from the table. Do not commit credentials. Browser users can use the tagged release archives without a bundler.

## Project guides

[Architecture](docs/ARCHITECTURE.md) · [Contributing](CONTRIBUTING.md) · [Release procedure](RELEASE.md) · [API and behavior](docs/INTERACTION.md) · [Accessibility](ACCESSIBILITY.md) · [Verification](docs/VERIFICATION.md)

Original code and vector artwork © 2026 Brajesh Kumar, MIT.
