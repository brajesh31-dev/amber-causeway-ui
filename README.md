# Amber Causeway UI

**Three tactile, browser-native instruments in a fictional bridge-light workshop.**

Start with amber plates over rain-dark water. Put checkpoints in the order you want, let a light trace that path, then compare a signal interval and a light bank's reserve. Each instrument is useful without its animated preview, and can be installed without bringing the other two controls into your application.

![Light being carried between plates in the standalone route editor](docs/visuals/bridge-study.png)

| Instrument | Standalone | Individual package |
| --- | --- | --- |
| Route plates | [Open Route Plates](https://brajesh31-dev.github.io/amber-causeway-ui/route-plates/) | `@brajesh31-dev/amber-causeway-ui-route-plates` |
| Pulse window | [Open Pulse Window](https://brajesh31-dev.github.io/amber-causeway-ui/pulse-window/) | `@brajesh31-dev/amber-causeway-ui-pulse-window` |
| Light budget | [Open Light Budget](https://brajesh31-dev.github.io/amber-causeway-ui/light-budget/) | `@brajesh31-dev/amber-causeway-ui-light-budget` |

[![Pages verification](https://github.com/brajesh31-dev/amber-causeway-ui/actions/workflows/pages.yml/badge.svg)](https://github.com/brajesh31-dev/amber-causeway-ui/actions/workflows/pages.yml) [![MIT license](https://img.shields.io/badge/License-MIT-cb8b43)](LICENSE)

[Live instruments](https://brajesh31-dev.github.io/amber-causeway-ui/) · [v1.0.0 downloads](https://github.com/brajesh31-dev/amber-causeway-ui/releases/tag/v1.0.0) · [GitHub Packages](https://github.com/brajesh31-dev/amber-causeway-ui/packages)

## Contents

- [Try the three instruments](#try-the-three-instruments)
- [Run it](#run-it)
- [Install](#install)
- [Use accepted state in an application](#use-accepted-state-in-an-application)
- [What gets verified](#what-gets-verified)
- [Project guides](#project-guides)
- [Community and ownership](#community-and-ownership)

## Try the three instruments

- **Route Plates:** move High span ahead of West bank, then select **Carry light**. The path redraws for the new order. Carry light plays a preview and does not edit the route. Entry and Exit stay required at either end.
- **Pulse Window:** set a 1,000 ms cycle, 250 ms on, and a 25% maximum duty. The setting is exactly within the limit. Increase the on interval by 1 ms to cross the limit; set it above 1,000 ms to see invalid timing reported separately.
- **Light Budget:** set a 100 W supply, five 10 W fixtures, and a 50 W reserve. The load is 50 W, the remaining supply is 50 W, and spare headroom after reserve is 0 W. Increase the reserve to 51 W to see a 1 W shortfall.

These are browser controls and illustrative calculations. They do not control equipment or establish a compliant electrical design. The text results remain available without watching the SVG animation.

## Run it

Use Node 22 or newer:

```sh
npm ci --ignore-scripts
npm run build
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Open `http://127.0.0.1:8080/` or one of the three standalone routes. The browser modules have no runtime dependencies. The development dependencies run the build and its verification. Use HTTP for module loading, not `file://`.

## Install

Configure the `@brajesh31-dev` scope for `https://npm.pkg.github.com` and authenticate via GitHub. Install the kit with `npm install @brajesh31-dev/amber-causeway-ui@1.0.0` or use one package from the table. Do not commit credentials. For a no-registry install, take a standalone archive from the [tagged release](https://github.com/brajesh31-dev/amber-causeway-ui/releases/tag/v1.0.0), verify it against that release's SHA256SUMS, and install the local archive or serve the included component module. Importing an umbrella subpath does not turn the umbrella into a separate package. GitHub Packages is not npmjs.com.

## Use accepted state in an application

The drawing helps explain what changed; the documented property and event tell the host what actually changed. For Route Plates, the host receives a copied array of checkpoints after an editor action. A preview pass does not publish a new route. Pulse Window shows whether the timing is meaningful as well as whether it meets the selected limit. Light Budget preserves negative values even when the SVG bar reaches the end of its track.

```mermaid
flowchart LR
    A["Native inputs"] --> B{"Accept edited values?"}
    B -->|Yes| C["Commit and emit accepted state"]
    B -->|No| D["Keep previous value and show guidance"]
    C --> E["Update text and optional geometry"]
    F["Play route preview"] --> E
```

For a consuming application, use the [standalone integration example](https://brajesh31-dev.github.io/amber-causeway-ui/examples/vanilla-js/) to see Light Budget mirror reserve headroom into a named field. It starts with 0 W spare and reports a 1 W shortfall when the reserve is raised from 50 to 51 W. Clear an input and the host still retains the previous accepted value. That distinction matters more than the bar color.

## What gets verified

| Evidence | What it answers |
| --- | --- |
| Numeric contract tests | Are boundary values, required checkpoints, and invalid draft values treated as documented? |
| Chromium checks | Can you edit the real gallery and direct routes with keyboard or touch, and does reduced motion preserve the answer? |
| Isolated npm-format install | Does one archive register only its intended control when installed offline into a clean project? |
| Exact Pages and native security checks | Is the intended source deployed with the reviewed workflows and without unresolved alerts? |
| Tag, checksum, registry and CDN checks | Do pinned downloads and tagged modules still represent the release they claim to represent? |

The [technical verification guide](docs/VERIFICATION.md) explains how to run those checks and what they **do not** certify. This project has no server, user account, network-backed calculation, or equipment integration.

## Project guides

| I want to… | Start here |
| --- | --- |
| Try one instrument and install the right package | [Install](INSTALL.md) · [Quickstart](QUICKSTART.md) |
| Follow real accepted state in another application | [Working example](examples/README.md) · [Interaction contracts](docs/INTERACTION.md) |
| Understand the bridge artwork and its motion | [Design and material](docs/DESIGN_SYSTEM.md) · [Architecture](docs/ARCHITECTURE.md) |
| Verify native input and reduced motion | [Accessibility](ACCESSIBILITY.md) · [Compatibility](COMPATIBILITY.md) |
| Deploy or verify a version | [Deployment](docs/DEPLOYMENT.md) · [Release procedure](RELEASE.md) · [Project checklist](docs/PROJECT-CHECKLIST.md) |
| Report a problem | [Support](SUPPORT.md) · [Private security reports](SECURITY.md) |

For tested limits and evidence, read the [verification guide](docs/VERIFICATION.md), [performance notes](docs/PERFORMANCE.md), [privacy guide](PRIVACY.md), and [limitations](DISCLAIMER.md).

## Community and ownership

Read the [contributor handbook](CONTRIBUTING.md) and [code of conduct](CODE_OF_CONDUCT.md) before opening a PR. See [project decisions](GOVERNANCE.md), [maintenance roles](MAINTAINERS.md), [the roadmap](ROADMAP.md), and [contributor credit](CONTRIBUTORS.md) for how improvements are reviewed. [Authors](AUTHORS.md), [citation metadata](CITATION.cff) and [required notices](NOTICE) remain part of the project record.

Original code and vector artwork © 2026 Brajesh Kumar, MIT.
