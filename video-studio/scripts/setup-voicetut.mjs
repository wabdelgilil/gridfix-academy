import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STUDIO_ROOT = path.resolve(__dirname, '..');
const AUDIO_CPP_DIR = path.join(STUDIO_ROOT, 'audio.cpp');
const BIN_DIR = path.join(AUDIO_CPP_DIR, 'bin');
const MODEL_DIR = path.join(AUDIO_CPP_DIR, 'models', 'VoiceTut-TTS-GGUF');
const VOICES_DIR = path.join(AUDIO_CPP_DIR, 'voices');

const AUDIOCPP_ZIP_URL =
  'https://github.com/0xShug0/audio.cpp/releases/download/v0.9.9/audio-v0.9.9-bin-windows-x64-vulkan-portable.zip';
const GGUF_MODEL_URL =
  'https://huggingface.co/mohammedaly22/VoiceTut-TTS-GGUF/resolve/main/voicetut-tts-q8_0.gguf';
const REFS_JSON_URL =
  'https://huggingface.co/mohammedaly22/VoiceTut-TTS/raw/main/reference_speakers/references.json';
const REFS_BASE_URL =
  'https://huggingface.co/mohammedaly22/VoiceTut-TTS/resolve/main/';

const STARTER_VOICES = ['mohammed.wav', 'ahmed.wav', 'mostafa.wav', 'tarek.wav'];
const MIN_MODEL_BYTES = 1_200_000_000;
const PROGRESS_STEP_BYTES = 100 * 1024 * 1024;

function findFileRecursive(rootDir, targetFileName) {
  if (!fs.existsSync(rootDir)) return null;
  const targetLower = targetFileName.toLowerCase();
  const entries = fs.readdirSync(rootDir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(rootDir, entry.name);
    if (entry.isFile() && entry.name.toLowerCase() === targetLower) {
      return fullPath;
    }
    if (entry.isDirectory()) {
      const found = findFileRecursive(fullPath, targetFileName);
      if (found) return found;
    }
  }
  return null;
}

async function downloadFile(url, destPath, { logProgress = false } = {}) {
  const tmpPath = `${destPath}.part`;
  const res = await fetch(url, { redirect: 'follow' });
  if (!res.ok || !res.body) {
    throw new Error(`Download failed (${res.status} ${res.statusText}): ${url}`);
  }

  const totalBytes = Number(res.headers.get('content-length') || 0);
  let downloaded = 0;
  let nextLogAt = PROGRESS_STEP_BYTES;

  const reader = Readable.fromWeb(res.body);
  if (logProgress) {
    reader.on('data', (chunk) => {
      downloaded += chunk.length;
      if (downloaded >= nextLogAt) {
        const mb = (downloaded / (1024 * 1024)).toFixed(0);
        const totalMb = totalBytes ? ` / ${(totalBytes / (1024 * 1024)).toFixed(0)} MB` : '';
        const pct = totalBytes ? ` (${((downloaded / totalBytes) * 100).toFixed(1)}%)` : '';
        console.log(`[download] ${path.basename(destPath)}: ${mb} MB${totalMb}${pct}`);
        nextLogAt += PROGRESS_STEP_BYTES;
      }
    });
  }

  const fileStream = fs.createWriteStream(tmpPath);
  try {
    await pipeline(reader, fileStream);
    if (fs.existsSync(destPath)) fs.unlinkSync(destPath);
    fs.renameSync(tmpPath, destPath);
  } catch (err) {
    if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
    throw err;
  }
}

async function ensureAudioCppBinary() {
  const existing = findFileRecursive(BIN_DIR, 'audiocpp_cli.exe');
  if (existing) {
    console.log(`[skip] audiocpp_cli.exe already present: ${existing}`);
    return existing;
  }

  const zipPath = path.join(AUDIO_CPP_DIR, 'audiocpp-windows-vulkan.zip');
  console.log('[setup] Downloading audio.cpp v0.9.9 (Windows x64 Vulkan portable)...');
  await downloadFile(AUDIOCPP_ZIP_URL, zipPath, { logProgress: true });

  console.log('[setup] Extracting audio.cpp archive...');
  fs.mkdirSync(BIN_DIR, { recursive: true });
  execFileSync(
    'powershell',
    [
      '-NoProfile',
      '-NonInteractive',
      '-Command',
      `Expand-Archive -LiteralPath '${zipPath.replace(/'/g, "''")}' -DestinationPath '${BIN_DIR.replace(/'/g, "''")}' -Force`,
    ],
    { stdio: 'inherit' },
  );
  fs.unlinkSync(zipPath);

  const cliPath = findFileRecursive(BIN_DIR, 'audiocpp_cli.exe');
  if (!cliPath) {
    throw new Error(`Extraction finished, but audiocpp_cli.exe was not found under ${BIN_DIR}`);
  }
  console.log(`[ok] Extracted runtime: ${cliPath}`);
  return cliPath;
}

async function ensureModel() {
  const modelPath = path.join(MODEL_DIR, 'voicetut-tts-q8_0.gguf');
  if (fs.existsSync(modelPath) && fs.statSync(modelPath).size >= MIN_MODEL_BYTES) {
    const gb = (fs.statSync(modelPath).size / (1024 ** 3)).toFixed(2);
    console.log(`[skip] Model already present (${gb} GiB): ${modelPath}`);
    return modelPath;
  }

  console.log('[setup] Downloading voicetut-tts-q8_0.gguf (1.26 GiB)...');
  await downloadFile(GGUF_MODEL_URL, modelPath, { logProgress: true });
  const gb = (fs.statSync(modelPath).size / (1024 ** 3)).toFixed(2);
  console.log(`[ok] Model downloaded (${gb} GiB): ${modelPath}`);
  return modelPath;
}

async function ensureVoices(downloadAll) {
  const refsPath = path.join(VOICES_DIR, 'references.json');
  if (!fs.existsSync(refsPath)) {
    console.log('[setup] Downloading references.json...');
    await downloadFile(REFS_JSON_URL, refsPath);
  } else {
    console.log('[skip] references.json already present');
  }

  const refs = JSON.parse(fs.readFileSync(refsPath, 'utf-8'));
  const wanted = downloadAll
    ? refs
    : refs.filter((r) => STARTER_VOICES.includes(path.basename(r.audio_path).toLowerCase()));

  for (const ref of wanted) {
    const filename = path.basename(ref.audio_path);
    const dest = path.join(VOICES_DIR, filename);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 10_000) {
      console.log(`[skip] Voice already present: ${filename}`);
      continue;
    }
    const url = `${REFS_BASE_URL}${ref.audio_path}`;
    console.log(`[setup] Downloading voice reference: ${ref.speaker_name} (${filename})...`);
    await downloadFile(url, dest);
  }

  console.log(`[ok] Voices ready (${wanted.length} selected, ${refs.length} total in manifest)`);
}

async function main() {
  const downloadAllVoices = process.argv.includes('--all-voices');
  fs.mkdirSync(BIN_DIR, { recursive: true });
  fs.mkdirSync(MODEL_DIR, { recursive: true });
  fs.mkdirSync(VOICES_DIR, { recursive: true });

  const cliPath = await ensureAudioCppBinary();
  const modelPath = await ensureModel();
  await ensureVoices(downloadAllVoices);

  console.log('\n[complete] VoiceTuT-TTS local runtime is ready.');
  console.log(`  CLI:    ${cliPath}`);
  console.log(`  Model:  ${modelPath}`);
  console.log(`  Voices: ${VOICES_DIR}`);
}

main().catch((err) => {
  console.error('[error]', err instanceof Error ? err.message : err);
  process.exit(1);
});
