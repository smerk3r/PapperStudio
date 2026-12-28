# Release process

## Papper Studio 0.1.1 — Early Access

The first packaged web build is published through GitHub Actions. The release includes the production `dist/` folder in ZIP and TAR.GZ archives. These are web-build packages, not Windows installers or standalone desktop executables.

## Future releases

1. Merge changes into `main`.
2. Push a version tag such as `v0.1.2`, or open **Actions → Release Papper Studio → Run workflow** and enter the tag.
3. The workflow installs dependencies, runs `npm test`, builds `dist/`, packages the web build and publishes a pre-release.
4. Check the release page and confirm both archives are attached.
