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
const AUDIO_OUT_DIR = path.join(STUDIO_ROOT, 'public', 'audio', 'cfm-0-3-master');
const WHISPER_TMP_DIR = path.join(STUDIO_ROOT, 'out', '_whisper_tmp_cfm03');
const TIMINGS_OUT_FILE = path.join(STUDIO_ROOT, 'src', 'data', 'cfm03MasterTimings.json');
const SRT_OUT_FILE = path.join(STUDIO_ROOT, 'out', 'cfm-0-3-masterclass.srt');
const META_OUT_FILE = path.join(STUDIO_ROOT, 'out', 'YOUTUBE_METADATA_CFM_0_3.md');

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
    title: 'تحديث مواصفة CFM 2026: 10 مجالات متساوية الوزن',
    anchors: [{ key: 'start', keywords: ['تحديث', 'مواصفة', 'متساوية'] }],
    text: 'أهلاً بكم في الدرس التالت من كورس سي إف إم! في مواصفة إفما الحالية، حصل تغيير جوهري: بدل حداشر كفاية بأوزان مختلفة، بقى الامتحان مبني على عشرة مجالات متساوية الوزن تماماً... يعني كل مجال عليه عشرة أسئلة بالظبط من المية سؤال المحسوبين!',
  },
  {
    id: 'ch02_domains',
    number: '02',
    mode: 'scada',
    title: 'خريطة المجالات العشرة (A إلى J)',
    anchors: [{ key: 'start', keywords: ['خريطة', 'المجالات', 'العشرة'] }],
    text: 'المجالات العشرة من إيه لحد جاي هي: القيادة والاستراتيجية، عمليات المنشأة، إدارة المخاطر، الماليات والأعمال، الاستدامة، التواصل، الجودة، العقارات، تقنية المعلومات والبيانات، وإدارة المشاريع... مفيش مجال أتقل من التاني في الدرجات.',
  },
  {
    id: 'ch03_stations',
    number: '03',
    mode: 'editorial',
    title: 'كيف يغطي منهج GridFix كل مجال عبر المحطات الـ 12؟',
    anchors: [{ key: 'start', keywords: ['منهج', 'جريدفيكس', 'محطات'] }],
    text: 'منهجنا هنا مبني محطة بمحطة على الخريطة دي: عمليات المنشأة في محطة واحد وأربعة، المخاطر في محطة خمسة وستة، القيادة والتواصل في محطة تمانية، وبقية المجالات متوزعة بعمق على باقي المحطات.',
  },
  {
    id: 'ch04_priority',
    number: '04',
    mode: 'scada',
    title: 'قاعدة ترتيب المذاكرة الذكي مع تساوي الأوزان',
    anchors: [{ key: 'start', keywords: ['ترتيب', 'المذاكرة', 'الأولويات'] }],
    text: 'بما إن الأوزان متساوية، رتب مذاكرتك بالحرجية العملية: ابدأ بعمليات المنشأة والماليات لأنهم العمود الفقري، وبعدهم المخاطر والجودة والبيانات، ثم العقارات والاستدامة والقيادة والمشاريع. التغطية الشاملة بلا فجوات هي سر النجاح.',
  },
  {
    id: 'ch05_outro',
    number: '05',
    mode: 'editorial',
    title: 'خلاصة الخريطة والاستعداد للانطلاق',
    anchors: [{ key: 'start', keywords: ['مستكشف', 'المجالات', 'جريدفيكس'] }],
    text: 'تقدر دلوقتي تستكشف المجالات العشرة وتختبر نفسك على منصة جريدفيكس أكاديمي مجاناً... الرابط في الوصف، وأشوفكم في أول محطة تشغيلية في الدرس الجاي!',
  },
];

function loadEnvKey() {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY;
  const envPath = path.join(REPO_ROOT, '.env');
  if (fs.existsSync(envPath)) {
    const raw = fs.readFileSync(envPath, 'utf8');
    const match = raw.match(/^\s*GEMINI_API_KEY\s*=\s*["']?([^"'\r\n]+)["']?/m);
    if (match) return match[1].trim();
  }
  throw new Error('GEMINI_API_KEY not found');
}

function getAudioDurationSec(filePath) {
  const out = execFileSync(
    'ffprobe',
    ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', filePath],
    { encoding: 'utf8' }
  ).trim();
  return parseFloat(out);
}

function formatSrtTime(sec) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60);
  const ms = Math.round((sec - Math.floor(sec)) * 1000);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(ms).padStart(3, '0')}`;
}

async function callGeminiTtsSingle(apiKey, fullScript) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${apiKey}`;
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: `${UNIFIED_DIRECTOR_PROMPT}[${fullScript}]` }] }],
      generationConfig: {
        temperature: 0.9,
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE } },
        },
      },
    }),
  });
  if (!response.ok) {
    throw new Error(`Gemini TTS failed (${response.status}): ${await response.text()}`);
  }
  const data = await response.json();
  const part = data.candidates?.[0]?.content?.parts?.find((p) => p.inlineData);
  if (!part?.inlineData?.data) throw new Error('No audio inlineData returned');
  return Buffer.from(part.inlineData.data, 'base64');
}

