import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { applyArabicTtsGlossary } from './arabic-tts-glossary.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STUDIO_ROOT = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(STUDIO_ROOT, '..');
const WHISPER_DIR = path.join(STUDIO_ROOT, 'whisper.cpp');
const FPS = 30;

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

function normalizeArabic(str) {
  return str
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[^\u0621-\u064A0-9a-zA-Z\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function mergeTokensToWords(raw) {
  const words = [];
  let cur = null;
  for (const t of raw ?? []) {
    const txt = t.text ?? '';
    if (!txt) continue;
    const startSec = (t.offsets?.from ?? 0) / 1000;
    const endSec = (t.offsets?.to ?? 0) / 1000;
    if (!cur || /^\s/.test(txt)) {
      if (cur && cur.text.trim()) words.push(cur);
      cur = { text: txt.trim(), startSec, endSec };
    } else {
      cur.text += txt;
      cur.endSec = endSec;
    }
  }
  if (cur && cur.text.trim()) words.push(cur);
  return words;
}

function findAnchor(words, keywords, minSec, fallbackSec) {
  const norms = keywords.map(normalizeArabic);
  for (let i = 0; i < words.length; i++) {
    if (words[i].startSec < minSec) continue;
    const win = normalizeArabic(words.slice(i, i + 5).map((w) => w.text).join(' '));
    if (norms.some((k) => k && win.includes(k))) {
      return words[i].startSec;
    }
  }
  return fallbackSec;
}

async function main() {
  const outDir = path.join(STUDIO_ROOT, 'public', 'audio', 'pmp-batch-sample');
  const tmpDir = path.join(STUDIO_ROOT, 'out', '_whisper_tmp_pmp');
  fs.mkdirSync(outDir, { recursive: true });
  fs.mkdirSync(tmpDir, { recursive: true });

  const rawWav = path.join(tmpDir, 'pmp_5_5_raw.wav');
  const wav16k = path.join(tmpDir, 'pmp_5_5_16k.wav');
  const outMp3 = path.join(outDir, 'pmp-5-5.mp3');
  const ffmpeg = findFfmpegExe();

  if (!fs.existsSync(outMp3)) {
    const reg = JSON.parse(fs.readFileSync(path.join(STUDIO_ROOT, 'src', 'data', 'pmpScriptsRegistry.json'), 'utf-8'));
    const rawScript = reg.lessons['pmp-5-5'].script;
    const voweled = applyArabicTtsGlossary(rawScript);

    const apiKey = loadApiKey();
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`;
    console.log('[tts] Generating PMP 5.5 sample audio...');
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

    fs.writeFileSync(rawWav, createWavBuffer(Buffer.from(part.inlineData.data, 'base64'), sampleRate));
    execFileSync(ffmpeg, ['-y', '-i', rawWav, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-c:a', 'libmp3lame', '-b:a', '128k', outMp3], { stdio: 'ignore' });
  } else {
    console.log(`[cache] Reusing ${outMp3}`);
  }

  execFileSync(ffmpeg, ['-y', '-i', outMp3, '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', wav16k], { stdio: 'ignore' });
  const totalSec = Number(((fs.readFileSync(wav16k).length - 44) / 32000).toFixed(2));
  console.log(`[whisper] Transcribing ${totalSec}s...`);

  const whisperExe = path.join(WHISPER_DIR, 'main.exe');
  const whisperModel = path.join(WHISPER_DIR, 'ggml-small.bin');
  const jsonBase = path.join(tmpDir, 'pmp_5_5_whisper');
  execFileSync(whisperExe, ['-f', wav16k, '-m', whisperModel, '-l', 'ar', '-ojf', '-of', jsonBase], { stdio: 'ignore' });
  const result = JSON.parse(fs.readFileSync(`${jsonBase}.json`, 'utf-8'));

  const rawTokens = result.transcription.flatMap((seg) => seg.tokens ?? []);
  const words = mergeTokensToWords(rawTokens);

  const t2 = findAnchor(words, ['هنا بقى', 'الدور الحقيقي', 'التكامل'], totalSec * 0.15, totalSec * 0.22);
  const t3 = findAnchor(words, ['تعالى نحسبها', 'نحسبها بالارقام', 'قدامنا'], t2 + 6, totalSec * 0.44);
  const t4 = findAnchor(words, ['وعشان تعرف', 'فرق بين', 'بيانات اداء العمل'], t3 + 6, totalSec * 0.68);
  const t5 = findAnchor(words, ['القاعده الذهبيه', 'تقدر تطبق', 'اكاديمي'], t4 + 6, totalSec * 0.88);

  const starts = [0, t2, t3, t4, t5].map((s) => Math.round(s * FPS));
  const totalFrames = Math.ceil((totalSec + 0.6) * FPS);
  const ids = ['ch01_hook_clash', 'ch02_integration_role', 'ch03_worked_example', 'ch04_data_info_reports', 'ch05_outro'];

  const chapters = ids.map((id, idx) => {
    const startFrame = starts[idx];
    const endFrame = idx < ids.length - 1 ? starts[idx + 1] : totalFrames;
    return { id, startFrame, durationFrames: Math.max(90, endFrame - startFrame) };
  });

  const timingsPath = path.join(STUDIO_ROOT, 'src', 'data', 'pmp55DraftTimings.json');
  fs.writeFileSync(timingsPath, JSON.stringify({ lessonId: 'pmp-5-5', fps: FPS, totalFrames, chapters }, null, 2), 'utf-8');
  console.log('[synced] Updated pmp55DraftTimings.json:', chapters.map((c) => `${c.id}:${(c.durationFrames / FPS).toFixed(1)}s`).join(', '));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
