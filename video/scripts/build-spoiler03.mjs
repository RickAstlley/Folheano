// Spoiler do Brasil — EP03 (Big Techs: PL 4.675/2025 x DMA), prévia de ~1 min (começo do S01 do roteiro final).
// Escreve src/spoiler03/timeline.json no formato do kit (cenas, palavras com texto da legenda e fala).
// Sem narração gravada (public/spoiler03/raw/take_previa.mp3 + words_previa.json), estima os tempos pelo ritmo
// medido na voz do EP02 (Fernando Will): 6,4 sílabas/s na fala, pausa 0,31 s no ponto, 0,18 s na vírgula.
// Com a narração, usa os tempos das palavras (Scribe ou scripts/align-local.py) e copia o áudio.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';

const FPS = 60;
const OUT = 'public/spoiler03';
const RAW = `${OUT}/raw`;

// Cenas da prévia. {legenda|fala}: o que aparece na legenda e o que a voz diz (números por extenso).
// O número depois do texto é o silêncio antes da cena (s).
const SCENES = [
  ['A01', 0, 'A regulação das Big Techs que o Brasil está propondo já teve um desfecho em outro lugar. E eu vou te mostrar como ficou.'],
  ['A02', 1.1, 'Olha só o que aconteceu aqui. Em {3|três} de dezembro de {2026,|dois mil e vinte e seis,} a Câmara aprovou o {PL|pê éle} {4.675/2025.|quatro mil seiscentos e setenta e cinco de dois mil e vinte e cinco.} Foram {311|trezentos e onze} votos a {160.|cento e sessenta.} O relator foi Aliel Machado.'],
  ['A03', 0.35, 'O texto cria no Cade uma superintendência para fiscalizar mercados digitais. O Cade poderá designar empresas como agentes de relevância sistêmica. E poderá impor obrigações antes do abuso. Modelo preventivo.'],
  ['A04', 0.4, 'Pensa comigo. É como colocar um fiscal na porta do estádio antes da briga, não depois.'],
  ['A05', 0.35, 'O projeto ainda não é lei. Falta o Senado. Falta sanção. Mas o sinal já está na mesa.'],
  ['A06', 0.4, 'Porque a Europa testou esse modelo. Lá, a lei tem nome. Digital Markets Act.'],
  ['A07', 0.35, 'E o final europeu tem multa, tem loja alternativa, tem tela de escolha. Mas também tem pesquisa mostrando usuário perdido.'],
];
const TAIL = 3.2; // fecha com a pergunta "quem manda na porta?" sobre o celular

const tokens = (txt) => {
  const out = [];
  const re = /\{([^|}]+)\|([^}]+)\}|(\S+)/g;
  let m;
  while ((m = re.exec(txt))) out.push(m[3] ? {text: m[3], raw: m[3]} : {text: m[1], raw: m[2]});
  return out;
};
const syl = (s) =>
  s
    .split(/\s+/)
    .reduce((a, w) => a + Math.max(1, (w.toLowerCase().match(/[aeiouáéíóúâêôãõàü]+/g) || []).length), 0);

// take_s01v2 = abertura nova (take_s01_abertura.mp3) + S01 original a partir de "Olha só" (5,60 s).
const V2 = fs.existsSync(`${RAW}/take_s01v2.mp3`);
const takeFile = `${RAW}/take_s01${V2 ? 'v2' : ''}.mp3`;
const wordsFile = `${RAW}/words_s01${V2 ? 'v2' : ''}.json`;
const real = fs.existsSync(takeFile) && fs.existsSync(wordsFile);

