// Calcula o tempo de cada evento da conversa a partir da duração real de cada fala.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';

const FPS = 30;
const events = JSON.parse(fs.readFileSync('src/conversa01/script.json', 'utf8'));
const dur = (a) => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', `public/conversa01/${a}.mp3`]).toString());

let t = 0;
const out = [];
let firstMsg = true;
for (const e of events) {
  const ev = {...e};
  const len = (e.text ?? (e.split ?? []).join(' ')).length;
  if (e.kind === 'hook') {
    ev.audio = 'hook_fast'; // gancho 20% mais rápido
    ev.start = 0;
    ev.audioDur = dur(ev.audio);
    t = ev.audioDur + 0.15;
  } else if (e.kind === 'msg') {
    ev.typingDur = e.from === 'bia' ? Math.min(1.3, 0.4 + len * 0.025) : 0.7;
    if (e.hesitate) ev.typingDur = 2.8; // digita, para, volta a digitar
    if (e.photo) ev.typingDur = 1.2;
    if (firstMsg) {
      // o "digitando…" do primeiro contato já aparece por baixo do gancho
      ev.typingDur = 1.0;
      ev.typingStart = t - 1.0;
      firstMsg = false;
    } else {
      ev.typingStart = t;
      t += ev.typingDur;
    }
    ev.start = t;
    ev.audioDur = dur(e.audio);
    t += ev.audioDur + 0.25;
  } else if (e.kind === 'think') {
    ev.start = t;
    ev.audioDur = dur(e.audio);
    t += ev.audioDur + 0.2;
  } else if (e.kind === 'notify') {
    ev.start = t;
    t += 1.3;
  } else if (e.kind === 'end') {
    ev.start = t + 0.2;
    t = ev.start + 3.5;
  }
  out.push(ev);
}
const timeline = {fps: FPS, durationInFrames: Math.ceil(t * FPS), events: out};
fs.writeFileSync('src/conversa01/timeline.json', JSON.stringify(timeline, null, 1));
console.log(out.map((e) => `${e.kind.padEnd(6)} ${String(e.start.toFixed(2)).padStart(6)} ${e.text ?? (e.split ? e.split[0] : '')}`).join('\n'), '\nduração', t.toFixed(2), 's');
