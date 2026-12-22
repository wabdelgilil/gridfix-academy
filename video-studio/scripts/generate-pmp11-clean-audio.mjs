import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { applyArabicTtsGlossary } from './arabic-tts-glossary.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STUDIO_ROOT = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(STUDIO_ROOT, '..');

const MODEL = 'gemini-2.5-flash-preview-tts';
const VOICE = 'Charon';

const DIRECTOR_PROMPT =
  'اقرأ النص المحصور بين القوسين المربعين حرفياً بصوت فقط، دون إضافة أي كلمة. ' +
  'الأداء المطلوب: مهندس استشاري مصري خبير وودود يشرح لزملائه بحيوية ووضوح وبطريقة طبيعية مفهومة؛ ' +
  'توقف وقفات تنفّس قصيرة عند علامات الترقيم والفقرات.\n\n';

function loadApiKey() {
  for (const envPath of [path.join(STUDIO_ROOT, '.env'), path.join(REPO_ROOT, '.env')]) {
    if (!fs.existsSync(envPath)) continue;
    for (const line of fs.readFileSync(envPath, 'utf-8').split(/\r?\n/)) {
      const m = line.match(/^\s*GEMINI_API_KEY\s*=\s*(.+)\s*$/);
      if (m) return m[1].replace(/^["']|["']$/g, '').trim();
    }
  }
  throw new Error('GEMINI_API_KEY not found');
}

function findFfmpegExe() {
  const dir = path.join(STUDIO_ROOT, 'node_modules', '@remotion');
  const sub = fs.readdirSync(dir).find((d) => d.startsWith('compositor-win32'));
  return sub ? path.join(dir, sub, 'ffmpeg.exe') : 'ffmpeg';
}

function createWavBuffer(pcmBuffer, sampleRate = 24000) {
  const h = Buffer.alloc(44);
  h.write('RIFF', 0);
  h.writeUInt32LE(36 + pcmBuffer.length, 4);
  h.write('WAVE', 8);
  h.write('fmt ', 12);
  h.writeUInt32LE(16, 16);
  h.writeUInt16LE(1, 20);
  h.writeUInt16LE(1, 22);
  h.writeUInt32LE(sampleRate, 24);
  h.writeUInt32LE(sampleRate * 2, 28);
  h.writeUInt16LE(2, 32);
  h.writeUInt16LE(16, 34);
  h.write('data', 36);
  h.writeUInt32LE(pcmBuffer.length, 40);
  return Buffer.concat([h, pcmBuffer]);
}

async function main() {
  const reg = JSON.parse(fs.readFileSync(path.join(STUDIO_ROOT, 'src', 'data', 'pmpScriptsRegistry.json'), 'utf-8'));
  const rawScript = reg.lessons['pmp-1-1'].script;
  const voweled = applyArabicTtsGlossary(rawScript);

  const apiKey = loadApiKey();
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`;
  console.log('[tts] Generating clean PMP 1.1 narrative audio...');
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: `${DIRECTOR_PROMPT}[${voweled}]` }] }],
      generationConfig: {
        responseModalities: ['AUDIO'],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE } } },
      },
    }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
  const data = await res.json();
  const part = data?.candidates?.[0]?.content?.parts?.find((p) => p?.inlineData?.data);
  if (!part) throw new Error('No audio returned');
  const rateMatch = (part.inlineData.mimeType || '').match(/rate=(\d+)/i);
  const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;

  const outDir = path.join(STUDIO_ROOT, 'public', 'audio', 'pmp-batch-sample');
  const tmpDir = path.join(STUDIO_ROOT, 'out', '_whisper_tmp_pmp');
  fs.mkdirSync(outDir, { recursive: true });
  fs.mkdirSync(tmpDir, { recursive: true });

  const rawWav = path.join(tmpDir, 'pmp_1_1_clean_raw.wav');
  const wav16k = path.join(tmpDir, 'pmp_1_1_clean_16k.wav');
  const outMp3 = path.join(outDir, 'pmp-1-1.mp3');

  fs.writeFileSync(rawWav, createWavBuffer(Buffer.from(part.inlineData.data, 'base64'), sampleRate));
  const ffmpeg = findFfmpegExe();
  execFileSync(ffmpeg, ['-y', '-i', rawWav, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-c:a', 'libmp3lame', '-b:a', '128k', outMp3], { stdio: 'ignore' });
  execFileSync(ffmpeg, ['-y', '-i', outMp3, '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', wav16k], { stdio: 'ignore' });

  const dur = ((fs.readFileSync(wav16k).length - 44) / 32000).toFixed(2);
  console.log(`[saved] ${outMp3} (${dur}s)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
