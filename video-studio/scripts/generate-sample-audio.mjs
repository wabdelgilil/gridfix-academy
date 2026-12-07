import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STUDIO_ROOT = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(STUDIO_ROOT, '..');

const FPS = 30;
const VOICE = 'Charon';
const MODEL = 'gemini-2.5-flash-preview-tts';
const AUDIO_OUT_DIR = path.join(STUDIO_ROOT, 'public', 'audio', 'cmrp-1-1');
const TIMINGS_OUT_FILE = path.join(STUDIO_ROOT, 'src', 'data', 'cmrp11Timings.json');

const SCENES = [
  {
    id: '01_hook',
    title: 'الافتتاحية والفرضية',
    text: 'اقرأ بنبرة مهندس استشاري مصري ودود وخبير يشرح لزميله بحماس ووضوح: خليني أسألك سؤال بصراحة يا باشمهندس... لو عندك طلمبة شغالة بقالها خمس سنين بدون مشاكل، هل لو فكيتها وعملت لها عمرة وقائية هتطول عمرها؟ الإجابة اللي صدمت العالم الهندسي... لأ!',
  },
  {
    id: '02_split_data',
    title: 'نولان وهيب: 11% مقابل 89%',
    text: 'اقرأ بنبرة مهندس استشاري مصري ودود وخبير: دراسة نولان وهيب التاريخية على أساطيل الطيران أثبتت حقيقة مذهلة: حداشر في المية بس من الأعطال مرتبطة بالعمر والتقادم، بينما تسعة وتمانين في المية من أعطال المعدات الحديثة... أعطال عشوائية تماماً!',
  },
  {
    id: '03_six_curves',
    title: 'منحنيات الأعطال: A مقابل F',
    text: 'اقرأ بنبرة مهندس استشاري مصري ودود وخبير: ركز معايا في المنحنيات دي: منحنى حوض الاستحمام الشهير اللي كلنا درسناه بيمثل أربعة في المية بس! لكن الخطر الحقيقي هو نمط وفيات الرضع، اللي بيمثل تمانية وستين في المية من الأعطال... وبيحصل مباشرة بعد التركيب أو العمرة بسبب أخطاء المحاذاة والتشحيم!',
  },
  {
    id: '04_strategy_pivot',
    title: 'التحول إلى الصيانة التنبؤية',
    text: 'اقرأ بنبرة مهندس استشاري مصري ودود وخبير: عشان كده المعيار الهندسي واضح: الاحتمالية الشرطية للعطل هي اللي تحدد استراتيجيتك. بدل التفكيك العشوائي بالتقويم الزمني، انتقل للمراقبة المشروطة بالحالة بالاهتزازات والحرارة، وهتوفر ميزانيتك وتضاعف موثوقية مصنعك.',
  },
  {
    id: '05_outro',
    title: 'الخاتمة ومنصة GridFix',
    text: 'اقرأ بنبرة مهندس استشاري مصري ودود وخبير: تقدر تذاكر الدرس بالكامل وتختبر نفسك في كويز السيناريوهات على منصة GridFix Academy. الرابط تحت في الوصف... أشوفكم في الدرس القادم!',
  },
];

