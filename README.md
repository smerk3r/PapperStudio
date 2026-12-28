# Papper Studio

**Papper Studio** is an original, desktop-first browser DAW prototype for beat making, arranging, voice recording and sound shaping.

## Run locally
- Install Node.js 20+
- Run `npm install`
- Run `npm run dev`
- Open the local URL printed by Vite

## Included in the first foundation
- 16-step sequencer with kick, snare, hi-hat and bass
- BPM transport, play and stop
- Piano-roll note placement and playlist sketch
- Mixer controls: volume, mute and solo
- Microphone permission, input/output device listing and recording takes
- Pitch playback-rate shift, echo and filter controls
- Local project save for patterns, tempo, notes and effect values
- WAV export of the built-in sequencer pattern
- GitHub Actions build artifact

## Known limitations
This is an early working foundation, not a finished professional DAW. Pitch shifting is currently a basic playback-rate style shift, not formant-preserving pitch correction or high-quality time stretching. The reverb control is a placeholder for a dedicated convolution/reverb engine. The first WAV export renders the built-in sequencer voices, not microphone takes or the full live effects chain. Output-device routing depends on browser support for `AudioContext.setSinkId`. Microphone access requires HTTPS or localhost and user permission.

## Build
`npm run build` creates the production site in `dist/`.
