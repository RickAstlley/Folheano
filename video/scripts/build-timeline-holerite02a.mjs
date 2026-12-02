// Linha do tempo do EP02-A de O holerite: junta os trechos de voz em sequência e marca as cenas pelas palavras.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';

const RAW = 'public/holerite02a/raw';
const FPS = 30;
const GAP = 0.4;
const SEQ = [
  ['n1', 'narradora'], ['p1', 'paula'], ['n2', 'narradora'], ['p2', 'paula'],
  ['n3', 'narradora'], ['p3', 'paula'], ['n4', 'narradora'],
];
const dur = (id) => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', `public/holerite02a/${id}.mp3`]).toString());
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
  audio.push({id, src: `holerite02a/${id}.mp3`, from: +off.toFixed(3), duration: d, speaker});
  off += d + GAP;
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
  mesa: find('No almoço').start,
  pergunta: find('Por que você ganha').start,
  perguntaEnd: find('Por que você ganha').start + 2.1,
  branca: find('Ela ficou branca').start,
  p1: A.p1.from, p1End: A.p1.from + A.p1.duration,
  n2: A.n2.from, p2: A.p2.from,
  relatorio: find('assinar um relatório').start,
  n3: A.n3.from,
  madrugada: find('Eu passei três meses').start,
  chorar: find('A Paula começou').start,
  p3: A.p3.from,
  mae: find('Minha mãe').start,
  n4: A.n4.from,
  email: find('Passa na minha').start,
  decidir: find('E eu preciso decidir').start - 0.2,
  decidirEnd: find('decidir').end,
  s9: find('A conto').start - 0.2,
};
const end = off - GAP + 1.8;
m.end = end;
const marks = Object.fromEntries(Object.entries(m).map(([k, v]) => [k, +v.toFixed(3)]));
fs.writeFileSync('src/holerite02a/timeline.json', JSON.stringify({fps: FPS, durationInFrames: Math.ceil(end * FPS), audio, marks, words}, null, 1));
console.log(JSON.stringify(marks), '\nframes', Math.ceil(end * FPS));
