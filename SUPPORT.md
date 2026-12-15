# Support

Use Amber Causeway in the [live gallery](https://brajesh31-dev.github.io/amber-causeway-ui/) or open an isolated demo for Route Plates, Pulse Window, or Light Budget. The gallery shows the current deployed build. If a problem is tied to an installation, reproduce it on the pinned version you actually use.

| Situation | Try first | What to include if it persists |
| --- | --- | --- |
| Standalone page is blank | Serve the folder over HTTP and confirm the module URL | Browser, demo URL, error message, and deployment or package version |
| Packages install fails | Check the scoped GitHub Packages registry and read permissions, or install an official checksummed tarball locally | Package name, exact version, npm version, and sanitized error |
| Route buttons or numeric fields behave unexpectedly | Try the same step on the isolated demo with default values | Starting value, exact keyboard or touch steps, expected value, actual text and event |
| Motion or layout is uncomfortable | Compare with reduced motion and repeat at the affected width | Viewport, browser and motion preference, focus or layout problem, and a short recording if useful |
| A release download differs | Compare the exact filename and SHA-256 to the tag's checksum manifest | Release tag, filename and public checksums; no credentials |

Report a reproducible bug through [GitHub Issues](https://github.com/brajesh31-dev/amber-causeway-ui/issues/new/choose). Make accessibility and performance reports by input method and viewport, not just device model. For a suspected security problem, do not open a public issue; follow [private reporting](SECURITY.md).

The instruments model route order and fictional lighting calculations. They do not control equipment, provide electrical design approval, or retain user sessions. For setup, see [installation](INSTALL.md); for reported interaction limits, see [compatibility](COMPATIBILITY.md).
