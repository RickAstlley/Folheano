// Spoiler do Brasil — EP05 completo (CIDE-Digital), 16:9 a 60 fps.
// Narração inteira enviada pelo dono do canal (raw/take_parte01..06.mp3), tempos em raw/disp_parteNN.json.
// Correções do arquivo "ep05-veredito-e-pacote-corrigido.md" (pasta do EP05), aprovadas pelo dono:
//  - saem as frases com números contestados (Amazon "no tamanho do imposto"; "€ 1,50 a € 2,50"; "duas vezes e meia");
//  - no lugar da faixa entra a frase do próprio veredito: "e o cliente pagou mais de um euro pra cada euro de imposto";
//  - pausas de 0,5 a 1,0 s antes de números importantes e do veredito (a voz era um metrônomo);
//  - pausa de ~1 s antes de cada capítulo (capítulos do arquivo de publicação).
// Escreve public/spoiler05/ep_narracao.mp3 e src/spoiler05/ep/timeline.json.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';

const OUT = 'public/spoiler05';
const RAW = `${OUT}/raw`;
const PARTS = ['01', '02', '03', '04', '05', '06'];
const GAP = 0.45; // entre partes
const TAIL = 4.0; // fecho com o logo
const CH = 1.1; // pausa antes de capítulo

const CHAPTERS = [
  ['01', 'Seu celular vibra', 'O aviso no seu WhatsApp'],
  ['01', 'Cide quer dizer', 'O que o Congresso aprovou'],
  ['02', 'Pega uma compra só.', 'Como a conta viaja até o carrinho'],
  ['03', 'E é aqui que eu sei como termina.', 'O spoiler: França e Reino Unido'],
  ['04', 'Só que o Brasil não é a França.', 'O Brasil pode ser diferente?'],
  ['04', 'Quem ganha e quem perde.', 'Quem ganha e quem perde'],
  ['05', '5% sobre o que as gigantes', 'Veredito: quem paga no final'],
  ['06', 'Pra você não depender', 'Três sinais pra assistir'],
  ['06', 'Agora é com você.', 'A ou B: o que vai acontecer?'],
];
// [parte, frase inicial, frase final] — trechos que saem da narração
const CUTS = [
  ['03', 'O tamanho do imposto.', 'O tamanho do imposto.'],
  ['03', 'Na maior parte dos países', 'anunciou pra cá.'],
  ['03', 'Pra cada euro que a Amazon', 'dois euros e meio.'],
  ['03', 'No Reino Unido, duas vezes', 'duas vezes e meia.'],
  ['06', 'É o que a Amazon fez na Europa.', 'É o que a Amazon fez na Europa.'],
];
// [parte, depois desta frase (fim), parte da frase colada, início, fim, pausa antes]
const INSERTS = [['03', 'de verdade. O vendedor passou pro cliente.', '05', 'e o cliente pagou mais de um euro', 'cada euro de imposto.', 0.6]];
// [parte, frase, pausa antes (s)]
const PAUSES = [
  ['01', '"Quem vende vai', 0.6], ['01', 'O imposto se chama', 0.6], ['01', 'Eu sei como termina.', 0.7],
  ['01', 'A alíquota é de 5%.', 0.6], ['01', 'Câmara, 9 de dezembro de 2026:', 0.6], ['01', 'Senado, 10 de dezembro:', 0.5],
  ['01', 'Publicou em dezembro?', 0.5], ['01', 'Cide quer dizer', 0.8],
  ['02', 'Pega os quinze.', 0.6], ['02', '5% de quinze reais', 0.7], ['02', 'Alguém paga.', 0.6], ['02', 'Economista chama', 0.7],
  ['02', 'Numa nota citada', 0.6], ['02', 'Numa geladeira', 0.6], ['02', 'O problema é repasse', 0.8],
  ['03', 'Mas a mensagem tem lado.', 0.7], ['03', 'Depois eles foram ver', 0.7], ['03', 'Na França, na Espanha', 0.5],
  ['03', 'Os autores resumem:', 0.6],
  ['04', 'E teve um país', 0.6], ['04', 'Aquilo era previsão', 0.6], ['04', 'E o cliente pagou mais do que', 0.7],
  ['04', 'O que joga contra você', 0.6], ['04', 'Esse "se"', 0.7], ['04', 'O que a gente tem', 0.6], ['04', 'Quem resolve essa briga', 0.7],
  ['05', 'Subiu o preço, perde', 0.6], ['05', 'E no fim da fila', 0.7], ['05', 'Mas é você pagando', 0.6], ['05', 'A pergunta do começo:', 0.8],
  ['05', 'O imposto é das gigantes, isso', 0.8], ['05', 'Mas, se o Brasil repetir', 0.6], ['05', 'E a mensagem do Mercado Livre?', 0.7],
  ['06', 'O veredito.', 0.6], ['06', 'O imposto é das gigantes. Mas', 0.7], ['06', 'A não ser que', 0.6], ['06', 'Comenta A ou B.', 0.7],
  ['06', 'Eu sou o Spoiler', 0.9],
];

