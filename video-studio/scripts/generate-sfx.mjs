import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SFX_DIR = path.resolve(__dirname, '..', 'public', 'sfx');
const SR = 24000;

function writeWav(filePath, samplesFloat) {
  const pcm = Buffer.alloc(samplesFloat.length * 2);
  for (let i = 0; i < samplesFloat.length; i++) {
    const clamped = Math.max(-1, Math.min(1, samplesFloat[i]));
    pcm.writeInt16LE(Math.round(clamped * 32767), i * 2);
  }
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(SR, 24);
  header.writeUInt32LE(SR * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write('data', 36);
  header.writeUInt32LE(pcm.length, 40);
  fs.writeFileSync(filePath, Buffer.concat([header, pcm]));
}

function makeShutter() {
  // 0.38s soft low-passed mechanical air whoosh (clean editorial wipe)
  const n = Math.floor(SR * 0.38);
  const out = new Float32Array(n);
  let lp = 0;
  for (let i = 0; i < n; i++) {
    const t = i / n;
    const env = Math.sin(t * Math.PI) * Math.pow(1 - t * 0.35, 1.5);
    const noise = Math.random() * 2 - 1;
    const alpha = 0.04 + Math.sin(t * Math.PI) * 0.12;
    lp = lp + alpha * (noise - lp);
    const body = Math.sin(2 * Math.PI * (140 + t * 90) * (i / SR)) * 0.18;
    out[i] = (lp * 0.85 + body) * env * 0.65;
  }
  return out;
}

function makeTick() {
  // 0.06s crisp Braun/mechanical precision tick
  const n = Math.floor(SR * 0.06);
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const env = Math.exp(-t * 95);
    out[i] = (Math.sin(2 * Math.PI * 1150 * t) * 0.6 + Math.sin(2 * Math.PI * 2300 * t) * 0.25) * env * 0.55;
  }
  return out;
}

function makeChime() {
  // 0.48s warm two-note confirmation chime (C5 -> G5) for Exam Answer Reveal
  const n = Math.floor(SR * 0.48);
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const n1 = Math.sin(2 * Math.PI * 523.25 * t) * Math.exp(-t * 7.5);
    const n2 = t > 0.09 ? Math.sin(2 * Math.PI * 783.99 * (t - 0.09)) * Math.exp(-(t - 0.09) * 6.5) : 0;
    out[i] = (n1 * 0.45 + n2 * 0.55) * 0.5;
  }
  return out;
}

fs.mkdirSync(SFX_DIR, { recursive: true });
writeWav(path.join(SFX_DIR, 'shutter.wav'), makeShutter());
writeWav(path.join(SFX_DIR, 'tick.wav'), makeTick());
writeWav(path.join(SFX_DIR, 'chime.wav'), makeChime());
console.log('Generated studio Micro SFX WAVs in', SFX_DIR);
