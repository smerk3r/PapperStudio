# Release process

1. Merge the changes into `main`.
2. Run the **Release Papper Studio** workflow from the Actions page, entering a version tag such as `v0.1.1`, or push that tag directly.
3. The workflow installs dependencies, runs `npm test`, builds `dist/`, packages the web build as ZIP and TAR.GZ archives, and publishes a pre-release.
4. Check the release page and confirm both archives are attached.

The attached archives contain the production web build. They are not Windows installers or standalone desktop executables.
