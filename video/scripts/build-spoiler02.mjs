// Spoiler do Brasil — EP02 (bets), prévia de ~1 min (S01–S06), 16:9 a 60 fps.
// Lê a narração da ElevenLabs (public/spoiler02/raw/take_b1.mp3) + palavras do Scribe (words_b1.json),
// encurta os silêncios — entre as cenas e também dentro das frases — só onde o áudio está mesmo em silêncio
// (RMS em janelas de 10 ms), põe a vinheta do bloco 2, gera os efeitos e escreve src/spoiler02/timeline.json.
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';

const FPS = 60;
const RAW = 'public/spoiler02/raw';
const OUT = 'public/spoiler02';
const TMP = fs.mkdtempSync('/tmp/spoiler02-');
const sh = (args) => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args]);
const dur = (f) => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString();
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');

const FILE = `${RAW}/take_b1.mp3`;
const LEN = dur(FILE);
const W = JSON.parse(fs.readFileSync(`${RAW}/words_b1.json`, 'utf8'))
  .words.filter((w) => w.type === 'word')
  .map((w) => ({text: w.text, start: w.start, end: w.end}));

// [cena, frase de abertura, silêncio antes dela (s), vinheta antes dela]
const SCENES = [
  ['S01', 'Isso que', 0],
  ['S02', 'Mas tem uma', 0.3],
  ['S03', 'Mas antes do', 0.28],
  ['S04', 'Em setembro', 0.26],
  ['S05', 'No Reino Unido, fizeram', 0.28],
  ['S06', 'Olha o que estava', 1.5, {n: 2, title: 'O PREÇO'}],
];
// Pausas dramáticas do roteiro ([pausa 1s]), já mais curtas: a fala tem que ficar contínua.
const HOLD = [
  ['S03', 'Setenta e nove', 0.4],
  ['S05', 'Só que eu', 0.4],
  ['S02', 'E a lei', 0.22],
];

const findIn = (phrase, from = 0) => {
  const p = phrase.split(/\s+/).map(norm);
  for (let i = from; i < W.length; i++) if (p.every((x, k) => W[i + k] && norm(W[i + k].text).startsWith(x))) return i;
  throw new Error(`Não achei "${phrase}"`);
};

// Silêncio-alvo de cada intervalo entre palavras (índice = palavra que começa depois do intervalo).
const target = new Map();
const explicit = new Set(); // cena / pausa do roteiro / vinheta: aqui pode pôr silêncio
let cur = 0;
const sceneIdx = SCENES.map(([id, phrase, pause, sting]) => {
  const i = findIn(phrase, cur);
  cur = i + 1;
  if (i > 0) target.set(i, pause), explicit.add(i);
  return {id, i, sting};
});
for (const [, phrase, s] of HOLD) target.set(findIn(phrase), s), explicit.add(findIn(phrase));
for (let i = 1; i < W.length; i++) {
  if (target.has(i)) continue;
  const p = W[i - 1].text;
  target.set(i, /[.!?]$/.test(p) ? 0.18 : /:$/.test(p) ? 0.14 : /[,;]$/.test(p) ? 0.09 : 0.05);
}

// Envelope RMS (dB) em janelas de 10 ms.
const pcm = execFileSync('ffmpeg', ['-v', 'error', '-i', FILE, '-ar', '16000', '-ac', '1', '-f', 's16le', '-'], {maxBuffer: 1 << 30});
const env = (() => {
  const n = 160;
  const m = Math.floor(pcm.length / 2 / n);
  const e = new Float32Array(m);
  for (let j = 0; j < m; j++) {
    let acc = 0;
    for (let q = 0; q < n; q++) {
      const v = pcm.readInt16LE((j * n + q) * 2) / 32768;
      acc += v * v;
    }
    e[j] = 10 * Math.log10(acc / n + 1e-12);
  }
  return e;
})();
// Maior trecho em silêncio de verdade entre o fim da palavra anterior e o início da seguinte.
// O início das palavras do Scribe chega 0,1–0,2 s atrasado, por isso a janela só vai até start + 0,05.
const silentRun = (prevEnd, start) => {
  const lo = Math.max(0, Math.round((prevEnd - 0.2) * 100));
  const hi = Math.min(env.length - 1, Math.round((start + 0.05) * 100));
  if (hi <= lo) return null;
  let min = Infinity;
  for (let j = lo; j <= hi; j++) min = Math.min(min, env[j]);
  // Abaixo de -60 dB a cauda da voz já não se ouve (piso do arquivo: -87 dB).
  const thr = Math.min(Math.max(min + 14, -60), -60);
  let best = null;
  let run = null;
  for (let j = lo; j <= hi + 1; j++) {
    if (j <= hi && env[j] <= thr) run = run ? [run[0], j] : [j, j];
    else if (run) {
      if (!best || run[1] - run[0] > best[1] - best[0]) best = run;
      run = null;
    }
  }
  return best && {a: best[0] * 0.01, b: (best[1] + 1) * 0.01};
};

