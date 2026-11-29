// Linha do tempo de Demitida por áudio EP02-B (Modelo Novela): junta as falas em sequência e marca as cenas pelas palavras.
// As falas foram aceleradas com atempo (TEMPO); os tempos das palavras da transcrição são divididos pelo mesmo fator.
import fs from 'node:fs';
import {execFileSync, spawnSync} from 'node:child_process';

const RAW = 'public/demitida02b/raw';
const FPS = 30;
const GAP = 0.25;
const TEMPO = {hook: 1.08, recap: 1.08, n1: 1.08, n2: 1.08, n3: 1.08, n4: 1.08, n5: 1.08, n6: 1.08, m1: 1.03, dilema: 1.05};
const GAP_AFTER = {hook: 0.35, recap: 0.4, n4: 0.45, n6: 0.7}; // respiro depois do gancho, do anteriormente, na virada da noite e antes do dilema
const SEQ = [
  ['hook', 'narradora'], ['recap', 'narradora'], ['n1', 'narradora'], ['m1', 'marcelo'], ['n2', 'narradora'],
  ['n3', 'narradora'], ['n4', 'narradora'], ['n5', 'narradora'], ['n6', 'narradora'], ['dilema', 'narradora'],
];
const dur = (id) => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', `public/demitida02b/${id}.mp3`]).toString());
const isTag = (t) => t.startsWith('[') || t.endsWith(']');

// Onde a fala recomeça depois de cada pausa (silencedetect na fala já acelerada).
function onsets(file) {
  const r = spawnSync('ffmpeg', ['-i', file, '-af', 'silencedetect=n=-30dB:d=0.1', '-f', 'null', '-']).stderr; // silencedetect escreve no stderr
  return [...r.toString().matchAll(/silence_end: ([\d.]+)/g)].map((x) => +x[1]);
}
// A transcrição atrasa as palavras que vêm depois das tags de emoção; cada trecho entre pausas
// é puxado inteiro para começar onde a fala realmente recomeça (até 0,45 s antes ou 0,15 s depois).
function snap(ws, ons) {
  let maxFix = 0;
  for (const o of ons.filter((x) => x > 0.2)) { // a 1ª pausa é o silêncio do começo do arquivo
    let i = -1, best = 0.6;
    for (let j = 1; j < ws.length; j++) {
      const gapStart = ws[j - 1].end;
      if (ws[j].start - gapStart < 0.05 && Math.abs(ws[j].start - o) > 0.25) continue; // só fronteiras de frase
      const dd = Math.abs(ws[j].start - o);
      if (dd < best) { best = dd; i = j; }
    }
    if (i < 0) continue;
    const delta = o - ws[i].start;
    if (delta < -0.45 || delta > 0.15 || o < ws[i - 1].start + 0.08) continue;
    let j = i;
    do { ws[j].start += delta; ws[j].end += delta; j++; } while (j < ws.length && !ons.some((x) => Math.abs(ws[j].start - x) < 0.3) && j - i < 40);
    ws[i - 1].end = Math.min(ws[i - 1].end, ws[i].start);
    maxFix = Math.max(maxFix, Math.abs(delta));
  }
  for (let j = 1; j < ws.length; j++) console.assert(ws[j].start >= ws[j - 1].start - 1e-6, 'palavras fora de ordem', ws[j].text);
  return maxFix;
}

let off = 0;
const words = [];
const audio = [];
for (const [id, speaker] of SEQ) {
  const k = TEMPO[id];
  const data = JSON.parse(fs.readFileSync(`${RAW}/${id}_words.json`, 'utf8')).words;
  let inTag = false; // tags como [cold, low, menacing voice] vêm em várias palavras
  const ws = data.filter((w) => {
    if (w.type !== 'word') return false;
    const tag = inTag || w.text.startsWith('[');
    inTag = tag && !w.text.endsWith(']');
    return !tag;
  }).map((w) => ({text: w.text.replace(/"/g, ''), start: w.start / k, end: w.end / k, speaker}));
  console.log(id, 'ajuste máx', snap(ws, onsets(`public/demitida02b/${id}.mp3`)).toFixed(2));
  for (const w of ws) words.push({...w, start: +(w.start + off).toFixed(3), end: +(w.end + off).toFixed(3)});
  const d = dur(id);
  audio.push({id, src: `demitida02b/${id}.mp3`, from: +off.toFixed(3), duration: d, speaker});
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
  recap: A.recap.from,
  audio: find('demitida por um áudio').start,
  papel: find('E um papel').start,
  n1: A.n1.from,
  nove: find('Nove horas').start,
  empurrou: find('A moça empurrou').start,
  volta: find('Eu empurrei de volta').start,
  quiserem: find('Se quiserem').start,
  m1: A.m1.from,
  depois: find('Depois não diz').start,
  n2: A.n2.from,
  vaga: find('A vaga tinha').start,
  ontem: find('Ontem à noite').start,
  n3: A.n3.from,
  cade: find('Cadê o áudio').start,
  prova: find('Aquele áudio é').start,
  n4: A.n4.from,
  so: find('Só a Rita').start,
  mandei: find('Eu mandei mensagem').start,
  visualizou: find('Ela visualizou').start,
  naorespondeu: find('E não respondeu').start,
  n5: A.n5.from,
  arquivo: find('chegou um arquivo').start,
  catorze: find('Catorze segundos', A.n5.from).start,
  ele: find('Ele vai saber').start,
  n6: A.n6.from,
  vinte: find('Vinte e cinco mil').start,
  desistir: find('Se eu desistir').start,
  rita: find('E aí a Rita').start,
  chamou: find('Ele me chamou').start,
  agora: find('Agora').start,
  dilema: A.dilema.from - 0.3,
  aT: find('A eu aceito').start,
  bT: find('B eu recuso').start,
  cT: find('Comenta A ou B').start,
};
const end = off - GAP + 1.0;
m.end = end;
const marks = Object.fromEntries(Object.entries(m).map(([k, v]) => [k, +v.toFixed(3)]));
fs.writeFileSync('src/demitida02b/timeline.json', JSON.stringify({fps: FPS, durationInFrames: Math.ceil(end * FPS), audio, marks, words}, null, 1));
console.log(JSON.stringify(marks), '\nduração', end.toFixed(2));
