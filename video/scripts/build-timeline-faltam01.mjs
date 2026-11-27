// Faltam 9 dias · EP01 (sem voz): o tempo de cada trecho vem do tempo de leitura da legenda.
// Cada palavra recebe um intervalo proporcional ao tamanho, para a legenda palavra por palavra.
import fs from 'node:fs';

const FPS = 30;
const segs = JSON.parse(fs.readFileSync('src/faltam01/script.json', 'utf8'));
const read = (txt) => Math.max(1.3, 0.55 + txt.length * 0.056); // ~18 caracteres por segundo

let t = 0;
const words = [];
const marks = {};
for (const s of segs) {
  if (s.pre) marks[`${s.id}Pre`] = +t.toFixed(3);
  t += s.pre ?? 0;
  const dur = s.dur ?? read(s.text);
  marks[s.id] = +t.toFixed(3);
  if (s.sp !== 'tela' && !s.nocap) {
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
fs.writeFileSync('src/faltam01/timeline.json', JSON.stringify({fps: FPS, durationInFrames: Math.ceil(t * FPS), marks, words}, null, 1));
console.log(Object.entries(marks).filter(([k]) => !/End|Pre/.test(k)).map(([k, v]) => `${k.padEnd(10)} ${v.toFixed(2)}`).join('\n'), '\nduração', t.toFixed(2), 's');
