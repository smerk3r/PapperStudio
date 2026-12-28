# Windows desktop build

Papper Studio is packaged with Electron and electron-builder.

## Run locally

```bash
npm install
npm start
```

The start script builds the Vite renderer, then opens the Electron desktop window.

## Build the Windows portable executable

On Windows x64:

```bash
npm install
npm test
npm run build
npm run package:win
```

The output is written to `release/` as a portable EXE that runs without installation.

## Microphone access

Papper Studio requests audio-only media permission from its own app window. The permission handler denies camera, screen-capture and unrelated website permissions. Recording still requires the user to click the app's recording control.

## Distribution notes

The first executable is not code-signed. Windows SmartScreen may show a warning for a new unsigned application. No signing certificate or private key is included in this repository.