let words = [];
const scenes = [];
if (!real) {
  let t = 0.25;
  for (const [id, pause, txt] of SCENES) {
    t += pause;
    const start = t;
    const tk = tokens(txt);
    tk.forEach((w, i) => {
      const d = syl(w.raw) / 6.4 + 0.04;
      words.push({text: w.text, raw: w.raw, start: +t.toFixed(3), end: +(t + d).toFixed(3)});
      t += d;
      if (i < tk.length - 1) t += /[.!?]$/.test(w.raw) ? 0.31 : /[,:;]$/.test(w.raw) ? 0.18 : 0.06;
    });
    scenes.push({id, start: +(start - 0.05).toFixed(3), end: +t.toFixed(3)});
  }
} else {
  // Narração real: palavras do alinhamento (Scribe ou scripts/align-local.py) na ordem do texto; legenda volta
  // aos números. A tomada é o S01 inteiro: usa só o começo. Onde o silêncio entre cenas é menor que a pausa
  // pedida em SCENES (ex.: a tarja depois de "como termina"), abre silêncio no meio do intervalo.
  const W = JSON.parse(fs.readFileSync(wordsFile, 'utf8')).words.filter((w) => w.type === 'word');
  let k = 0;
  const raw = [];
  for (const [id, pause, txt] of SCENES) {
    const tk = tokens(txt);
    const first = k;
    const ws = [];
    for (const w of tk) {
      const n = w.raw.split(/\s+/).length;
      const a = W[k];
      const b = W[k + n - 1];
      if (!a || !b) throw new Error(`faltam palavras na narração em ${id}`);
      const norm = (x) => x.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
      if (norm(a.text) !== norm(w.raw.split(/\s+/)[0])) throw new Error(`${id}: esperava "${w.raw}", veio "${a.text}"`);
      ws.push({text: w.text, raw: w.raw, start: a.start, end: b.end});
      k += n;
    }
    raw.push({id, pause, ws, first: W[first].start, last: W[k - 1].end});
  }
  // cortes: [início, fim] da tomada original e silêncio antes de cada trecho
  const pieces = [];
  let shift = 0.25 - Math.max(0, raw[0].first - 0.05);
  let from = Math.max(0, raw[0].first - 0.05);
  raw.forEach((r, i) => {
    const next = raw[i + 1];
    const gap = next ? next.first - r.last : 0;
    const mid = next ? r.last + gap / 2 : r.last + 0.6;
    for (const w of r.ws) words.push({...w, start: +(w.start + shift).toFixed(3), end: +(w.end + shift).toFixed(3)});
    scenes.push({id: r.id, start: +(r.first + shift - 0.2).toFixed(3), end: +(r.last + shift).toFixed(3)});
    const add = next ? Math.max(0, next.pause - gap) : 0;
    pieces.push({from, to: mid, before: pieces.length ? 0 : 0.25, after: add});
    shift += add;
    from = mid;
  });
  // monta o áudio da prévia com ffmpeg (trechos + silêncios), 44,1 kHz mono
  const parts = [];
  const inputs = [];
  pieces.forEach((p, i) => {
    if (p.before) parts.push(`aevalsrc=0:d=${p.before.toFixed(3)}:s=44100[z${i}a]`), inputs.push(`[z${i}a]`);
    parts.push(`[0:a]atrim=${p.from.toFixed(3)}:${p.to.toFixed(3)},asetpts=PTS-STARTPTS,aresample=44100,aformat=channel_layouts=mono[p${i}]`);
    inputs.push(`[p${i}]`);
    if (p.after > 0) parts.push(`aevalsrc=0:d=${p.after.toFixed(3)}:s=44100[z${i}b]`), inputs.push(`[z${i}b]`);
  });
  const fc = `${parts.join(';')};${inputs.join('')}concat=n=${inputs.length}:v=0:a=1[out]`;
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', takeFile, '-filter_complex', fc, '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '192k', `${OUT}/previa_narracao.mp3`]);
}
scenes.forEach((s, n) => (s.pauseEnd = scenes[n + 1]?.start ?? +(s.end + TAIL).toFixed(3)));
const end = +(scenes[scenes.length - 1].end + TAIL).toFixed(3);

fs.mkdirSync('src/spoiler03', {recursive: true});
fs.writeFileSync('src/spoiler03/timeline.json', JSON.stringify({fps: FPS, durationInFrames: Math.ceil(end * FPS), end, estimated: !real, scenes, stings: [], words}, null, 1));
const mmss = (x) => `${Math.floor(x / 60)}:${(x % 60).toFixed(2).padStart(5, '0')}`;
for (const s of scenes) console.log(s.id, mmss(s.start), mmss(s.end));
console.log(real ? 'narração gravada' : 'tempos ESTIMADOS (sem narração)', '· duração', mmss(end));
