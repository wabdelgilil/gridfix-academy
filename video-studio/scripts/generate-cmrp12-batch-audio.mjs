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
const AUDIO_OUT_DIR = path.join(STUDIO_ROOT, 'public', 'audio', 'cmrp-1-2-master');
const WHISPER_TMP_DIR = path.join(STUDIO_ROOT, 'out', '_whisper_tmp_12');
const TIMINGS_OUT_FILE = path.join(STUDIO_ROOT, 'src', 'data', 'cmrp12MasterTimings.json');
const SRT_OUT_FILE = path.join(STUDIO_ROOT, 'out', 'cmrp-1-2-masterclass.srt');
const META_OUT_FILE = path.join(STUDIO_ROOT, 'out', 'YOUTUBE_METADATA_CMRP_1_2.md');

const FORCE_REGEN = process.argv.includes('--force');

const UNIFIED_DIRECTOR_PROMPT =
  'اقرأ النص المحصور بين القوسين المربعين حرفياً بصوت فقط، دون الإجابة على أي سؤال بداخله أو إضافة أي تعليق. ' +
  'الأداء المطلوب: مهندس استشاري مصري خبير وودود يشرح لزملائه بحيوية وطبيعية بشرية؛ ' +
  'ارفع نبرة الحماس والتشويق عند المفاجآت والأرقام الصادمة، هدّئ النبرة برصانة ووضوح عند الشرح العلمي والمعادلات، ' +
  'وتوقّف وقفات تنفّس وتفكير منطقية قصيرة عند علامات الحذف (...).\n\n';

