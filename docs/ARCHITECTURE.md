# Architecture

Papper Studio is currently a Vite-powered browser application.

## Runtime layers

- **Application shell:** `src/main.js` renders workspace panels and connects UI events.
- **Project domain:** `src/core/project-store.js` normalizes imported data and handles local browser storage.
- **Audio export:** `src/audio/wav-export.js` renders the built-in 16-step pattern into a PCM WAV file.
- **Browser utilities:** `src/utils/download.js` downloads generated files.
- **Presentation:** `src/style.css` contains the workspace layout and component styling.

## Persistence boundaries

Project settings, patterns, mixer track names, Piano Roll notes and effect parameters are stored in browser localStorage. Microphone recordings are currently held in memory during the browser session and are not embedded into exported project JSON.

## Audio boundaries

Live sound generation uses the Web Audio API. The offline WAV renderer is separate and currently renders only the built-in sequencer voices. It does not yet render microphone takes, independent mixer buses or the complete live effect graph.
