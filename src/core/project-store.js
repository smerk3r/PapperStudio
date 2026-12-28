const STORAGE_KEY = 'papper-studio-project';
const clamp = (value, min, max, fallback) => {
  const number = Number(value);
  return Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : fallback;
};

export function normalizeProjectDocument(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new TypeError('Project must be a JSON object.');
  }
  const sourcePatterns = input.patterns;
  if (!sourcePatterns || typeof sourcePatterns !== 'object' || Array.isArray(sourcePatterns)) {
    throw new TypeError('Project patterns are missing.');
  }
  const entries = Object.entries(sourcePatterns);
  if (entries.length === 0) throw new TypeError('Project has no patterns.');
  const patterns = {};
  for (const [name, row] of entries) {
    if (!name.trim() || !Array.isArray(row) || row.length !== 16) {
      throw new TypeError('Pattern "' + name + '" must contain exactly 16 steps.');
    }
    patterns[name] = row.map((step) => (step ? 1 : 0));
  }
  const tracks = Array.isArray(input.tracks)
    ? [...new Set(input.tracks.filter((track) => typeof track === 'string').map((track) => track.trim()).filter(Boolean))]
    : [];
  if (tracks.length === 0) throw new TypeError('Project must contain at least one track.');
  const notesInput = input.notes ?? [];
  if (!Array.isArray(notesInput)) throw new TypeError('Project notes must be an array.');
  const notes = notesInput.map((note) => {
    const x = Number(note?.x);
    const y = Number(note?.y);
    if (!Number.isFinite(x) || !Number.isFinite(y) || x < 0 || x > 15 || y < 0 || y > 12) {
      throw new TypeError('A piano-roll note is outside the supported grid.');
    }
    return { x, y };
  });
  const sourceEffects = input.effects && typeof input.effects === 'object' ? input.effects : {};
  const effects = {
    pitch: clamp(sourceEffects.pitch, -24, 24, 0),
    echo: clamp(sourceEffects.echo, 0, 1, 0),
    reverb: clamp(sourceEffects.reverb, 0, 1, 0),
    filter: clamp(sourceEffects.filter, 200, 20000, 12000)
  };
  return { app: 'Papper Studio', version: 1, bpm: clamp(input.bpm, 40, 240, 124), patterns, tracks, notes, effects };
}

export function buildProjectSnapshot(state) {
  return normalizeProjectDocument({
    app: 'Papper Studio',
    version: 1,
    bpm: state.bpm,
    patterns: state.patterns,
    tracks: state.tracks,
    notes: state.notes,
    effects: state.effects
  });
}

export function parseProjectDocument(raw) {
  const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
  return normalizeProjectDocument(parsed);
}

export function saveProject(storage, project) {
  const document = normalizeProjectDocument(project);
  storage.setItem(STORAGE_KEY, JSON.stringify(document));
  return document;
}

export function loadProject(storage) {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    return raw ? parseProjectDocument(raw) : null;
  } catch {
    return null;
  }
}

export { STORAGE_KEY };
