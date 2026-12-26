import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { normalizeForVoiceTut } from './egyptian-tts-normalizer.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STUDIO_ROOT = path.resolve(__dirname, '..');
const AUDIO_CPP_DIR = path.join(STUDIO_ROOT, 'audio.cpp');
const BIN_DIR = path.join(AUDIO_CPP_DIR, 'bin');
const MODEL_PATH = path.join(AUDIO_CPP_DIR, 'models', 'VoiceTut-TTS-GGUF', 'voicetut-tts-q8_0.gguf');
const VOICES_DIR = path.join(AUDIO_CPP_DIR, 'voices');
const SERVER_VOICES_DIR = path.join(VOICES_DIR, 'server_voices');
const OUT_DIR = path.join(STUDIO_ROOT, 'out', 'voicetut-pilot');
const REGISTRY_PATH = path.join(STUDIO_ROOT, 'src', 'data', 'pmpScriptsRegistry.json');
const WHISPER_DIR = path.join(STUDIO_ROOT, 'whisper.cpp');

const DEFAULT_PORT = 18765;
const SERVER_READY_TIMEOUT_MS = 120_000;
const REQUEST_TIMEOUT_MS = 900_000;

function parseArgs(argv) {
  const opts = {
    lesson: 'pmp-1-1',
    speakers: ['Mohammed', 'Ahmed'],
    mode: 'short',
    backend: 'auto',
    steps: 32,
    guidance: 2.0,
    chunkSize: 160,
    threads: 6,
    port: DEFAULT_PORT,
    verifyWhisper: false,
    seed: null,
    textFile: null,
    tag: null,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const next = () => {
      if (i + 1 >= argv.length) throw new Error(`Missing value for ${arg}`);
      return argv[++i];
    };
    if (arg === '--lesson') opts.lesson = next();
    else if (arg === '--speakers') {
      opts.speakers = next()
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    } else if (arg === '--mode') opts.mode = next();
    else if (arg === '--backend') opts.backend = next();
    else if (arg === '--steps') opts.steps = Number(next());
    else if (arg === '--guidance') opts.guidance = Number(next());
    else if (arg === '--chunk-size') opts.chunkSize = Number(next());
    else if (arg === '--threads') opts.threads = Number(next());
    else if (arg === '--port') opts.port = Number(next());
    else if (arg === '--seed') opts.seed = Number(next());
    else if (arg === '--text-file') opts.textFile = next();
    else if (arg === '--tag') opts.tag = next();
    else if (arg === '--verify-whisper') opts.verifyWhisper = true;
    else throw new Error(`Unknown flag: ${arg}`);
  }

  if (!['short', 'full'].includes(opts.mode)) {
    throw new Error(`Invalid --mode "${opts.mode}" (expected short|full)`);
  }
  if (!['auto', 'vulkan', 'cpu'].includes(opts.backend)) {
    throw new Error(`Invalid --backend "${opts.backend}" (expected auto|vulkan|cpu)`);
  }
  return opts;
}

function findFfmpegExe() {
  const dir = path.join(STUDIO_ROOT, 'node_modules', '@remotion');
  if (fs.existsSync(dir)) {
    const sub = fs.readdirSync(dir).find((d) => d.startsWith('compositor-win32'));
    if (sub) return path.join(dir, sub, 'ffmpeg.exe');
  }
  return 'ffmpeg';
}

function prepareServerVoices(requestedSpeakers) {
  const refsPath = path.join(VOICES_DIR, 'references.json');
  if (!fs.existsSync(refsPath)) {
    throw new Error(`references.json missing. Run: node video-studio/scripts/setup-voicetut.mjs`);
  }
  const refs = JSON.parse(fs.readFileSync(refsPath, 'utf-8'));
  fs.mkdirSync(SERVER_VOICES_DIR, { recursive: true });

  const promptLines = [];
  const selectedNames = [];

  for (const ref of refs) {
    const srcFile = path.join(VOICES_DIR, path.basename(ref.audio_path));
    if (!fs.existsSync(srcFile)) continue;
    const dstFile = path.join(SERVER_VOICES_DIR, `${ref.speaker_name}.wav`);
    if (!fs.existsSync(dstFile)) {
      fs.copyFileSync(srcFile, dstFile);
    }
    promptLines.push(`${ref.speaker_name}|${ref.reference_text}`);
    selectedNames.push(ref.speaker_name);
  }

  for (const spk of requestedSpeakers) {
    if (!selectedNames.includes(spk)) {
      throw new Error(
        `Speaker "${spk}" not downloaded. Available: ${selectedNames.join(', ')}. ` +
          `Re-run setup-voicetut.mjs --all-voices if needed.`,
      );
    }
  }

  fs.writeFileSync(path.join(SERVER_VOICES_DIR, 'prompt_text'), `${promptLines.join('\n')}\n`, 'utf-8');
  return SERVER_VOICES_DIR;
}

