// Linha do tempo do EP04-B de O holerite: junta os trechos de voz em sequência e marca as cenas pelas palavras.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';

const RAW = 'public/holerite04b/raw';
const FPS = 30;
const GAP = 0.3;
const GAP_AFTER = {n5: 1.1}; // respiro antes da tela do dilema
const SEQ = [
  ['n1', 'narradora'], ['n2', 'narradora'], ['g1', 'gerente'], ['n3', 'narradora'], ['p1', 'paula'],
  ['n4', 'narradora'], ['d1', 'diretor'], ['n5', 'narradora'], ['n6', 'narradora'],
];
const dur = (id) => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', `public/holerite04b/${id}.mp3`]).toString());
const isTag = (t) => t.startsWith('[') || t.endsWith(']');

let off = 0;
const words = [];
const audio = [];
for (const [id, speaker] of SEQ) {
  const data = JSON.parse(fs.readFileSync(`${RAW}/${id}_words.json`, 'utf8')).words;
  for (const w of data) {
    if (w.type !== 'word' || isTag(w.text)) continue;
    words.push({text: w.text, start: +(w.start + off).toFixed(3), end: +(w.end + off).toFixed(3), speaker});
  }
  const d = dur(id);
  audio.push({id, src: `holerite04b/${id}.mp3`, from: +off.toFixed(3), duration: d, speaker});
  off += d + (GAP_AFTER[id] ?? GAP);
}
const norm = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
function find(seq) {
  const parts = seq.split(' ').map(norm);
  for (let i = 0; i < words.length; i++) if (parts.every((p, k) => words[i + k] && norm(words[i + k].text) === p)) return words[i];
  throw new Error(`Não achei: ${seq}`);
}
const A = Object.fromEntries(audio.map((a) => [a.id, a]));
const m = {
  s2: find('Anteriormente').start - 0.15,
  s3: find('Vocês mandaram').start - 0.15,
  sala: find('Às nove da').start,
  rasguei: find('rasguei o papel').start,
  g1: A.g1.from, n3: A.n3.from,
  mesa: find('fui direto na').start,
  vazia: find('tava vazia').start,
  cracha: find('Só tinha o').start,
  bilhete: find('E um bilhete').start,
  p1: A.p1.from, n4: A.n4.from,
  celular: find('Aí o meu').start,
  d1: A.d1.from, n5: A.n5.from,
  calar: find('ou quer me calar').start,
  decidir: find('E eu preciso decidir').start - 0.2,
  decidirEnd: find('preciso decidir').start + 1.6,
  s9: find('A eu vou').start - 0.2,
};
const end = off - GAP + 1.6;
m.end = end;
const marks = Object.fromEntries(Object.entries(m).map(([k, v]) => [k, +v.toFixed(3)]));
fs.writeFileSync('src/holerite04b/timeline.json', JSON.stringify({fps: FPS, durationInFrames: Math.ceil(end * FPS), audio, marks, words}, null, 1));
console.log(JSON.stringify(marks), '\nframes', Math.ceil(end * FPS));
