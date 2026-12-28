# Papper Studio

**Papper Studio** is an original browser-based music workspace for sketching beats, arranging ideas, recording microphone takes and shaping sound.

## Start

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the local address printed by Vite. Microphone access requires a secure context: use `localhost` for local work or HTTPS when hosted.

## Build and test

```bash
npm test
npm run build
npm run preview
```

The production website is written to `dist/`.

## Current features

- 16-step pattern sequencer with kick, snare, hi-hat and bass voices.
- BPM transport with play and stop.
- Piano-roll sketch editor and playlist layout.
- Mixer with track mute/solo and level controls.
- Microphone recording through the browser's MediaRecorder API.
- Audio input/output device listing where supported by the browser.
- Project save/load in browser storage, plus JSON import/export.
- WAV export of the built-in 16-step sequencer pattern.
- GitHub Actions build artifact and tag-based release workflow.

## Project structure

- `src/main.js` — application shell, screens and event wiring.
- `src/core/project-store.js` — project validation and local persistence.
- `src/audio/wav-export.js` — offline sequencer WAV rendering.
- `src/utils/download.js` — browser download helper.
- `src/style.css` — visual system and responsive layout.
- `tests/` — automated project-data tests.
- `docs/` — architecture notes and roadmap.
- `.github/workflows/` — continuous build and release automation.

## Create a GitHub Release

Push a version tag such as `v0.1.1`, or open **Actions → Release Papper Studio → Run workflow** and enter the tag. The workflow runs tests, builds `dist/`, creates a ZIP of the web build and publishes it as a GitHub Release asset.

## Known limitations

This is an early DAW foundation, not a finished replacement for FL Studio or another professional DAW. The Piano Roll and Playlist are still sketch-level editors. Mixer controls are not yet wired to independent audio buses. Pitch is a basic playback-rate/semitone adjustment, not high-quality time stretching or formant correction. The reverb control is still a placeholder. WAV export currently renders the built-in sequencer only; it does not yet include recorded microphone takes or the full live effects chain. Output-device routing depends on browser support.

## License

MIT. See [LICENSE](LICENSE).
