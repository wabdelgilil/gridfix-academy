import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { downloadWhisperModel, installWhisperCpp } from '@remotion/install-whisper-cpp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const WHISPER_DIR = path.resolve(__dirname, '..', 'whisper.cpp');

async function main() {
  console.log(`Installing whisper.cpp into ${WHISPER_DIR}...`);
  await installWhisperCpp({
    to: WHISPER_DIR,
    version: '1.5.5',
  });

  console.log('Downloading multilingual "small" model for Arabic alignment...');
  await downloadWhisperModel({
    model: 'small',
    folder: WHISPER_DIR,
  });

  console.log('Local Whisper setup complete!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
