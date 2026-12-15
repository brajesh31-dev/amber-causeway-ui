# Project decisions

Amber Causeway is maintainer-led. Discuss proposals in an issue or PR and include the problem, affected instrument, ordinary browser use case, and how the proposed change can be tested. Keep private disclosures in the channel in [SECURITY.md](SECURITY.md).

| Decision | Evidence expected |
| --- | --- |
| Fix or documentation clarification | A repeatable example and the existing contract the user should see |
| Changed navigation, validation or events | Keyboard/touch evidence, an example consumer and a compatibility note |
| New motion or artwork | Author or source rights, why the motion communicates state, and reduced-motion behavior |
| New dependency, package export or distribution channel | Reason it belongs, permission and security review, and an isolated install test |
| Release | Exact source verification and independent channel evidence from [RELEASE.md](RELEASE.md) |

Keep original paths and public semantics compatible when possible. When a change cannot retain compatibility, document the migration and choose an appropriate new version, rather than changing an old tagged file. Do not close a finding or issue just to obtain a clean checklist. Separate a rejected duplicate or incompatible proposal from a fix that was actually verified.

Review community conduct through [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). Public attribution and licensing decisions use the evidence described in [AUTHORS.md](AUTHORS.md) and [NOTICE](NOTICE).
