# Install Amber Causeway UI

Choose one of three entry paths. The gallery is an interactive preview. Standalone archives are for consumers who want only one instrument. The umbrella is for consumers who intentionally want the collection or several subpaths.

## 1. Try it without installation

Open [the gallery](https://brajesh31-dev.github.io/amber-causeway-ui/) or jump directly to [Route Plates](https://brajesh31-dev.github.io/amber-causeway-ui/route-plates/), [Pulse Window](https://brajesh31-dev.github.io/amber-causeway-ui/pulse-window/), or [Light Budget](https://brajesh31-dev.github.io/amber-causeway-ui/light-budget/). The gallery follows main. Its [version marker](https://brajesh31-dev.github.io/amber-causeway-ui/version.json) tells you the deployed SHA. Do not pin your application to an unversioned Pages URL.

## 2. Install a named package from GitHub Packages

Configure only this scope in your project's npm configuration:

~~~ini
@brajesh31-dev:registry=https://npm.pkg.github.com
~~~

Use a supported read-only Packages credential in the npm client. Keep it in a user-level configuration or a secret store and never commit the token. If your install would otherwise reach public npm, check which registry owns this scope before interpreting a not-found response.

~~~sh
npm install @brajesh31-dev/amber-causeway-ui-route-plates@1.0.0
# Or install the whole library:
npm install @brajesh31-dev/amber-causeway-ui@1.0.0
~~~

In a browser entry point, import the matching module for its custom-element registration. Use `@brajesh31-dev/amber-causeway-ui-route-plates` for the independent package or `@brajesh31-dev/amber-causeway-ui/route-plates` for the umbrella subpath; only the independent install omits the other controls' packaged bytes. The two other standalone package suffixes are `pulse-window` and `light-budget`.

## 3. Install a checksummed archive or serve source files

Download files from the [v1.0.0 release](https://github.com/brajesh31-dev/amber-causeway-ui/releases/tag/v1.0.0). Use the associated `SHA256SUMS` and select the exact line for the filename you downloaded:

~~~sh
grep -F 'brajesh31-dev-amber-causeway-ui-route-plates-1.0.0.tgz' SHA256SUMS | sha256sum --check -
npm install --offline --ignore-scripts ./brajesh31-dev-amber-causeway-ui-route-plates-1.0.0.tgz
~~~

Run inside an npm consumer project that already has its normal dependencies if using offline mode. The library itself requires no dependency fetch. For self-hosted browser modules, preserve their relative paths and serve them over HTTP using a JavaScript module content type. No runtime credentials are needed to serve licensed source files you already have. Do not use `file://` to test module loading.

## Development and troubleshooting

Use Node 22 or newer for the checked-in development commands. CI uses Node 24. From a checkout, run `npm ci --ignore-scripts` and `npm run build`. See [QUICKSTART.md](QUICKSTART.md) for the first integration and [SUPPORT.md](SUPPORT.md) for registry or browser failures. Neither GitHub Packages nor a downloaded npm-format archive proves a public npmjs.com release.
