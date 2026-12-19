import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STUDIO_ROOT = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(STUDIO_ROOT, '..');

function formatSrtTime(sec) {
  const safe = Math.max(0, sec);
  const ms = Math.round((safe % 1) * 1000);
  const totalSec = Math.floor(safe);
  const s = totalSec % 60;
  const m = Math.floor(totalSec / 60) % 60;
  const h = Math.floor(totalSec / 3600);
  const pad = (n, w = 2) => String(n).padStart(w, '0');
  return `${pad(h)}:${pad(m)}:${pad(s)},${pad(ms === 1000 ? 999 : ms, 3)}`;
}

function splitCleanCues(text, maxWords = 10) {
  const clean = text.replace(/\s+/g, ' ').trim();
  const sentences = clean.split(/(?<=[.،؟!:؛])\s+|\.\.\.\s*/).filter(Boolean);
  const cues = [];
  for (const sent of sentences) {
    const words = sent.trim().split(/\s+/).filter(Boolean);
    for (let i = 0; i < words.length; i += maxWords) {
      const chunk = words.slice(i, i + maxWords).join(' ').trim();
      if (chunk) cues.push(chunk);
    }
  }
  return cues;
}

function extractChaptersFromScript(scriptPath) {
  const src = fs.readFileSync(scriptPath, 'utf-8');
  const match = src.match(/const CHAPTERS = \[([\s\S]*?)\n\];/);
  if (!match) throw new Error(`Could not find CHAPTERS in ${scriptPath}`);
  const block = match[1];
  const entries = [];
  const itemRegex = /id:\s*'([^']+)'[\s\S]*?text:\s*'([^']+)'/g;
  let m;
  while ((m = itemRegex.exec(block)) !== null) {
    entries.push({ id: m[1], text: m[2] });
  }
  return entries;
}

const LESSONS = [
  {
    code: '1-1',
    script: 'scripts/generate-cmrp11-batch-audio.mjs',
    timings: 'src/data/cmrp11MasterTimings.json',
    outSrt: 'out/cmrp-1-1-masterclass.srt',
    delivSrt: 'deliverables/youtube/cmrp-1-1/GridFix_CMRP_1_1_Subtitles_AR.srt',
  },
  {
    code: '1-2',
    script: 'scripts/generate-cmrp12-batch-audio.mjs',
    timings: 'src/data/cmrp12MasterTimings.json',
    outSrt: 'out/cmrp-1-2-masterclass.srt',
    delivSrt: 'deliverables/youtube/cmrp-1-2/GridFix_CMRP_1_2_Subtitles_AR.srt',
  },
  {
    code: '2-1',
    script: 'scripts/generate-cmrp21-single-audio.mjs',
    timings: 'src/data/cmrp21MasterTimings.json',
    outSrt: 'out/cmrp-2-1-masterclass.srt',
    delivSrt: 'deliverables/youtube/cmrp-2-1/GridFix_CMRP_2_1_Subtitles_AR.srt',
  },
  {
    code: '2-2',
    script: 'scripts/generate-cmrp22-single-audio.mjs',
    timings: 'src/data/cmrp22MasterTimings.json',
    outSrt: 'out/cmrp-2-2-masterclass.srt',
    delivSrt: 'deliverables/youtube/cmrp-2-2/GridFix_CMRP_2_2_Subtitles_AR.srt',
  },
  {
    code: '2-3',
    script: 'scripts/generate-cmrp23-single-audio.mjs',
    timings: 'src/data/cmrp23MasterTimings.json',
    outSrt: 'out/cmrp-2-3-masterclass.srt',
    delivSrt: 'deliverables/youtube/cmrp-2-3/GridFix_CMRP_2_3_Subtitles_AR.srt',
  },
  {
    code: '2-4',
    script: 'scripts/generate-cmrp24-single-audio.mjs',
    timings: 'src/data/cmrp24MasterTimings.json',
    outSrt: 'out/cmrp-2-4-masterclass.srt',
    delivSrt: 'deliverables/youtube/cmrp-2-4/GridFix_CMRP_2_4_Subtitles_AR.srt',
  },
  {
    code: '3-1',
    script: 'scripts/generate-cmrp31-single-audio.mjs',
    timings: 'src/data/cmrp31MasterTimings.json',
    outSrt: 'out/cmrp-3-1-masterclass.srt',
    delivSrt: 'deliverables/youtube/cmrp-3-1/GridFix_CMRP_3_1_Subtitles_AR.srt',
  },
];

for (const lesson of LESSONS) {
  const timingsPath = path.join(STUDIO_ROOT, lesson.timings);
  const scriptPath = path.join(STUDIO_ROOT, lesson.script);
  if (!fs.existsSync(timingsPath) || !fs.existsSync(scriptPath)) {
    console.log(`[skip] ${lesson.code} (missing timings or script)`);
    continue;
  }

  const timings = JSON.parse(fs.readFileSync(timingsPath, 'utf-8'));
  const fps = timings.fps || 30;
  const scriptChapters = extractChaptersFromScript(scriptPath);
  const textById = new Map(scriptChapters.map((c) => [c.id, c.text]));

  const cuesOut = [];
  for (const ch of timings.chapters) {
    const text = textById.get(ch.id);
    if (!text) continue;
    const chStartSec = ch.startFrame / fps;
    const chDurSec = ch.durationFrames / fps;
    const cues = splitCleanCues(text, 9);
    const totalChars = cues.reduce((acc, c) => acc + c.length, 0) || 1;
    let cursorSec = chStartSec;
    for (const cue of cues) {
      const cueDur = (cue.length / totalChars) * chDurSec;
      cuesOut.push({
        start: cursorSec,
        end: cursorSec + cueDur,
        text: cue,
      });
      cursorSec += cueDur;
    }
  }

  const srtBody = cuesOut
    .map((c, idx) => `${idx + 1}\n${formatSrtTime(c.start)} --> ${formatSrtTime(c.end)}\n${c.text}\n`)
    .join('\n');

  const outPath = path.join(STUDIO_ROOT, lesson.outSrt);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, srtBody, 'utf-8');

  const delivPath = path.join(REPO_ROOT, lesson.delivSrt);
  fs.mkdirSync(path.dirname(delivPath), { recursive: true });
  fs.writeFileSync(delivPath, srtBody, 'utf-8');

  console.log(`[fixed] CMRP ${lesson.code} -> ${cuesOut.length} clean Arabic SRT cues`);
}