// Operações no tempo da fonte: tira (rm) ou põe (add) silêncio no meio do trecho calado.
const ops = [];
const gapMid = new Map();
for (let i = 1; i < W.length; i++) {
  const r = silentRun(W[i - 1].end, W[i].start);
  const tgt = target.get(i);
  if (!r) {
    gapMid.set(i, (W[i - 1].end + W[i].start) / 2);
    continue;
  }
  const L = r.b - r.a;
  const mid = (r.a + r.b) / 2;
  gapMid.set(i, mid);
  if (L > tgt + 0.03) ops.push({at: mid - (L - tgt) / 2, rm: L - tgt});
  else if (explicit.has(i) && tgt - L > 0.05) ops.push({at: mid, add: tgt - L});
}
ops.sort((x, y) => x.at - y.at);
const tailEnd = Math.min(LEN, W[W.length - 1].end + 0.35);

// Monta o áudio: pedaços da fonte + silêncios inseridos (bordas de 6 ms para não estalar).
const parts = [];
let src = 0;
let k = 0;
const piece = (a, b) => {
  if (b - a < 0.005) return;
  const f = `${TMP}/p${k++}.wav`;
  sh(['-ss', a.toFixed(4), '-to', b.toFixed(4), '-i', FILE, '-ar', '44100', '-ac', '1', '-af', `afade=t=in:d=0.006,afade=t=out:st=${Math.max(0, b - a - 0.006).toFixed(4)}:d=0.006`, f]);
  parts.push(f);
};
const silence = (d) => {
  const f = `${TMP}/s${k++}.wav`;
  sh(['-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', d.toFixed(4), f]);
  parts.push(f);
};
for (const o of ops) {
  piece(src, o.at);
  if (o.rm) src = o.at + o.rm;
  else {
    silence(o.add);
    src = o.at;
  }
}
piece(src, tailEnd);
fs.writeFileSync(`${TMP}/list.txt`, parts.map((p) => `file '${p}'`).join('\n'));
sh(['-f', 'concat', '-safe', '0', '-i', `${TMP}/list.txt`, '-c:a', 'libmp3lame', '-b:a', '192k', `${OUT}/previa_narracao.mp3`]);

// Fonte → saída.
const map = (x) => {
  let d = 0;
  for (const o of ops) {
    if (o.at >= x) break;
    if (o.rm) d -= Math.min(o.rm, x - o.at);
    else d += o.add;
  }
  return +(x + d).toFixed(3);
};

const words = W.map((w) => ({text: w.text, raw: w.text, start: map(w.start), end: map(w.end)}));
const scenes = sceneIdx.map((s, n) => {
  const next = sceneIdx[n + 1];
  const lastWord = next ? next.i - 1 : W.length - 1;
  return {id: s.id, start: s.i === 0 ? 0 : map(W[s.i].start) - 0.2, end: map(W[lastWord].end)};
});
scenes.forEach((s, n) => n && (s.start = +Math.max(s.start, scenes[n - 1].end + 0.03).toFixed(3)));
scenes.forEach((s, n) => (s.pauseEnd = scenes[n + 1]?.start ?? map(tailEnd)));
const stings = sceneIdx
  .map((s, n) => s.sting && {...s.sting, from: +(scenes[n - 1].end + 0.12).toFixed(3), to: +(map(W[s.i].start) - 0.12).toFixed(3)})
  .filter(Boolean);

// Legenda com números (a voz fala por extenso). Sequências mais longas primeiro.
const NUM = [
  ['dois mil e vinte e cinco', '2025'], ['dois mil e vinte e seis', '2026'], ['dois mil e vinte e quatro', '2024'],
  ['tres bilhoes de reais', 'R$ 3 bilhões'], ['cinco milhoes', '5 milhões'], ['cem reais', 'R$ 100'],
  ['setenta e nove', '79'], ['trinta', '30'], ['sete', '7'], ['dez', '10'], ['pix', 'Pix'],
];
for (let i = 0; i < words.length; i++) {
  for (const [seq, rep] of NUM) {
    const p = seq.split(' ');
    if (p.every((x, q) => words[i + q] && norm(words[i + q].text) === x)) {
      const last = words[i + p.length - 1];
      const tail = last.text.match(/[.,?!:]+$/)?.[0] ?? '';
      words.splice(i, p.length, {text: rep + tail, raw: words.slice(i, i + p.length).map((w) => w.raw).join(' '), start: words[i].start, end: last.end});
      break;
    }
  }
}

