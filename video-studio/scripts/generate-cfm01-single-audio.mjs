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
const AUDIO_OUT_DIR = path.join(STUDIO_ROOT, 'public', 'audio', 'cfm-0-1-master');
const WHISPER_TMP_DIR = path.join(STUDIO_ROOT, 'out', '_whisper_tmp_cfm01');
const TIMINGS_OUT_FILE = path.join(STUDIO_ROOT, 'src', 'data', 'cfm01MasterTimings.json');
const SRT_OUT_FILE = path.join(STUDIO_ROOT, 'out', 'cfm-0-1-masterclass.srt');
const META_OUT_FILE = path.join(STUDIO_ROOT, 'out', 'YOUTUBE_METADATA_CFM_0_1.md');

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
    title: 'ما هي إدارة المنشآت؟ (ركائز ISO 41001 وIFMA)',
    anchors: [{ key: 'start', keywords: ['إدارة', 'المنشآت', 'ركائز'] }],
    text: 'أهلاً بكم في الدرس الأول من كورس سي إف إم لإدارة المنشآت! لو فاكر إن إدارة المنشآت معناها تنظيف وحراسة وتصليح أعطال وبس... فده أكبر مفهوم خاطئ في السوق! حسب معيار أيزو واحد وأربعين ألف وواحد ومنظمة إفما العالمية، إدارة المنشآت هي تنسيق أربع ركائز مع بعض: المكان، والناس، والأعمال، والتقنية.',
  },
  {
    id: 'ch02_scope',
    number: '02',
    mode: 'scada',
    title: 'نطاق عمل مدير المنشأة: 6 عائلات تشغيلية واستراتيجية',
    anchors: [{ key: 'start', keywords: ['نطاق', 'عمل', 'مدير'] }],
    text: 'مدير المنشأة المحترف بيدير ست عائلات كاملة: التشغيل والصيانة، عقود الخدمات، الماليات والميزانيات التشغيلية والرأسمالية، تخطيط المساحات، الطاقة والاستدامة، وإدارة المخاطر والطوارئ... المهارة المشتركة هنا هي منطق القرار، مش إنك تنفذ كل بند بإيدك.',
  },
  {
    id: 'ch03_facilities',
    number: '03',
    mode: 'editorial',
    title: 'أنواع المنشآت وأولويات التشغيل',
    anchors: [{ key: 'start', keywords: ['أنواع', 'المنشآت', 'أولويات'] }],
    text: 'المبادئ واحدة في كل مكان، لكن الأولويات بتتغير حسب نوع المنشأة... في المستشفيات الأولوية لاستمرارية الأنظمة الحرجة، في المصانع لحماية خطوط الإنتاج، وفي المطارات والفنادق لجاهزية الخدمة أربعة وعشرين ساعة.',
  },
  {
    id: 'ch04_value',
    number: '04',
    mode: 'scada',
    title: 'لغة النتائج (KPIs): كيف تثبت قيمة الـ FM؟',
    anchors: [{ key: 'start', keywords: ['قيمة', 'النتائج', 'مؤشرات'] }],
    text: 'وعلشان تقنع الإدارة العليا بقيمتك... اتكلم بلغة النتائج مش بلغة حجم النشاط! أربعة مؤشرات أساسية: الموثوقية، رضا الشاغلين، كفاءة التكلفة، وإدارة المخاطر... وأفضل مدير منشأة هو اللي شغله ما يبانش لأن كل حاجة شغالة بسلاسة.',
  },
  {
    id: 'ch05_outro',
    number: '05',
    mode: 'editorial',
    title: 'من مدير ممتلكات إلى مدير أداء',
    anchors: [{ key: 'start', keywords: ['مدير', 'أداء', 'جريدفيكس'] }],
    text: 'إدارة المنشآت الحديثة تحولت من مدير ممتلكات إلى مدير أداء بيقرأ البيانات ويقرر بالعائد والتكلفة. جرب دليل مهام مدير المنشأة والاختبار التفاعلي مجاناً على منصة جريدفيكس أكاديمي... الرابط في الوصف، وأشوفكم في الدرس الجاي!',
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
    '# بيانات نشر اليوتيوب — الدرس 0.1 (CFM): مقدمة في إدارة المنشآت',
    '',
    '## 🎬 الفيديو الرئيسي (16:9 Masterclass)',
    '',
    '### العنوان المقترح',
    'ما هي إدارة المنشآت؟ الركائز الـ 4 ومؤشرات الأداء (CFM 0.1) | GridFix Academy',
    '',
    '### الوصف',
    'إدارة المنشآت (Facility Management) ليست مجرد صيانة ونظافة وحراسة! في الدرس الأول من كورس شهادة مدير المنشأة المعتمد (CFM) على منصة GridFix Academy، نشرح التعريف الرسمي وفق ISO 41001 وIFMA، الركائز الأربع (المكان، الناس، الأعمال، التقنية)، عائلات نطاق عمل مدير المنشأة الست، وكيف تثبت قيمتك للإدارة العليا بلغة النتائج ومؤشرات الأداء (KPIs).',
    '',
    'جرب دليل مهام مدير المنشأة والاختبار التفاعلي مجاناً:',
    'https://academy.gridfix.net/cfm/lessons/lesson-0-1',
    '',
    '## 📱 الفيديو القصير (YouTube Short 9:16)',
    '### عنوان الشورت',
    'إدارة المنشآت مش تنظيف وصيانة وبس! اعرف الركائز الـ 4 #Shorts',
    '### وصف الشورت',
    'تعرف في أقل من دقيقة على الركائز الأربع لإدارة المنشآت الحديثة وفق ISO 41001 وIFMA. الشرح الكامل على GridFix Academy: https://academy.gridfix.net/cfm/lessons/lesson-0-1',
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
    const outFile = `public/audio/cfm-0-1-master/${ch.id}.mp3`;
    execFileSync('ffmpeg', ['-y', '-ss', String(startSec), '-to', String(endSec), '-i', fullWav, '-c:a', 'libmp3lame', '-b:a', '192k', path.join(STUDIO_ROOT, outFile)], { stdio: 'ignore' });
    timings.chapters.push({ id: ch.id, durationFrames: Math.max(90, Math.round(chDur * FPS)), audioFile: outFile });
  });

  fs.writeFileSync(TIMINGS_OUT_FILE, JSON.stringify(timings, null, 2), 'utf8');
  writeYoutubeGuide();
  console.log('CFM 0.1 audio pipeline complete.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
