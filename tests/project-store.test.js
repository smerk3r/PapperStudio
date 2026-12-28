import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STORAGE_KEY,
  buildProjectSnapshot,
  loadProject,
  normalizeProjectDocument,
  parseProjectDocument,
  saveProject
} from '../src/core/project-store.js';

const makeProject = (overrides = {}) => ({
  app: 'Papper Studio',
  version: 1,
  bpm: 128,
  patterns: {
    Kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
    Snare: Array(16).fill(0),
    'Hi-hat': Array(16).fill(1),
    Bass: Array(16).fill(0)
  },
  tracks: ['Drums', 'Bass'],
  notes: [{ x: 2, y: 5 }],
  effects: { pitch: 2, echo: 0.25, reverb: 0, filter: 9000 },
  ...overrides
});

test('normalizes BPM and effect values into supported ranges', () => {
  const project = normalizeProjectDocument(makeProject({
    bpm: 999,
    effects: { pitch: -80, echo: 4, reverb: -2, filter: 50000 }
  }));
  assert.equal(project.bpm, 240);
  assert.deepEqual(project.effects, { pitch: -24, echo: 1, reverb: 0, filter: 20000 });
});

test('keeps every sequencer row and piano-roll note in a snapshot', () => {
  const project = buildProjectSnapshot(makeProject());
  assert.deepEqual(Object.keys(project.patterns), ['Kick', 'Snare', 'Hi-hat', 'Bass']);
  assert.deepEqual(project.notes, [{ x: 2, y: 5 }]);
});

test('rejects malformed 16-step rows and out-of-grid notes', () => {
  assert.throws(() => normalizeProjectDocument(makeProject({
    patterns: { Kick: [1, 0, 1] }
  })), /exactly 16 steps/);
  assert.throws(() => normalizeProjectDocument(makeProject({
    notes: [{ x: 16, y: 1 }]
  })), /outside the supported grid/);
});

test('imports a validated project document from JSON', () => {
  const imported = parseProjectDocument(JSON.stringify(makeProject()));
  assert.equal(imported.bpm, 128);
  assert.equal(imported.patterns.Kick.length, 16);
  assert.equal(imported.app, 'Papper Studio');
});

test('saves and restores projects using browser-style storage', () => {
  const memory = new Map();
  const storage = {
    setItem(key, value) { memory.set(key, value); },
    getItem(key) { return memory.get(key) ?? null; }
  };
  saveProject(storage, makeProject());
  assert.equal(memory.has(STORAGE_KEY), true);
  assert.deepEqual(loadProject(storage).notes, [{ x: 2, y: 5 }]);
});

test('returns null when saved project data is corrupted', () => {
  const storage = { getItem: () => '{not json' };
  assert.equal(loadProject(storage), null);
});
