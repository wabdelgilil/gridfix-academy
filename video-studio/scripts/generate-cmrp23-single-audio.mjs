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
const AUDIO_OUT_DIR = path.join(STUDIO_ROOT, 'public', 'audio', 'cmrp-2-3-master');
const WHISPER_TMP_DIR = path.join(STUDIO_ROOT, 'out', '_whisper_tmp_23');
const TIMINGS_OUT_FILE = path.join(STUDIO_ROOT, 'src', 'data', 'cmrp23MasterTimings.json');
const SRT_OUT_FILE = path.join(STUDIO_ROOT, 'out', 'cmrp-2-3-masterclass.srt');
const META_OUT_FILE = path.join(STUDIO_ROOT, 'out', 'YOUTUBE_METADATA_CMRP_2_3.md');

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
    title: 'المعضلة: لماذا تُرفض 90% من دراسات RCM المزيفة؟',
    anchors: [
      { key: 'start', keywords: ['صيانه', 'الاعتماديه', 'المنهجيه'] },
      { key: 'standard', keywords: ['عشان', 'صدر', 'معيار'] },
    ],
    text: 'صيانة الاعتمادية آر سي إم هي المنهجية الأم لإدارة الأصول... لكن كتير من المصانع بتعمل جداول صيانة تقليدية وتسميها آر سي إم! عشان كده صدر معيار إس إيه إي جيه إيه ١٠١١ الصارم: لا يحق لأي دراسة تتسمى آر سي إم إلا لو جاوبت بالترتيب على سبعة أسئلة إلزامية. النهارده في الدرس الخامس من كورس سي إم آر بي، هنفهم الأسئلة السبعة، سر سياق التشغيل، والأعطال المخفية.',
  },
  {
    id: 'ch02_seven_questions',
    number: '02',
    mode: 'editorial',
    title: 'الأسئلة السبعة الإلزامية لمعيار SAE JA1011 بالترتيب',
    anchors: [
      { key: 'start', keywords: ['شوف', 'الترتيب', 'الالزامي'] },
      { key: 'q4', keywords: ['رابعا', 'اثار', 'الفشل'] },
    ],
    text: 'شوف الترتيب الإلزامي للأسئلة السبعة: أولاً ما وظائف الأصل ومعايير أدائه؟ ثانياً كيف يفشل في تحقيق الوظيفة؟ ثالثاً ما أنماط الفشل وأسبابها الجذرية؟ رابعاً ما آثار الفشل محلياً ونظامياً؟ خامساً ما عواقب الفشل على السلامة والإنتاج؟ سادساً ما المهمة الاستباقية المجدية لمنع كل عطل؟ وسابعاً ما الإجراء الافتراضي لو مفيش مهمة مجدية؟ اللي يقفز مباشرة لتغيير القطع بدون تعريف الوظائف بيقدم صيانة وقائية تقليدية مش آر سي إم.',
  },
  {
    id: 'ch03_operating_context',
    number: '03',
    mode: 'editorial',
    title: 'سياق التشغيل: مضخة تبريد مفاعل مقابل مضخة ري حديقة!',
    anchors: [
      { key: 'start', keywords: ['سؤال', 'الامتحان', 'الكلاسيكي'] },
      { key: 'garden', keywords: ['الحديقه', 'عطلها', 'غير'] },
    ],
    text: 'سؤال الامتحان الكلاسيكي: ليه خطة صيانة مضخة تبريد في محطة نووية بتختلف مية وتمانين درجة عن نفس المضخة ونفس الموديل لو ركبت لري حديقة المصنع؟ لأن آر سي إم ما بتحميش الحديد، بل بتحمي الوظيفة المطلوبة في بيئتها! في المفاعل عطلها كارثي فتأخذ مراقبة مشروطة وبديل، وفي الحديقة عطلها غير مؤثر فتعمل حتى العطل.',
  },
  {
    id: 'ch04_hidden_failures',
    number: '04',
    mode: 'powerroom',
    title: 'غرفة مولد الطوارئ: الأعطال المخفية ومهمة اكتشاف العطل (FFT)',
    anchors: [
      { key: 'start', keywords: ['تعال', 'ندخل', 'غرفه'] },
      { key: 'fft', keywords: ['الحل', 'الالزامي', 'اكتشاف'] },
    ],
    text: 'تعال ندخل غرفة مولدات الطوارئ وصمامات تخفيف الضغط. الوظائف نوعين: ظاهرة يلاحظها المشغل فوراً زي توقف مروحة، ومخفية ساكنة تسعة وتسعين في المية من الوقت زي مولد الديزل الاحتياطي أو حساس الدخان! لو تعطل المولد الاحتياطي محدش هيعرف غير ساعة انقطاع الكهرباء وتقع الكارثة! الحل الإلزامي: مهمة اكتشاف العطل إف إف تي، اختبار تجريبي دوري مجدول يضمن إنه حي وجاهز عند الطلب.',
  },
  {
    id: 'ch05_decision_tree',
    number: '05',
    mode: 'powerroom',
    title: 'منطق شجرة قرار RCM المتدرج وإعادة التصميم الإلزامية',
    anchors: [
      { key: 'start', keywords: ['شجره', 'قرار', 'حازم'] },
      { key: 'redesign', keywords: ['اعاده', 'التصميم', 'الزاميه'] },
      { key: 'rtf', keywords: ['غير', 'مؤثر', 'اقتصادي'] },
    ],
    text: 'شجرة قرار آر سي إم بتمشي بمسار حازم: هل العطل ظاهر أم مخفي؟ لو بيمس السلامة أو البيئة، المنع حتمي بمراقبة مشروطة أو مهمة دورية، ولو تعذر يبقى إعادة التصميم الهندسي إلزامية بدون مساومة على الأرواح! ولو مفيش أثر سلامة بنقارن تكلفة الصيانة بتكلفة توقف الإنتاج، ولو غير مؤثر فالتشغيل حتى العطل قرار اقتصادي سليم.',
  },
  {
    id: 'ch06_goal_traps',
    number: '06',
    mode: 'editorial',
    title: 'الهدف الأسمى لـ RCM: الصيانة الصحيحة فقط (وليس 0% أعطال)',
    anchors: [{ key: 'start', keywords: ['الهدف', 'الاسمى', 'زياده'] }],
    text: 'الهدف الأسمى مش زيادة الصيانة... بل الصيانة الصحيحة الوحيدة لكل نمط عطل، بأعلى اعتمادية وأقل تكلفة لدورة الحياة مع حماية الأرواح. والقضاء على مية في المية من الأعطال مستحيل فيزيائياً ومكلف بلا سقف.',
  },
  {
    id: 'ch07_outro',
    number: '07',
    mode: 'editorial',
    title: 'الخلاصة الذهبية وأداة شجرة قرار RCM على منصة GridFix',
    anchors: [{ key: 'start', keywords: ['الخلاصه', 'السبعه', 'سياق'] }],
    text: 'الخلاصة: لا آر سي إم بدون الأسئلة السبعة، سياق التشغيل يحكم الخطة، والمخفي يُعالج بمهمة اكتشاف دورية. جرب أداة شجرة قرار آر سي إم ومختبر الأعطال المخفية مجاناً على منصة جريد فيكس أكاديمي... أشوفكم في الدرس الجاي!',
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
    const joinedRaw = CHAPTERS.map((c) => c.text).join('\n\n...\n\n');
    const voweled = applyArabicTtsGlossary(joinedRaw);
    console.log('[tts] Synthesizing CMRP 2.3 single-batch master narration (1 API call)...');
    const { pcmBuffer, sampleRate } = await synthesizeBatch(apiKey, voweled);
    fs.writeFileSync(rawTmpPath, createWavBuffer(pcmBuffer, sampleRate));

    execFileSync(
      ffmpeg,
      ['-y', '-i', rawTmpPath, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '24000', '-ac', '1', wavPath],
      { stdio: 'ignore' },
    );
    console.log(`[saved+normalized] ${wavName}`);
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

    const subBeats = {};
    for (let aIdx = 1; aIdx < ch.anchors.length; aIdx++) {
      const anc = ch.anchors[aIdx];
      const est = chStartSec + ((aIdx / ch.anchors.length) * (chEndSec - chStartSec));
      const foundSec = findAnchorSec(
        whisperWords,
        anc.keywords,
        chStartSec + 1.5,
        chEndSec - 1,
        est,
        `${ch.id}:${anc.key}`,
      );
      subBeats[anc.key] = Math.max(0, Math.round((foundSec - chStartSec) * FPS));
    }

    chapterTimings.push({
      id: ch.id,
      number: ch.number,
      title: ch.title,
      mode: ch.mode,
      startFrame: chStartFrame,
      durationFrames: chDurFrames,
      durationSec: Number((chDurFrames / FPS).toFixed(2)),
      subBeats,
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
        file: 'audio/cmrp-2-3-master/master_01.wav',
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

  const metaMd = `# YouTube Metadata — CMRP 2.3: صيانة الاعتمادية RCM وشجرة القرار

## العنوان المقترح (Title)
صيانة الاعتمادية RCM وشجرة القرار: الأسئلة السبعة والأعطال المخفية | CMRP 2.3

## الوصف (Description)
هل كل جدول صيانة وقائية يُسمى صيانة اعتمادية (RCM)؟ في الدرس الخامس من كورس محترف الصيانة والموثوقية (CMRP) على أكاديمية GridFix، نشرح معيار SAE JA1011 والأسئلة السبعة الإلزامية بالترتيب، لماذا تختلف خطة مضختين متطابقتين بسبب سياق التشغيل، كيف نعالج الأعطال المخفية (مولد الطوارئ وصمامات PRV) بمهمة اكتشاف العطل (FFT)، ومنطق شجرة القرار المتدرج مع قاعدة إعادة التصميم الإلزامية للسلامة.

ذاكر الشرح كاملاً وجرّب «شجرة قرار RCM» و«مختبر الأعطال المخفية» وكويز السيناريوهات مجاناً على منصة GridFix Academy:
https://academy.gridfix.net/cmrp/lessons/lesson-cmrp-2-3

## الفصول الزمنية (Chapters)
${chaptersMd}

## الكلمات المفتاحية (Tags)
CMRP, RCM, SAE JA1011, صيانة الاعتمادية, شجرة قرار RCM, الأعطال المخفية, Failure Finding Task, سياق التشغيل, هندسة الصيانة, الموثوقية, GridFix Academy
`;
  fs.writeFileSync(META_OUT_FILE, metaMd, 'utf-8');

  console.log(`\n[DONE] Total duration: ${totalSec.toFixed(2)}s (${totalFrames} frames @ ${FPS}fps)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
