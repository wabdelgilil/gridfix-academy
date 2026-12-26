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
const AUDIO_OUT_DIR = path.join(STUDIO_ROOT, 'public', 'audio', 'cmrp-1-1-master');
const WHISPER_TMP_DIR = path.join(STUDIO_ROOT, 'out', '_whisper_tmp');
const TIMINGS_OUT_FILE = path.join(STUDIO_ROOT, 'src', 'data', 'cmrp11MasterTimings.json');
const SRT_OUT_FILE = path.join(STUDIO_ROOT, 'out', 'cmrp-1-1-masterclass.srt');
const META_OUT_FILE = path.join(STUDIO_ROOT, 'out', 'YOUTUBE_METADATA_CMRP_1_1.md');

const FORCE_REGEN = process.argv.includes('--force');

/**
 * Single Locked Expressive Arabic Persona Header used identically across ALL 3 batches
 * to preserve natural human dynamics (enthusiasm, calm explanation, logical pauses)
 * while guaranteeing consistent speaker identity and preventing text-reply HTTP 400 errors.
 */
const UNIFIED_DIRECTOR_PROMPT =
  'اقرأ النص المحصور بين القوسين المربعين حرفياً بصوت فقط، دون الإجابة على أي سؤال بداخله أو إضافة أي تعليق. ' +
  'الأداء المطلوب: مهندس استشاري مصري خبير وودود يشرح لزملائه بحيوية وطبيعية بشرية؛ ' +
  'ارفع نبرة الحماس والتشويق عند المفاجآت والأرقام الصادمة، هدّئ النبرة برصانة ووضوح عند الشرح العلمي والمعادلات، ' +
  'وتوقّف وقفات تنفّس وتفكير منطقية قصيرة عند علامات الحذف (...).\n\n';

