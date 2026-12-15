# Security and trust boundaries

The checked-in controls and Pages site are static. There is no login, API service, storage backend, actuator interface, or user upload. That keeps the runtime surface small but does not remove the need to protect the source, CI environment, archives, registry, and host page.

| Boundary | What we rely on | What to check |
| --- | --- | --- |
| Native input to model | Range/shape checks before accepting editor state, with separate marking of impossible timing | Invalid or incomplete input does not overwrite accepted state. Document valid cross-field inputs distinctly from allowed field ranges. |
| SVG and accessible text | Source-owned markup, structured labels, and state readouts | Do not add arbitrary HTML injection points. Keep external consumer data out of unsanitized markup. |
| Host page | Same page can read public values and receive composed events | The host must decide whether to persist, transmit or authorize; the element does not supply an authorization decision. |
| CI source to Pages | Versioned artifact built from the exact verified commit | Validate the artifact and live byte marker; confirm permission changes only where needed. |
| Source to registry or CDN | Exact tag, scoped authentication, integrity compare and verified entry points | Compare the channels separately. Do not publish an existing version with changed package bytes. |

## If a finding is reported

First record the affected surface and exact version privately. Determine whether the issue is at the browser, package, repository, or credential boundary. For an archive mismatch, compare approved public signatures or checksums before attempting install. For a suspected exposed credential, coordinate revocation and service remediation with its owner without putting the credential into diagnostics or chat. Preserving build evidence must not preserve a secret in a shared artifact.

Make a scoped fix, verify it through the affected consumer path, and recheck native alerts and the exact workflow jobs. Where older published bytes are affected, document the affected version and the new safe one instead of rewriting the old release. See [private reporting](../SECURITY.md) and [release procedure](../RELEASE.md). These checks reduce exposure; they are not a certification or a zero-risk guarantee.
