// Spoiler do Brasil — EP05 (CIDE-Digital: quem paga a conta?), prévia do 1º minuto (T01–T03 do roteiro v5).
// Narração da pasta do Drive "episodio-05/narracao-v5 (pedaços de 40 s)": take_parte01_00..04.mp3 juntados em
// raw/take_parte01.wav; tempos das palavras em raw/words_parte01.json (scripts/align-local.py, números por extenso).
// Escreve src/spoiler05/timeline.json (cenas, palavras com texto da legenda e fala) e public/spoiler05/previa_narracao.mp3.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';

const FPS = 60;
const OUT = 'public/spoiler05';
const RAW = `${OUT}/raw`;

// {legenda|fala}: o que aparece na legenda e o que a voz diz. O número é o silêncio mínimo antes da cena (s):
// só abre silêncio onde a pausa da voz for menor (a tarja depois de "como termina"); nos outros mantém a voz.
const SCENES = [
  ['E01', 0, 'Seu celular vibra em cima da mesa. É o Mercado Livre. No WhatsApp.'],
  ['E02', 0, 'Você abre achando que é cupom. Não é. É um aviso contra um imposto.'],
  ['E03', 0, '"Quem vende vai ganhar menos. Quem compra vai pagar mais."'],
  ['E04', 0, 'O imposto se chama {CIDE-Digital.|Cide-Digital.}'],
  ['E05', 0, 'Só que ele não é cobrado de você. Nem da lojinha que te vendeu a capinha. É cobrado das gigantes da internet.'],
  ['E06', 0, 'Então por que uma gigante mandaria esse recado pra você?'],
  ['E07', 0, 'Fui atrás. O Brasil acabou de aprovar esse imposto.'],
  ['E08', 0, 'A França e o Reino Unido fizeram a mesma coisa anos atrás. E lá alguém já foi conferir quem pagou.'],
  ['E09', 0, 'O imposto é das gigantes {—|—} mas quem paga a conta no final?'],
  ['E10', 0, 'Eu sei como termina.'],
  ['E11', 0.95, '{CIDE|Cide} quer dizer Contribuição de Intervenção no Domínio Econômico. É um tributo que o governo federal pode criar por lei.'],
  ['E12', 0, 'Essa veio no Projeto de Lei {6.155,|seis mil cento e cinquenta e cinco,} de {2026,|dois mil e vinte e seis,} o do ajuste fiscal.'],
  ['E13', 0, 'O projeto mexe em outras coisas, tipo o imposto dos bancos. Aqui fica só a parte digital.'],
];
const TAIL = 1.1;

const tokens = (txt) => {
  const out = [];
  const re = /\{([^|}]+)\|([^}]+)\}|(\S+)/g;
  let m;
  while ((m = re.exec(txt))) out.push(m[3] ? {text: m[3], raw: m[3]} : {text: m[1], raw: m[2]});
  return out;
};
const norm = (x) => x.toLowerCase().normalize('NFD').replace(/[^a-z0-9—]/g, '');

// take_parte01.mp3 = a parte 01 inteira, enviada pelo dono do canal (mesma tomada dos pedaços, sem emendas).
// Sem ela, junta os pedaços de 40 s num .wav.
const FULL = `${RAW}/take_parte01.mp3`;
const takeFile = fs.existsSync(FULL) ? FULL : `${RAW}/take_parte01.wav`;
if (!fs.existsSync(takeFile)) {
  const parts = [0, 1, 2, 3, 4].map((i) => `${RAW}/take_parte01_0${i}.mp3`);
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...parts.flatMap((f) => ['-i', f]), '-filter_complex', `concat=n=${parts.length}:v=0:a=1`, '-ar', '44100', takeFile]);
}
const W = JSON.parse(fs.readFileSync(`${RAW}/words_parte01.json`, 'utf8')).words.filter((w) => w.type === 'word');
let k = 0;
const raw = [];
for (const [id, pause, txt] of SCENES) {
  const first = k;
  const ws = [];
  for (const w of tokens(txt)) {
    const n = w.raw.split(/\s+/).length;
    const a = W[k];
    const b = W[k + n - 1];
    if (!a || !b) throw new Error(`faltam palavras na narração em ${id}`);
    if (norm(a.text) !== norm(w.raw.split(/\s+/)[0])) throw new Error(`${id}: esperava "${w.raw}", veio "${a.text}"`);
    ws.push({text: w.text, raw: w.raw, start: a.start, end: b.end});
    k += n;
  }
  raw.push({id, pause, ws, first: W[first].start, last: W[k - 1].end});
}

const words = [];
const scenes = [];
const pieces = [];
let shift = 0.25 - Math.max(0, raw[0].first - 0.05);
let from = Math.max(0, raw[0].first - 0.05);
raw.forEach((r, i) => {
  const next = raw[i + 1];
  const gap = next ? next.first - r.last : 0;
  const mid = next ? r.last + gap / 2 : r.last + 0.4;
  for (const w of r.ws) if (w.text !== '—') words.push({...w, start: +(w.start + shift).toFixed(3), end: +(w.end + shift).toFixed(3)});
  scenes.push({id: r.id, start: +(r.first + shift - 0.2).toFixed(3), end: +(r.last + shift).toFixed(3)});
  const add = next ? Math.max(0, next.pause - gap) : 0;
  pieces.push({from, to: mid, before: i ? 0 : 0.25, after: add});
  shift += add;
  from = mid;
});
const parts = [];
const inputs = [];
pieces.forEach((p, i) => {
  if (p.before) parts.push(`aevalsrc=0:d=${p.before.toFixed(3)}:s=44100[z${i}a]`), inputs.push(`[z${i}a]`);
  parts.push(`[0:a]atrim=${p.from.toFixed(3)}:${p.to.toFixed(3)},asetpts=PTS-STARTPTS,aresample=44100,aformat=channel_layouts=mono[p${i}]`);
  inputs.push(`[p${i}]`);
  if (p.after > 0) parts.push(`aevalsrc=0:d=${p.after.toFixed(3)}:s=44100[z${i}b]`), inputs.push(`[z${i}b]`);
});
const fc = `${parts.join(';')};${inputs.join('')}concat=n=${inputs.length}:v=0:a=1,afade=t=out:st=${(pieces.at(-1).to - pieces[0].from + 0.25 + pieces.reduce((a, p) => a + p.after, 0) - 0.25).toFixed(3)}:d=0.25[out]`;
execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', takeFile, '-filter_complex', fc, '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '192k', `${OUT}/previa_narracao.mp3`]);

scenes.forEach((s, n) => (s.pauseEnd = scenes[n + 1]?.start ?? +(s.end + TAIL).toFixed(3)));
const end = +(scenes[scenes.length - 1].end + TAIL).toFixed(3);
fs.writeFileSync('src/spoiler05/timeline.json', JSON.stringify({fps: FPS, durationInFrames: Math.ceil(end * FPS), end, scenes, stings: [], words}, null, 1));
const mmss = (x) => `${Math.floor(x / 60)}:${(x % 60).toFixed(2).padStart(5, '0')}`;
for (const s of scenes) console.log(s.id, mmss(s.start), mmss(s.end));
console.log('duração', mmss(end));