function getWavStats(wavBuffer) {
  if (wavBuffer.length < 44 || wavBuffer.toString('ascii', 0, 4) !== 'RIFF') {
    throw new Error('Server did not return a valid RIFF WAV buffer');
  }
  let pos = 12;
  let sampleRate = 24000;
  let channels = 1;
  let bitsPerSample = 16;
  let dataOffset = 44;
  let dataSize = 0;

  while (pos + 8 <= wavBuffer.length) {
    const id = wavBuffer.toString('ascii', pos, pos + 4);
    const size = wavBuffer.readUInt32LE(pos + 4);
    if (id === 'fmt ') {
      channels = wavBuffer.readUInt16LE(pos + 10);
      sampleRate = wavBuffer.readUInt32LE(pos + 12);
      bitsPerSample = wavBuffer.readUInt16LE(pos + 22);
    } else if (id === 'data') {
      dataOffset = pos + 8;
      dataSize = Math.min(size, wavBuffer.length - dataOffset);
      break;
    }
    pos += 8 + size + (size % 2);
  }

  const bytesPerSample = bitsPerSample / 8;
  const frameCount = Math.floor(dataSize / (channels * bytesPerSample));
  const durationSec = frameCount / sampleRate;

  let peakAbs = 0;
  if (bitsPerSample === 16) {
    const step = Math.max(1, Math.floor(frameCount / 50_000));
    for (let i = 0; i < frameCount; i += step) {
      const sample = Math.abs(wavBuffer.readInt16LE(dataOffset + i * channels * 2)) / 32768;
      if (sample > peakAbs) peakAbs = sample;
    }
  } else {
    peakAbs = 1;
  }

  return { durationSec, sampleRate, channels, bitsPerSample, peakAbs };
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

function runWhisperVerification(mp3Path, baseName, ffmpeg) {
  const whisperExe = path.join(WHISPER_DIR, 'main.exe');
  const whisperModel = path.join(WHISPER_DIR, 'ggml-small.bin');
  if (!fs.existsSync(whisperExe) || !fs.existsSync(whisperModel)) {
    console.warn('[whisper] Skipping verification: whisper.cpp binary or model missing.');
    return null;
  }

  const tmpDir = path.join(OUT_DIR, '_whisper');
  fs.mkdirSync(tmpDir, { recursive: true });
  const wav16k = path.join(tmpDir, `${baseName}_16k.wav`);
  const jsonBase = path.join(tmpDir, `${baseName}_whisper`);

  execFileSync(
    ffmpeg,
    ['-y', '-i', mp3Path, '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', wav16k],
    { stdio: 'ignore' },
  );
  execFileSync(
    whisperExe,
    ['-f', wav16k, '-m', whisperModel, '-l', 'ar', '-ojf', '-of', jsonBase],
    { stdio: 'ignore' },
  );

  const rawJson = JSON.parse(fs.readFileSync(`${jsonBase}.json`, 'utf-8'));
  const transcript = (rawJson.transcription ?? [])
    .map((s) => (s.text ?? '').trim())
    .filter(Boolean)
    .join(' ');
  const txtPath = path.join(OUT_DIR, `${baseName}.whisper.txt`);
  fs.writeFileSync(txtPath, `${transcript}\n`, 'utf-8');

  const norm = normalizeArabic(transcript);
  const probes = ['مستشفي', 'التفصيل التدريجي', 'زحف النطاق', 'المخرج', 'الفائده', 'جريد فيكس'];
  const matchedKeywords = probes.filter((p) => norm.includes(normalizeArabic(p)));

  return { transcript, transcriptFile: txtPath, matchedKeywords, totalProbes: probes.length };
}

async function waitForServer(baseUrl, child, getLogs) {
  const deadline = Date.now() + SERVER_READY_TIMEOUT_MS;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      throw new Error(`audiocpp_server exited early (${child.exitCode}). Logs:\n${getLogs()}`);
    }
    try {
      const res = await fetch(`${baseUrl}/v1/models`, { signal: AbortSignal.timeout(2000) });
      if (res.ok) return;
    } catch {
      // Server still loading model weights into backend memory.
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`Timed out waiting for audiocpp_server on ${baseUrl}. Logs:\n${getLogs()}`);
}

