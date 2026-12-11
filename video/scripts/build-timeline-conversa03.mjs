// Conversas 03 · O número da minha mãe: o tempo de cada evento vem da voz (public/conversa03/<audio>.mp3, ElevenLabs).
// As mensagens do número da mãe não têm voz (só texto e som do celular); o ritmo delas vem do tempo de leitura.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';

const FPS = 30;
const events = JSON.parse(fs.readFileSync('src/conversa03/script.json', 'utf8'));
const read = (len) => Math.max(1.4, 0.8 + len * 0.05);
const probe = (id) => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', `public/conversa03/${id}.mp3`]).toString());

let t = 0;
const out = [];
for (const e of events) {
  const ev = {...e};
  const len = (e.text ?? '').length;
  const dur = e.audio ? probe(e.audio) : 0;
  if (e.audio) ev.audioDur = +dur.toFixed(3);
  if (e.kind === 'hook') {
    // abertura in medias res: a primeira mensagem chega enquanto a frase-gancho ainda termina
    ev.start = 0;
    t = dur - 0.35;
  } else if (e.kind === 'msg') {
    if (e.from === 'ju') {
      // ela digita enquanto fala; a mensagem sai quando a frase acaba
      ev.typingStart = t;
      ev.typingDur = Math.max(0.6, dur - 0.15);
      ev.start = t + ev.typingDur;
      ev.audioStart = t;
      ev.hold = 0.45;
    } else {
      ev.typingDur = e.typingDur ?? (e.photo ? 0.7 : 0.85);
      if (out.at(-1)?.kind === 'hook') ev.typingDur = 0; // já vinha digitando durante o gancho
      ev.typingStart = t;
      ev.start = t + ev.typingDur;
      ev.audioStart = ev.start;
      ev.hold = e.audio ? dur + 0.3 : read(len) + (e.photo ? 1.3 : 0);
    }
    t = ev.start + ev.hold;
  } else if (e.kind === 'deleted') {
    ev.typingStart = t;
    ev.typingDur = 0.6;
    ev.start = t + 0.6;
    ev.deleteAt = ev.start + 0.75; // a mensagem some e vira "apagada"
    t = ev.deleteAt + 0.5;
  } else if (e.kind === 'think') {
    ev.start = t;
    t += dur + 0.2;
  } else if (e.kind === 'black') {
    ev.start = t; // 1 s de preto e silêncio; o próximo evento entra com pancada e clarão
    t += 1.0;
  } else if (e.kind === 'switch') {
    ev.start = t;
    t += 0.3;
  } else if (e.kind === 'notify') {
    ev.start = t;
    t += e.stick ? 1.5 : 1.1;
  } else if (e.kind === 'door') {
    ev.start = t; // três batidas, depois a voz atrás da porta
    ev.audioStart = t + 1.25;
    t = ev.audioStart + dur + 0.3;
  } else if (e.kind === 'end') {
    ev.start = t;
    ev.audioStart = t + 0.4;
    // "A:", "B:" e "Comenta" dentro de dilema.mp3 (achados com silencedetect)
    ev.aT = ev.audioStart;
    ev.bT = ev.audioStart + 2.67;
    ev.cT = ev.audioStart + 5.6;
    t = ev.audioStart + dur + 1.6;
  }
  out.push(ev);
}
const timeline = {fps: FPS, durationInFrames: Math.ceil(t * FPS), events: out};
fs.writeFileSync('src/conversa03/timeline.json', JSON.stringify(timeline, null, 1));
console.log(out.map((e) => `${e.kind.padEnd(7)} ${e.start.toFixed(2).padStart(6)} ${e.text ?? ''}`).join('\n'), '\nduração', t.toFixed(2), 's');
