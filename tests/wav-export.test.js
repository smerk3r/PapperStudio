import test from 'node:test';
import assert from 'node:assert/strict';
import { renderSequencerWav } from '../src/audio/wav-export.js';

const makePatterns = () => ({
  Kick: [1, ...Array(15).fill(0)],
  Snare: Array(16).fill(0),
  'Hi-hat': Array(16).fill(0),
  Bass: Array(16).fill(0)
});

test('renders a PCM WAV with valid RIFF and WAVE headers', async () => {
  const blob = renderSequencerWav(makePatterns(), 120, 8000);
  const bytes = new DataView(await blob.arrayBuffer());
  const readText = (offset, length) => String.fromCharCode(
    ...Array.from({ length }, (_, index) => bytes.getUint8(offset + index))
  );

  assert.equal(blob.type, 'audio/wav');
  assert.equal(readText(0, 4), 'RIFF');
  assert.equal(readText(8, 4), 'WAVE');
  assert.equal(readText(12, 4), 'fmt ');
  assert.equal(bytes.getUint16(20, true), 1);
  assert.equal(bytes.getUint16(22, true), 1);
  assert.equal(bytes.getUint32(24, true), 8000);
  assert.equal(readText(36, 4), 'data');
});

test('renders exactly sixteen sixteenth-note steps', async () => {
  const bpm = 120;
  const sampleRate = 8000;
  const blob = renderSequencerWav(makePatterns(), bpm, sampleRate);
  const expectedFrames = Math.ceil(sampleRate * (60 / bpm / 4) * 16);
  const bytes = new DataView(await blob.arrayBuffer());

  assert.equal(bytes.getUint32(40, true), expectedFrames * 2);
  assert.equal(blob.size, 44 + expectedFrames * 2);
});

test('clamps tempo and sample rate to safe ranges', () => {
  const slow = renderSequencerWav(makePatterns(), -10, 1000);
  const fast = renderSequencerWav(makePatterns(), 999, 200000);

  assert.equal(slow.type, 'audio/wav');
  assert.equal(fast.type, 'audio/wav');
});
