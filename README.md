# Papper Studio

**Papper Studio** is an original music workspace for sketching beats, arranging ideas, recording microphone takes and shaping sound. It runs in a browser and as a Windows desktop app.

## Windows download

The GitHub Release contains two Windows x64 executables:

- **Papper Studio Setup** — interactive per-user installer with optional install location and Start Menu / desktop shortcuts.
- **Papper Studio Portable** — a single executable that runs without installation.

The first Windows build is unsigned. Windows SmartScreen may show a first-run warning for a new unsigned application.

## Run in a browser

Requirements: Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open the local address printed by Vite. Microphone access requires a secure context: use `localhost` for local work or HTTPS when hosted.

## Run the desktop app locally

```bash
npm install
npm start
```

The start script builds the web interface and opens it in Electron.

## Build and test

```bash
npm test
npm run build
npm run package:win
```

The Windows executables are written to `release/`.

## Current features

- 16-step pattern sequencer with kick, snare, hi-hat and bass voices.
- BPM transport with play and stop.
- Piano-roll sketch editor and playlist layout.
- Mixer with track mute/solo and level controls.
- Microphone recording through the browser's MediaRecorder API.
- Audio input/output device listing where supported by the runtime.
- Project save/load in browser storage, plus JSON import/export.
- WAV export of the built-in 16-step sequencer pattern.
- Electron desktop shell with isolated renderer and audio-only microphone permission.
- GitHub Actions Windows packaging for NSIS installer and portable EXE.

## Project structure

- `src/main.js` — application shell, screens and event wiring.
- `src/core/project-store.js` — project validation and local persistence.
- `src/audio/wav-export.js` — offline sequencer WAV rendering.
- `src/utils/download.js` — browser download helper.
- `electron/main.cjs` — secure desktop main process and audio permission handling.
- `build/icon.ico` — Windows application icon.
- `tests/` — automated project-data and WAV tests.
- `docs/` — architecture, roadmap and desktop-build notes.
- `.github/workflows/` — continuous build and Windows release automation.

## Create a release

Push a version tag such as `v0.1.2`, or open **Actions → Release Papper Studio → Run workflow** and enter the tag. The workflow runs tests, builds the renderer, packages both Windows executables, and publishes them with the browser archives.

## Known limitations

This is an Early Access DAW foundation, not a finished replacement for FL Studio or another professional DAW. The Piano Roll and Playlist are still sketch-level editors. Mixer controls are not yet wired to independent audio buses. Pitch is a basic playback-rate/semitone adjustment, not high-quality time stretching or formant correction. The reverb control is still a placeholder. WAV export currently renders the built-in sequencer only; it does not yet include recorded microphone takes or the full live effects chain. Output-device routing depends on runtime support.

## License

MIT. See [LICENSE](LICENSE).
