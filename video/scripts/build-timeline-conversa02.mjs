// Conversas 02 (sem voz): o tempo de cada evento vem do tamanho do texto (tempo de leitura).
import fs from 'node:fs';

const FPS = 30;
const events = JSON.parse(fs.readFileSync('src/conversa02/script.json', 'utf8'));
const read = (len, base = 0.9) => Math.max(1.5, base + len * 0.052);

let t = 0;
const out = [];
for (const e of events) {
  const ev = {...e};
  const len = (e.text ?? (e.split ?? []).join(' ')).length;
  if (e.kind === 'hook') {
    ev.start = 0;
    ev.audioDur = 3.2;
    t = 3.0;
  } else if (e.kind === 'msg') {
    ev.typingDur = e.from === 'lu' ? Math.min(1.4, 0.45 + len * 0.025) : 0.8;
    if (e.hesitate) ev.typingDur = 2.8; // digita, para, volta a digitar
    if (e.photo) ev.typingDur = 1.0;
    ev.typingStart = t;
    t += ev.typingDur;
    ev.start = t;
    ev.audioDur = read(len) + (e.photo ? 1.6 : 0) + (e.split ? 0.6 : 0); // tempo na tela antes do próximo
    t += ev.audioDur;
  } else if (e.kind === 'think') {
    ev.start = t;
    ev.audioDur = read(len, 1.0);
    t += ev.audioDur + 0.15;
  } else if (e.kind === 'switch') {
    ev.start = t;
    t += 0.5;
  } else if (e.kind === 'notify') {
    ev.start = t;
    t += 1.6;
  } else if (e.kind === 'end') {
    ev.start = t + 0.2;
    t = ev.start + 4;
  }
  out.push(ev);
}
const timeline = {fps: FPS, durationInFrames: Math.ceil(t * FPS), events: out};
fs.writeFileSync('src/conversa02/timeline.json', JSON.stringify(timeline, null, 1));
console.log(out.map((e) => `${e.kind.padEnd(6)} ${String(e.start.toFixed(2)).padStart(6)} ${e.text ?? (e.split ? e.split[0] : '')}`).join('\n'), '\nduração', t.toFixed(2), 's');
