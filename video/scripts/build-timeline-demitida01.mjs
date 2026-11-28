// Linha do tempo de Demitida por áudio EP01 (Modelo Novela): junta as falas em sequência e marca as cenas pelas palavras.
// As falas foram aceleradas com atempo (TEMPO); os tempos das palavras da transcrição são divididos pelo mesmo fator.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';

const RAW = 'public/demitida01/raw';
const FPS = 30;
const GAP = 0.25;
const TEMPO = {hook: 1.08, n1: 1.08, n2: 1.08, n3: 1.08, n4: 1.08, n5: 1.08, n6: 1.08, a1: 1.06, a2: 1.0, dilema: 1.05};
const GAP_AFTER = {n2: 1.0, a2: 1.0, n6: 0.9}; // 1 s de preto antes das viradas e respiro antes do dilema
const SEQ = [
  ['hook', 'narradora'], ['a1', 'marcelo'], ['n1', 'narradora'], ['n2', 'narradora'], ['n3', 'narradora'],
  ['n4', 'narradora'], ['n5', 'narradora'], ['a2', 'marcelo'], ['n6', 'narradora'], ['dilema', 'narradora'],
];
const dur = (id) => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', `public/demitida01/${id}.mp3`]).toString());
const isTag = (t) => t.startsWith('[') || t.endsWith(']');

let off = 0;
const words = [];
const audio = [];
const blacks = [];
for (const [id, speaker] of SEQ) {
  const k = TEMPO[id];
  const data = JSON.parse(fs.readFileSync(`${RAW}/${id}_words.json`, 'utf8')).words;
  for (const w of data) {
    if (w.type !== 'word' || isTag(w.text)) continue;
    words.push({text: w.text.replace(/"/g, ''), start: +(w.start / k + off).toFixed(3), end: +(w.end / k + off).toFixed(3), speaker});
  }
  const d = dur(id);
  audio.push({id, src: `demitida01/${id}.mp3`, from: +off.toFixed(3), duration: d, speaker});
  if (id === 'n2' || id === 'a2') blacks.push(+(off + d + 0.05).toFixed(3));
  off += d + (GAP_AFTER[id] ?? GAP);
}
const norm = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
function find(seq, after = 0) {
  const parts = seq.split(' ').map(norm);
  for (let i = 0; i < words.length; i++) if (words[i].start >= after && parts.every((p, k) => words[i + k] && norm(words[i + k].text) === p)) return words[i];
  throw new Error(`Não achei: ${seq}`);
}
const A = Object.fromEntries(audio.map((a) => [a.id, a]));
const m = {
  a1: A.a1.from,
  cracha: find('O crachá dela').start,
  clientes: find('Os clientes').start,
  n1: A.n1.from,
  recepcao: find('E a recepção').start,
  n2: A.n2.from,
  joinha: find('joinha').start,
  escrevi: find('Eu escrevi').start,
  tirou: find('Ele me tirou').start,
  n3: A.n3.from,
  mensagem: find('me mandou uma mensagem').start,
  apagou: find('E apagou').start,
  digitar: find('E começou a digitar').start,
  n4: A.n4.from,
  naoassina: find('Não assina').start,
  pedido: find('Era um pedido').start,
  quarenta: find('Quarenta e um mil').start,
  n5: A.n5.from,
  sem: find('Sem ressentimento').start,
  segundo: find('Por um segundo').start,
  a2: A.a2.from,
  n6: A.n6.from,
  proxima: find('Eu sou a próxima').start,
  assinar: find('Se eu assinar').start,
  dilema: A.dilema.from - 0.3,
  aT: find('A eu assino').start,
  bT: find('B eu não').start,
  cT: find('Comenta A ou B').start,
};
const end = off - GAP + 1.0;
m.end = end;
const marks = Object.fromEntries(Object.entries(m).map(([k, v]) => [k, +v.toFixed(3)]));
fs.writeFileSync('src/demitida01/timeline.json', JSON.stringify({fps: FPS, durationInFrames: Math.ceil(end * FPS), audio, marks, blacks, words}, null, 1));
console.log(JSON.stringify(marks), '\nblacks', blacks, '\nduração', end.toFixed(2));
