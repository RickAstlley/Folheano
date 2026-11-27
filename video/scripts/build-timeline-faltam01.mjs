// Faltam 9 dias · EP01: o tempo de cada trecho vem da voz (public/faltam01/<id>.mp3, ElevenLabs).
// Sem mp3 (telas), usa o tempo de leitura. As palavras vão nos trechos de fala que o silencedetect acha:
// se o número de trechos bate com as frases do texto, cada frase cai no seu trecho; senão, espalha no todo.
import fs from 'node:fs';
import {execFileSync, spawnSync} from 'node:child_process';

const FPS = 30;
const segs = JSON.parse(fs.readFileSync('src/faltam01/script.json', 'utf8'));
const read = (txt) => Math.max(1.3, 0.55 + txt.length * 0.056); // ~18 caracteres por segundo

const voice = (id) => `public/faltam01/${id}.mp3`;
const probe = (file) => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]).toString());
function speech(file, total) {
  const r = silences(file);
  const starts = [...r.matchAll(/silence_start: ([\d.]+)/g)].map((m) => +m[1]);
  const ends = [...r.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1]);
  const out = [];
  let cur = 0;
  for (let i = 0; i < starts.length; i++) {
    if (starts[i] > cur + 0.05) out.push([cur, starts[i]]);
    cur = ends[i] ?? total;
  }
  if (cur < total - 0.05) out.push([cur, total]);
  return out;
}
const silences = (file) => spawnSync('ffmpeg', ['-hide_banner', '-i', file, '-af', 'silencedetect=n=-40dB:d=0.15', '-f', 'null', '-']).stderr.toString();
const spread = (ws, a, b, sp, out) => {
  const total = ws.reduce((x, w) => x + w.length + 2, 0);
  let c = a;
  for (const w of ws) {
    const d = ((b - a) * (w.length + 2)) / total;
    out.push({text: w, start: +c.toFixed(3), end: +(c + d * 0.9).toFixed(3), speaker: sp});
    c += d;
  }
};

let t = 0;
const words = [];
const audio = [];
const marks = {};
for (const s of segs) {
  if (s.pre) marks[`${s.id}Pre`] = +t.toFixed(3);
  t += s.pre ?? 0;
  const hasVoice = fs.existsSync(voice(s.id));
  const dur = hasVoice ? probe(voice(s.id)) : s.dur ?? read(s.text);
  marks[s.id] = +t.toFixed(3);
  if (hasVoice) audio.push({id: s.id, src: `faltam01/${s.id}.mp3`, from: +t.toFixed(3), duration: dur, speaker: s.sp});
  if (hasVoice && !s.nocap) {
    const parts = speech(voice(s.id), dur);
    const phrases = s.text.split(/(?<=[.?!:,…])\s+/).map((p) => p.split(/\s+/).filter(Boolean));
    if (parts.length === phrases.length) phrases.forEach((ws, i) => spread(ws, t + parts[i][0], t + parts[i][1], s.sp, words));
    else spread(s.text.split(/\s+/).filter(Boolean), t + parts[0][0], t + parts.at(-1)[1], s.sp, words);
  } else if (s.sp !== 'tela' && !s.nocap) {
    const ws = s.text.split(/\s+/).filter(Boolean);
    const span = dur - 0.25;
    const total = ws.reduce((a, w) => a + w.length + 2, 0);
    let c = t;
    for (const w of ws) {
      const d = (span * (w.length + 2)) / total;
      words.push({text: w, start: +c.toFixed(3), end: +(c + d * 0.9).toFixed(3), speaker: s.sp});
      c += d;
    }
  }
  t += dur;
  marks[`${s.id}End`] = +t.toFixed(3);
  t += s.hold ?? 0.12;
}
const at = (txt, after) => words.find((w) => w.start >= after && w.text.replace(/[^\p{L}]/gu, '') === txt).start;
marks.dA = at('A', marks.dilema);
marks.dB = at('B', marks.dilema);
marks.dC = at('Comenta', marks.dilema);
marks.end = +t.toFixed(3);
fs.writeFileSync('src/faltam01/timeline.json', JSON.stringify({fps: FPS, durationInFrames: Math.ceil(t * FPS), audio, marks, words}, null, 1));
console.log(Object.entries(marks).filter(([k]) => !/End|Pre/.test(k)).map(([k, v]) => `${k.padEnd(10)} ${v.toFixed(2)}`).join('\n'), '\nduração', t.toFixed(2), 's');
