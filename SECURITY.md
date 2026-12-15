# Security policy

Amber Causeway's scope is the original static browser gallery, supported source and release archives, and scoped GitHub Packages for the three controls and umbrella. The runtime has no dependencies or service credentials, does not contact a calculation service, and is not a hardware interface. A web host and package registry are still separate trust boundaries.

## Report privately

Use [Report a vulnerability](https://github.com/brajesh31-dev/amber-causeway-ui/security/advisories/new). Include the tag or exact commit, component or delivery channel, browser, affected input or behavior, and a safe test case with fictional data. Never attach secrets, private route plans, unrelated account data, or executable samples. Do not put suspected vulnerabilities in the public bug form. If the report form is unavailable, use an already established private channel with the maintainer rather than a public thread.

Open an ordinary [support issue](SUPPORT.md) for non-security problems such as a focus bug, failed local HTTP setup, or a documented compatibility question. A failed import by itself does not imply an integrity problem. If the archive bytes disagree with the official checksum, stop before unpacking or installing it and report the public filename, expected hash, and observed hash.

## Maintainer and consumer responsibilities

- Apply fixes to current supported source and, when necessary, a new release. Do not move or overwrite tags to hide old bytes.
- Verify npm archive integrity and hosted module bytes independently. Scope registry credentials to the GitHub namespace; never expose them in source, examples, URLs, browser JavaScript, or logs.
- Use read-only permission for routine checks and only grant the Pages or package permissions that the relevant jobs need. Review the exact job and permissions before dispatching a write-capable release.
- An embedding application must validate and escape its own external data. Treat events and calculated values as client-side input, not proof that a real device, account, or server accepted anything.
- Check native Dependabot, code, secret, and malware alerts separately from the commit's workflow result. A successful scan job does not prove that no findings exist. Do not publish a scan result by exposing the secret or affected private material.

See [security boundaries and response](docs/SECURITY-BOUNDARIES.md), [compatibility](COMPATIBILITY.md), and [release verification](RELEASE.md).