const CHAPTERS = [
  {
    id: 'ch01_hook',
    batch: 1,
    title: 'المعضلة: هل العطل يعني توقف المعدة تماماً؟',
    anchors: [
      { key: 'start', keywords: ['خليني', 'اسالك', 'باشمهندس'] },
      { key: 'verdict', keywords: ['الاجابه', 'الهندسيه', 'القاطعه'] },
    ],
    text: 'خليني أسألك سؤال مهم يا باشمهندس... لو عندك مضخة مصممة تضخ مية متر مكعب في الساعة، ولسه شغالة وبتدور، لكن أقصى تصرف بتطلعه دلوقتي ستين متر مكعب بس... هل المضخة دي سليمة ولا في حالة انهيار وظيفي؟ الإجابة الهندسية القاطعة... دي وصلت للنقطة إف! يعني انهيار وظيفي كامل حتى لو لسه بتلف. النهارده في الدرس الثاني من كورس سي إم آر بي، هنفهم سوا منحنى بي إف، إزاي كل عطل بيعلن عن نفسه قبل ما يحصل، وإزاي تشتري الوقت وتوفر أربعين ضعف التكلفة بقاعدة نصف الفاصل.',
  },
  {
    id: 'ch02_pf_anatomy',
    batch: 1,
    title: 'تشريح منحنى P-F: من الإنذار المبكر إلى الانهيار',
    anchors: [
      { key: 'act1', keywords: ['منحني', 'خريطه', 'حياه'] },
      { key: 'act2', keywords: ['والفاصل', 'يختلف', 'جذريا'] },
    ],
    text: 'منحنى بي إف هو خريطة حياة أي عطل في المصنع. بيبدأ التدهور عند النقطة بي، نقطة العطل المحتمل: أول لحظة نقدر نرصد فيها خلل مجهري بأجهزة القياس، زي احتكاك دقيق في محمل ترصده الموجات فوق الصوتية، والمضخة لسه شغالة بكامل طاقتها والمشغل مش حاسس بحاجة. مع مرور الوقت بتهبط حالة المعدة لحد ما نوصل للنقطة إف: الانهيار الوظيفي، لما تعجز عن أداء وظيفتها بالمستوى المطلوب. المدة بين بي وإف اسمها الفاصل الزمني بي إف، أو مهلة الفشل. خلي بالك... الفاصل ده ما بيوقفش التدهور الفيزيائي، لكنه بيشتريلك أثمن حاجة في الصيانة... الوقت! وقت تطلب فيه قطع الغيار وتنسق توقف مخطط هادئ مع الإنتاج. والفاصل ده بيختلف جذرياً من معدة للتانية: شهور في المحامل البطيئة، أسابيع في المراوح، وساعات معدودة في مضخات السوائل الكاشطة.',
  },
  {
    id: 'ch03_half_rule',
    batch: 1,
    title: 'قاعدة نصف الفاصل (P-F / 2): لماذا نقسم على 2؟',
    anchors: [
      { key: 'bad', keywords: ['جولات', 'التفتيش', 'القاعده'] },
      { key: 'good', keywords: ['طبقت', 'خمستاشر', 'خمسة'] },
    ],
    text: 'طب إمتى أعمل جولات التفتيش والقياس؟ القاعدة الهندسية الذهبية واضحة: تردد التفتيش لازم يساوي نصف الفاصل الزمني بي إف أو أقل! تعال نشوف بمثال محلول بالأرقام: محمل مروحة سحب فاصل التدهور فيه تلاتين يوم من أول اهتزاز غير طبيعي حتى الانهيار. لو بتفتش كل خمسة وأربعين يوم أو حتى كل تلاتين يوم، العطل هيبدأ وينهار في الفراغ بين الجولتين بدون ما حد يحس بيه! أما لو طبقت القاعدة وفتشت كل خمستاشر يوم، يعني نصف الفاصل، حتى لو العطل بدأ تاني يوم بعد الجولة الأولى، الجولة التانية هتلقطه حتماً، ويفضل للمخطط فاصل صافي خمستاشر يوم كاملين لتجهيز القطع والإصلاح بأمان. ولو جولاتك المتاحة أطول من الفاصل، الحل الهندسي إما تقصير التردد أو تركيب حساسات مراقبة متصلة لحظياً.',
  },
  {
    id: 'ch04_hierarchy',
    batch: 2,
    title: 'التسلسل الهرمي لتقنيات الكشف ومضاعف التكلفة (1x إلى 100x)',
    anchors: [
      { key: 'ultrasound', keywords: ['اولا', 'الموجات', 'الصوتيه'] },
      { key: 'vibration', keywords: ['ثانيا', 'تانيا', 'الاهتزازات'] },
      { key: 'oil', keywords: ['ثالثا', 'تالتا', 'الزيوت'] },
      { key: 'thermography', keywords: ['رابعا', 'التصوير', 'الحراري'] },
      { key: 'senses', keywords: ['خامسا', 'الحواس', 'البشريه'] },
      { key: 'pointF', keywords: ['واخيرا', 'اخيرا', 'الانهيار'] },
    ],
    text: 'كل خطوة بتتأخرها يميناً على منحنى بي إف، الفاصل الصافي بيقصر والتكلفة بتتضاعف بشكل مرعب. شوف الترتيب من الأبكر والأرخص للأخطر والأغلى... أولاً الموجات فوق الصوتية: بترصد الاحتكاك الدقيق وعيوب التزييت قبل شهور بتكلفة الأساس واحد إكس. ثانياً تحليل الاهتزازات: المعيار الذهبي للمعدات الدوارة، يكشف عدم المحاذاة والاتزان وعيوب المحامل قبل أسابيع بتكلفة اتنين لتلاتة إكس. ثالثاً تحليل الزيوت وبرادة التآكل: يكشف تآكل أسنان التروس والتلوث قبل أسابيع لأيام بتكلفة خمسة إكس. رابعاً التصوير الحراري: يرصد النقاط الساخنة بارتفاع خمستاشر لتلاتين درجة قبل أيام لساعات بتكلفة عشرة إكس. خامساً الحواس البشرية: صوت عالي وسخونة ودخان قبل ساعات أو دقائق، والتكلفة تقفز لخمسة وعشرين إلى أربعين إكس مع خطر سلامة! وأخيراً النقطة إف: الانهيار الكامل وتوقف الخط بخسارة أربعين إلى مية إكس!',
  },
  {
    id: 'ch05_scada_case',
    batch: 3,
    title: 'معمل التشخيص: الكاميرا الحرارية FLIR مقابل مجهر تحليل الزيوت',
    anchors: [
      { key: 'flir', keywords: ['تعال', 'نشوف', 'الفرق'] },
      { key: 'early', keywords: ['قارن', 'الرصد', 'المبكر'] },
    ],
    text: 'تعال نشوف الفرق ده على أرض المصنع في معمل التشخيص على صندوق تروس رئيسي. في حالة التجاهل والانتظار لحد الحواس البشرية والكاميرا الحرارية عند النقطة إف: الاهتزاز قفز لتسعة وتمانية من عشرة مليمتر في الثانية، وحرارة التروس وصلت لمية وتمانية درجة مئوية، والموثوقية انهارت لتمانية وعشرين في المية! النتيجة: كسر السن وتوقف اضطراري تمانية وأربعين ساعة وتكلفة إصلاح طارئ تلتماية وعشرين ألف جنيه! قارن ده بحالة الرصد المبكر عند النقطة بي بالموجات فوق الصوتية ومجهر تحليل الزيت: لقطنا برادة حديد مجهرية قبل تآكل التروس بأربعة أسابيع، والاهتزاز لسه مستقر عند اتنين وواحد من عشرة، جهزنا القطع وغيرنا المحمل في توقف مخطط بتكلفة اتناشر ألف جنيه بس... يعني توفير ستة وتسعين في المية وسلامة أصل خمسة وتسعين في المية!',
  },
  {
    id: 'ch06_exam_trap',
    batch: 3,
    title: 'الفاصل الصافي وفخ امتحان CMRP: تحليل الزيت مقابل الاهتزاز',
    anchors: [
      { key: 'question', keywords: ['الفاصل', 'الصافي', 'الوقت'] },
      { key: 'reveal', keywords: ['الحقيقه', 'الهندسيه', 'القرار'] },
    ],
    text: 'الفاصل الصافي هو الوقت الفعلي الباقي من لحظة الاكتشاف حتى الانهيار. وده بيجيبنا لواحد من أذكى أسئلة امتحان سي إم آر بي: لو جالك تقرير تحليل زيت لصندوق تروس كبير بيظهر برادة حديد غير طبيعية، بينما قراءة جهاز الاهتزازات لسه طبيعية تماماً... الفخ إن البعض بيتجاهل تقرير الزيت أو يظن إن حساس الاهتزاز عطلان! لكن الحقيقة الهندسية إن تحليل الزيت في صناديق التروس الكبيرة يسبق الاهتزاز، لأن البرادة المجهرية بتنفصل قبل ما سطح السن يتشوه كفاية لإثارة طيف الاهتزاز. إذن القرار الصحيح هو التعامل معه كإنذار مبكر حقيقي عند النقطة بي، وطلب قطع الغيار وجدولة الصيانة المخططة.',
  },
  {
    id: 'ch07_outro',
    batch: 3,
    title: 'الخلاصة الذهبية ومحاكي منحنى P-F على منصة GridFix',
    anchors: [{ key: 'start', keywords: ['ثلاث', 'تلات', 'قواعد'] }],
    text: 'تلات قواعد ذهبية من درس اليوم: الانهيار الوظيفي يبدأ عند عجز المعدة عن معيارها حتى لو لسه بتلف، تردد الفحص دايماً نصف الفاصل بي إف أو أقل، والكشف المبكر يشتري الوقت ويوفر عشرات الأضعاف. تقدر دلوقتي تجرب محاكي منحنى بي إف التفاعلي ومعمل التشخيص وتحل كويز السيناريوهات للدرس ده مجاناً على منصة جريد فيكس أكاديمي... الرابط في صندوق الوصف، وأشوفكم في الدرس القادم!',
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

  const batchOutputs = [];
  const chapterTimings = [];
  const allSrtSegments = [];
  let globalCursorFrame = 0;

  for (const batchNum of [1, 2, 3]) {
    const batchChapters = CHAPTERS.filter((c) => c.batch === batchNum);
    const wavName = `batch_0${batchNum}.wav`;
    const wavPath = path.join(AUDIO_OUT_DIR, wavName);
    const rawTmpPath = path.join(WHISPER_TMP_DIR, `raw_0${batchNum}.wav`);
    const wav16kPath = path.join(WHISPER_TMP_DIR, `batch_0${batchNum}_16k.wav`);

    if (!FORCE_REGEN && fs.existsSync(wavPath) && fs.statSync(wavPath).size > 10000) {
      console.log(`[cached] ${wavName}`);
    } else {
      const joinedRaw = batchChapters.map((c) => c.text).join('\n\n...\n\n');
      const voweled = applyArabicTtsGlossary(joinedRaw);
      console.log(`[tts] Synthesizing CMRP 1.2 Batch ${batchNum}/3...`);
      const { pcmBuffer, sampleRate } = await synthesizeBatch(apiKey, voweled);
      fs.writeFileSync(rawTmpPath, createWavBuffer(pcmBuffer, sampleRate));

      execFileSync(
        ffmpeg,
        ['-y', '-i', rawTmpPath, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '24000', '-ac', '1', wavPath],
        { stdio: 'ignore' },
      );
      console.log(`[saved+normalized] ${wavName}`);
    }

    const batchDurationSec = readWavDurationSec(wavPath);
    const batchStartFrame = globalCursorFrame;
    const batchDurationFrames = Math.ceil(batchDurationSec * FPS);

    execFileSync(
      ffmpeg,
      ['-y', '-i', wavPath, '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', wav16kPath],
      { stdio: 'ignore' },
    );

    const whisperCachePath = path.join(WHISPER_TMP_DIR, `whisper_0${batchNum}.json`);
    let rawTranscription;
    if (!FORCE_REGEN && fs.existsSync(whisperCachePath)) {
      rawTranscription = JSON.parse(fs.readFileSync(whisperCachePath, 'utf-8'));
    } else {
      console.log(`[whisper] Aligning ${wavName} (${batchDurationSec.toFixed(1)}s)...`);
      const whisperRes = await transcribe({
        inputPath: wav16kPath,
        whisperPath: WHISPER_DIR,
        whisperCppVersion: '1.5.5',
        model: 'small',
        language: 'ar',
        tokenLevelTimestamps: true,
      });
      rawTranscription = whisperRes.transcription ?? [];
      fs.writeFileSync(whisperCachePath, JSON.stringify(rawTranscription), 'utf-8');
    }

    const whisperWords = mergeTokensToWords(rawTranscription);
    for (let wIdx = 0; wIdx < whisperWords.length; wIdx += 7) {
      const slice = whisperWords.slice(wIdx, wIdx + 7);
      if (slice.length === 0) continue;
      allSrtSegments.push({
        startSec: batchStartFrame / FPS + slice[0].startSec,
        endSec: batchStartFrame / FPS + slice[slice.length - 1].endSec,
        text: slice.map((w) => w.text).join(' '),
      });
    }

    batchOutputs.push({
      batch: batchNum,
      audioSrc: `audio/cmrp-1-2-master/${wavName}`,
      startFrame: batchStartFrame,
      durationFrames: batchDurationFrames,
      durationSec: Number(batchDurationSec.toFixed(3)),
    });

    const wordCounts = batchChapters.map((c) => c.text.trim().split(/\s+/).length);
    const totalWords = wordCounts.reduce((a, b) => a + b, 0);

    const chStartsSec = [0];
    let accWords = 0;
    for (let i = 1; i < batchChapters.length; i++) {
      accWords += wordCounts[i - 1];
      const approxSec = (accWords / totalWords) * batchDurationSec;
      const firstAnchor = batchChapters[i].anchors[0];
      const exactSec = findAnchorSec(
        whisperWords,
        firstAnchor.keywords,
        Math.max(chStartsSec[i - 1] + 5, approxSec - 18),
        Math.min(batchDurationSec - 4, approxSec + 18),
        approxSec,
      );
      chStartsSec.push(exactSec);
    }
    chStartsSec.push(batchDurationSec);

    let batchFrameAcc = 0;
    for (let i = 0; i < batchChapters.length; i++) {
      const ch = batchChapters[i];
      const chStartInBatch = chStartsSec[i];
      const chEndInBatch = chStartsSec[i + 1];
      const chDurSec = chEndInBatch - chStartInBatch;
      const isLastInBatch = i === batchChapters.length - 1;
      const durFrames = isLastInBatch
        ? batchDurationFrames - batchFrameAcc
        : Math.max(90, Math.round(chDurSec * FPS));

      const subBeats = {};
      let lastAnchorSec = chStartInBatch;
      for (let aIdx = 0; aIdx < ch.anchors.length; aIdx++) {
        const anchor = ch.anchors[aIdx];
        if (aIdx === 0) {
          subBeats[anchor.key] = 0;
          continue;
        }
        const approxLocalSec = (aIdx / ch.anchors.length) * chDurSec;
        const foundAbsSec = findAnchorSec(
          whisperWords,
          anchor.keywords,
          Math.max(lastAnchorSec + 2, chStartInBatch + approxLocalSec - 22),
          Math.min(chEndInBatch - 2, chStartInBatch + approxLocalSec + 22),
          chStartInBatch + approxLocalSec,
        );
        lastAnchorSec = foundAbsSec;
        subBeats[anchor.key] = Math.max(
          15,
          Math.min(durFrames - 30, Math.round((foundAbsSec - chStartInBatch) * FPS)),
        );
      }

      chapterTimings.push({
        id: ch.id,
        title: ch.title,
        batch: batchNum,
        startSec: Number(((batchStartFrame + batchFrameAcc) / FPS).toFixed(3)),
        durationSec: Number((durFrames / FPS).toFixed(3)),
        startFrame: batchStartFrame + batchFrameAcc,
        durationFrames: durFrames,
        subBeats,
      });

      console.log(`  -> ${ch.id}: start=${chStartInBatch.toFixed(1)}s dur=${chDurSec.toFixed(1)}s subBeats=${JSON.stringify(subBeats)}`);
      batchFrameAcc += durFrames;
    }

    globalCursorFrame += batchDurationFrames;
  }

  const manifest = {
    lessonId: 'lesson-cmrp-1-2',
    fps: FPS,
    totalFrames: globalCursorFrame,
    totalDurationSec: Number((globalCursorFrame / FPS).toFixed(2)),
    batches: batchOutputs,
    chapters: chapterTimings,
  };

  fs.writeFileSync(TIMINGS_OUT_FILE, JSON.stringify(manifest, null, 2), 'utf-8');

  const srtLines = allSrtSegments
    .map((s, idx) => `${idx + 1}\n${formatSrtTime(s.startSec)} --> ${formatSrtTime(s.endSec)}\n${s.text}\n`)
    .join('\n');
  fs.writeFileSync(SRT_OUT_FILE, srtLines, 'utf-8');

  const chaptersMd = chapterTimings
    .map((c) => `${formatChapterTimestamp(c.startSec)} ${c.title}`)
    .join('\n');
  const ytMeta = `# YouTube Metadata — CMRP 1.2: منحنى P-F والفاصل الزمني وتقنيات CBM/PdM

## العنوان المقترح (Title)
كيف تكتشف أعطال المصانع قبل وقوعها وتوفر 100x؟ شرح منحنى P-F وقاعدة نصف الفاصل | CMRP 1.2

## الوصف (Description)
هل العطل يعني توقف المعدة تماماً؟ في الدرس الثاني من كورس محترف الصيانة والموثوقية (CMRP) على أكاديمية GridFix، نشرح بالفيزياء والأرقام منحنى P-F، الفرق بين النقطة P والنقطة F، قاعدة نصف الفاصل الزمني (P-F / 2) بمثال محلول، التسلسل الهرمي لتقنيات الكشف من الموجات فوق الصوتية (1x) حتى الانهيار الكامل (100x)، مع مقارنة حية في معمل التشخيص بين الكاميرا الحرارية FLIR ومجهر تحليل الزيوت على صندوق التروس GBX-201 وفخ امتحان CMRP الشهير.

ذاكر الشرح كاملاً وجرّب «محاكي منحنى P-F» و«معمل تشخيص صندوق التروس التفاعلي» وكويز السيناريوهات مجاناً على منصة GridFix Academy:
https://academy.gridfix.net/cmrp/lessons/lesson-cmrp-1-2

## الفصول الزمنية (Chapters)
${chaptersMd}

## الكلمات المفتاحية (Tags)
CMRP, منحنى PF, P-F Curve, الصيانة التنبؤية, CBM, PdM, قاعدة نصف الفاصل, تحليل الاهتزازات, تحليل الزيوت, الكاميرا الحرارية, الموجات فوق الصوتية, هندسة الصيانة, GridFix Academy
`;
  fs.writeFileSync(META_OUT_FILE, ytMeta, 'utf-8');

  console.log(`\nALL DONE! CMRP 1.2 Total: ${manifest.totalDurationSec}s (${manifest.totalFrames} frames @ ${FPS}fps)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
