// npm run render -- videos/<name>  →  videos/<name>/out/short.mp4
import {execFileSync} from 'node:child_process';
import {mkdirSync} from 'node:fs';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {missingFiles} from './videoFolder';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const arg = process.argv[2];
if (!arg) {
  console.error('Usage: npm run render -- videos/<name>');
  process.exit(1);
}

const dir = resolve(arg);
const missing = missingFiles(dir);
if (missing.length) {
  console.error(`Missing in ${dir}: ${missing.join(', ')}`);
  process.exit(1);
}

const out = join(dir, 'out', 'short.mp4');
mkdirSync(dirname(out), {recursive: true});
console.log(`Rendering ${arg} ...`);
try {
  // the video folder is Remotion's public dir: script.json, game.pgn and music.mp3 are read from there
  const cli = join(root, 'node_modules', '@remotion', 'cli', 'remotion-cli.js');
  execFileSync(process.execPath, [cli, 'render', 'src/index.ts', 'Short', out, `--public-dir=${dir}`, '--log=error'], {
    cwd: root,
    stdio: 'inherit',
  });
} catch {
  process.exit(1);
}
console.log(`Done: ${out}`);
