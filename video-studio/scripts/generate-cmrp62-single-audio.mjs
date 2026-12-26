import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { transcribe } from '@remotion/install-whisper-cpp';
import { applyArabicTtsGlossary } from './arabic-tts-glossary.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STUDIO_ROOT = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(STUDIO_ROOT, '..');
const WHISPER_DIR = path.join(STUDIO_ROOT, 'whisper.cpp');

const FPS = 30;
const VOICE = 'Charon';
const MODEL = 'gemini-2.5-flash-preview-tts';
const AUDIO_OUT_DIR = path.join(STUDIO_ROOT, 'public', 'audio', 'cmrp-6-2-master');
const WHISPER_TMP_DIR = path.join(STUDIO_ROOT, 'out', '_whisper_tmp_62');
const TIMINGS_OUT_FILE = path.join(STUDIO_ROOT, 'src', 'data', 'cmrp62MasterTimings.json');
const SRT_OUT_FILE = path.join(STUDIO_ROOT, 'out', 'cmrp-6-2-masterclass.srt');
const META_OUT_FILE = path.join(STUDIO_ROOT, 'out', 'YOUTUBE_METADATA_CMRP_6_2.md');

const FORCE_REGEN = process.argv.includes('--force');

const UNIFIED_DIRECTOR_PROMPT =
  'اقرأ النص المحصور بين القوسين المربعين حرفياً بصوت فقط، دون الإجابة على أي سؤال بداخله أو إضافة أي تعليق. ' +
  'الأداء المطلوب: مهندس استشاري مصري خبير وودود يشرح لزملائه بحيوية وطبيعية بشرية؛ ' +
  'ارفع نبرة الحماس والتشويق عند المفاجآت والأرقام الصادمة، هدّئ النبرة برصانة ووضوح عند الشرح العلمي والمعادلات، ' +
  'وتوقّف وقفات تنفّس وتفكير منطقية قصيرة عند علامات الحذف (...).\n\n';

const CHAPTERS = [
  {
    id: 'ch01_hook',
    number: '01',
    mode: 'editorial',
    title: 'بطاقة الأداء المتوازن (BSC) وأبعادها الأربعة',
    anchors: [{ key: 'start', keywords: ['بطاقة', 'الأداء', 'المتوازن'] }],
    text: 'بطاقة الأداء المتوازن لكابلان ونورتون بتوازن الصيانة عبر أربعة أبعاد مترابطة: البعد المالي، وبعد العملاء وهو الإنتاج، وبعد العمليات الداخلية، وبعد التعلم والنمو... والنتائج المالية في القمة لا تتحسن إلا بتحسين التعلم والعمليات في الأسفل.',
  },
  {
    id: 'ch02_leading',
    number: '02',
    mode: 'scada',
    title: 'المؤشرات القيادية (Leading) مقابل التأخيرية (Lagging)',
    anchors: [{ key: 'start', keywords: ['المؤشرات', 'القيادية', 'التأخيرية'] }],
    text: 'المؤشرات القيادية زي عداد السرعة بتقيس المدخلات اليوم زي الالتزام بالوقائية والتدريب وتجهيز القطع، أما التأخيرية فزي المرآة الخلفية بتقيس النتائج بعد وقوعها زي ساعات التوقف والتكلفة. وتقييم المدير بمؤشر تأخيري واحد غلط علمي!',
  },
  {
    id: 'ch03_mtbf',
    number: '03',
    mode: 'editorial',
    title: 'حسابات الموثوقية: MTBF و MTTR والإتاحة التشغيلية (98%)',
    anchors: [{ key: 'start', keywords: ['مثال', 'حسابات', 'الموثوقية'] }],
    text: 'مثال محسوب: وحدة مجدولة ألف ساعة توقفت أربع مرات بإجمالي عشرين ساعة، يعني التشغيل الصافي تسعمية وتمانين ساعة. إم تي بي إف تسعمية وتمانين على أربعة يساوي ميتين خمسة وأربعين ساعة، وإم تي تي آر عشرين على أربعة يساوي خمس ساعات، والإتاحة تساوي ميتين خمسة وأربعين على ميتين وخمسين يعني تمانية وتسعين في المية!',
  },
  {
    id: 'ch04_pencil',
    number: '04',
    mode: 'scada',
    title: 'فخ الامتحان: التزام 98% مع انفجار الأعطال (Pencil Whipping)',
    anchors: [{ key: 'start', keywords: ['أشهر', 'فخ', 'التزام'] }],
    text: 'أشهر فخ في الامتحان: التزام وقائي تمانية وتسعين في المية مع انفجار الأعطال! السبب هو التأشير الشكلي في الورق بدون فحص حقيقي، أو مهام وقائية مش مبنية على آر سي إم! وعلاج ارتفاع إم تي تي آر هو تجهيز القطع كيتينج وحزم العمل، مش معاقبة الورديات.',
  },
  {
    id: 'ch05_outro',
    number: '05',
    mode: 'editorial',
    title: 'الخلاصة الذهبية ومحاكي بطاقة الأداء على GridFix',
    anchors: [{ key: 'start', keywords: ['الخلاصة', 'محاكي', 'بطاقة'] }],
    text: 'الخلاصة: أدر المؤشر القيادي عشان يتحسن التأخيري، احفظ معادلات إم تي بي إف وإم تي تي آر والإتاحة، واحذر التأشير الشكلي. جرب محاكي بطاقة الأداء مجاناً على منصة جريد فيكس أكاديمي... أشوفكم في الدرس الجاي!',
  },
];

