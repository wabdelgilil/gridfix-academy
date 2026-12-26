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
const AUDIO_OUT_DIR = path.join(STUDIO_ROOT, 'public', 'audio', 'cmrp-3-1-master');
const WHISPER_TMP_DIR = path.join(STUDIO_ROOT, 'out', '_whisper_tmp_31');
const TIMINGS_OUT_FILE = path.join(STUDIO_ROOT, 'src', 'data', 'cmrp31MasterTimings.json');
const SRT_OUT_FILE = path.join(STUDIO_ROOT, 'out', 'cmrp-3-1-masterclass.srt');
const META_OUT_FILE = path.join(STUDIO_ROOT, 'out', 'YOUTUBE_METADATA_CMRP_3_1.md');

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
    title: 'المعضلة: لماذا لا يزيد رفع سرعة الغسيل مبيعات المصنع زجاجة واحدة؟',
    anchors: [{ key: 'start', keywords: ['المصنع', 'مجموع', 'اضعف'] }],
    text: 'المصنع مش مجموع سرعات ماكيناته، بل سرعة أضعف حلقة فيه! تخيل خط تعبئة: الغسيل مية وعشرين، التعبئة تمانين، التغطية مية وعشرة، والتغليف مية وتلاتين زجاجة في الدقيقة. لو الإدارة صرفت ميتين ألف دولار لرفع الغسيل لمية وستين... هل المبيعات هتزيد زجاجة واحدة؟ لأ! الإنتاج هيفضل تمانين! النهارده في الدرس السابع من كورس سي إم آر بي، هنشرح نظرية القيود ونقاط الاختناق وآلية الطبلة والمخزن المؤقت والحبل.',
  },
  {
    id: 'ch02_five_steps',
    number: '02',
    mode: 'editorial',
    title: 'خطوات التركيز الخمس (Five Focusing Steps)',
    anchors: [{ key: 'start', keywords: ['عشان', 'تعالج', 'الاختناق'] }],
    text: 'عشان تعالج الاختناق صح بنمشي على خمس خطوات: أولاً تحديد القيد، أبطأ معدة أو المكان اللي بيتكدس قدامه المخزون. ثانياً استغلال القيد، يعني ما يقفش في الاستراحات وتبديل الورديات. ثالثاً إخضاع كل شيء لسرعة القيد. رابعاً رفع طاقة القيد باستثمار أو تعديل هندسي. وخامساً التكرار والحذر من الجمود، لأن كسر قيد بينقل الاختناق للمحطة اللي بعدها!',
  },
  {
    id: 'ch03_bottling_conveyor',
    number: '03',
    mode: 'bottling',
    title: 'خط التعبئة الحي: الخطر المالي لنقطة الاختناق ($24,000 / ساعة)',
    anchors: [{ key: 'start', keywords: ['ركز', 'القاعده', 'الذهبيه'] }],
    text: 'ركز في القاعدة الذهبية: ساعة توقف ضائعة في نقطة الاختناق هي ساعة ضائعة من مبيعات المصنع كله ولا تعوض! في خطنا تمانين زجاجة في الدقيقة بربح خمسة دولار، ساعة توقف واحدة في التعبئة بتكلف أربعة وعشرين ألف دولار! عشان كده الصيانة التنبؤية وقطع الغيار التأمينية تتوجه للاختناق أولاً.',
  },
  {
    id: 'ch04_dbr',
    number: '04',
    mode: 'bottling',
    title: 'آلية الطبلة والمخزن المؤقت والحبل (Drum-Buffer-Rope)',
    anchors: [{ key: 'start', keywords: ['تنسيق', 'الصيانه', 'الطبله'] }],
    text: 'ولتنسيق الصيانة مع الإنتاج بنستخدم تلات عناصر: الطبلة وهي إيقاع نقطة الاختناق اللي المصنع كله بيمشي عليه. المخزن المؤقت قبل الخانقة مباشرة لحمايتها من الجوع لو وقفت ماكينة قبلها. والحبل اللي يمنع إدخال خامات جديدة إلا بقدر استهلاك الخانقة عشان ما يتكدسش مخزون تحت التشغيل.',
  },
  {
    id: 'ch05_non_bottleneck',
    number: '05',
    mode: 'editorial',
    title: 'فخ الكفاءة 100% للمحطات غير الخانقة',
    anchors: [{ key: 'start', keywords: ['احذر', 'اسطوره', 'محطه'] }],
    text: 'احذر من أسطورة تشغيل كل محطة بأقصى سرعة! تشغيل الغسيل أسرع من التعبئة بيكدس مخزون تحت التشغيل، يجمد السيولة، ويخنق ممرات المصنع... بينما نقدر نوقف المحطات غير الخانقة للصيانة الوقائية المجدولة بدون خسارة دولار واحد طالما المخزن المؤقت يحمي الخانقة.',
  },
  {
    id: 'ch06_outro',
    number: '06',
    mode: 'editorial',
    title: 'الخلاصة الذهبية ومحاكي الاختناق على منصة GridFix',
    anchors: [{ key: 'start', keywords: ['الخلاصه', 'اضعف', 'التدفق'] }],
    text: 'الخلاصة: الإنتاج يحكمه أضعف حلقة، ساعة الاختناق لا تعوض، والطبلة والمخزن والحبل بتحمي التدفق. جرب محاكي الاختناق على منصة جريد فيكس أكاديمي... أشوفكم في الدرس الجاي!',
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
    if (chunkId === 'data') {
      return chunkSize / (sampleRate * channels * (bitsPerSample / 8));
    }
    offset += 8 + chunkSize + (chunkSize % 2);
  }
  return (buf.length - 44) / (sampleRate * channels * (bitsPerSample / 8));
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
    const windowText = normalizeArabic(
      whisperWords
        .slice(i, i + 6)
        .map((w) => w.text)
        .join(' '),
    );
    const matches = normKeywords.filter((kw) => kw && windowText.includes(kw)).length;
    if (matches >= Math.min(2, normKeywords.length) || (normKeywords.length === 1 && matches === 1)) {
      return Number(item.startSec.toFixed(3));
    }
  }
  for (const item of whisperWords) {
    if (item.startSec < minSec || item.startSec > maxSec) continue;
    const norm = normalizeArabic(item.text);
    if (normKeywords.some((kw) => kw && norm.includes(kw))) {
      return Number(item.startSec.toFixed(3));
    }
  }
  console.warn(`  [WARN-FALLBACK] Anchor "${label}" (${keywords.join('/')}) fell back to ${fallbackSec.toFixed(2)}s`);
  return Number(fallbackSec.toFixed(3));
}

