function deterministicNoise(sampleIndex, salt) {
  const value = Math.sin((sampleIndex + 1) * 12.9898 + salt * 78.233) * 43758.5453;
  return (value - Math.floor(value)) * 2 - 1;
}

export function renderSequencerWav(patterns, bpm, sampleRate = 44100) {
  const safeBpm = Math.min(240, Math.max(40, Number(bpm) || 124));
  const safeRate = Math.min(96000, Math.max(8000, Math.round(sampleRate)));
  const stepDuration = 60 / safeBpm / 4;
  const frameCount = Math.ceil(safeRate * stepDuration * 16);
  const buffer = new ArrayBuffer(44 + frameCount * 2);
  const view = new DataView(buffer);
  const writeText = (offset, text) => {
    for (let index = 0; index < text.length; index += 1) view.setUint8(offset + index, text.charCodeAt(index));
  };
  writeText(0, 'RIFF');
  view.setUint32(4, 36 + frameCount * 2, true);
  writeText(8, 'WAVE');
  writeText(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, safeRate, true);
  view.setUint32(28, safeRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeText(36, 'data');
  view.setUint32(40, frameCount * 2, true);
  const pcm = new Int16Array(buffer, 44);
  const kick = patterns?.Kick ?? [];
  const snare = patterns?.Snare ?? [];
  const hats = patterns?.['Hi-hat'] ?? [];
  const bass = patterns?.Bass ?? [];
  for (let index = 0; index < frameCount; index += 1) {
    const time = index / safeRate;
    const step = Math.floor(time / stepDuration) % 16;
    const localTime = time - Math.floor(time / stepDuration) * stepDuration;
    let sample = 0;
    if (kick[step]) {
      sample += Math.sin(2 * Math.PI * (135 - 88 * Math.min(1, localTime / 0.14)) * localTime) * Math.exp(-localTime * 18) * 0.72;
    }
    if (snare[step] && localTime < 0.18) sample += deterministicNoise(index, 1) * Math.exp(-localTime * 22) * 0.2;
    if (hats[step] && localTime < 0.055) sample += deterministicNoise(index, 2) * Math.exp(-localTime * 65) * 0.085;
    if (bass[step]) sample += Math.sin(2 * Math.PI * 55 * time) * Math.exp(-localTime * 7) * 0.18;
    pcm[index] = Math.round(Math.max(-1, Math.min(1, sample)) * 32767);
  }
  return new Blob([buffer], { type: 'audio/wav' });
}