function loadApiKey() {
  const envPath = path.join(REPO_ROOT, '.env');
  if (!fs.existsSync(envPath)) {
    throw new Error(`Missing .env file at ${envPath}`);
  }
  const lines = fs.readFileSync(envPath, 'utf-8').split(/\r?\n/);
  for (const line of lines) {
    if (line.startsWith('GEMINI_API_KEY=')) {
      const value = line.slice('GEMINI_API_KEY='.length).trim().replace(/^["']|["']$/g, '');
      if (value) return value;
    }
  }
  throw new Error('GEMINI_API_KEY not found in .env');
}

function createWavBuffer(pcmBuffer, sampleRate = 24000, channels = 1, bitsPerSample = 16) {
  const byteRate = sampleRate * channels * (bitsPerSample / 8);
  const blockAlign = channels * (bitsPerSample / 8);
  const header = Buffer.alloc(44);

  header.write('RIFF', 0);
  header.writeUInt32LE(36 + pcmBuffer.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write('data', 36);
  header.writeUInt32LE(pcmBuffer.length, 40);

  return Buffer.concat([header, pcmBuffer]);
}

async function synthesizeClip(apiKey, text) {
  const endpoints = [
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`,
    `https://generativelanguage.googleapis.com/v1alpha/models/${MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`,
  ];

  const payload = {
    contents: [{ parts: [{ text }] }],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: VOICE },
        },
      },
    },
  };

  let lastError = null;
  for (const url of endpoints) {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      lastError = new Error(`HTTP ${res.status}: ${await res.text()}`);
      continue;
    }

    const data = await res.json();
    const part = data?.candidates?.[0]?.content?.parts?.find((p) => p?.inlineData?.data);
    if (!part) {
      lastError = new Error('No audio inlineData returned from Gemini TTS');
      continue;
    }

    const mimeType = part.inlineData.mimeType || 'audio/L16;codec=pcm;rate=24000';
    const rateMatch = mimeType.match(/rate=(\d+)/i);
    const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;
    const pcmBuffer = Buffer.from(part.inlineData.data, 'base64');
    return { pcmBuffer, sampleRate };
  }

  throw lastError ?? new Error('Failed to synthesize audio');
}

function readWavDurationSec(wavPath) {
  const buf = fs.readFileSync(wavPath);
  const sampleRate = buf.readUInt32LE(24);
  const channels = buf.readUInt16LE(22);
  const bitsPerSample = buf.readUInt16LE(34);
  const dataSize = buf.readUInt32LE(40);
  const byteRate = sampleRate * channels * (bitsPerSample / 8);
  return dataSize / byteRate;
}

async function main() {
  fs.mkdirSync(AUDIO_OUT_DIR, { recursive: true });
  fs.mkdirSync(path.dirname(TIMINGS_OUT_FILE), { recursive: true });

  const apiKey = loadApiKey();
  const timings = [];
  let cursorFrame = 0;

  for (const scene of SCENES) {
    const wavPath = path.join(AUDIO_OUT_DIR, `${scene.id}.wav`);
    let durationSec;

    if (fs.existsSync(wavPath) && fs.statSync(wavPath).size > 1000) {
      durationSec = readWavDurationSec(wavPath);
      console.log(`[cached] ${scene.id}.wav (${durationSec.toFixed(2)}s)`);
    } else {
      console.log(`[tts] Synthesizing ${scene.id}...`);
      const { pcmBuffer, sampleRate } = await synthesizeClip(apiKey, scene.text);
      const wavBuffer = createWavBuffer(pcmBuffer, sampleRate);
      fs.writeFileSync(wavPath, wavBuffer);
      durationSec = pcmBuffer.length / (sampleRate * 2);
      console.log(`[saved] ${scene.id}.wav (${durationSec.toFixed(2)}s)`);
    }

    // Add a tight 0.25s breathing transition pad so narration never feels clipped
    const paddedSec = Number((durationSec + 0.25).toFixed(3));
    const durationFrames = Math.ceil(paddedSec * FPS);

    timings.push({
      id: scene.id,
      title: scene.title,
      audioSrc: `audio/cmrp-1-1/${scene.id}.wav`,
      audioDurationSec: Number(durationSec.toFixed(3)),
      durationSec: paddedSec,
      startFrame: cursorFrame,
      durationFrames,
    });

    cursorFrame += durationFrames;
  }

  const manifest = {
    lessonId: 'lesson-cmrp-1-1',
    fps: FPS,
    totalFrames: cursorFrame,
    totalDurationSec: Number((cursorFrame / FPS).toFixed(2)),
    scenes: timings,
  };

  fs.writeFileSync(TIMINGS_OUT_FILE, JSON.stringify(manifest, null, 2), 'utf-8');
  console.log(`\nManifest written to ${TIMINGS_OUT_FILE}`);
  console.log(`Total duration: ${manifest.totalDurationSec}s (${manifest.totalFrames} frames @ ${FPS}fps)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
