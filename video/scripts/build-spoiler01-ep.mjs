// Spoiler do Brasil — EP01 completo (16:9, ~13 min).
// Junta as narrações da ElevenLabs (public/spoiler01/raw/take_*.mp3), corta cada trecho S01–S51 pela frase de
// abertura, põe as pausas do roteiro e as vinhetas entre blocos, gera os efeitos sonoros e escreve
// src/spoiler01/ep/timeline.json (cenas, vinhetas e palavras já no tempo final).
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';

const FPS = 30;
const RAW = 'public/spoiler01/raw';
const OUT = 'public/spoiler01';
const TMP = fs.mkdtempSync('/tmp/spoiler01ep-');
const sh = (args) => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args]);
const dur = (f) => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString();
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');

const TAKES = ['s01', 'bloco1', 's05', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7'];
const take = Object.fromEntries(
  TAKES.map((k) => {
    const file = `${RAW}/take_${k}.mp3`;
    const words = JSON.parse(fs.readFileSync(`${RAW}/words_${k}.json`, 'utf8')).words.map((w) => ({text: w.text, start: w.start, end: w.end}));
    return [k, {file, words, len: dur(file)}];
  }),
);

// [cena, take, frase de abertura, pausa depois (s), vinheta depois]
// Pausas: as do roteiro (S03, S09, S15, S21, S24–S26, S28, S29, S32, S33, S38, S43, S47, S50, S51) + respiros curtos.
const SEGS = [
  ['S01', 's01', 'O fim da', 0.5],
  ['S02', 'bloco1', 'Cinquenta e seis', 0.6],
  ['S03', 'bloco1', 'Porque esse', 1.3],
  ['S04a', 'bloco1', 'No Brasil, a', 0.6],
  ['S04b', 'bloco1', 'No Reino Unido, um', 1.9, {n: 2, title: 'BRASIL AGORA'}],
  ['S05', 's05', 'Vamos começar', 0.4],
  ['S06', 'b2', 'E o que ela', 0.4],
  ['S07', 'b2', 'Agora presta', 0.4],
  ['S08', 'b2', 'E o que passa', 0.3],
  ['S09', 'b2', 'Passo três', 1.0],
  ['S10', 'b2', 'E teve um', 0.4],
  ['S11', 'b2', 'E quem sente', 0.4],
  ['S12', 'b2', 'Antes de seguir', 0.5],
  ['S13', 'b2', 'Segundo o Dieese', 0.4],
  ['S14', 'b2', 'Do outro lado', 0.4],
  ['S15', 'b2', 'Essa pergunta não', 1.9, {n: 3, title: 'O TESTE NO REINO UNIDO'}],
  ['S16', 'b3', 'Reino Unido, dois', 0.4],
  ['S17', 'b3', 'Quem organizou', 0.4],
  ['S18', 'b3', 'Funcionou assim', 0.4],
  ['S19', 'b3', 'E tem um detalhe', 0.4],
  ['S20', 'b3', 'O que todas', 0.3],
  ['S21', 'b3', 'Cem por cento do', 1.5],
  ['S22', 'b3', 'Repara que eu', 0.4],
  ['S23', 'b3', 'Na prática', 0.4],
  ['S24', 'b3', 'No fundo', 1.0],
  ['S25', 'b4', 'Mas antes do', 1.0],
  ['S26', 'b4', 'Fim do teste', 1.0],
  ['S27', 'b4', 'Esse é o número', 0.4],
  ['S28', 'b4', 'Então os pesquisadores', 2.0],
  ['S29', 'b4', 'Um ano depois, oitenta', 2.0],
  ['S30', 'b4', 'Repara no sujeito', 0.3],
  ['S31', 'b4', 'E cinquenta e um', 0.4],
  ['S32', 'b4', 'Pelo número', 1.0],
  ['S33', 'b5', 'A diferença é', 2.5],
  ['S34', 'b5', 'Ninguém obrigou', 0.4],
  ['S35', 'b5', 'Segundo ponto', 0.4],
  ['S36', 'b5', 'Terceiro ponto', 0.4],
  ['S37', 'b5', 'Junta tudo', 0.4],
  ['S38', 'b5', 'E no Brasil', 2.0, {n: 6, title: 'BRASIL x REINO UNIDO'}],
  ['S39', 'b6', 'Agora coloca', 0.3],
  ['S40', 'b6', 'Entrada', 0.3],
  ['S41', 'b6', 'Formato', 0.3],
  ['S42', 'b6', 'Redução de', 0.4],
  ['S43', 'b6', 'Salário: lá', 1.0],
  ['S44', 'b6', 'Então, o que o teste', 0.4],
  ['S45', 'b6', 'Terceiro: o tamanho', 0.4],
  ['S46', 'b6', 'E o que o teste', 0.4],
  ['S47', 'b6', 'Então, o que vale', 1.6, {n: 7, title: 'O SPOILER EM 30 SEGUNDOS'}],
  ['S48', 'b7', 'Resumindo', 0.5],
  ['S49', 'b7', 'E agora eu', 0.5],
  ['S50', 'b7', 'O Brasil vai', 1.5],
  ['S51', 'b7', 'No próximo', 6.0], // tela final do YouTube
];

const findIn = (words, phrase, fromIdx = 0) => {
  const p = phrase.split(/\s+/).map(norm);
  for (let i = fromIdx; i < words.length; i++) if (p.every((x, k) => words[i + k] && norm(words[i + k].text).startsWith(x))) return i;
  throw new Error(`Não achei "${phrase}"`);
};

// Pontos de corte: no meio do silêncio antes da primeira palavra de cada trecho.
const cursor = {};
const segs = SEGS.map(([id, tk, phrase, pause, sting]) => {
  const W = take[tk].words;
  const i = findIn(W, phrase, cursor[tk] ?? 0);
  cursor[tk] = i + 1;
  return {id, tk, i, pause, sting};
});
// O início das palavras do Scribe chega 0,1–0,2 s atrasado: cortar no meio do intervalo caía dentro da
// primeira sílaba (fala "travada"). Agora o corte vai para o centro do trecho mais silencioso de verdade,
// medido no áudio (RMS em janelas de 10 ms) entre o fim da palavra anterior e o início da primeira.
const ENV = {};
const envOf = (tk) => {
  if (!ENV[tk]) {
    const pcm = execFileSync('ffmpeg', ['-v', 'error', '-i', take[tk].file, '-ar', '16000', '-ac', '1', '-f', 's16le', '-'], {maxBuffer: 1 << 30});
    const n = 160;
    const m = Math.floor(pcm.length / 2 / n);
    const e = new Float32Array(m);
    for (let j = 0; j < m; j++) {
      let acc = 0;
      for (let q = 0; q < n; q++) {
        const v = pcm.readInt16LE((j * n + q) * 2) / 32768;
        acc += v * v;
      }
      e[j] = 10 * Math.log10(acc / n + 1e-12);
    }
    ENV[tk] = e;
  }
  return ENV[tk];
};
const quietCut = (tk, prevEnd, start) => {
  const e = envOf(tk);
  const lo = Math.max(0, Math.round((prevEnd - 0.2) * 100));
  const hi = Math.min(e.length - 1, Math.round((start + 0.1) * 100));
  let min = Infinity;
  for (let j = lo; j <= hi; j++) min = Math.min(min, e[j]);
  const thr = Math.max(min + 12, -62);
  let best = [lo, lo];
  let run = null;
  for (let j = lo; j <= hi + 1; j++) {
    if (j <= hi && e[j] <= thr) run = run ? [run[0], j] : [j, j];
    else if (run) {
      if (run[1] - run[0] > best[1] - best[0]) best = run;
      run = null;
    }
  }
  return ((best[0] + best[1]) / 2) * 0.01 + 0.005;
};
segs.forEach((s) => {
  const W = take[s.tk].words;
  s.from = s.i === 0 ? 0 : quietCut(s.tk, W[s.i - 1].end, W[s.i].start);
});
segs.forEach((s, k) => {
  const W = take[s.tk].words;
  const next = segs[k + 1];
  if (next && next.tk === s.tk) s.to = next.from;
  else s.to = Math.min(take[s.tk].len, W[W.length - 1].end + 0.25);
});

if (process.env.DUMP_CUTS) {
  fs.writeFileSync(process.env.DUMP_CUTS, JSON.stringify(segs.map((s) => {
    const W = take[s.tk].words;
    return {id: s.id, tk: s.tk, from: s.from, to: s.to, prevEnd: s.i ? W[s.i - 1].end : 0, start: W[s.i].start, first: W[s.i].text};
  }), null, 1));
}
let t = 0;
const parts = [];
const scenes = [];
const stings = [];
const words = [];
segs.forEach((s, i) => {
  const part = `${TMP}/p${i}.wav`;
  sh(['-ss', s.from.toFixed(3), '-to', s.to.toFixed(3), '-i', take[s.tk].file, '-ar', '44100', '-ac', '1', '-af', `afade=t=in:d=0.012,afade=t=out:st=${Math.max(0, s.to - s.from - 0.015).toFixed(3)}:d=0.015`, part]);
  const len = dur(part);
  for (const w of take[s.tk].words) {
    if (w.start >= s.from && w.start < s.to) words.push({text: w.text, raw: w.text, start: +(t + w.start - s.from).toFixed(3), end: +(t + w.end - s.from).toFixed(3)});
  }
  scenes.push({id: s.id, start: +t.toFixed(3), end: +(t + len).toFixed(3), pauseEnd: +(t + len + s.pause).toFixed(3)});
  if (s.sting) stings.push({...s.sting, from: +(t + len + 0.15).toFixed(3), to: +(t + len + s.pause - 0.1).toFixed(3)});
  parts.push(part);
  const sil = `${TMP}/s${i}.wav`;
  sh(['-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', `${s.pause}`, sil]);
  parts.push(sil);
  t += len + s.pause;
});
fs.writeFileSync(`${TMP}/list.txt`, parts.map((p) => `file '${p}'`).join('\n'));
sh(['-f', 'concat', '-safe', '0', '-i', `${TMP}/list.txt`, '-c:a', 'libmp3lame', '-b:a', '192k', `${OUT}/ep_narracao.mp3`]);

// Legenda com números e siglas (a voz fala por extenso). A ordem importa: sequências mais longas primeiro.
const NUM = [
  ['oitenta e nove por cento', '89%'], ['cinquenta e um por cento', '51%'], ['noventa e dois por cento', '92%'],
  ['cem por cento', '100%'], ['oitenta por cento', '80%'], ['cem oitenta cem', '100-80-100'],
  ['catorze virgula oito milhoes', '14,8 milhões'], ['catorze virgula nove milhoes', '14,9 milhões'],
  ['dois mil e novecentos', '2.900'], ['vinte e um mil reais', 'R$ 21 mil'],
  ['dois mil e vinte e seis', '2026'], ['dois mil e vinte e sete', '2027'], ['dois mil e vinte e dois', '2022'], ['dois mil e vinte e quatro', '2024'],
  ['cento e quarenta e um', '141'], ['cinquenta e seis', '56'], ['sessenta e uma', '61'], ['seis por um', '6x1'],
  ['quarenta e quatro', '44'], ['quarenta e duas', '42'], ['quarenta e dois', '42'], ['quarenta', '40'],
  ['dezesseis', '16'], ['dezoito', '18'], ['doze', '12'], ['quinze', '15'], ['setimo', '7º'],
  ['four day week global', '4 Day Week Global'], ['four day week', '4 Day Week'], ['stf', 'STF'], ['esocial', 'eSocial'], ['dieese', 'DIEESE'], ['rais', 'RAIS'],
];
for (let i = 0; i < words.length; i++) {
  for (const [seq, rep] of NUM) {
    const p = seq.split(' ');
    if (p.every((x, k) => words[i + k] && norm(words[i + k].text) === x)) {
      const last = words[i + p.length - 1];
      const tail = last.text.match(/[.,?!:]+$/)?.[0] ?? '';
      words.splice(i, p.length, {text: rep + tail, raw: words.slice(i, i + p.length).map((w) => w.raw).join(' '), start: words[i].start, end: last.end});
      break;
    }
  }
}

// ── Efeitos sonoros (ffmpeg, sem trilha). Volumes finos ficam na composição.
const FX = `${OUT}/sfx`;
fs.mkdirSync(FX, {recursive: true});
const gen = (name, src, af, d) => sh(['-f', 'lavfi', '-i', src, ...(af ? ['-af', af] : []), ...(d ? ['-t', `${d}`] : []), '-ar', '44100', '-ac', '1', `${FX}/${name}.wav`]);
// impacto grave da tarja
gen('impacto', "aevalsrc='0.9*sin(2*PI*(38+70*exp(-12*t))*t)*exp(-5*t)+0.35*(random(0)-0.5)*exp(-28*t)':s=44100:d=1.2", 'lowpass=f=900,volume=1.6');
// whoosh (troca de bloco / cortina). t=h: largura em Hz (sem isso o ffmpeg lê w como Q e o som some)
gen('whoosh', 'anoisesrc=d=0.7:c=pink:a=0.6:seed=7', "bandpass=f=1800:t=h:w=1600,volume='2.4*if(lt(t,0.45),t/0.45,(0.7-t)/0.25)':eval=frame,afade=t=out:st=0.55:d=0.15");
// whoosh curto e suave (entrada de cartão)
gen('swish', 'anoisesrc=d=0.35:c=pink:a=0.5:seed=7', "highpass=f=900,lowpass=f=5000,volume='1.8*if(lt(t,0.2),t/0.2,(0.35-t)/0.15)':eval=frame,afade=t=out:st=0.28:d=0.07");
// toque seco de interface (item entrando na lista)
gen('tick', "aevalsrc='0.6*sin(2*PI*1320*t)*exp(-60*t)+0.25*sin(2*PI*2640*t)*exp(-90*t)':s=44100:d=0.12", 'afade=t=in:d=0.002');
// carimbo (thud abafado + estalo de papel)
gen('carimbo', "aevalsrc='0.9*sin(2*PI*(70+90*exp(-30*t))*t)*exp(-14*t)+0.5*(random(0)-0.5)*exp(-45*t)':s=44100:d=0.4", 'lowpass=f=2200,volume=1.4');
// risco de caneta (riscar 15/12, 44h)
gen('risco', 'anoisesrc=d=0.32:c=white:a=0.5:seed=7', "bandpass=f=3200:t=h:w=2400,tremolo=f=38:d=0.7,afade=t=in:d=0.02,afade=t=out:st=0.22:d=0.1");
// alerta: dois pulsos graves (S25, S32)
gen('alerta', "aevalsrc='0.55*sin(2*PI*220*t)*(lt(mod(t,0.42),0.2))*exp(-1.6*t)+0.3*sin(2*PI*330*t)*(lt(mod(t,0.42),0.2))*exp(-1.6*t)':s=44100:d=0.95", 'lowpass=f=1400,afade=t=out:st=0.8:d=0.15');
// tensão subindo antes do rasgo (S28)
gen('tensao', 'anoisesrc=d=3.0:c=brown:a=0.7:seed=7', "lowpass=f=600,volume='0.05+0.95*pow(t/3,2)':eval=frame,afade=t=in:d=0.5,afade=t=out:st=2.85:d=0.15");
// rasgo de papel (tarja arrancada): rajadas de ruído com textura de fibra
gen('rasgo', "aevalsrc='(random(0)-0.5)*(0.6+0.4*sin(2*PI*55*t)*sin(2*PI*13*t))*if(lt(t,0.08),t/0.08,exp(-2.2*(t-0.08)))':s=44100:d=1.1", 'highpass=f=700,lowpass=f=7000,acrusher=bits=10:mix=0.25,volume=1.3');
// pulso de contador (números subindo)
gen('pulso', "aevalsrc='0.5*sin(2*PI*880*t)*exp(-40*t)':s=44100:d=0.08");

const end = +t.toFixed(3);
fs.mkdirSync('src/spoiler01/ep', {recursive: true});
fs.writeFileSync('src/spoiler01/ep/timeline.json', JSON.stringify({fps: FPS, durationInFrames: Math.ceil(end * FPS), end, scenes, stings, words}, null, 1));
fs.rmSync(TMP, {recursive: true});
const mmss = (x) => `${Math.floor(x / 60)}:${(x % 60).toFixed(1).padStart(4, '0')}`;
for (const s of scenes) console.log(s.id.padEnd(5), mmss(s.start).padStart(7), mmss(s.end).padStart(7));
console.log('vinhetas', stings.map((s) => `${s.title} ${mmss(s.from)}`).join(' | '));
console.log('duração', mmss(end));
