import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { transcribe } from '@remotion/install-whisper-cpp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STUDIO_ROOT = path.resolve(__dirname, '..');
const WHISPER_DIR = path.join(STUDIO_ROOT, 'whisper.cpp');
const FPS = 30;

function findFfmpegExe() {
  const compositorDir = path.join(STUDIO_ROOT, 'node_modules', '@remotion');
  const dirs = fs.readdirSync(compositorDir).filter((d) => d.startsWith('compositor-win32'));
  for (const d of dirs) {
    const candidate = path.join(compositorDir, d, 'ffmpeg.exe');
    if (fs.existsSync(candidate)) return candidate;
  }
  return 'ffmpeg';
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
    const win = normalizeArabic(words.slice(i, i + 4).map((w) => w.text).join(' '));
    if (norms.some((k) => k && win.includes(k))) {
      return words[i].startSec;
    }
  }
  return fallbackSec;
}

const TARGETS = [
  {
    id: 'pmp-1-1',
    timingsFile: 'pmp11DraftTimings.json',
    anchors: [
      { id: 'ch02_elab', keywords: ['التفصيل', 'التدريجي', 'عدسه'], minSec: 8 },
      { id: 'ch03_traps', keywords: ['اسباب', 'الفشل', 'اربعه'], minSec: 22 },
      { id: 'ch04_outcome', keywords: ['النجاح', 'المخرج', 'الاثر'], minSec: 38 },
      { id: 'ch05_benefit', keywords: ['الفائده', 'المستدامه', 'بعد التسليم'], minSec: 52 },
      { id: 'ch06_outro', keywords: ['جرب', 'خريطه', 'اكاديمي'], minSec: 65 },
    ],
  },
  { id: 'pmp-3-1', timingsFile: 'pmp31DraftTimings.json', anchors: [{ id: 'ch02_outro', keywords: ['جرب', 'باني', 'اكاديمي'], minSec: 12 }] },
  { id: 'pmp-3-2', timingsFile: 'pmp32DraftTimings.json', anchors: [{ id: 'ch02_outro', keywords: ['جرب', 'اكاديمي', 'جريد'], minSec: 14 }] },
  { id: 'pmp-3-3', timingsFile: 'pmp33DraftTimings.json', anchors: [{ id: 'ch02_outro', keywords: ['جرب', 'اكاديمي', 'جريد'], minSec: 14 }] },
  { id: 'pmp-3-4', timingsFile: 'pmp34DraftTimings.json', anchors: [{ id: 'ch02_outro', keywords: ['جرب', 'اكاديمي', 'جريد'], minSec: 14 }] },
];

async function main() {
  const ffmpeg = findFfmpegExe();
  const tmpDir = path.join(STUDIO_ROOT, 'out', '_whisper_tmp_pmp');
  fs.mkdirSync(tmpDir, { recursive: true });

  for (const t of TARGETS) {
    const mp3 = path.join(STUDIO_ROOT, 'public', 'audio', 'pmp-batch-sample', `${t.id}.mp3`);
    const wav16k = path.join(tmpDir, `${t.id}_16k.wav`);
    execFileSync(ffmpeg, ['-y', '-i', mp3, '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', wav16k], { stdio: 'ignore' });
    const wavBuf = fs.readFileSync(wav16k);
    const totalSec = (wavBuf.length - 44) / (16000 * 2);
    const totalFrames = Math.ceil((totalSec + 0.5) * FPS);

    console.log(`[whisper] ${t.id} (${totalSec.toFixed(2)}s / ${totalFrames}f)...`);
    const res = await transcribe({
      model: 'small',
      whisperPath: WHISPER_DIR,
      whisperCppVersion: '1.5.5',
      inputPath: wav16k,
      language: 'ar',
      tokenLevelTimestamps: true,
    });
    const words = mergeTokensToWords(res.transcription);

    const timingsPath = path.join(STUDIO_ROOT, 'src', 'data', t.timingsFile);
    const timings = JSON.parse(fs.readFileSync(timingsPath, 'utf-8'));

    const starts = [0];
    let prev = 0;
    for (let i = 0; i < t.anchors.length; i++) {
      const a = t.anchors[i];
      const fallback = (totalSec / (t.anchors.length + 1)) * (i + 1);
      const found = Math.max(prev + 2.5, findAnchor(words, a.keywords, Math.max(prev + 2, a.minSec), fallback));
      starts.push(Math.min(totalSec - 2.0, found));
      prev = starts[starts.length - 1];
    }

    const startFrames = starts.map((s) => Math.round(s * FPS));
    for (let i = 0; i < timings.chapters.length; i++) {
      const nextF = i + 1 < startFrames.length ? startFrames[i + 1] : totalFrames;
      timings.chapters[i].durationFrames = Math.max(60, nextF - startFrames[i]);
    }
    timings.totalFrames = timings.chapters.reduce((sum, c) => sum + c.durationFrames, 0);
    fs.writeFileSync(timingsPath, JSON.stringify(timings, null, 2) + '\n');
    console.log(`  -> synced ${t.timingsFile}: totalFrames=${timings.totalFrames}, chapters=${timings.chapters.map((c) => `${c.id}:${c.durationFrames}f`).join(', ')}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