async function synthesizeBatch(apiKey, voweledScript) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const prompt = `${UNIFIED_DIRECTOR_PROMPT}[${voweledScript}]`;
  const payload = {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: VOICE },
        },
      },
    },
  };

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(`Gemini TTS HTTP ${res.status}: ${await res.text()}`);
  }

  const data = await res.json();
  const part = data?.candidates?.[0]?.content?.parts?.find((p) => p?.inlineData?.data);
  if (!part) throw new Error('No audio inlineData returned from Gemini TTS');

  const mimeType = part.inlineData.mimeType || 'audio/L16;codec=pcm;rate=24000';
  const rateMatch = mimeType.match(/rate=(\d+)/i);
  const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;
  return { pcmBuffer: Buffer.from(part.inlineData.data, 'base64'), sampleRate };
}

function formatSrtTime(sec) {
  const ms = Math.round((sec % 1) * 1000);
  const totalSec = Math.floor(sec);
  const s = totalSec % 60;
  const m = Math.floor(totalSec / 60) % 60;
  const h = Math.floor(totalSec / 3600);
  const pad = (n, w = 2) => String(n).padStart(w, '0');
  return `${pad(h)}:${pad(m)}:${pad(s)},${pad(ms, 3)}`;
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
    console.log('[tts] Synthesizing CMRP 3.1 single-batch master narration (1 API call)...');
    const { pcmBuffer, sampleRate } = await synthesizeBatch(apiKey, voweled);
    fs.writeFileSync(rawTmpPath, createWavBuffer(pcmBuffer, sampleRate));

    execFileSync(
      ffmpeg,
      ['-y', '-i', rawTmpPath, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '24000', '-ac', '1', wavPath],
      { stdio: 'ignore' },
    );
    const durCheck = readWavDurationSec(wavPath);
    if (durCheck < 60) {
      throw new Error(`Synthesized audio too short (${durCheck.toFixed(1)}s).`);
    }
    console.log(`[saved+normalized] ${wavName} (${durCheck.toFixed(1)}s)`);
  }

  const totalSec = readWavDurationSec(wavPath);
  const totalFrames = Math.ceil(totalSec * FPS);

  execFileSync(
    ffmpeg,
    ['-y', '-i', wavPath, '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', wav16kPath],
    { stdio: 'ignore' },
  );

  const whisperCachePath = path.join(WHISPER_TMP_DIR, 'whisper_01.json');
  let rawTranscription;
  if (!FORCE_REGEN && fs.existsSync(whisperCachePath)) {
    rawTranscription = JSON.parse(fs.readFileSync(whisperCachePath, 'utf-8'));
  } else {
    console.log('[whisper] Transcribing master_01.wav...');
    const res = await transcribe({
      model: 'small',
      whisperPath: WHISPER_DIR,
      whisperCppVersion: '1.5.5',
      inputPath: wav16kPath,
      language: 'ar',
      tokenLevelTimestamps: true,
    });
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

    if (idx === 0) {
      chapterStartsSec.push(0);
    } else {
      const prevStart = chapterStartsSec[idx - 1];
      const minSearch = Math.max(prevStart + 8, approxSec - 28);
      const maxSearch = Math.min(totalSec - 5, approxSec + 28);
      const found = findAnchorSec(
        whisperWords,
        ch.anchors[0].keywords,
        minSearch,
        maxSearch,
        approxSec,
        `${ch.id}:${ch.anchors[0].key}`,
      );
      chapterStartsSec.push(found);
    }
  }

  const chapterTimings = [];
  for (let idx = 0; idx < CHAPTERS.length; idx++) {
    const ch = CHAPTERS[idx];
    const chStartSec = chapterStartsSec[idx];
    const chEndSec = idx < CHAPTERS.length - 1 ? chapterStartsSec[idx + 1] : totalSec;
    const chStartFrame = Math.round(chStartSec * FPS);
    const chEndFrame = idx < CHAPTERS.length - 1 ? Math.round(chEndSec * FPS) : totalFrames;
    const chDurFrames = Math.max(60, chEndFrame - chStartFrame);

    chapterTimings.push({
      id: ch.id,
      number: ch.number,
      title: ch.title,
      mode: ch.mode,
      startFrame: chStartFrame,
      durationFrames: chDurFrames,
      durationSec: Number((chDurFrames / FPS).toFixed(2)),
      subBeats: {},
    });
  }

  const allSrtSegments = [];
  for (let i = 0; i < whisperWords.length; i += 10) {
    const slice = whisperWords.slice(i, i + 10);
    if (!slice.length) continue;
    allSrtSegments.push({
      start: slice[0].startSec,
      end: slice[slice.length - 1].endSec,
      text: slice.map((w) => w.text).join(' ').trim(),
    });
  }

  const masterTimings = {
    fps: FPS,
    totalSec: Number(totalSec.toFixed(2)),
    totalFrames,
    batches: [
      {
        batch: 1,
        file: 'audio/cmrp-3-1-master/master_01.wav',
        startFrame: 0,
        durationFrames: totalFrames,
        durationSec: Number(totalSec.toFixed(2)),
      },
    ],
    chapters: chapterTimings,
  };

  fs.writeFileSync(TIMINGS_OUT_FILE, JSON.stringify(masterTimings, null, 2));

  const srtContent = allSrtSegments
    .map((seg, idx) => `${idx + 1}\n${formatSrtTime(seg.start)} --> ${formatSrtTime(seg.end)}\n${seg.text}\n`)
    .join('\n');
  fs.writeFileSync(SRT_OUT_FILE, srtContent, 'utf-8');

  const chaptersMd = chapterTimings
    .map((c) => `${formatChapterTimestamp(c.startFrame / FPS)} ${c.title}`)
    .join('\n');

  const metaMd = `# YouTube Metadata — CMRP 3.1: تدفق العمليات ونظرية القيود ونقاط الاختناق

## العنوان المقترح (Title)
سر نقاط الاختناق في المصانع: شرح نظرية القيود والطبلة والمخزن والحبل (DBR) | CMRP 3.1

## الوصف (Description)
المصنع ليس مجموع سرعات ماكيناته، بل سرعة أضعف حلقة فيه! في الدرس السابع من كورس محترف الصيانة والموثوقية (CMRP) على أكاديمية GridFix، نشرح نظرية القيود (TOC)، مثال خط التعبئة (80 زجاجة/دقيقة وخسارة $24,000/ساعة عند التوقف)، خطوات التركيز الخمس، وآلية الطبلة والمخزن المؤقت والحبل (Drum-Buffer-Rope) لحماية التدفق وتوجيه الصيانة التنبؤية إلى معدة الاختناق أولاً.

ذاكر الشرح كاملاً وجرّب «محاكي الاختناق» و«خط التعبئة التفاعلي» وكويز السيناريوهات مجاناً على منصة GridFix Academy:
https://academy.gridfix.net/cmrp/lessons/lesson-cmrp-3-1

## الفصول الزمنية (Chapters)
${chaptersMd}

## الكلمات المفتاحية (Tags)
CMRP, نظرية القيود, TOC, نقاط الاختناق, Bottleneck, Drum Buffer Rope, الطبلة والمخزن والحبل, هندسة الصيانة, الموثوقية, GridFix Academy

---

## بيانات فيديو الـ Short (YouTube Shorts / LinkedIn)

### العنوان المقترح للـ Short
صرفت $200k لرفع سرعة الغسيل... ليه المبيعات ما زادتش؟ (سر نقاط الاختناق!) #CMRP #Shorts

### الوصف
ساعة توقف واحدة في نقطة الاختناق (التعبئة 80 زجاجة/دقيقة) = خسارة $24,000 من مبيعات المصنع كله لا تعوض!
وجه الصيانة التنبؤية وقطع الغيار التأمينية لنقطة الاختناق أولاً.

شاهد شرح نظرية القيود والطبلة والحبل كاملاً على منصة GridFix Academy:
https://academy.gridfix.net/cmrp/lessons/lesson-cmrp-3-1

#CMRP #نظرية_القيود #نقاط_الاختناق #الصيانة #GridFix #Shorts

### الكلمات المفتاحية للـ Short (Tags)
CMRP, Shorts, نظرية القيود, TOC, نقاط الاختناق, Bottleneck, هندسة الصيانة, GridFix Academy
`;
  fs.writeFileSync(META_OUT_FILE, metaMd, 'utf-8');

  console.log(`\n[DONE] Total duration: ${totalSec.toFixed(2)}s (${totalFrames} frames @ ${FPS}fps)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
