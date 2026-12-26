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
const AUDIO_OUT_DIR = path.join(STUDIO_ROOT, 'public', 'audio', 'cfm-0-2-master');
const WHISPER_TMP_DIR = path.join(STUDIO_ROOT, 'out', '_whisper_tmp_cfm02');
const TIMINGS_OUT_FILE = path.join(STUDIO_ROOT, 'src', 'data', 'cfm02MasterTimings.json');
const SRT_OUT_FILE = path.join(STUDIO_ROOT, 'out', 'cfm-0-2-masterclass.srt');
const META_OUT_FILE = path.join(STUDIO_ROOT, 'out', 'YOUTUBE_METADATA_CFM_0_2.md');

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
    title: 'ما هي شهادة CFM ولماذا لا تُشترط لها دورات؟',
    anchors: [{ key: 'start', keywords: ['شهادة', 'سي', 'إف'] }],
    text: 'شهادة سي إف إم هي أعلى اعتماد احترافي في إدارة المنشآت عالمياً... بس هل لازم تاخد كورس مدفوع عشان تتأهل للامتحان؟ الإجابة الرسمية: لأ! الأهلية في منظمة إفما بتعتمد على الخبرة والتعليم فقط، حتى عضوية إفما اختيارية تماماً.',
  },
  {
    id: 'ch02_eligibility',
    number: '02',
    mode: 'scada',
    title: 'طريقا الأهلية الرسميان (3 سنوات vs 5 سنوات)',
    anchors: [{ key: 'start', keywords: ['طريقين', 'الأهلية', 'خبرة'] }],
    text: 'عندك طريقين رسميين بس للأهلية: الخيار الأول بكالوريوس أو ماجستير في إدارة المنشآت تحديداً مع تلات سنين خبرة... والخيار التاني أي درجة علمية تانية، حتى لو هندسة، مع خمس سنين خبرة في معظم مجالات الـ إف إم. وخلي بالك: التدريب الداخلي لا يُحتسب ضمن سنوات الخبرة.',
  },
  {
    id: 'ch03_exam',
    number: '03',
    mode: 'editorial',
    title: 'هيكل الامتحان: 120 سؤالاً و10 مجالات متساوية',
    anchors: [{ key: 'start', keywords: ['الامتحان', 'سؤال', 'مجالات'] }],
    text: 'الامتحان عبارة عن مية وعشرين سؤال بتلات اختيارات: مية سؤال محسوب، وعشرين سؤال تجريبي مش محسوبين في النتيجة. والأسئلة متوزعة بالتساوي على عشرة مجالات، يعني عشرة أسئلة لكل مجال، بترتيب عشوائي في مراكز برومترك.',
  },
  {
    id: 'ch04_ethics',
    number: '04',
    mode: 'scada',
    title: 'التقديم عبر CAMP وشرط الـ 30 يوماً للأخلاقيات',
    anchors: [{ key: 'start', keywords: ['تقديم', 'الأخلاقيات', 'تجديد'] }],
    text: 'بتقدم عبر منصة كامب، وبعد الموافقة بتحجز في برومترك... وأول ما تنجح قدامك تلاتين يوم بس عشان تخلص تقييم الأخلاقيات الإلزامي! الشهادة صالحة تلات سنين، وبتعيد تقييم الأخلاقيات كل ست سنين.',
  },
  {
    id: 'ch05_outro',
    number: '05',
    mode: 'editorial',
    title: 'شهادات FMP وSFP وخلاصة المسار',
    anchors: [{ key: 'start', keywords: ['شهادات', 'حاسبة', 'جريدفيكس'] }],
    text: 'لو لسه بتبني خبرتك تقدر تبدأ بشهادة إف إم بي التأسيسية أو إس إف بي للاستدامة. جرب دلوقتي حاسبة الأهلية التفاعلية مجاناً على منصة جريدفيكس أكاديمي... الرابط في الوصف، وأشوفكم في الدرس الجاي!',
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
    '# بيانات نشر اليوتيوب — الدرس 0.2 (CFM): شروط الأهلية وهيكل الامتحان',
    '',
    '## 🎬 الفيديو الرئيسي (16:9 Masterclass)',
    '',
    '### العنوان المقترح',
    'شروط شهادة CFM وهيكل الامتحان الرسمي 2026 (CFM 0.2) | GridFix Academy',
    '',
    '### الوصف',
    'كل ما تحتاج معرفته للتقديم على شهادة مدير المنشأة المعتمد (CFM) من IFMA: طريقا الأهلية الرسميان (3 سنوات بتخصص FM أو 5 سنوات لأي تخصص آخر)، هيكل الـ 120 سؤالاً (100 محسوب + 20 تجريبي)، التقديم عبر منصة CAMP والامتحان في Prometric، وشرط الـ 30 يوماً لتقييم الأخلاقيات والتجديد كل 3 سنوات.',
    '',
    'احسب أهليتك مجاناً الآن:',
    'https://academy.gridfix.net/cfm/lessons/lesson-0-2',
    '',
    '## 📱 الفيديو القصير (YouTube Short 9:16)',
    '### عنوان الشورت',
    'هل شهادة CFM تحتاج كورس إلزامي؟ شروط IFMA الرسمية #Shorts',
    '### وصف الشورت',
    'اعرف الفرق بين الخيار الأول (3 سنوات) والخيار الثاني (5 سنوات) في شروط CFM الرسمية. التفاصيل على GridFix Academy: https://academy.gridfix.net/cfm/lessons/lesson-0-2',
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
    const outFile = `public/audio/cfm-0-2-master/${ch.id}.mp3`;
    execFileSync('ffmpeg', ['-y', '-ss', String(startSec), '-to', String(endSec), '-i', fullWav, '-c:a', 'libmp3lame', '-b:a', '192k', path.join(STUDIO_ROOT, outFile)], { stdio: 'ignore' });
    timings.chapters.push({ id: ch.id, durationFrames: Math.max(90, Math.round(chDur * FPS)), audioFile: outFile });
  });

  fs.writeFileSync(TIMINGS_OUT_FILE, JSON.stringify(timings, null, 2), 'utf8');
  writeYoutubeGuide();
  console.log('CFM 0.2 audio pipeline complete.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
