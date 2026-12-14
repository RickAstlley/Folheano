// Spoiler do Brasil — EP05 completo (CIDE-Digital), 16:9 a 60 fps.
// Junta a narração inteira (raw/take_parte01..06.mp3, enviadas pelo dono do canal), com pausa antes de cada capítulo
// (os capítulos são os do arquivo de publicação da pasta do EP05) e 0,8 s depois de "Eu sei como termina." (tarja).
// Tempos das palavras: raw/disp_parteNN.json. Escreve public/spoiler05/ep_narracao.mp3 e src/spoiler05/ep/timeline.json.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';

const OUT = 'public/spoiler05';
const RAW = `${OUT}/raw`;
const PARTS = ['01', '02', '03', '04', '05', '06'];
const GAP = 0.45; // entre partes
const TAIL = 4.0; // fecho com o logo

// [parte, frase, pausa antes (s), capítulo]
const CUTS = [
  ['01', 'Cide quer dizer', 1.1, 'O que o Congresso aprovou'],
  ['02', 'Pega uma compra só.', 1.1, 'Como a conta viaja até o carrinho'],
  ['03', 'E é aqui que eu sei como termina.', 1.1, 'O spoiler: França e Reino Unido'],
  ['04', 'Só que o Brasil não é a França.', 1.1, 'O Brasil pode ser diferente?'],
  ['04', 'Quem ganha e quem perde.', 1.1, 'Quem ganha e quem perde'],
  ['05', '5% sobre o que as gigantes', 1.1, 'Veredito: quem paga no final'],
  ['06', 'Pra você não depender', 1.1, 'Três sinais pra assistir'],
  ['06', 'Agora é com você.', 1.1, 'A ou B: o que vai acontecer?'],
];
const EXTRA = [['01', 'Cide quer dizer', 0.8]]; // tarja SPOILER depois de "Eu sei como termina." (fim do T02)

const norm = (x) => x.toLowerCase().normalize('NFD').replace(/[^a-z0-9%]/g, '');
const W = {};
for (const p of PARTS) W[p] = JSON.parse(fs.readFileSync(`${RAW}/disp_parte${p}.json`, 'utf8')).words;
const find = (ws, phrase) => {
  const p = phrase.split(/\s+/).map(norm);
  for (let i = 0; i < ws.length; i++) if (p.every((x, k) => ws[i + k] && norm(ws[i + k].text) === x)) return i;
  throw new Error(`não achei "${phrase}"`);
};

// pontos de corte por parte: índice da palavra onde abre a pausa
const breaks = {};
for (const p of PARTS) breaks[p] = [];
const chapters = [{n: 1, title: 'O aviso no seu WhatsApp', part: '01', i: 0, pause: 0}];
let n = 2;
for (const [p, phrase, pause, title] of CUTS) {
  if (!title) continue;
  const i = find(W[p], phrase);
  breaks[p].push({i, pause});
  chapters.push({n: n++, title, part: p, i, pause});
}
for (const [p, phrase, pause] of EXTRA) {
  const i = find(W[p], phrase);
  const b = breaks[p].find((x) => x.i === i);
  if (b) b.pause = Math.max(b.pause, pause);
  else breaks[p].push({i, pause});
}

const words = [];
const pieces = [];
let t = 0.3;
PARTS.forEach((p, pi) => {
  const ws = W[p];
  const dur = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', `${RAW}/take_parte${p}.mp3`]).toString();
  const bs = breaks[p].sort((a, b) => a.i - b.i);
  const segs = [];
  let from = 0;
  let wi = 0;
  for (const b of bs) {
    const prevEnd = ws[b.i - 1].end;
    const cut = prevEnd + (ws[b.i].start - prevEnd) * 0.5;
    segs.push({from, to: cut, w0: wi, w1: b.i - 1, after: b.pause});
    from = cut;
    wi = b.i;
  }
  segs.push({from, to: dur, w0: wi, w1: ws.length - 1, after: 0});
  if (pi) t += GAP;
  for (const s of segs) {
    const shift = t - s.from;
    for (let k = s.w0; k <= s.w1; k++) words.push({text: ws[k].text, start: +(ws[k].start + shift).toFixed(3), end: +(ws[k].end + shift).toFixed(3), part: p});
    for (const c of chapters) if (c.part === p && c.i === s.w0 && c.n > 1) c.at = +(t).toFixed(3);
    pieces.push({p, from: s.from, to: s.to, pre: pieces.length === 0 ? 0.3 : 0, gap: pi && s === segs[0] ? GAP : 0, after: s.after});
    t += s.to - s.from + s.after;
  }
});
chapters[0].at = 0.3;
for (const c of chapters) c.wordAt = +(c.at + (c.n > 1 ? c.pause : 0)).toFixed(3);
const voiceEnd = words[words.length - 1].end;
const end = +(t + TAIL).toFixed(3);

// áudio
const fc = [];
const lab = [];
pieces.forEach((x, k) => {
  const ii = PARTS.indexOf(x.p);
  const pre = x.pre + x.gap;
  if (pre) fc.push(`aevalsrc=0:d=${pre.toFixed(3)}:s=44100[z${k}]`), lab.push(`[z${k}]`);
  fc.push(`[${ii}:a]atrim=${x.from.toFixed(3)}:${x.to.toFixed(3)},asetpts=PTS-STARTPTS,aresample=44100,aformat=channel_layouts=mono[s${k}]`);
  lab.push(`[s${k}]`);
  if (x.after) fc.push(`aevalsrc=0:d=${x.after.toFixed(3)}:s=44100[y${k}]`), lab.push(`[y${k}]`);
});
execFileSync('ffmpeg', ['-v', 'error', '-y', ...PARTS.flatMap((p) => ['-i', `${RAW}/take_parte${p}.mp3`]), '-filter_complex', `${fc.join(';')};${lab.join('')}concat=n=${lab.length}:v=0:a=1[out]`, '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '192k', `${OUT}/ep_narracao.mp3`]);

fs.writeFileSync('src/spoiler05/ep/timeline.json', JSON.stringify({fps: 60, end, voiceEnd, durationInFrames: Math.ceil(end * 60), chapters, words}, null, 0));
const mmss = (x) => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}`;
for (const c of chapters) console.log(mmss(c.at), c.title);
console.log('duração', mmss(end), `(${end} s)`);