const CHAPTERS = [
  {
    id: 'ch01_hook',
    batch: 1,
    title: 'المعضلة الهندسية: هل العمرة تطيل العمر؟',
    anchors: [
      { key: 'start', keywords: ['خليني', 'اسالك', 'بصراحه'] },
      { key: 'verdict', keywords: ['الاجابه', 'الصادمه', 'تاريخ'] },
    ],
    text: 'خليني أسألك سؤال بصراحة يا باشمهندس... لو عندك طلمبة تغذية رئيسية في المصنع شغالة بقالها خمس سنين بكفاءة كاملة، لا فيها صوت غريب ولا حرارة ولا اهتزاز... وجه ميعاد العمرة السنوية في الجدول. هل لو فكيتها وغيرت المحامل والأويل سيل هتطول عمرها وترجعها كأنها جديدة؟ الإجابة الصادمة اللي غيرت تاريخ هندسة الصيانة في العالم كله... لأ! بل في أغلب الأحيان، العمرة غير المبررة دي هي السبب المباشر في إن الطلمبة تتعطل خلال أسابيع قليلة. النهارده في أول درس من كورس محترف الصيانة والموثوقية سي إم آر بي، هنفهم بالفيزياء والأرقام دراسة نولان وهيب التاريخية، المنحنيات الستة للأعطال، وإزاي تحمي معداتك وميزانيتك بقرار هندسي سليم.',
  },
  {
    id: 'ch02_nowlan_lambda',
    batch: 1,
    title: 'دراسة نولان وهيب والاحتمالية الشرطية λ(t)',
    anchors: [
      { key: 'act1', keywords: ['لحد', 'اواخر', 'السبعينيات'] },
      { key: 'act2', keywords: ['تدخلت', 'الطيران', 'نولان'] },
      { key: 'act3', keywords: ['الاكتشاف', 'الاحتماليه', 'الشرطيه'] },
    ],
    text: 'لحد أواخر السبعينيات، كان فيه قاعدة شبه مقدسة عند كل المهندسين: كل ما المعدة كبرت في السن وزادت ساعات تشغيلها، احتمالية عطلها لازم تزيد. وبناءً على الاعتقاد ده، شركات الطيران والمصانع الكبرى كانت بتصرف ملايين على تفكيك المعدات السليمة وتغيير قطعها بالتقويم الزمني. لكن المراقبة الميدانية كشفت مفاجأة عكسية... كل ما زادت العمرات الوقائية، زادت الأعطال المفاجئة! هنا تدخلت إدارة الطيران الفيدرالية الأمريكية سنة 1978 وكلفت العالمين ستانلي نولان وتوماس هيب بدراسة آلاف المكونات في أساطيل الطائرات. الاكتشاف الأهم ما كانش مجرد إحصائية، بل تغيير جذري في طريقة القياس: احتمالية الفشل ما بتتقاسش بعمر المعدة المطلق، بل بالاحتمالية الشرطية للفشل، ورمزها لمدا أوف تي. يعني إيه لمدا أوف تي؟ معناها احتمال إن المعدة تتعطل في الفترة الجاية، بشرط إنها اشتغلت بنجاح لحد اللحظة دي. المعادلة بتساوي دالة كثافة الفشل إف أوف تي مقسومة على دالة الموثوقية آر أوف تي. لما نرسم لمدا أوف تي مع الزمن، بنكتشف إن المعدات ما بتتبعش شكل واحد، بل ستة أنماط فيزيائية مختلفة تماماً.',
  },
  {
    id: 'ch03_two_groups',
    batch: 1,
    title: 'الانقسام الكبير: 11% مرتبط بالعمر مقابل 89% عشوائي',
    anchors: [
      { key: 'group1', keywords: ['قسمت', 'مجموعتين', 'الاعطال'] },
      { key: 'group2', keywords: ['المجموعه', 'التانيه', 'الصدمه'] },
    ],
    text: 'دراسة نولان وهيب قسمت كل أعطال الصناعة لمجموعتين رئيستين، والرقمين دول لازم يتحفروا في ذاكرتك كمهندس موثوقية لأنهم أساس الامتحان والشغل العملي. المجموعة الأولى: الأعطال المرتبطة بالعمر الزمني، ودي بتمثل حداشر في المية بس من إجمالي الأعطال! تشمل الأنماط إيه وبي وسي. ميزتها إن فيها منطقة تقادم وتآكل واضحة ومؤكدة إحصائياً، زي بطانات الفرامل، إطارات الشاحنات، شفرات التقطيع، والفلاتر اللي بتنسد بالتدريج. مع الحداشر في المية دول بس، الصيانة الوقائية بالتقويم الزمني بتنجح وبتكون مجدية اقتصادياً. أما المجموعة التانية: فهي الصدمة الكبرى... الأعطال العشوائية غير المرتبطة بالعمر، وبتمثل تسعة وتمانين في المية من أعطال المعدات الحديثة! تشمل الأنماط دي وإي وإف. في المجموعة دي، احتمالية العطل إما ثابتة في أي لحظة، أو عالية جداً بعد التركيب مباشرة! وبتظهر في المحركات الكهربائية، اللوحات الإلكترونية، الأنظمة الهيدروليكية، والمعدات الدوارة المعقدة. هنا التفكيك بالزمن مش بس إهدار فلوس... ده خطر مباشر على الموثوقية.',
  },
  {
    id: 'ch04_six_curves',
    batch: 2,
    title: 'التشريح الكامل للمنحنيات الستة (F, E, D, C, A, B)',
    anchors: [
      { key: 'F', keywords: ['نبدا', 'باخطر', 'الرضع'] },
      { key: 'E', keywords: ['ثاني', 'تاني', 'العشوائي', 'العشواء'] },
      { key: 'D', keywords: ['ثالث', 'تالت', 'البدايه', 'المنخفضه'] },
      { key: 'C', keywords: ['رابع', 'الاجهاد', 'التعب'] },
      { key: 'A', keywords: ['خامس', 'حوض', 'الاستحمام'] },
      { key: 'B', keywords: ['واخر', 'اخر', 'التاكل', 'الصريح'] },
    ],
    text: 'تعال نفكك المنحنيات الستة واحد واحد بعمق، عشان تعرف تتعامل مع كل معدة في مصنعك صح. نبدأ بأخطر وأكبر نمط: النمط إف... وفيات الرضع، وبيمثل لوحده تمانية وستين في المية من الأعطال! بيبدأ باحتمالية فشل عالية جداً فور التركيب أو العمرة، وبعدين ينخفض ويستقر عند مستوى منخفض طول العمر التشغيلي. أمثلته المواتير والطلمبات والإلكترونيات بعد الصيانة. علاجه المراقبة المشروطة بالحالة فقط، وممنوع تماماً الاستبدال الزمني. تاني نمط: النمط إي... العشوائي التام، وبيمثل أربعة عشر في المية. خط أفقي مستقيم تماماً، احتمالية العطل في أول يوم زي السنة العاشرة! زي الصمامات الكروية ولوحات الدوائر. هنا الصيانة بالزمن عديمة الجدوى، والحل إما المراقبة التنبؤية أو التشغيل حتى العطل لو المعدة غير حرجة. تالت نمط: النمط دي... البداية المنخفضة ثم الاستقرار، وبيمثل سبعة في المية. بيبدأ منخفض جداً والمعدة جديدة ثم يرتفع قليلاً ويستقر، زي الأنابيب المعزولة والخراطيم عالية الجودة. رابع نمط: النمط سي... الإجهاد والتعب التدريجي، وبيمثل خمسة في المية. خط مائل صاعد بالتدريج مع تراكم دورات الإجهاد، زي التروس ونوابض الصمامات. خامس نمط: النمط إيه... منحنى حوض الاستحمام الشهير، والمفاجأة إنه بيمثل أربعة في المية بس! فيه وفيات رضع في البداية، وعمر مستقر في المنتصف، وتقادم حاد في النهاية، زي بطانات الأفران. وآخر نمط: النمط بي... التآكل الصريح، وبيمثل اتنين في المية فقط، ثبات منخفض ثم صعود حاد عند نقطة استهلاك المادة، زي بطانات الكسارات والإطارات، وده النموذج المثالي للصيانة الوقائية بالتقويم أو بقياس السمك.',
  },
  {
    id: 'ch05_scada_case',
    batch: 3,
    title: 'غرفة التحكم: لغز وفيات الرضع ودراسة حالة الطلمبة P-104',
    anchors: [
      { key: 'fault', keywords: ['خلينا', 'ننزل', 'المصنع'] },
      { key: 'cbm', keywords: ['تحول', 'للمراقبه', 'المشروطه'] },
    ],
    text: 'خلينا ننزل دلوقتي لأرض المصنع وغرفة التحكم عشان نشوف بالأرقام ليه نمط وفيات الرضع لوحده بيمثل تمانية وستين في المية. السر اسمه الأعطال المستحثة بالصيانة، يعني عيوب بيدخلها التدخل البشري أثناء الفك والتركيب: أولاً خطأ المحاذاة بالليزر ولو بجزء من المليمتر، ثانياً التشحيم الزائد اللي بيخنق المحامل ويرفع حرارتها، وتالتاً دخول الأتربة والرطوبة داخل كراسي التحميل المفتوحة. بص معايا على دراسة الحالة الواقعية دي لطلمبة التغذية بي مية وأربعة. تحت خطة العمرة السنوية بالتقويم الزمني، المصنع فك طلمبة سليمة بتكلفة مية خمسة وتمانين ألف جنيه وتوقف ستة وتلاتين ساعة، وبعد حداشر يوم بس من التشغيل، المحمل انهار بسبب خطأ محاذاة تلاتة ونص من عشرة مليمتر! لما المصنع تحول للمراقبة المشروطة بالحالة، ثبتنا حساس اهتزاز على جسم الطلمبة. القراءة اتنين واتنين من عشرة مليمتر في الثانية داخل المنطقة الخضراء لآيزو عشرة تمنمية وستاش، وحرارة المحمل ستين درجة. القرار الهندسي: لا تفك المعدة! التكلفة السنوية نزلت لأربعة عشر ألف جنيه بس، يعني توفير اتنين وتسعين في المية، ومؤشر الموثوقية قفز لستة وتسعين في المية.',
  },
  {
    id: 'ch06_exam_trap',
    batch: 3,
    title: 'المعيار الهندسي الفاصل وفخ امتحان CMRP',
    anchors: [
      { key: 'act1', keywords: ['قبل', 'نختم', 'المعيار'] },
      { key: 'act2', keywords: ['شوف', 'سؤال', 'الامتحان'] },
      { key: 'reveal', keywords: ['الاجابه', 'الصحيحه', 'هندسيا'] },
    ],
    text: 'قبل ما نختم، لازم تطلع بالمعيار الفاصل وتاخد بالك من أشهر فخ بيجي في امتحان سي إم آر بي. المعيار الوحيد اللي يسمحلك تطبق صيانة وقائية بالاستبدال الزمني هو وجود نقطة تقادم وتآكل واضحة ومؤكدة إحصائياً... يعني فيزياء الفشل فقط! لا سعر المعدة، ولا حجمها، ولا حتى توصية كتالوج المصنع لوحده يحدد الاستراتيجية. شوف سؤال الامتحان ده: عندك محرك كهربائي حرج تمنه عالي جداً ومش عليه نقطة تقادم محددة، وتفكر تختار أي استراتيجية. الفخ إن ناس كتير بتختار العمرة الوقائية كل سنة لأن المحرك غالي وحرج! لكن الإجابة الصحيحة هندسياً هي المراقبة المشروطة بالحالة بتحليل الاهتزازات والحرارة والتيار، لأن غياب نقطة التقادم معناه إن العمرة الزمنية هترفع خطر وفيات الرضع بدل ما تحمي المحرك.',
  },
  {
    id: 'ch07_outro',
    batch: 3,
    title: 'الملخص التنفيذي ومنصة GridFix Academy',
    anchors: [{ key: 'start', keywords: ['نلخص', 'تلات', 'قواعد'] }],
    text: 'نلخص درسنا في تلات قواعد ذهبية: تسعة وتمانين في المية من الأعطال عشوائية، تمانية وستين في المية وفيات رضع بسبب التدخل غير المبرر، وفيزياء الفشل هي اللي تحدد استراتيجية الصيانة مش التقويم. تقدر دلوقتي تذاكر الشرح كاملاً، وتجرب أداة مستكشف المنحنيات الستة التفاعلية، وتحل كويز السيناريوهات للدرس ده مجاناً على منصة جريد فيكس أكاديمي. الرابط تحت في صندوق الوصف... أشوفكم في الدرس القادم!',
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
  // Use Remotion's bundled FFmpeg binary so zero global FFmpeg install is required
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
  // Find 'data' chunk safely (FFmpeg WAV files may contain a LIST chunk before data)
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

/**
 * Reconstructs whole Arabic words from whisper.cpp BPE sub-word tokens
 * (a new word begins whenever a token starts with whitespace).
 */
function mergeTokensToWords(rawTranscription) {
  const words = [];
  let current = null;

  for (const t of rawTranscription ?? []) {
    const raw = t.text ?? '';
    if (!raw) continue;
    const startSec = (t.offsets?.from ?? 0) / 1000;
    const endSec = (t.offsets?.to ?? 0) / 1000;

    if (!current || /^\s/.test(raw)) {
      if (current && current.text.trim()) {
        words.push(current);
      }
      current = { text: raw.trim(), startSec, endSec };
    } else {
      current.text += raw;
      current.endSec = endSec;
    }
  }
  if (current && current.text.trim()) {
    words.push(current);
  }
  return words;
}

function findAnchorSec(whisperWords, keywords, minSec, maxSec, fallbackSec) {
  const normKeywords = keywords.map(normalizeArabic);
  for (let i = 0; i < whisperWords.length; i++) {
    const item = whisperWords[i];
    if (item.startSec < minSec || item.startSec > maxSec) continue;
    // Check a 6-word sliding window to reliably catch multi-word Arabic anchor phrases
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
  if (!part) {
    throw new Error('No audio inlineData returned from Gemini TTS');
  }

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
      console.log(`[tts] Synthesizing Batch ${batchNum}/3 with unified expressive Arabic prompt + glossary...`);
      const { pcmBuffer, sampleRate } = await synthesizeBatch(apiKey, voweled);
      fs.writeFileSync(rawTmpPath, createWavBuffer(pcmBuffer, sampleRate));

      // Loudness normalize to YouTube standard (-14 LUFS) so all 3 batches match seamlessly
      execFileSync(
        ffmpeg,
        [
          '-y',
          '-i',
          rawTmpPath,
          '-af',
          'loudnorm=I=-14:TP=-1.5:LRA=11',
          '-ar',
          '24000',
          '-ac',
          '1',
          wavPath,
        ],
        { stdio: 'ignore' },
      );
      console.log(`[saved+normalized] ${wavName}`);
    }

    const batchDurationSec = readWavDurationSec(wavPath);
    const batchStartFrame = globalCursorFrame;
    const batchDurationFrames = Math.ceil(batchDurationSec * FPS);

    // Convert to 16kHz mono WAV for Local Whisper alignment (zero API quota!)
    execFileSync(
      ffmpeg,
      ['-y', '-i', wavPath, '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', wav16kPath],
      { stdio: 'ignore' },
    );

    const whisperCachePath = path.join(WHISPER_TMP_DIR, `whisper_0${batchNum}.json`);
    let rawTranscription;
    if (!FORCE_REGEN && fs.existsSync(whisperCachePath)) {
      rawTranscription = JSON.parse(fs.readFileSync(whisperCachePath, 'utf-8'));
      console.log(`[whisper-cached] Loaded ${whisperCachePath}`);
    } else {
      console.log(`[whisper] Running local Arabic alignment on ${wavName} (${batchDurationSec.toFixed(1)}s)...`);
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

    const whisperItems = mergeTokensToWords(rawTranscription);

    // Group words into clean 7-word subtitle lines for readable YouTube .srt captions
    for (let wIdx = 0; wIdx < whisperItems.length; wIdx += 7) {
      const slice = whisperItems.slice(wIdx, wIdx + 7);
      if (slice.length === 0) continue;
      allSrtSegments.push({
        startSec: batchStartFrame / FPS + slice[0].startSec,
        endSec: batchStartFrame / FPS + slice[slice.length - 1].endSec,
        text: slice.map((w) => w.text).join(' '),
      });
    }

    batchOutputs.push({
      batch: batchNum,
      audioSrc: `audio/cmrp-1-1-master/${wavName}`,
      startFrame: batchStartFrame,
      durationFrames: batchDurationFrames,
      durationSec: Number(batchDurationSec.toFixed(3)),
    });

    // Find exact Whisper start times for each chapter in this batch
    const wordCounts = batchChapters.map((c) => c.text.trim().split(/\s+/).length);
    const totalWords = wordCounts.reduce((a, b) => a + b, 0);

    const chStartsSec = [0];
    let accWords = 0;
    for (let i = 1; i < batchChapters.length; i++) {
      accWords += wordCounts[i - 1];
      const approxSec = (accWords / totalWords) * batchDurationSec;
      const firstAnchor = batchChapters[i].anchors[0];
      const exactSec = findAnchorSec(
        whisperItems,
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

      // Resolve exact sub-beat offsets (in local chapter frames!) via Whisper anchors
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
          whisperItems,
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
    lessonId: 'lesson-cmrp-1-1',
    fps: FPS,
    totalFrames: globalCursorFrame,
    totalDurationSec: Number((globalCursorFrame / FPS).toFixed(2)),
    batches: batchOutputs,
    chapters: chapterTimings,
  };

  fs.writeFileSync(TIMINGS_OUT_FILE, JSON.stringify(manifest, null, 2), 'utf-8');

  // Write Whisper-timed SRT
  const srtLines = allSrtSegments
    .map((s, idx) => `${idx + 1}\n${formatSrtTime(s.startSec)} --> ${formatSrtTime(s.endSec)}\n${s.text}\n`)
    .join('\n');
  fs.writeFileSync(SRT_OUT_FILE, srtLines, 'utf-8');

  const chaptersMd = chapterTimings
    .map((c) => `${formatChapterTimestamp(c.startSec)} ${c.title}`)
    .join('\n');
  const ytMeta = `# YouTube Metadata — CMRP 1.1: أنماط الأعطال ونظرية التقادم

## العنوان المقترح (Title)
لماذا 89% من أعطال المصانع عشوائية؟ شرح أنماط الأعطال الستة ودراسة نولان وهيب | CMRP 1.1

## الوصف (Description)
هل العمرة الوقائية بالتقويم الزمني تطيل عمر المعدات فعلاً؟ في أول درس من كورس محترف الصيانة والموثوقية (CMRP) على أكاديمية GridFix، نشرح بالفيزياء والأرقام دراسة نولان وهيب (1978)، المعادلة الشرطية λ(t)، المنحنيات الستة للأعطال (A إلى F)، مع دراسة حالة واقعية لطلمبة التغذية P-104 وتوفير 92% من التكلفة بالتحول إلى المراقبة المشروطة بالحالة (CBM)، بالإضافة إلى فخ شائع في امتحان CMRP.

ذاكر الشرح كاملاً وجرّب أداة «مستكشف المنحنيات الستة التفاعلية» وكويز السيناريوهات مجاناً على منصة GridFix Academy:
https://academy.gridfix.net/cmrp/lessons/lesson-cmrp-1-1

## الفصول الزمنية (Chapters)
${chaptersMd}

## الكلمات المفتاحية (Tags)
CMRP, هندسة الصيانة, الموثوقية, أنماط الأعطال الستة, دراسة نولان وهيب, منحنى حوض الاستحمام, وفيات الرضع, الصيانة التنبؤية, CBM, RCM, GridFix Academy
`;
  fs.writeFileSync(META_OUT_FILE, ytMeta, 'utf-8');

  console.log(`\nALL DONE! Total: ${manifest.totalDurationSec}s (${manifest.totalFrames} frames @ ${FPS}fps)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
