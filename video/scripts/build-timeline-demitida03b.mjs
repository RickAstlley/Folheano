// Linha do tempo de Demitida por áudio EP03-B (Modelo Novela): junta as falas em sequência e marca as cenas pelas palavras.
// As falas foram aceleradas com atempo (TEMPO); os tempos das palavras da transcrição são divididos pelo mesmo fator.
import fs from 'node:fs';
import {execFileSync, spawnSync} from 'node:child_process';

const RAW = 'public/demitida03b/raw';
const FPS = 30;
const GAP = 0.2;
const N = 1.14;
const TEMPO = {cold: 1.05, hook: N, recap: N, n1: N, n2: N, n3: N, n4: N, n5: N, m3: 1.05, n6: N, n7: N, m4: 1.05, dilema: 1.08};
const GAP_AFTER = {cold: 0.3, hook: 0.35, recap: 0.35, n4: 0.3, n6: 0.7, m4: 0.6}; // respiro depois do gancho, do anteriormente, na virada da noite e antes do dilema
const SEQ = [
  ['cold', 'marcelo'], ['hook', 'narradora'], ['recap', 'narradora'], ['n1', 'narradora'], ['n2', 'narradora'], ['n3', 'narradora'], ['n4', 'narradora'],
  ['n5', 'narradora'], ['m3', 'marcelo'], ['n6', 'narradora'], ['m4', 'marcelo'], ['dilema', 'narradora'],
];
const KEEP = 0.25; // pausas longas da voz encurtadas para este tamanho

// Encurta as pausas > 0,35 s da fala original e acelera; devolve a função que leva um tempo original ao tempo novo.
function cut(id) {
  const src = `${RAW}/${id}.mp3`;
  const log = spawnSync('ffmpeg', ['-i', src, '-af', 'silencedetect=n=-35dB:d=0.35', '-f', 'null', '-']).stderr.toString();
  const ends = [...log.matchAll(/silence_end: ([\d.]+) \| silence_duration: ([\d.]+)/g)].map((x) => [+x[1] - +x[2], +x[1]]);
  const total = parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src]).toString());
  const sil = ends.map(([s, e]) => [s, Math.min(e, total)]).filter(([s, e]) => e - s > KEEP);
  const keep = [];
  let from = 0;
  for (const [s, e] of sil) { keep.push([from, s + KEEP / 2]); from = e - KEEP / 2; }
  keep.push([from, total]);
  const parts = keep.map(([a, b], i) => `[0:a]atrim=${a.toFixed(4)}:${b.toFixed(4)},asetpts=PTS-STARTPTS[p${i}]`).join(';');
  const fc = `${parts};${keep.map((_, i) => `[p${i}]`).join('')}concat=n=${keep.length}:v=0:a=1,atempo=${TEMPO[id]}[o]`;
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', src, '-filter_complex', fc, '-map', '[o]', `public/demitida03b/${id}.mp3`]);
  return (t) => {
    let shift = 0;
    for (const [s, e] of sil) {
      if (t >= e) shift += e - s - KEEP;
      else if (t > s) return s + KEEP / 2 - shift; // dentro da pausa: gruda no começo dela
    }
    return t - shift;
  };
}
const dur = (id) => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', `public/demitida03b/${id}.mp3`]).toString());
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
  for (let j = ws.length - 1; j > 0; j--) if (ws[j].start < ws[j - 1].start) ws[j - 1].start = ws[j - 1].end = ws[j].start; // palavra curta empurrada para depois da seguinte
  for (let j = 1; j < ws.length; j++) console.assert(ws[j].start >= ws[j - 1].start - 1e-6, 'palavras fora de ordem', ws[j].text);
  return maxFix;
}

let off = 0;
const words = [];
const audio = [];
for (const [id, speaker] of SEQ) {
  const k = TEMPO[id];
  const map = cut(id);
  const data = JSON.parse(fs.readFileSync(`${RAW}/${id}_words.json`, 'utf8')).words;
  let inTag = false; // tags como [cold, low, menacing voice] vêm em várias palavras
  const ws = data.filter((w) => {
    if (w.type !== 'word') return false;
    const tag = inTag || w.text.startsWith('[');
    inTag = tag && !w.text.endsWith(']');
    return !tag;
  }).map((w) => ({text: w.text.replace(/"/g, ''), start: map(w.start) / k, end: map(w.end) / k, speaker}));
  console.log(id, 'ajuste máx', snap(ws, onsets(`public/demitida03b/${id}.mp3`)).toFixed(2));
  for (const w of ws) words.push({...w, start: +(w.start + off).toFixed(3), end: +(w.end + off).toFixed(3)});
  const d = dur(id);
  audio.push({id, src: `demitida03b/${id}.mp3`, from: +off.toFixed(3), duration: d, speaker});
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
  coldDelegacia: find('ou a Rita vai').start,
  hook: A.hook.from,
  doze: find('Doze horas antes').start,
  jurava: find('eu jurava').start,
  recap: A.recap.from,
  recapAudio: find('me mandou o áudio').start,
  jurou: find('O Marcelo jurou').start,
  ofereceu: find('E a empresa').start,
  n1: A.n1.from,
  liguei: find('Eu liguei').start,
  justica: find('A gente se vê').start,
  respondeu: find('Ele só respondeu').start,
  n2: A.n2.from,
  recolhendo: find('Ele tá recolhendo').start,
  apagou: find('E apagou tudo').start,
  apagada: find('mensagem apagada').start,
  n3: A.n3.from,
  olhou: find('Ele olhou o meu').start,
  nada: find('Não achou nada').start,
  sabe: find('Mas ele disse').start,
  provar: find('Só não consegue provar').start,
  n4: A.n4.from,
  porta: find('Ela abriu a porta').start,
  desculpa: find('Eu comecei').start,
  cortou: find('e ela me cortou').start,
  n5: A.n5.from,
  relogio: find('eu deixei o relógio').start,
  fone: find('E me deu o fone').start,
  m3: A.m3.from,
  rua: find('Quem tiver aquele').start,
  inventa: find('O motivo eu invento').start,
  n6: A.n6.from,
  advogada: find('A advogada ouviu').start,
  muda: find('Isso aqui muda').start,
  m4: A.m4.from,
  relogioM: find('o relógio piscando', A.m4.from).start,
  crime: find('Gravar o chefe', A.m4.from).start,
  sexta: find('Retira o processo').start,
  delegacia: find('ou a Rita vai', A.m4.from).start,
  dilema: A.dilema.from - 0.3,
  aT: find('A eu retiro').start,
  bT: find('B eu mantenho').start,
  cT: find('Comenta A ou B').start,
};
const end = off - GAP + 1.0;
m.end = end;
const marks = Object.fromEntries(Object.entries(m).map(([k, v]) => [k, +v.toFixed(3)]));
fs.writeFileSync('src/demitida03b/timeline.json', JSON.stringify({fps: FPS, durationInFrames: Math.ceil(end * FPS), audio, marks, words}, null, 1));
console.log(JSON.stringify(marks), '\nduração', end.toFixed(2));
