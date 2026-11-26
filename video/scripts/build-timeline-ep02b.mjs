// Monta a linha do tempo do EP02-B a partir dos tempos de palavra da ElevenLabs.
import fs from 'node:fs';

const RAW = 'public/ep02b/raw';
const FPS = 30;
const TRACKS = [
  {id: 'narr', src: 'ep02b/narr.mp3', words: `${RAW}/narr_words.json`, speaker: 'narradora', offset: 0},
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
  s2: find('Anteriormente').start - 0.15,
  s3: find('Vocês mandaram').start - 0.15,
  sobremesa: find('Na sobremesa').start,
  portao: find('Ele nunca sai').start - 0.1,
  s4: find('À noite').start - 0.3,
  envelope: find('Tinha um envelope').start,
  s5: find('Comprovantes').start - 0.15,
  oito: find('Oito mil').start,
  todoMes: find('Todo mês').start,
  tresAnos: find('Há três anos').start,
  nome: find('Sônia Aparecida').start,
  s6: find('Atrás de um deles').start - 0.15,
  bilhete: find('E junto').start,
  mePerdoa: find('Me perdoa').start,
  s7: find('Eu não conheço').start - 0.2,
  s8: find('A vou atrás').start - 0.2,
};
const end = audio[0].from + audio[0].duration + 1.8;
m.end = end;
const marks = Object.fromEntries(Object.entries(m).map(([k, v]) => [k, +v.toFixed(3)]));

const out = {fps: FPS, durationInFrames: Math.ceil(end * FPS), audio, marks, words};
fs.writeFileSync('src/ep02b/timeline.json', JSON.stringify(out, null, 1));
console.log(JSON.stringify(marks, null, 1), '\nframes', out.durationInFrames, 'palavras', words.length);
