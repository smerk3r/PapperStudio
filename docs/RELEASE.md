# Release process

## Papper Studio 0.1.2 — Windows Early Access

The Windows release workflow runs on a Windows GitHub Actions runner. It executes the test suite, creates the Vite renderer, packages the Electron desktop app as both NSIS Setup.exe and portable.exe, and attaches those files to the GitHub Release along with browser archives.

## Future releases

1. Merge changes into `main`.
2. Push a version tag such as `v0.1.3`, or run **Actions → Release Papper Studio** with that tag.
3. The workflow runs tests and builds the Windows desktop packages.
4. Check the release page and confirm the installer and portable EXE are attached.

The executables are unsigned unless a code-signing certificate is configured separately. Do not commit signing certificates or passwords.