async function runWithBackend(backend, opts, textToSpeak, voiceDir, ffmpeg) {
  const serverExe = path.join(BIN_DIR, 'audiocpp_server.exe');
  const args = [
    '--host', '127.0.0.1',
    '--port', String(opts.port),
    '--no-ui',
    '--backend', backend,
    '--threads', String(opts.threads),
    '--busy-timeout-ms', String(REQUEST_TIMEOUT_MS),
    '--model', MODEL_PATH,
    '--family', 'omnivoice',
    '--model-id', 'voicetut',
    '--task', 'tts',
    '--voice-dir', voiceDir,
    '--request-option', `num_inference_steps=${opts.steps}`,
    '--request-option', `guidance_scale=${opts.guidance}`,
    '--request-option', `text_chunk_size=${opts.chunkSize}`,
    '--request-option', 'language=arz',
  ];
  if (backend === 'cpu') {
    args.push('--backend-impl', 'optimized_v1');
  }
  if (opts.seed !== null) {
    args.push('--request-option', `seed=${opts.seed}`);
  }

  let logs = '';
  const serverStart = Date.now();
  console.log(`\n[server] Starting audiocpp_server (${backend}${backend === 'cpu' ? '/optimized_v1' : ''}) on port ${opts.port}...`);
  const child = spawn(serverExe, args, {
    cwd: BIN_DIR,
    stdio: ['ignore', 'pipe', 'pipe'],
    windowsHide: true,
  });
  child.stdout.on('data', (d) => {
    logs = (logs + d.toString('utf-8')).slice(-8000);
  });
  child.stderr.on('data', (d) => {
    logs = (logs + d.toString('utf-8')).slice(-8000);
  });

  const baseUrl = `http://127.0.0.1:${opts.port}`;
  const results = [];

  try {
    await waitForServer(baseUrl, child, () => logs);
    const loadSec = Number(((Date.now() - serverStart) / 1000).toFixed(2));
    console.log(`[server] Ready in ${loadSec}s.`);

    for (const speaker of opts.speakers) {
      const tagPart = opts.tag ? `_${opts.tag}` : '';
      const baseName = `${opts.lesson}_${opts.mode}${tagPart}_${backend}_${speaker.toLowerCase()}`;
      const wavPath = path.join(OUT_DIR, `${baseName}.wav`);
      const mp3Path = path.join(OUT_DIR, `${baseName}.mp3`);

      console.log(`[tts] Synthesizing ${baseName} (${textToSpeak.length} chars)...`);
      const t0 = Date.now();
      const res = await fetch(`${baseUrl}/v1/audio/speech`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({
          model: 'voicetut',
          input: textToSpeak,
          voice: speaker,
          language: 'arz',
          response_format: 'wav',
        }),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
      if (!res.ok) {
        const errBody = await res.text();
        throw new Error(`HTTP ${res.status} from audiocpp_server: ${errBody}`);
      }
      const wavBuffer = Buffer.from(await res.arrayBuffer());
      const wallSec = Number(((Date.now() - t0) / 1000).toFixed(2));

      const stats = getWavStats(wavBuffer);
      if (stats.durationSec < 1.0 || stats.peakAbs < 0.01) {
        throw new Error(
          `Generated audio is empty/silent (duration=${stats.durationSec.toFixed(2)}s, peak=${stats.peakAbs.toFixed(4)})`,
        );
      }

      fs.writeFileSync(wavPath, wavBuffer);
      execFileSync(
        ffmpeg,
        ['-y', '-i', wavPath, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-c:a', 'libmp3lame', '-b:a', '128k', mp3Path],
        { stdio: 'ignore' },
      );

      const rtf = Number((wallSec / stats.durationSec).toFixed(2));
      console.log(
        `[ok] ${baseName}.mp3 | audio=${stats.durationSec.toFixed(2)}s | wall=${wallSec}s | RTF=${rtf}x | peak=${stats.peakAbs.toFixed(3)}`,
      );

      let whisper = null;
      if (opts.verifyWhisper) {
        console.log(`[whisper] Verifying ${baseName}.mp3...`);
        whisper = runWhisperVerification(mp3Path, baseName, ffmpeg);
        if (whisper) {
          console.log(
            `[whisper] Matched ${whisper.matchedKeywords.length}/${whisper.totalProbes} key terms: ${whisper.matchedKeywords.join(', ')}`,
          );
        }
      }

      results.push({
        speaker,
        backend,
        mode: opts.mode,
        lesson: opts.lesson,
        modelLoadSec: loadSec,
        wallSec,
        audioSec: Number(stats.durationSec.toFixed(2)),
        rtf,
        sampleRate: stats.sampleRate,
        peakAbs: Number(stats.peakAbs.toFixed(4)),
        wavPath,
        mp3Path,
        whisper,
      });
    }
    return results;
  } finally {
    if (child.exitCode === null) {
      child.kill('SIGTERM');
      await new Promise((resolve) => {
        const timer = setTimeout(() => {
          if (child.exitCode === null) child.kill('SIGKILL');
          resolve();
        }, 3000);
        child.once('exit', () => {
          clearTimeout(timer);
          resolve();
        });
      });
    }
  }
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (!fs.existsSync(MODEL_PATH)) {
    throw new Error(`Model not found at ${MODEL_PATH}. Run: node video-studio/scripts/setup-voicetut.mjs`);
  }

  let normalizedText;
  if (opts.textFile) {
    const resolvedTextFile = path.resolve(opts.textFile);
    if (!fs.existsSync(resolvedTextFile)) {
      throw new Error(`Text file not found: ${resolvedTextFile}`);
    }
    normalizedText = fs.readFileSync(resolvedTextFile, 'utf-8').trim();
  } else {
    const registry = JSON.parse(fs.readFileSync(REGISTRY_PATH, 'utf-8'));
    const entry = registry.lessons?.[opts.lesson];
    if (!entry?.script) {
      throw new Error(`Lesson "${opts.lesson}" not found in pmpScriptsRegistry.json`);
    }

    const rawText =
      opts.mode === 'short'
        ? entry.script
            .split(/\n\n+/)
            .slice(0, 2)
            .join('\n\n')
        : entry.script;
    normalizedText = normalizeForVoiceTut(rawText);
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const tagPart = opts.tag ? `_${opts.tag}` : '';
  const textDumpPath = path.join(OUT_DIR, `${opts.lesson}_${opts.mode}${tagPart}_normalized.txt`);
  fs.writeFileSync(textDumpPath, `${normalizedText}\n`, 'utf-8');

  const voiceDir = prepareServerVoices(opts.speakers);
  const ffmpeg = findFfmpegExe();

  const backendsToTry = opts.backend === 'auto' ? ['vulkan', 'cpu'] : [opts.backend];
  let results = null;
  let lastError = null;

  for (const backend of backendsToTry) {
    try {
      results = await runWithBackend(backend, opts, normalizedText, voiceDir, ffmpeg);
      break;
    } catch (err) {
      lastError = err;
      console.warn(`[warn] Backend "${backend}" failed: ${err instanceof Error ? err.message : err}`);
      if (backendsToTry.length > 1 && backend !== backendsToTry[backendsToTry.length - 1]) {
        console.warn('[fallback] Retrying with next backend...');
      }
    }
  }

  if (!results) {
    throw lastError ?? new Error('All backends failed');
  }

  const reportPath = path.join(OUT_DIR, 'report.json');
  const existing = fs.existsSync(reportPath) ? JSON.parse(fs.readFileSync(reportPath, 'utf-8')) : { runs: [] };
  existing.runs.push({
    timestamp: new Date().toISOString(),
    lesson: opts.lesson,
    mode: opts.mode,
    steps: opts.steps,
    guidance: opts.guidance,
    chunkSize: opts.chunkSize,
    normalizedTextFile: textDumpPath,
    normalizedChars: normalizedText.length,
    results,
  });
  fs.writeFileSync(reportPath, JSON.stringify(existing, null, 2), 'utf-8');
  console.log(`\n[done] Saved pilot report to ${reportPath}`);
}

main().catch((err) => {
  console.error('[error]', err instanceof Error ? err.message : err);
  process.exit(1);
});
