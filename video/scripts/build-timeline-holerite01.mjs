// Monta a linha do tempo do EP01 de O holerite a partir dos tempos de palavra da ElevenLabs.
import fs from 'node:fs';

const RAW = 'public/holerite01/raw';
const FPS = 30;
const TRACKS = [
  {id: 'narr1', src: 'holerite01/narr1.mp3', words: `${RAW}/narr1_words.json`, speaker: 'narradora', offset: 0},
  {id: 'paula', src: 'holerite01/paula.mp3', words: `${RAW}/paula_words.json`, speaker: 'paula', offset: 52.3},
  {id: 'narr2', src: 'holerite01/narr2.mp3', words: `${RAW}/narr2_words.json`, speaker: 'narradora', offset: 54.8},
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
  s2: find('A Paula e eu').start - 0.15,
  s3: find('Hoje cedo').start - 0.15,
  s4: find('O holerite dela').start - 0.1,
  sete: find('Sete mil').start,
  meu: find('O meu é').start,
  s5: find('Eu fiquei').start - 0.15,
  s6: find('Mês passado').start - 0.2,
  s7: find('Aí eu vi').start - 0.15,
  assinatura: find('assinatura').start,
  tresDias: find('três dias depois').start,
  s8: find('Nessa hora').start - 0.15,
  paula: TRACKS[1].offset,
  paulaEnd: audio[1].from + audio[1].duration,
  sorri: find('E eu sorri').start,
  costas: find('escondido nas costas').start,
  s9: find('Agora eu preciso').start - 0.3,
  decidirEnd: find('decidir').end,
  s10: find('A pergunto').start - 0.2,
};
const end = audio[2].from + audio[2].duration + 1.8;
m.end = end;
const marks = Object.fromEntries(Object.entries(m).map(([k, v]) => [k, +v.toFixed(3)]));

const out = {fps: FPS, durationInFrames: Math.ceil(end * FPS), audio, marks, words};
fs.writeFileSync('src/holerite01/timeline.json', JSON.stringify(out, null, 1));
console.log(JSON.stringify(marks, null, 1), '\nframes', out.durationInFrames, 'palavras', words.length);
