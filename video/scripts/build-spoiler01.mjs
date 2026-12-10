// Spoiler do Brasil — EP01, prévia de 1 minuto (Bloco 1 + S05), 16:9.
// Junta as duas narrações da ElevenLabs (public/spoiler01/raw/take_*.mp3), põe as pausas do roteiro entre os
// trechos, gera os efeitos sonoros (impacto da tarja, whoosh) e escreve src/spoiler01/timeline.json com cenas,
// marcas e palavras já no tempo final.
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';

const FPS = 30;
const RAW = 'public/spoiler01/raw';
const OUT = 'public/spoiler01';
const TMP = fs.mkdtempSync('/tmp/spoiler01-');

const takes = {
  b1: {file: `${RAW}/take_bloco1.mp3`, words: JSON.parse(fs.readFileSync(`${RAW}/words_bloco1.json`, 'utf8')).words},
  s5: {file: `${RAW}/take_s05.mp3`, words: JSON.parse(fs.readFileSync(`${RAW}/words_s05.json`, 'utf8')).words},
};

// Trechos do roteiro: corte no meio do silêncio entre frases; pausa depois de cada um (segundos).
const SEGS = [
  {id: 'S01', take: 'b1', from: 0, to: 5.5, pause: 0.5},
  {id: 'S02', take: 'b1', from: 5.5, to: 14.56, pause: 0.3},
  {id: 'S03', take: 'b1', from: 14.56, to: 23.36, pause: 1.3}, // tarja cai: impacto + respiro
  {id: 'S04a', take: 'b1', from: 23.36, to: 32.52, pause: 0.4},
  {id: 'S04b', take: 'b1', from: 32.52, to: 41.0, pause: 1.0}, // vinheta do canal
  {id: 'S05', take: 's5', from: 0, to: 23.6, pause: 1.8}, // fim da prévia
];

const sh = (args) => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args]);

let t = 0;
const parts = [];
const scenes = [];
const words = [];
SEGS.forEach((s, i) => {
  const part = `${TMP}/p${i}.wav`;
  sh(['-ss', `${s.from}`, '-to', `${s.to}`, '-i', takes[s.take].file, '-ar', '44100', '-ac', '1', part]);
  const len = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', part]).toString();
  for (const w of takes[s.take].words) {
    if (w.start >= s.from && w.start < s.to) words.push({text: w.text, start: +(t + w.start - s.from).toFixed(3), end: +(t + w.end - s.from).toFixed(3)});
  }
  scenes.push({id: s.id, start: +t.toFixed(3), end: +(t + len).toFixed(3), pauseEnd: +(t + len + s.pause).toFixed(3)});
  parts.push(part);
  const sil = `${TMP}/s${i}.wav`;
  sh(['-f', 'lavfi', '-i', `anullsrc=r=44100:cl=mono`, '-t', `${s.pause}`, sil]);
  parts.push(sil);
  t += len + s.pause;
});
fs.writeFileSync(`${TMP}/list.txt`, parts.map((p) => `file '${p}'`).join('\n'));
sh(['-f', 'concat', '-safe', '0', '-i', `${TMP}/list.txt`, '-c:a', 'libmp3lame', '-b:a', '192k', `${OUT}/narracao.mp3`]);

// Efeitos: impacto grave (tarja) e whoosh (troca de bloco), feitos com ffmpeg.
fs.mkdirSync(`${OUT}/sfx`, {recursive: true});
sh(['-f', 'lavfi', '-i', "aevalsrc='0.9*sin(2*PI*(38+70*exp(-12*t))*t)*exp(-5*t)+0.35*(random(0)-0.5)*exp(-28*t)':s=44100:d=1.2", '-af', 'lowpass=f=900,volume=1.6', `${OUT}/sfx/impacto.wav`]);
sh(['-f', 'lavfi', '-i', 'anoisesrc=d=0.7:c=pink:a=0.6', '-af', "bandpass=f=1800:t=h:w=1600,volume='2.4*if(lt(t,0.45),t/0.45,(0.7-t)/0.25)':eval=frame,afade=t=out:st=0.55:d=0.15", `${OUT}/sfx/whoosh.wav`]);

// Marcas: começo de uma frase dentro de uma cena.
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
const sceneOf = (id) => scenes.find((s) => s.id === id);
const find = (id, phrase) => {
  const sc = sceneOf(id);
  const parts2 = phrase.split(/\s+/).map(norm);
  for (let i = 0; i < words.length; i++) {
    if (words[i].start < sc.start || words[i].start > sc.end) continue;
    if (parts2.every((p, k) => words[i + k] && norm(words[i + k].text).startsWith(p))) return words[i].start;
  }
  throw new Error(`Não achei "${phrase}" em ${id}`);
};
const M = {
  S01: {sei: 'E eu sei'},
  S02: {cinquenta: 'Cinquenta', continuar: 'continuar', prova: 'Mas será'},
  S03: {final: 'O final de', ano: 'um ano', aqui: 'E ele está', tarja: 'tarja'},
  S04a: {dezembro: '16 de dezembro', folga: 'dois dias', salario: 'sem perder'},
  S04b: {uk: 'No Reino', longe: 'mais longe', hoje: 'Hoje', igual: 'não é igual'},
  S05: {data: 'Em dezesseis', ec: 'Emenda Constitucional', artigo: 'artigo sétimo', sancao: 'não precisa', mesmo: 'foi promulgada'},
};
const marks = {};
for (const [id, m] of Object.entries(M)) for (const [k, phrase] of Object.entries(m)) marks[`${id}.${k}`] = find(id, phrase);

// Legenda com números (a voz fala por extenso): junta as palavras numa só.
const NUM = [
  ['cinquenta e seis', '56'], ['sessenta e uma', '61'], ['seis por um', '6x1'], ['dezesseis', '16'],
  ['dois mil e vinte e seis', '2026'], ['cento e quarenta e um', '141'], ['setimo', '7º'],
];
for (let i = 0; i < words.length; i++) {
  for (const [seq, rep] of NUM) {
    const p = seq.split(' ');
    if (p.every((x, k) => words[i + k] && norm(words[i + k].text) === x)) {
      const last = words[i + p.length - 1];
      const tail = last.text.match(/[.,?!:]+$/)?.[0] ?? '';
      words.splice(i, p.length, {text: rep + tail, start: words[i].start, end: last.end});
      break;
    }
  }
}

const end = +t.toFixed(3);
fs.writeFileSync('src/spoiler01/timeline.json', JSON.stringify({fps: FPS, durationInFrames: Math.ceil(end * FPS), end, scenes, marks, words}, null, 1));
fs.rmSync(TMP, {recursive: true});
for (const s of scenes) console.log(s.id.padEnd(5), s.start.toFixed(2).padStart(6), s.end.toFixed(2).padStart(6));
console.log('duração', end.toFixed(2), 's');
