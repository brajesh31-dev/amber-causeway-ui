# Release and distribution

This repository currently publishes the gallery on GitHub Pages and distributes a pinned source archive, umbrella tarball, and three independent tarballs on GitHub. GitHub Packages and tagged CDN file delivery are separate verification steps. The [v1.0.0 release](https://github.com/brajesh31-dev/amber-causeway-ui/releases/tag/v1.0.0) is immutable; a docs-only Pages deployment does not require retagging it.

## Gates before a new version

1. Agree on the scope and confirm permissions to publish the content. Preserve the artifacts' licensing notices and do not include credentials, local scratch files, or unrelated source.
2. Check the intended full main SHA and ensure the issue and PR queues are resolved, only main remains after safe branch cleanup, and native alerts are reviewed. A clean workflow job is not a substitute for checking active findings.
3. Verify Pages, CodeQL and content-security workflows at that exact commit. Check the live `version.json` SHA and at least the applicable standalone routes. Run the browser and independent package tests.
4. Update all applicable version manifests and changelog in a new candidate before publishing. Ensure the new tag doesn't already exist. Don't press a release button to see whether it will overwrite something.

## Publish and verify the relevant channels

| Channel | What to verify |
| --- | --- |
| GitHub Release | Dispatch **Publish verified Amber Causeway release** for the already verified exact main SHA. Confirm the tag points to it, not a later revision. Download the source ZIP, four tarballs and SHA256SUMS, then compare named asset hashes. |
| GitHub Packages | **Publish scoped GitHub Packages** uses an already-published tag. It checks registry integrity and installs the scoped versions in a fresh consumer. Check that the umbrella and the three standalone packages resolve their intended entries. |
| GitHub-backed CDN | **Verify tagged GitHub CDN delivery** compares the tagged modules byte-for-byte. A CDN lookup does not establish a registry install. |
| Pages | Check deployment against main, separately from release tags and packages. |
| Public npm | Separate registry and owner-controlled publication. Do not use a GitHub registry result or a local npm tarball as evidence of npmjs.com publication. |

If the package workflow finds that an already published version differs, stop; do not replace the existing bytes. If a tag exists but release assets do not, inspect the exact failure and retain evidence before considering repair. Verify an updated Pages deployment instead of editing an old tag to roll back. See [deployment](docs/DEPLOYMENT.md) and [verification](docs/VERIFICATION.md).
