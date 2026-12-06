// Custom TTS adapter for motion-showreel's narration.mjs (see references/narration.md, "自定义 provider").
// Uses the free Microsoft Edge read-aloud voices through the `edge-tts` Python CLI installed in <repo>/.venv.
// No API key. The container's HTTPS proxy is passed explicitly because edge-tts (aiohttp) ignores it otherwise.
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const run = promisify(execFile);
const here = path.dirname(fileURLToPath(import.meta.url));
const EDGE = process.env.EDGE_TTS_BIN || path.resolve(here, '../../.venv/bin/edge-tts');

export async function synthesize({ text, outFile, voice }) {
  const args = ['--voice', voice || 'pt-BR-AntonioNeural', '--text', text, '--write-media', outFile];
  if (process.env.EDGE_TTS_RATE) args.push(`--rate=${process.env.EDGE_TTS_RATE}`);
  const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;
  if (proxy) args.push('--proxy', proxy);
  try {
    await run(EDGE, args, { timeout: 90000 });   // writes MP3 bytes to outFile; ffmpeg probes the format
  } catch {
    throw new Error('edge-tts synthesis failed (network or voice name)');   // never echo the proxy URL
  }
}
