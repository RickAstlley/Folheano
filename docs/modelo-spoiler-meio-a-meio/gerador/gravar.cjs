// Grava quadro a quadro (FPS) em P navegadores e junta com a voz. Uso: node gravar.cjs saida.mp4 [fps] [só estes segundos: 3,10,22]
const { chromium } = require('playwright'); const { execFileSync } = require('child_process'); const fs = require('fs');
const D = __dirname, OUT = process.argv[2], FPS = +(process.argv[3] || 60), SO = process.argv[4];
const T = JSON.parse(fs.readFileSync(D + '/tempos.json')); const N = Math.ceil(T.dur * FPS), P = 4, DIR = D + '/quadros';
fs.rmSync(DIR, { recursive: true, force: true }); fs.mkdirSync(DIR);
async function parte(k, lista) {
  const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--use-angle=swiftshader', '--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', (e) => console.log('ERRO', e.message));
  await p.goto('file://' + D + '/ep06.html'); await p.waitForFunction(() => document.title === 'pronto', null, { timeout: 60000 });
  for (let j = k; j < lista.length; j += P) { const i = lista[j];
    await p.evaluate((t) => render(t), i / FPS);
    await p.screenshot({ path: `${DIR}/f${String(i).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 92 }); }
  await b.close();
}
(async () => {
  const lista = SO ? SO.split(',').map((s) => Math.round(+s * FPS)) : [...Array(N).keys()];
  await Promise.all([...Array(P).keys()].map((k) => parte(k, lista)));
  if (SO) return console.log('quadros em', DIR);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', `${DIR}/f%05d.jpg`, '-i', D + '/mix.wav',
    ...(FPS > 60 ? ['-vf', `tmix=frames=${FPS / 60},fps=60`] : []), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', '-c:a', 'aac', '-b:a', '160k', '-af', 'loudnorm=I=-14:TP=-1', '-shortest', '-movflags', '+faststart', OUT]);
  console.log('pronto', OUT);
})();
