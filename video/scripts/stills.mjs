// Tira fotos de vários instantes de uma composição (um bundle só). Uso: node scripts/stills.mjs COMP pasta t1 t2 ... (segundos)
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';

const [comp, dir, ...times] = process.argv.slice(2);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const opts = {
  serveUrl,
  chromiumOptions: {gl: 'swangle'},
  browserExecutable: '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell',
};
const composition = await selectComposition({...opts, id: comp});
for (const t of times) {
  const frame = Math.min(composition.durationInFrames - 1, Math.round(+t * composition.fps));
  const output = path.join(dir, `t${(+t).toFixed(1).padStart(6, '0')}.jpg`);
  await renderStill({...opts, composition, frame, output, imageFormat: 'jpeg', jpegQuality: 80, scale: 0.5});
  console.log(output);
}
