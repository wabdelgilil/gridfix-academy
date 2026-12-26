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
const AUDIO_OUT_DIR = path.join(STUDIO_ROOT, 'public', 'audio', 'cmrp-2-2-master');
const WHISPER_TMP_DIR = path.join(STUDIO_ROOT, 'out', '_whisper_tmp_22');
const TIMINGS_OUT_FILE = path.join(STUDIO_ROOT, 'src', 'data', 'cmrp22MasterTimings.json');
const SRT_OUT_FILE = path.join(STUDIO_ROOT, 'out', 'cmrp-2-2-masterclass.srt');
const META_OUT_FILE = path.join(STUDIO_ROOT, 'out', 'YOUTUBE_METADATA_CMRP_2_2.md');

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
    title: 'المعضلة: لماذا تفشل 70% من تطبيقات FMEA؟',
    anchors: [
      { key: 'start', keywords: ['تحليل', 'انماط', 'الاعطال'] },
      { key: 'trap', keywords: ['بسبب', 'غلطتين', 'الخلط'] },
    ],
    text: 'تحليل أنماط وتأثيرات الأعطال إف إم إي إيه هو أقوى أداة لمنع الأعطال قبل ما تحصل... لكن أكتر من سبعين في المية من التطبيقات في المصانع بتفشل! ليه؟ بسبب غلطتين: الخلط بين النمط والسبب والأثر، والاعتماد الأعمى على رقم واحد خادع اسمه آر بي إن. النهارده في الدرس الرابع من كورس سي إم آر بي، هنفكك العطل على أصوله ونكشف فخ الامتحان الأشهر.',
  },
  {
    id: 'ch02_mode_cause_effect',
    number: '02',
    mode: 'editorial',
    title: 'تشريح العطل: النمط والسبب والأثر (محلي / نظامي / نهائي)',
    anchors: [
      { key: 'start', keywords: ['جدول', 'تلات', 'خانات'] },
      { key: 'cause', keywords: ['ثانيا', 'تانيا', 'سبب'] },
      { key: 'effect', keywords: ['وثالثا', 'تالتا', 'اثر'] },
    ],
    text: 'كل بند في جدول إف إم إي إيه لازم يتفكك لتلات خانات منفصلة: أولاً نمط الفشل، يعني كيف تعطل المكون فيزيائياً، زي احتراق ملفات العضو الثابت أو كسر العمود. ثانياً سبب الفشل، يعني الجذر الفيزيائي زي عدم المحاذاة أو تلوث الزيت. وثالثاً أثر الفشل على تلات مستويات: محلي زي سخونة المحمل، نظامي زي توقف المضخة، ونهائي زي توقف الخط بخسارة خمسين ألف دولار في الساعة!',
  },
  {
    id: 'ch03_rpn_formula',
    number: '03',
    mode: 'editorial',
    title: 'حساب رقم أولوية المخاطر (RPN = S × O × D)',
    anchors: [
      { key: 'start', keywords: ['نرتب', 'بنضرب', 'متغيرات'] },
      { key: 'examples', keywords: ['مضخه', 'ضغط', 'عالي'] },
    ],
    text: 'عشان نرتب أنماط الفشل بنضرب تلات متغيرات من واحد لعشرة: الشدة في الحدوث في صعوبة الكشف، والناتج من واحد لألف. الشدة بتقيس خطورة الأثر على السلامة والإنتاج، والحدوث بيقيس تكرار السبب، والكشف بيقيس عجز الفحص الحالي عن الرصد المبكر. في مضخة ضغط عالي مثلاً: المحمل بياخد مية أربعة وأربعين، ومانع التسرب تمانين، وصمام الأمان مية وستين.',
  },
  {
    id: 'ch04_rpn_fallacy',
    number: '04',
    mode: 'workshop',
    title: 'فخ RPN القاتل: ورشة الغلاية — تسريب 180 مقابل صمام 60!',
    anchors: [
      { key: 'start', keywords: ['ركز', 'معايا', 'ورشه'] },
      { key: 'valve', keywords: ['صمام', 'امان', 'غلايه'] },
      { key: 'verdict', keywords: ['القاعده', 'الصارمه', 'نفرز'] },
    ],
    text: 'ركز معايا في ورشة الغلايات في فخ رقم آر بي إن اللي بيوقع ناس كتير في الامتحان وفي المصنع! قدامنا حالتين: الأولى تسريب زيت خفيف شدته تلاتة، حدوثه عشرة، كشفه ستة... يعني آر بي إن مية وتمانين! والحالة التانية صمام أمان غلاية بخار ملتصق شدته عشرة قاتلة، حدوثه اتنين، كشفه تلاتة... يعني آر بي إن ستين بس! الغلطة الكارثية إنك تعالج المية وتمانين وتأجل الستين! القاعدة الصارمة: نفرز الجدول حسب أعلى شدة تسعة أو عشرة أولاً مهما كان الرقم الإجمالي صغير.',
  },
  {
    id: 'ch05_reduction_order',
    number: '05',
    mode: 'workshop',
    title: 'الترتيب الهندسي الصحيح لخفض الخطر (S → O → D)',
    anchors: [
      { key: 'start', keywords: ['لخفض', 'الخطر', 'بالترتيب'] },
      { key: 'occ', keywords: ['ثانيا', 'تانيا', 'الحدوث'] },
      { key: 'det', keywords: ['واخيرا', 'اخيرا', 'الكشف'] },
    ],
    text: 'ولخفض الخطر بالترتيب الهندسي الصحيح: أولاً تخفض الشدة بإعادة التصميم، لأنه الوحيد اللي بيغير طبيعة العطل نفسه. ثانياً تخفض الحدوث بتحسين التزييت والمواد والدقة الميكانيكية. وأخيراً تحسن الكشف بحساسات الصيانة التنبؤية اللي بتنذر مبكراً بدون ما تمنع العطل لوحدها.',
  },
  {
    id: 'ch06_team_fmeca',
    number: '06',
    mode: 'editorial',
    title: 'الفريق متعدد التخصصات وFMECA الكمي (λ)',
    anchors: [
      { key: 'start', keywords: ['احذر', 'الفخ', 'مكتبي'] },
      { key: 'fmeca', keywords: ['التطور', 'الكمي', 'الحرجيه'] },
    ],
    text: 'احذر من الفخ التاني: تحليل إف إم إي إيه مش واجب مكتبي يعمله مهندس لوحده! المعايير بتشترط فريق متعدد التخصصات: مشغلين، فنيي صيانة، مهندس سلامة وعمليات، وخبير موثوقية. أما إف إم إي سي إيه فهو التطور الكمي اللي بيضيف تحليل الحرجية بمعدل الأعطال الفعلي لامدا للصناعات الحرجة.',
  },
  {
    id: 'ch07_outro',
    number: '07',
    mode: 'editorial',
    title: 'الخلاصة الذهبية وأداة جدول FMEA التفاعلي على GridFix',
    anchors: [{ key: 'start', keywords: ['الخلاصه', 'افصل', 'النمط'] }],
    text: 'الخلاصة: افصل النمط عن السبب والأثر، الشدة تسعة أو عشرة أولاً دايماً، واشتغل بفريق متعدد التخصصات. جرب بنفسك أداة جدول إف إم إي إيه التفاعلي وكويز السيناريوهات مجاناً على منصة جريد فيكس أكاديمي... أشوفكم في الدرس الجاي!',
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
    console.log('[tts] Synthesizing CMRP 2.2 single-batch master narration (1 API call)...');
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
        file: 'audio/cmrp-2-2-master/master_01.wav',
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

  const metaMd = `# YouTube Metadata — CMRP 2.2: تحليل أنماط وتأثيرات الأعطال (FMEA & FMECA)

## العنوان المقترح (Title)
فخ رقم RPN القاتل! شرح FMEA و FMECA وقاعدة الشدة أولاً | CMRP 2.2

## الوصف (Description)
أكثر من 70% من تطبيقات FMEA تفشل بسبب الخلط بين النمط والسبب والأثر أو الاعتماد الأعمى على رقم RPN! في الدرس الرابع من كورس محترف الصيانة والموثوقية (CMRP) على أكاديمية GridFix، نشرح تشريح العطل بدقة، معادلة RPN = S × O × D، مقارنة عملية في ورشة الغلايات بين تسريب زيت خفيف (RPN = 180) وصمام أمان غلاية بخار ملتصق (RPN = 60، شدة 10 قاتلة)، الترتيب الهندسي الصحيح لخفض الخطر (S → O → D)، وشرط الفريق متعدد التخصصات والفرق بين FMEA النوعي وFMECA الكمي.

ذاكر الشرح كاملاً وجرّب «جدول FMEA التفاعلي» و«مختبر الغلايات» وكويز السيناريوهات مجاناً على منصة GridFix Academy:
https://academy.gridfix.net/cmrp/lessons/lesson-cmrp-2-2

## الفصول الزمنية (Chapters)
${chaptersMd}

## الكلمات المفتاحية (Tags)
CMRP, FMEA, FMECA, RPN, رقم أولوية المخاطر, تحليل أنماط وتأثيرات الأعطال, Severity, صيانة الغلايات, هندسة الصيانة, الموثوقية, GridFix Academy
`;
  fs.writeFileSync(META_OUT_FILE, metaMd, 'utf-8');

  console.log(`\n[DONE] Total duration: ${totalSec.toFixed(2)}s (${totalFrames} frames @ ${FPS}fps)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
