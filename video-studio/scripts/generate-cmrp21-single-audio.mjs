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
const AUDIO_OUT_DIR = path.join(STUDIO_ROOT, 'public', 'audio', 'cmrp-2-1-master');
const WHISPER_TMP_DIR = path.join(STUDIO_ROOT, 'out', '_whisper_tmp_21');
const TIMINGS_OUT_FILE = path.join(STUDIO_ROOT, 'src', 'data', 'cmrp21MasterTimings.json');
const SRT_OUT_FILE = path.join(STUDIO_ROOT, 'out', 'cmrp-2-1-masterclass.srt');
const META_OUT_FILE = path.join(STUDIO_ROOT, 'out', 'YOUTUBE_METADATA_CMRP_2_1.md');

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
    title: 'المعضلة: لماذا تُدمر المساواة في الصيانة ميزانية المصنع؟',
    anchors: [
      { key: 'start', keywords: ['تخيل', 'تدخل', 'مصنع'] },
      { key: 'drain', keywords: ['مروحه', 'تهويه', 'بمتين'] },
      { key: 'contrast', keywords: ['مضخه', 'البستره', 'المصنع'] },
    ],
    text: 'تخيل تدخل مصنع فتلاقي فريق الصيانة بيصرف نفس الوقت ونفس الفلوس على مروحة تهوية عادية بمتين دولار، وعلى مضخة البسترة الرئيسية اللي لو وقفت المصنع كله يقف! ده أخطر فخ في الصيانة التقليدية... المساواة العمياء بين المعدات! الميزانية وساعات الفنيين محدودة... النهارده في الدرس الثالث من كورس سي إم آر بي، هنتعلم إزاي نبني مصفوفة الحرجية، نصنف الأصول لفئات إيه وبي وسي، ونفرق بين حرجية الأصل الثابتة وأولوية أمر الشغل الديناميكية.',
  },
  {
    id: 'ch02_risk_matrix',
    number: '02',
    mode: 'editorial',
    title: 'معادلة الخطر ومصفوفة الـ 25 خلية (P × C)',
    anchors: [
      { key: 'start', keywords: ['عشان', 'نقيم', 'معده'] },
      { key: 'prob', keywords: ['الاحتماليه', 'بنقيسها', 'نادر'] },
      { key: 'cons', keywords: ['والعواقب', 'ضئيل', 'كارثي'] },
      { key: 'heatmap', keywords: ['حاصل', 'ضربهم', 'خمسه'] },
    ],
    text: 'عشان نقيم أي معدة بعدل هندسي، بنستخدم معادلة الخطر... الخطر يساوي احتمالية الفشل مضروبة في شدة العواقب. الاحتمالية بنقيسها من واحد لنادر جداً أقل من مرة كل خمس لعشر سنين، لحد خمسة لمستمر بيتكرر شهرياً أو أسبوعياً. والعواقب من واحد لضئيل بدون توقف، لحد خمسة لكارثي يهدد الأرواح أو يوقف المنشأة بالكامل. حاصل ضربهم بيدينا درجة خطر من واحد لخمسة وعشرين على مصفوفة المخاطر، عشان عيوننا تروح فوراً للمنطقة الحمراء بدل التخمين.',
  },
  {
    id: 'ch03_consequences_ehs',
    number: '03',
    mode: 'editorial',
    title: 'الأبعاد الأربعة لعواقب الفشل والقاعدة الذهبية للسلامة',
    anchors: [
      { key: 'start', keywords: ['تتعطل', 'الخساره', 'اربعه'] },
      { key: 'ehsOverride', keywords: ['احفظ', 'القاعده', 'الذهبيه'] },
    ],
    text: 'لما معدة تتعطل، الخسارة بتتوزع على أربعة أبعاد مرتبة بالأهمية: أولاً السلامة والصحة والبيئة، وده خط أحمر غير قابل للتفاوض. ثانياً الأثر التشغيلي والإنتاجي: هل المعدة نقطة اختناق وهل في بديل احتياطي؟ ثالثاً تكلفة الصيانة المباشرة من قطع غيار وعمالة. ورابعاً أثر العملاء والسمعة. واحفظ القاعدة الذهبية لامتحان سي إم آر بي... لو شدة العواقب وصلت مستوى خمسة على السلامة أو البيئة، الأصل بيتصنف فئة إيه تلقائياً، حتى لو احتمالية عطله نادرة جداً... السلامة مش رقم في متوسط حسابي!',
  },
  {
    id: 'ch04_pareto_abc',
    number: '04',
    mode: 'editorial',
    title: 'التصنيف الثلاثي (A / B / C) وقاعدة باريتو في المستودع',
    anchors: [
      { key: 'start', keywords: ['وفق', 'قاعده', 'باريتو'] },
      { key: 'tierA', keywords: ['10%', 'المعدات', 'نقطه'] },
      { key: 'tierB', keywords: ['فئه', 'الاساسيه', '30%'] },
      { key: 'tierC', keywords: ['نص', 'معدات', 'تكتيكها'] },
    ],
    text: 'وفق قاعدة باريتو، المصانع العالمية بتوزع أصولها على ثلاث فئات، وكل فئة ليها تكتيك صيانة وقرار مخزون مختلف تماماً. فئة إيه الحرجة: عشرة لخمستاشر في المية من المعدات، نقاط فشل مفردة بلا بديل؛ تكتيكها مراقبة مشروطة مستمرة وقطع غيار تأمينية مخصصة في المخزن. فئة بي الأساسية: تلاتين لأربعين في المية؛ تكتيكها صيانة وقائية دورية ومخزون قياسي بنظام الحدين. أما فئة سي غير الحرجة: نص معدات المصنع تقريباً، تكتيكها التشغيل حتى العطل كقرار هندسي واعٍ بدون ما نجمد رأس المال في المخزن.',
  },
  {
    id: 'ch05_pid_redundancy',
    number: '05',
    mode: 'plant',
    title: 'مخطط P&ID الحي: كيف تغيّر الازدواجية حرجية نفس المضخة؟',
    anchors: [
      { key: 'start', keywords: ['مخطط', 'خط', 'المصنع'] },
      { key: 'standby', keywords: ['دلوقت', 'نفس', 'مركب'] },
    ],
    text: 'تعال نبص على مخطط خط البسترة في المصنع. قدامنا مضخة طرد مركزي لو شغالة لوحدها بدون بديل، أي عطل فيها بيوقف خط الإنتاج بالكامل، فبتاخد تصنيف فئة إيه فوراً! دلوقتي حط جنبها نفس المضخة بنفس الموديل كاحتياطي مركب وجاهز للتحويل التلقائي. فجأة نفس المضخة نزلت من فئة إيه لفئة بي أو أقل! ليه؟ لأن الحرجية صفة الوظيفة وسياق التشغيل... مش صفة الحديد والمعدن اللي اتصنعت منه المعدة.',
  },
  {
    id: 'ch06_cmms_priority',
    number: '06',
    mode: 'plant',
    title: 'لوحة CMMS: الحرجية الثابتة مقابل أولوية أمر الشغل + فخ CMRP',
    anchors: [
      { key: 'start', keywords: ['ركز', 'معايا', 'امتحان'] },
      { key: 'leak', keywords: ['تسرب', 'زيت', 'انزلاق'] },
      { key: 'reveal', keywords: ['تفضل', 'تقفز', 'طارئه'] },
    ],
    text: 'ركز معايا في فخ امتحان سي إم آر بي الشهير على شاشة أوامر الشغل... إيه الفرق بين حرجية الأصل وأولوية أمر الشغل؟ حرجية الأصل قيمة ثابتة بالتصميم ما بتتغيرش كل يوم. أما أولوية أمر الشغل فقيمة ديناميكية بتساوي حرجية الأصل مضروبة في درجة الإلحاح اللحظي! يعني لو مروحة تهوية فئة سي بدأت تسرب زيت على ممر الفنيين وعملت خطر انزلاق... حرجية المروحة هتفضل سي، لكن أولوية أمر الشغل هتقفز فوراً لأولوية طارئة بي واحد وتتنفذ النهارده!',
  },
  {
    id: 'ch07_outro',
    number: '07',
    mode: 'editorial',
    title: 'الخلاصة الذهبية وأداة مصفوفة الحرجية على منصة GridFix',
    anchors: [{ key: 'start', keywords: ['الخلاصه', 'الهندسيه', 'الخطر'] }],
    text: 'الخلاصة الهندسية: الخطر يساوي الاحتمالية في العواقب، السلامة أولاً دائماً، الازدواجية بتخفض الحرجية، والحرجية ثابتة بينما أولوية أمر الشغل ديناميكية. تقدر دلوقتي تطبق بنفسك على أداة مصفوفة الحرجية التفاعلية ومختبر الازدواجية وكويز السيناريوهات مجاناً على منصة جريد فيكس أكاديمي... الرابط في صندوق الوصف، وأشوفكم في الدرس الجاي!',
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
    console.log('[tts] Synthesizing CMRP 2.1 single-batch master narration (1 API call)...');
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

  // Locate each chapter start proportionally + Whisper keyword anchor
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
      audioBatch: 1,
      startFrame: chStartFrame,
      durationFrames: chDurFrames,
      durationSec: Number((chDurFrames / FPS).toFixed(2)),
      subBeats,
    });
  }

  // Build SRT from merged Whisper words (~10 words per cue)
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
        file: 'audio/cmrp-2-1-master/master_01.wav',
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

  const metaMd = `# YouTube Metadata — CMRP 2.1: تحليل الحرجية وتصنيف الأصول

## العنوان المقترح (Title)
كيف تصنف معدات المصنع بذكاء؟ شرح مصفوفة الحرجية 5×5 وقاعدة باريتو A/B/C | CMRP 2.1

## الوصف (Description)
أخطر أخطاء الصيانة التقليدية محاولة صيانة كل مسمار ومحرك بنفس الدرجة! في الدرس الثالث من كورس محترف الصيانة والموثوقية (CMRP) على أكاديمية GridFix، نشرح معادلة الخطر (الاحتمالية × العواقب) على مصفوفة الـ 25 خلية، الأبعاد الأربعة لعواقب الفشل وأولوية السلامة غير القابلة للتفاوض (EHS)، التصنيف الثلاثي (A / B / C) وسياسة المخزون وقطع الغيار لكل فئة، كيف تغيّر الازدواجية (Redundancy) حرجية نفس المضخة على مخطط P&ID، والفرق الحاسم لامتحان CMRP بين حرجية الأصل الثابتة وأولوية أمر الشغل الديناميكية.

ذاكر الشرح كاملاً وجرّب «مصفوفة الحرجية» و«مختبر الازدواجية P&ID» وكويز السيناريوهات مجاناً على منصة GridFix Academy:
https://academy.gridfix.net/cmrp/lessons/lesson-cmrp-2-1

## الفصول الزمنية (Chapters)
${chaptersMd}

## الكلمات المفتاحية (Tags)
CMRP, تحليل الحرجية, مصفوفة المخاطر, Asset Criticality, Risk Matrix, تصنيف الأصول, ABC Classification, قاعدة باريتو, الازدواجية, Redundancy, أولوية أمر الشغل, هندسة الصيانة, GridFix Academy
`;
  fs.writeFileSync(META_OUT_FILE, metaMd, 'utf-8');

  console.log(`\n[DONE] Total duration: ${totalSec.toFixed(2)}s (${totalFrames} frames @ ${FPS}fps)`);
  console.log(`[DONE] Timings -> ${TIMINGS_OUT_FILE}`);
  console.log(`[DONE] SRT     -> ${SRT_OUT_FILE}`);
  console.log(`[DONE] Meta    -> ${META_OUT_FILE}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
