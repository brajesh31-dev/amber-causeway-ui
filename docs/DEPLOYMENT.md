# Deploy the static site

Amber Causeway's production gallery is [GitHub Pages](https://brajesh31-dev.github.io/amber-causeway-ui/). The deployed site is output of the package's checked-in build. There is no server-side API or container service to deploy.

## Build and preview

~~~sh
npm ci --ignore-scripts
npm test
npm run build
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
~~~

Open the root and at least one of the real standalone routes. Check the module response type and relative paths under the intended project prefix. Keep standalone folders and modules together; copying only their HTML is not enough. The output is regenerated and should not be edited directly or committed to source.

## Evidence on GitHub Pages

The [Pages workflow](https://github.com/brajesh31-dev/amber-causeway-ui/actions/workflows/pages.yml) builds, tests packages and browser interactions, and uploads the allowlisted output from main. Deployment uses the Pages environment; it does not create a second branch. Check the exact Actions build and deploy results, then fetch [version.json](https://brajesh31-dev.github.io/amber-causeway-ui/version.json). Compare its SHA with the intended commit before treating a live route as updated.

A local build without `GITHUB_SHA` has a null local SHA. Do not use that local marker as evidence of a live deploy. A tag and a Pages marker answer different questions: the tag fixes the published artifact, while Pages follows the latest deployed main. If a CDN or browser still serves older bytes, note the mismatch and recheck the canonical page before announcing deployment.

Correct a broken site on main with a tested change or a safe revert. Do not move a release tag to roll back Pages. The [release procedure](../RELEASE.md) covers the separate distribution channels.