// ── Efeitos sonoros (ffmpeg, sem trilha). Mesmos do EP01; volumes finos ficam na composição.
const FX = `${OUT}/sfx`;
fs.mkdirSync(FX, {recursive: true});
const gen = (name, src0, af, d) => sh(['-f', 'lavfi', '-i', src0, ...(af ? ['-af', af] : []), ...(d ? ['-t', `${d}`] : []), '-ar', '44100', '-ac', '1', `${FX}/${name}.wav`]);
gen('impacto', "aevalsrc='0.9*sin(2*PI*(38+70*exp(-12*t))*t)*exp(-5*t)+0.35*(random(0)-0.5)*exp(-28*t)':s=44100:d=1.2", 'lowpass=f=900,volume=1.6');
gen('whoosh', 'anoisesrc=d=0.7:c=pink:a=0.6:seed=7', "bandpass=f=1800:t=h:w=1600,volume='2.4*if(lt(t,0.45),t/0.45,(0.7-t)/0.25)':eval=frame,afade=t=out:st=0.55:d=0.15");
gen('swish', 'anoisesrc=d=0.35:c=pink:a=0.5:seed=7', "highpass=f=900,lowpass=f=5000,volume='1.8*if(lt(t,0.2),t/0.2,(0.35-t)/0.15)':eval=frame,afade=t=out:st=0.28:d=0.07");
gen('tick', "aevalsrc='0.6*sin(2*PI*1320*t)*exp(-60*t)+0.25*sin(2*PI*2640*t)*exp(-90*t)':s=44100:d=0.12", 'afade=t=in:d=0.002');
gen('carimbo', "aevalsrc='0.9*sin(2*PI*(70+90*exp(-30*t))*t)*exp(-14*t)+0.5*(random(0)-0.5)*exp(-45*t)':s=44100:d=0.4", 'lowpass=f=2200,volume=1.4');
gen('risco', 'anoisesrc=d=0.32:c=white:a=0.5:seed=7', "bandpass=f=3200:t=h:w=2400,tremolo=f=38:d=0.7,afade=t=in:d=0.02,afade=t=out:st=0.22:d=0.1");
gen('pulso', "aevalsrc='0.5*sin(2*PI*880*t)*exp(-40*t)':s=44100:d=0.08");
// baque seco do contador chegando a zero (S03)
gen('seco', "aevalsrc='0.95*sin(2*PI*(55+40*exp(-40*t))*t)*exp(-18*t)+0.4*(random(0)-0.5)*exp(-70*t)':s=44100:d=0.45", 'lowpass=f=1200,volume=1.5');
// virada de página do calendário
gen('pagina', 'anoisesrc=d=0.09:c=white:a=0.35:seed=3', "highpass=f=2500,lowpass=f=9000,afade=t=in:d=0.005,afade=t=out:st=0.03:d=0.06");

const end = map(tailEnd);
fs.mkdirSync('src/spoiler02', {recursive: true});
fs.writeFileSync('src/spoiler02/timeline.json', JSON.stringify({fps: FPS, durationInFrames: Math.ceil(end * FPS), end, scenes, stings, words}, null, 1));
fs.rmSync(TMP, {recursive: true});
const mmss = (x) => `${Math.floor(x / 60)}:${(x % 60).toFixed(2).padStart(5, '0')}`;
for (const s of scenes) console.log(s.id.padEnd(5), mmss(s.start).padStart(8), mmss(s.end).padStart(8));
console.log('vinhetas', stings.map((s) => `${s.title} ${mmss(s.from)}–${mmss(s.to)}`).join(' | '));
const cut = ops.filter((o) => o.rm).reduce((a, o) => a + o.rm, 0);
const add = ops.filter((o) => o.add).reduce((a, o) => a + o.add, 0);
console.log(`silêncio tirado ${cut.toFixed(2)} s em ${ops.filter((o) => o.rm).length} pontos · posto ${add.toFixed(2)} s`);
console.log('duração', mmss(LEN), '→', mmss(end));