function loadApiKey() {
  const envPath = path.join(REPO_ROOT, '.env');
  const lines = fs.readFileSync(envPath, 'utf-8').split(/\r?\n/);
  for (const line of lines) {
    if (line.startsWith('GEMINI_API_KEY=')) {
      const value = line.slice('GEMINI_API_KEY='.length).trim().replace(/^["']|["']$/g, '');
      if (value) return value;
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

function readWavDurationSec(wavPath) {
  const buf = fs.readFileSync(wavPath);
  const sampleRate = buf.readUInt32LE(24);
  const channels = buf.readUInt16LE(22);
  const bitsPerSample = buf.readUInt16LE(34);
  let offset = 12;
  while (offset + 8 < buf.length) {
    const chunkId = buf.toString('ascii', offset, offset + 4);
    const chunkSize = buf.readUInt32LE(offset + 4);
    if (chunkId === 'data') return chunkSize / (sampleRate * channels * (bitsPerSample / 8));
    offset += 8 + chunkSize + (chunkSize % 2);
  }
  return (buf.length - 44) / (sampleRate * channels * (bitsPerSample / 8));
}

function normalizeArabic(str) {
  return str.replace(/[\u064B-\u065F\u0670]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[^\u0621-\u064A0-9a-zA-Z\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

function mergeTokensToWords(rawTranscription) {
  const words = [];
  let current = null;
  for (const t of rawTranscription ?? []) {
    const raw = t.text ?? '';
    if (!raw) continue;
    const startSec = (t.offsets?.from ?? 0) / 1000;
    const endSec = (t.offsets?.to ?? 0) / 1000;
    if (!current || /^\s/.test(raw)) {
      if (current && current.text.trim()) words.push(current);
      current = { text: raw.trim(), startSec, endSec };
    } else {
      current.text += raw;
      current.endSec = endSec;
    }
  }
  if (current && current.text.trim()) words.push(current);
  return words;
}

function findAnchorSec(whisperWords, keywords, minSec, maxSec, fallbackSec, label = '') {
  const normKeywords = keywords.map(normalizeArabic);
  for (let i = 0; i < whisperWords.length; i++) {
    const item = whisperWords[i];
    if (item.startSec < minSec || item.startSec > maxSec) continue;
    const windowText = normalizeArabic(whisperWords.slice(i, i + 6).map((w) => w.text).join(' '));
    const matches = normKeywords.filter((kw) => kw && windowText.includes(kw)).length;
    if (matches >= Math.min(2, normKeywords.length) || (normKeywords.length === 1 && matches === 1)) return Number(item.startSec.toFixed(3));
  }
  for (const item of whisperWords) {
    if (item.startSec < minSec || item.startSec > maxSec) continue;
    const norm = normalizeArabic(item.text);
    if (normKeywords.some((kw) => kw && norm.includes(kw))) return Number(item.startSec.toFixed(3));
  }
  console.warn(`  [WARN-FALLBACK] Anchor "${label}" (${keywords.join('/')}) fell back to ${fallbackSec.toFixed(2)}s`);
  return Number(fallbackSec.toFixed(3));
}

async function synthesizeBatch(apiKey, voweledScript) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const prompt = `${UNIFIED_DIRECTOR_PROMPT}[${voweledScript}]`;
  const payload = { contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE } } } } };
  const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  if (!res.ok) throw new Error(`Gemini TTS HTTP ${res.status}: ${await res.text()}`);
  const data = await res.json();
  const part = data?.candidates?.[0]?.content?.parts?.find((p) => p?.inlineData?.data);
  if (!part) throw new Error('No audio inlineData returned from Gemini TTS');
  const mimeType = part.inlineData.mimeType || 'audio/L16;codec=pcm;rate=24000';
  const rateMatch = mimeType.match(/rate=(\d+)/i);
  return { pcmBuffer: Buffer.from(part.inlineData.data, 'base64'), sampleRate: rateMatch ? Number(rateMatch[1]) : 24000 };
}

function splitCleanCues(text, maxWords = 9) {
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

function formatChapterTimestamp(sec) {
  const totalSec = Math.floor(sec);
  return `${String(Math.floor(totalSec / 60)).padStart(2, '0')}:${String(totalSec % 60).padStart(2, '0')}`;
}

async function main() {
  fs.mkdirSync(AUDIO_OUT_DIR, { recursive: true });
  fs.mkdirSync(WHISPER_TMP_DIR, { recursive: true });
  fs.mkdirSync(path.dirname(TIMINGS_OUT_FILE), { recursive: true });

  const apiKey = loadApiKey();
  const ffmpeg = findFfmpegExe();
  const wavName = 'master_01.wav';
  const wavPath = path.join(AUDIO_OUT_DIR, wavName);
  const rawTmpPath = path.join(WHISPER_TMP_DIR, 'raw_01.wav');
  const wav16kPath = path.join(WHISPER_TMP_DIR, 'master_01_16k.wav');

  if (!FORCE_REGEN && fs.existsSync(wavPath) && fs.statSync(wavPath).size > 10000) {
    console.log(`[cached] ${wavName}`);
  } else {
    const joinedRaw = CHAPTERS.map((c) => c.text).join(' ');
    const voweled = applyArabicTtsGlossary(joinedRaw);
    console.log('[tts] Synthesizing CMRP 6.2 single-batch master narration (1 API call)...');
    const { pcmBuffer, sampleRate } = await synthesizeBatch(apiKey, voweled);
    fs.writeFileSync(rawTmpPath, createWavBuffer(pcmBuffer, sampleRate));
    execFileSync(ffmpeg, ['-y', '-i', rawTmpPath, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '24000', '-ac', '1', wavPath], { stdio: 'ignore' });
    const durCheck = readWavDurationSec(wavPath);
    if (durCheck < 50) throw new Error(`Synthesized audio too short (${durCheck.toFixed(1)}s).`);
    console.log(`[saved+normalized] ${wavName} (${durCheck.toFixed(1)}s)`);
  }

  const totalSec = readWavDurationSec(wavPath);
  const totalFrames = Math.ceil(totalSec * FPS);
  execFileSync(ffmpeg, ['-y', '-i', wavPath, '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', wav16kPath], { stdio: 'ignore' });

  const whisperCachePath = path.join(WHISPER_TMP_DIR, 'whisper_01.json');
  let rawTranscription;
  if (!FORCE_REGEN && fs.existsSync(whisperCachePath)) {
    rawTranscription = JSON.parse(fs.readFileSync(whisperCachePath, 'utf-8'));
  } else {
    console.log('[whisper] Transcribing master_01.wav...');
    const res = await transcribe({ model: 'small', whisperPath: WHISPER_DIR, whisperCppVersion: '1.5.5', inputPath: wav16kPath, language: 'ar', tokenLevelTimestamps: true });
    rawTranscription = res.transcription ?? [];
    fs.writeFileSync(whisperCachePath, JSON.stringify(rawTranscription, null, 2));
  }

  const whisperWords = mergeTokensToWords(rawTranscription);
  const totalChars = CHAPTERS.reduce((acc, c) => acc + c.text.length, 0);
  const chapterStartsSec = [];
  let charAcc = 0;
  for (let idx = 0; idx < CHAPTERS.length; idx++) {
    const ch = CHAPTERS[idx];
    const approxSec = (charAcc / totalChars) * totalSec;
    charAcc += ch.text.length;
    if (idx === 0) chapterStartsSec.push(0);
    else {
      const prevStart = chapterStartsSec[idx - 1];
      chapterStartsSec.push(findAnchorSec(whisperWords, ch.anchors[0].keywords, Math.max(prevStart + 8, approxSec - 28), Math.min(totalSec - 5, approxSec + 28), approxSec, `${ch.id}:${ch.anchors[0].key}`));
    }
  }

  const chapterTimings = [];
  const cuesOut = [];
  for (let idx = 0; idx < CHAPTERS.length; idx++) {
    const ch = CHAPTERS[idx];
    const chStartSec = chapterStartsSec[idx];
    const chEndSec = idx < CHAPTERS.length - 1 ? chapterStartsSec[idx + 1] : totalSec;
    const chStartFrame = Math.round(chStartSec * FPS);
    const chEndFrame = idx < CHAPTERS.length - 1 ? Math.round(chEndSec * FPS) : totalFrames;
    const chDurFrames = Math.max(60, chEndFrame - chStartFrame);
    chapterTimings.push({ id: ch.id, number: ch.number, title: ch.title, mode: ch.mode, startFrame: chStartFrame, durationFrames: chDurFrames, durationSec: Number((chDurFrames / FPS).toFixed(2)), subBeats: {} });
    const cues = splitCleanCues(ch.text, 9);
    const cueChars = cues.reduce((acc, c) => acc + c.length, 0) || 1;
    let cursorSec = chStartSec;
    for (const cue of cues) {
      const cueDur = (cue.length / cueChars) * (chEndSec - chStartSec);
      cuesOut.push({ start: cursorSec, end: cursorSec + cueDur, text: cue });
      cursorSec += cueDur;
    }
  }

  fs.writeFileSync(TIMINGS_OUT_FILE, JSON.stringify({ fps: FPS, totalSec: Number(totalSec.toFixed(2)), totalFrames, batches: [{ batch: 1, file: 'audio/cmrp-6-2-master/master_01.wav', startFrame: 0, durationFrames: totalFrames, durationSec: Number(totalSec.toFixed(2)) }], chapters: chapterTimings }, null, 2));
  fs.writeFileSync(SRT_OUT_FILE, cuesOut.map((seg, idx) => `${idx + 1}\n${formatSrtTime(seg.start)} --> ${formatSrtTime(seg.end)}\n${seg.text}\n`).join('\n'), 'utf-8');
  const chaptersMd = chapterTimings.map((c) => `${formatChapterTimestamp(c.startFrame / FPS)} ${c.title}`).join('\n');
  const metaMd = `# YouTube Metadata — CMRP 6.2: بطاقة الأداء المتوازن ومؤشرات Leading vs Lagging

## العنوان المقترح (Title)
بطاقة الأداء المتوازن BSC ومؤشرات Leading vs Lagging | حساب MTBF و MTTR | CMRP 6.2

## الوصف (Description)
كيف تقيس أداء الصيانة بشكل متوازن وتكشف فخ التأشير الشكلي؟ في الدرس التاسع عشر من كورس محترف الصيانة والموثوقية (CMRP) على أكاديمية GridFix، نشرح أبعاد بطاقة الأداء المتوازن الأربعة (BSC)، والفرق بين المؤشرات القيادية (Leading) والتأخيرية (Lagging)، ومسألة محلولة لحساب MTBF (245 ساعة) و MTTR (5 ساعات) والإتاحة التشغيلية (98.0%)، وتشخيص ظاهرة التأشير الشكلي (Pencil Whipping).

ذاكر الشرح كاملاً وجرّب «محاكي بطاقة الأداء» ومختبر MTBF و MTTR وكويز السيناريوهات مجاناً على منصة GridFix Academy:
https://academy.gridfix.net/cmrp/lessons/lesson-cmrp-6-2

## الفصول الزمنية (Chapters)
${chaptersMd}

## الكلمات المفتاحية (Tags)
CMRP, Balanced Scorecard, BSC, Leading, Lagging, MTBF, MTTR, Availability, Pencil Whipping, GridFix Academy

---

## بيانات فيديو الـ Short (YouTube Shorts / LinkedIn)

### العنوان المقترح للـ Short
التزام PM 98%… والأعطال بتنفجر؟! (فخ التأشير الشكلي في CMRP) #CMRP #Shorts

### الوصف
كيف يكون الالتزام بالصيانة الوقائية 98% بينما الأعطال متزايدة؟
التشخيص: التأشير الشكلي في الورق (Pencil Whipping) أو مهام PM غير مبنية على RCM!

شاهد شرح بطاقة الأداء المتوازن و MTBF و MTTR كاملاً على منصة GridFix Academy:
https://academy.gridfix.net/cmrp/lessons/lesson-cmrp-6-2

#CMRP #BSC #MTBF #MTTR #الصيانة #هندسة_الصيانة #GridFix #Shorts

### الكلمات المفتاحية للـ Short (Tags)
CMRP, Shorts, Balanced Scorecard, MTBF, MTTR, Pencil Whipping, GridFix Academy
`;
  fs.writeFileSync(META_OUT_FILE, metaMd, 'utf-8');
  console.log(`\n[DONE] Total duration: ${totalSec.toFixed(2)}s (${totalFrames} frames @ ${FPS}fps)`);
}

main().catch((err) => { console.error(err); process.exit(1); });
