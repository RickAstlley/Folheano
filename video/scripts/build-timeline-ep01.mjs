// Monta a linha do tempo do EP01 a partir dos tempos de palavra da ElevenLabs.
import fs from 'node:fs';

const RAW = 'public/ep01/raw';
const FPS = 30;
const TRACKS = [
  {id: 'narr1', src: 'ep01/narr1.mp3', words: `${RAW}/narr1_words.json`, speaker: 'narradora', offset: 0},
  {id: 'pai', src: 'ep01/pai.mp3', words: `${RAW}/pai_words.json`, speaker: 'pai', offset: 39.9},
  {id: 'narr2', src: 'ep01/narr2.mp3', words: `${RAW}/narr2_words.json`, speaker: 'narradora', offset: 46.05},
];

const isTag = (t) => t.startsWith('[') || t.endsWith(']');
const words = [];
const audio = [];
for (const tr of TRACKS) {
  const data = JSON.parse(fs.readFileSync(tr.words, 'utf8')).words;
  let last = 0;
  for (const w of data) {
    if (w.type !== 'word' || isTag(w.text)) continue;
    words.push({text: w.text, start: +(w.start + tr.offset).toFixed(3), end: +(w.end + tr.offset).toFixed(3), speaker: tr.speaker});
    last = w.end;
  }
  audio.push({id: tr.id, src: tr.src, from: tr.offset, duration: last});
}

// Acha o início da sequência de palavras (ignora pontuação e caixa).
const norm = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
function find(seq, after = 0) {
  const parts = seq.split(' ').map(norm);
  for (let i = 0; i < words.length; i++) {
    if (words[i].start < after) continue;
    if (parts.every((p, k) => words[i + k] && norm(words[i + k].text) === p)) return words[i];
  }
  throw new Error(`Não achei: ${seq}`);
}

const m = {
  s2: find('Eu descobri').start - 0.15,
  s3: find('E apareceu').start - 0.05,
  saldo: find('saldo').end,
  quatro: find('Quatro milhões').start,
  s4: find('Eu congelei').start - 0.18,
  yank: find('pegou o celular').start,
  rapido: find('rápido demais').start,
  s5a: find('Nesses três').start - 0.25,
  s5b: find('Meu irmão').start - 0.05,
  s5c: find('E meu pai').start - 0.05,
  busCard: find('como se nada').start,
  s6: find('Na hora').start - 0.3,
  portao: find('portão').start,
  pai: TRACKS[1].offset,
  paiEnd: audio[1].from + audio[1].duration,
  s7: find('Domingo').start - 0.4,
  decidirEnd: find('decidir').end,
  s8: find('A conto').start - 0.2,
};
const end = audio[2].from + audio[2].duration + 1.8;
m.end = end;
const marks = Object.fromEntries(Object.entries(m).map(([k, v]) => [k, +v.toFixed(3)]));

const out = {fps: FPS, durationInFrames: Math.ceil(end * FPS), audio, marks, words};
fs.writeFileSync('src/ep01/timeline.json', JSON.stringify(out, null, 1));
console.log(JSON.stringify(marks, null, 1), '\nframes', out.durationInFrames, 'palavras', words.length);
