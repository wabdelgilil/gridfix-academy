import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { applyArabicTtsGlossary } from './arabic-tts-glossary.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STUDIO_ROOT = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(STUDIO_ROOT, '..');

const MODEL = 'gemini-2.5-flash-preview-tts';
const VOICE = 'Charon';
const BATCH_IDS = ['pmp-1-1', 'pmp-3-1', 'pmp-3-2', 'pmp-3-3', 'pmp-3-4'];

const DIRECTOR_PROMPT =
  'اقرأ النص المحصور بين القوسين المربعين حرفياً بصوت فقط. ' +
  'الأداء المطلوب: مهندس استشاري مصري خبير وودود يشرح لزملائه بحيوية وطبيعية بشرية؛ ' +
  'توقف وقفة صمت واضحة لمدة ثانيتين ونصف عند كل سطر يحتوي على [PAUSE_SPLIT].\n\n';

function loadApiKey() {
  for (const envPath of [path.join(STUDIO_ROOT, '.env'), path.join(REPO_ROOT, '.env')]) {
    if (!fs.existsSync(envPath)) continue;
    const lines = fs.readFileSync(envPath, 'utf-8').split(/\r?\n/);
    for (const line of lines) {
      const m = line.match(/^\s*GEMINI_API_KEY\s*=\s*(.+)\s*$/);
      if (m) return m[1].replace(/^["']|["']$/g, '').trim();
    }
  }
  throw new Error('GEMINI_API_KEY not found in .env');
}

function findFfmpegExe() {
  const compositorDir = path.join(STUDIO_ROOT, 'node_modules', '@remotion');
  const dirs = fs.readdirSync(compositorDir).filter((d) => d.startsWith('compositor-win32'));
  for (const d of dirs) {
    const candidate = path.join(compositorDir, d, 'ffmpeg.exe');
    if (fs.existsSync(candidate)) return candidate;
  }
  return 'ffmpeg';
}

function createWavBuffer(pcmBuffer, sampleRate = 24000) {
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + pcmBuffer.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(sampleRate * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write('data', 36);
  header.writeUInt32LE(pcmBuffer.length, 40);
  return Buffer.concat([header, pcmBuffer]);
}

async function synthesizeBatch(apiKey, scriptText) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const payload = {
    contents: [{ parts: [{ text: `${DIRECTOR_PROMPT}[${scriptText}]` }] }],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE } } },
    },
  };
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Gemini TTS HTTP ${res.status}: ${await res.text()}`);
  const data = await res.json();
  const part = data?.candidates?.[0]?.content?.parts?.find((p) => p?.inlineData?.data);
  if (!part) throw new Error('No audio inlineData returned from Gemini TTS');
  const mimeType = part.inlineData.mimeType || 'audio/L16;codec=pcm;rate=24000';
  const rateMatch = mimeType.match(/rate=(\d+)/i);
  return { pcmBuffer: Buffer.from(part.inlineData.data, 'base64'), sampleRate: rateMatch ? Number(rateMatch[1]) : 24000 };
}

async function main() {
  const registry = JSON.parse(fs.readFileSync(path.join(STUDIO_ROOT, 'src', 'data', 'pmpScriptsRegistry.json'), 'utf-8'));
  const segments = BATCH_IDS.map((id) => {
    const entry = registry.lessons[id];
    if (!entry) throw new Error(`Missing script for ${id}`);
    return applyArabicTtsGlossary(entry.script);
  });

  const joined = segments.join('\n\n... ... ...\n\n');
  const outDir = path.join(STUDIO_ROOT, 'public', 'audio', 'pmp-batch-sample');
  fs.mkdirSync(outDir, { recursive: true });
  const rawWav = path.join(outDir, 'batch_A_raw.wav');

  if (!fs.existsSync(rawWav)) {
    const apiKey = loadApiKey();
    console.log(`[tts] Calling ${MODEL} ONCE for 5 lessons: ${BATCH_IDS.join(', ')}...`);
    const { pcmBuffer, sampleRate } = await synthesizeBatch(apiKey, joined);
    fs.writeFileSync(rawWav, createWavBuffer(pcmBuffer, sampleRate));
    console.log(`[saved] ${rawWav}`);
  } else {
    console.log(`[cached] Using existing ${rawWav}`);
  }

  const ffmpeg = findFfmpegExe();
  // Detect silence gaps >= 0.8s at -35dB
  const res = spawnSync(ffmpeg, ['-i', rawWav, '-af', 'silencedetect=noise=-35dB:d=0.6', '-f', 'null', '-'], { encoding: 'utf-8' });
  const stderr = res.stderr || '';
  const silenceStarts = [...stderr.matchAll(/silence_start:\s*([\d.]+)/g)].map((m) => Number(m[1]));
  const silenceEnds = [...stderr.matchAll(/silence_end:\s*([\d.]+)/g)].map((m) => Number(m[1]));
  const durMatch = stderr.match(/Duration:\s*(\d+):(\d+):([\d.]+)/);
  const totalSec = durMatch ? Number(durMatch[1]) * 3600 + Number(durMatch[2]) * 60 + Number(durMatch[3]) : 0;

  // Build midpoint split boundaries from the longest silences (excluding trailing silence)
  const gaps = silenceStarts
    .map((s, idx) => ({ start: s, end: silenceEnds[idx] ?? totalSec, len: (silenceEnds[idx] ?? totalSec) - s }))
    .filter((g) => g.start > 3 && g.end < totalSec - 1)
    .sort((a, b) => b.len - a.len)
    .slice(0, BATCH_IDS.length - 1)
    .sort((a, b) => a.start - b.start);

  console.log(`Total batch duration: ${totalSec.toFixed(2)}s | Detected split gaps: ${gaps.length}`);
  const cuts = [0, ...gaps.map((g) => (g.start + g.end) / 2), totalSec];

  for (let i = 0; i < BATCH_IDS.length; i++) {
    const start = cuts[i] ?? 0;
    const end = cuts[i + 1] ?? totalSec;
    const outMp3 = path.join(outDir, `${BATCH_IDS[i]}.mp3`);
    if (end > start + 0.5) {
      execFileSync(ffmpeg, ['-y', '-i', rawWav, '-ss', start.toFixed(3), '-to', end.toFixed(3), '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-c:a', 'libmp3lame', '-b:a', '128k', outMp3], { stdio: 'ignore' });
      console.log(`  -> ${BATCH_IDS[i]}.mp3 : ${(end - start).toFixed(2)}s (${start.toFixed(2)}s .. ${end.toFixed(2)}s)`);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