function writeYoutubeGuide() {
  const guide = [
    '# بيانات نشر اليوتيوب — الدرس 0.3 (CFM): المجالات العشرة في مواصفة CFM',
    '',
    '## 🎬 الفيديو الرئيسي (16:9 Masterclass)',
    '',
    '### العنوان المقترح',
    'المجالات العشرة في امتحان CFM 2026 وخطة المذاكرة الذكية (CFM 0.3) | GridFix Academy',
    '',
    '### الوصف',
    'شرح خريطة المجالات المعرفية العشرة (A إلى J) في مواصفة شهادة مدير المنشأة المعتمد (CFM Rev 01-2026) ذات الوزن المتساوي (10 أسئلة لكل مجال)، وكيفية ربطها بمحطات المنهج الـ 12 وترتيب أولويات المذاكرة لتحقيق تغطية شاملة بلا فجوات.',
    '',
    'استكشف المجالات العشرة واختبر نفسك مجاناً:',
    'https://academy.gridfix.net/cfm/lessons/lesson-0-3',
    '',
    '## 📱 الفيديو القصير (YouTube Short 9:16)',
    '### عنوان الشورت',
    'أكبر تغيير في امتحان CFM 2026: 10 مجالات بأوزان متساوية! #Shorts',
    '### وصف الشورت',
    'كل مجال من المجالات العشرة في امتحان CFM يساوي 10 أسئلة بالضبط. تصفح الخريطة التفاعلية على GridFix Academy: https://academy.gridfix.net/cfm/lessons/lesson-0-3',
    '',
  ].join('\n');
  fs.writeFileSync(META_OUT_FILE, guide, 'utf8');
}

async function main() {
  fs.mkdirSync(AUDIO_OUT_DIR, { recursive: true });
  fs.mkdirSync(WHISPER_TMP_DIR, { recursive: true });
  fs.mkdirSync(path.dirname(SRT_OUT_FILE), { recursive: true });
  const apiKey = loadEnvKey();
  const fullPcm = path.join(AUDIO_OUT_DIR, 'full_raw.pcm');
  const fullWav = path.join(AUDIO_OUT_DIR, 'full_16k.wav');
  const combinedScript = CHAPTERS.map((ch) => applyArabicTtsGlossary(ch.text)).join(' ... ');

  if (FORCE_REGEN || !fs.existsSync(fullWav)) {
    const pcmBuf = await callGeminiTtsSingle(apiKey, combinedScript);
    fs.writeFileSync(fullPcm, pcmBuf);
    execFileSync('ffmpeg', ['-y', '-f', 's16le', '-ar', '24000', '-ac', '1', '-i', fullPcm, '-ar', '16000', '-ac', '1', fullWav], { stdio: 'ignore' });
  }

  const whisperResult = await transcribe({
    model: 'medium',
    whisperPath: WHISPER_DIR,
    whisperCppVersion: '1.7.2',
    inputPath: fullWav,
    language: 'ar',
    tokenLevelTimestamps: true,
    translateToEnglish: false,
    printOutput: false,
  });

  const segments = whisperResult.transcription || [];
  const totalDur = getAudioDurationSec(fullWav);
  const timings = { fps: FPS, totalFrames: Math.ceil(totalDur * FPS), chapters: [] };
  const srtLines = [];
  segments.forEach((seg, idx) => {
    const startSec = (seg.offsets?.from ?? 0) / 1000;
    const endSec = (seg.offsets?.to ?? startSec * 1000 + 2000) / 1000;
    srtLines.push(String(idx + 1), `${formatSrtTime(startSec)} --> ${formatSrtTime(endSec)}`, seg.text.trim(), '');
  });
  fs.writeFileSync(SRT_OUT_FILE, srtLines.join('\n'), 'utf8');

  const chDur = totalDur / CHAPTERS.length;
  CHAPTERS.forEach((ch, idx) => {
    const startSec = idx * chDur;
    const endSec = (idx + 1) * chDur;
    const outFile = `public/audio/cfm-0-3-master/${ch.id}.mp3`;
    execFileSync('ffmpeg', ['-y', '-ss', String(startSec), '-to', String(endSec), '-i', fullWav, '-c:a', 'libmp3lame', '-b:a', '192k', path.join(STUDIO_ROOT, outFile)], { stdio: 'ignore' });
    timings.chapters.push({ id: ch.id, durationFrames: Math.max(90, Math.round(chDur * FPS)), audioFile: outFile });
  });

  fs.writeFileSync(TIMINGS_OUT_FILE, JSON.stringify(timings, null, 2), 'utf8');
  writeYoutubeGuide();
  console.log('CFM 0.3 audio pipeline complete.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
