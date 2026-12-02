// Demitida por áudio · EP01: o tempo de cada evento vem da voz (public/demissao01/<audio>.mp3, ElevenLabs).
// Mensagens da Rita, do Vini e do Marcelo por texto não têm voz; o ritmo delas vem do tempo de leitura.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';

const FPS = 30;
const ME = 'dani';
const events = JSON.parse(fs.readFileSync('src/demissao01/script.json', 'utf8'));
const read = (len) => Math.max(1.1, 0.6 + len * 0.042);
const probe = (id) => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', `public/demissao01/${id}.mp3`]).toString());

let t = 0;
const out = [];
for (const e of events) {
  const ev = {...e};
  const len = (e.text ?? '').length;
  const dur = e.audio ? probe(e.audio) : 0;
  if (e.audio) ev.audioDur = +dur.toFixed(3);
  if (e.kind === 'hook') {
    ev.start = 0;
    t = dur + 0.1;
  } else if (e.kind === 'voice') {
    // áudio do WhatsApp: a bolha chega e começa a tocar logo em seguida
    ev.start = t;
    ev.audioStart = t + 0.35;
    t = ev.audioStart + dur + 0.35;
  } else if (e.kind === 'msg') {
    if (e.from === ME) {
      ev.typingStart = t;
      ev.typingDur = Math.max(0.6, dur - 0.15);
      ev.start = t + ev.typingDur;
      ev.audioStart = t;
      t = ev.start + 0.45;
    } else {
      ev.typingDur = e.typingDur ?? (e.photo ? 0.7 : 0.85);
      ev.typingStart = t;
      ev.start = t + ev.typingDur;
      t = ev.start + read(len) + (e.photo ? 1.4 : 0);
    }
  } else if (e.kind === 'removed') {
    ev.start = t;
    t += 1.3;
  } else if (e.kind === 'deleted') {
    ev.typingStart = t;
    ev.typingDur = 0.6;
    ev.start = t + 0.6;
    ev.deleteAt = ev.start + 0.8;
    t = ev.deleteAt + 0.4;
  } else if (e.kind === 'think') {
    ev.start = t;
    t += dur + 0.2;
  } else if (e.kind === 'black') {
    ev.start = t;
    t += 1.0;
  } else if (e.kind === 'switch') {
    ev.start = t;
    t += 0.3;
  } else if (e.kind === 'notify') {
    ev.start = t;
    t += e.stick ? 1.6 : 1.1;
  } else if (e.kind === 'end') {
    ev.start = t;
    ev.audioStart = t + 0.4;
    // "A:", "B:" e "Comenta" dentro de dilema.mp3 (tempos da transcrição do ElevenLabs)
    ev.aT = ev.audioStart;
    ev.bT = ev.audioStart + 3.2;
    ev.cT = ev.audioStart + 6.7;
    t = ev.audioStart + dur + 1.0;
  }
  out.push(ev);
}
const timeline = {fps: FPS, durationInFrames: Math.ceil(t * FPS), events: out};
fs.writeFileSync('src/demissao01/timeline.json', JSON.stringify(timeline, null, 1));
console.log(out.map((e) => `${e.kind.padEnd(7)} ${e.start.toFixed(2).padStart(6)} ${e.text ?? e.audio ?? ''}`).join('\n'), '\nduração', t.toFixed(2), 's');
