# Release process

## Papper Studio 0.1.1 — Early Access

The first production web build passed the automated tests and Vite production build. The release workflow packages the `dist/` folder as ZIP and TAR.GZ archives and uploads them as workflow artifacts.

The connected GitHub integration returned `403 Resource not accessible by integration` when asked to create a GitHub Release. To allow the release action to publish the release, add a repository Actions secret named `RELEASE_TOKEN` containing a fine-grained personal access token scoped to this repository with **Contents: Read and write** permission. Never put the token in source code or commit it.

In GitHub, open **Settings → Secrets and variables → Actions → New repository secret**, name it `RELEASE_TOKEN`, and paste the token there. Then open **Actions → Release Papper Studio → Run workflow**, enter `v0.1.1`, and run it again. The release ZIP and TAR.GZ will also be attached to the workflow run as downloadable artifacts.

These archives are web-build packages, not Windows installers or standalone desktop executables.

## Future releases

1. Merge changes into `main`.
2. Push a version tag such as `v0.1.2`, or manually run the **Release Papper Studio** workflow with that tag.
3. The workflow installs dependencies, runs `npm test`, builds `dist/`, packages the web build and publishes a pre-release.
4. Check the release page and confirm both archives are attached.