const norm = (x) => x.toLowerCase().normalize('NFD').replace(/[^a-z0-9%]/g, '');
const W = {};
const DUR = {};
for (const p of PARTS) {
  W[p] = JSON.parse(fs.readFileSync(`${RAW}/disp_parte${p}.json`, 'utf8')).words;
  DUR[p] = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', `${RAW}/take_parte${p}.mp3`]).toString();
}
const find = (p, phrase, from = 0) => {
  const ws = W[p];
  const q = phrase.split(/\s+/).map(norm).filter(Boolean);
  for (let i = from; i < ws.length; i++) if (q.every((x, k) => ws[i + k] && norm(ws[i + k].text) === x)) return i;
  throw new Error(`parte ${p}: não achei "${phrase}"`);
};
const endIdx = (p, phrase, from) => find(p, phrase, from) + phrase.split(/\s+/).filter((x) => norm(x)).length - 1;
// limites de áudio de uma palavra: metade do silêncio de cada lado
const lo = (p, i) => (i === 0 ? 0 : W[p][i - 1].end + (W[p][i].start - W[p][i - 1].end) * 0.5);
const hi = (p, i) => (i === W[p].length - 1 ? DUR[p] : W[p][i].end + (W[p][i + 1].start - W[p][i].end) * 0.5);

// por parte: palavras que ficam, pausas antes de palavra, inserções depois de palavra
const pieces = []; // {p, a, b, pre, text?}
const chapterAt = {};
for (const [p, ph, title] of CHAPTERS) chapterAt[`${p}:${find(p, ph)}`] = title;
for (const p of PARTS) {
  const removed = new Set();
  for (const [q, a, b] of CUTS) if (q === p) { const i = find(p, a); const j = endIdx(p, b, i); for (let k = i; k <= j; k++) removed.add(k); }
  const pauseAt = {};
  for (const [q, ph, s] of PAUSES) if (q === p) pauseAt[find(p, ph)] = s;
  for (const k of Object.keys(chapterAt)) if (k.startsWith(`${p}:`)) pauseAt[+k.split(':')[1]] = Math.max(pauseAt[+k.split(':')[1]] ?? 0, CH);
  const insAfter = {};
  for (const [q, after, r, a, b, s] of INSERTS) if (q === p) { const i = find(r, a); insAfter[endIdx(p, after)] = {p: r, a: i, b: endIdx(r, b, i), pre: s}; }
  let cur = null;
  for (let i = 0; i < W[p].length; i++) {
    if (removed.has(i)) { if (cur) pieces.push(cur), (cur = null); continue; }
    const pre = pauseAt[i] ?? 0;
    if (!cur || pre > 0) { if (cur) pieces.push(cur); cur = {p, a: i, b: i, pre: pre || (i === 0 && p !== '01' ? GAP : 0) || 0.05}; }
    else cur.b = i;
    if (insAfter[i]) { pieces.push(cur); cur = null; pieces.push({...insAfter[i], insert: true}); }
  }
  if (cur) pieces.push(cur);
}
pieces[0].pre = 0.3;

const words = [];
const chapters = [];
let t = 0;
const fc = [];
const lab = [];
const inputs = PARTS;
pieces.forEach((x, k) => {
  // depois de um corte a junção usa só uma pequena pausa (as metades de silêncio já vêm nos limites)
  t += x.pre;
  fc.push(`aevalsrc=0:d=${x.pre.toFixed(3)}:s=44100[z${k}]`);
  lab.push(`[z${k}]`);
  const from = lo(x.p, x.a);
  const to = hi(x.p, x.b);
  const shift = t - from;
  for (let i = x.a; i <= x.b; i++) {
    const w = W[x.p][i];
    let text = w.text;
    if (x.insert && i === x.a) text = text[0].toUpperCase() + text.slice(1);
    words.push({text, start: +(w.start + shift).toFixed(3), end: +(w.end + shift).toFixed(3)});
    const title = chapterAt[`${x.p}:${i}`];
    if (title) chapters.push({n: chapters.length + 1, title, at: +(chapters.length ? t - x.pre : 0.3).toFixed(3), wordAt: +(w.start + shift).toFixed(3)});
  }
  const ii = inputs.indexOf(x.p);
  fc.push(`[${ii}:a]atrim=${from.toFixed(3)}:${to.toFixed(3)},asetpts=PTS-STARTPTS,aresample=44100,aformat=channel_layouts=mono,afade=t=in:d=0.006,afade=t=out:st=${(to - from - 0.008).toFixed(3)}:d=0.008[s${k}]`);
  lab.push(`[s${k}]`);
  t += to - from;
});
const voiceEnd = words[words.length - 1].end;
const end = +(t + TAIL).toFixed(3);
fs.writeFileSync('/tmp/claude-0/ep05_fc.txt', `${fc.join(';')};${lab.join('')}concat=n=${lab.length}:v=0:a=1[out]`);
execFileSync('ffmpeg', ['-v', 'error', '-y', ...inputs.flatMap((p) => ['-i', `${RAW}/take_parte${p}.mp3`]), '-filter_complex_script', '/tmp/claude-0/ep05_fc.txt', '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '192k', `${OUT}/ep_narracao.mp3`]);

fs.writeFileSync('src/spoiler05/ep/timeline.json', JSON.stringify({fps: 60, end, voiceEnd, durationInFrames: Math.ceil(end * 60), chapters, words}, null, 0));
const mmss = (x) => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}`;
for (const c of chapters) console.log(mmss(c.at), c.title);
console.log('peças', pieces.length, '· palavras', words.length, '· duração', mmss(end), `(${end} s)`);
