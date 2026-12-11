// Spoiler do Brasil — EP03 completo (Big Techs: PL 4.675/2025 x DMA). Junta as tomadas S01–S10 numa narração só,
// com pausas entre os trechos e silêncios extras em pontos de virada (tarja, "Agora o final europeu", veredito).
// Escreve src/spoiler03/ep/timeline.json (cenas + palavras com texto da legenda e fala) e public/spoiler03/ep_narracao.mp3.
// Palavras: alinhamento local (scripts/align-local.py) ou da ElevenLabs, com números por extenso; a legenda volta
// aos dígitos e às moedas pelas regras de CAPTION. Tomadas *_v2 = trechos regravados (scripts/splice-spoiler03-v2.py).
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';

const FPS = 60;
const OUT = 'public/spoiler03';
const RAW = `${OUT}/raw`;
const v2 = (t) => (fs.existsSync(`${RAW}/take_${t}_v2.mp3`) ? `${t}_v2` : t);
// [cena, tomada, texto (legenda, com dígitos), silêncio antes (s)]
const TAKES = [
  ['S01', v2('s01v2'), 0],
  ['S02', v2('s02'), 1.0],
  ['S03', v2('s03'), 1.0],
  ['S04', v2('s04'), 1.0],
  ['S05', v2('s05a'), 1.5],
  ['S05B', v2('s05b'), 0.45],
  ['S06', v2('s06'), 1.0],
  ['S07', v2('s07'), 1.3],
  ['S08', v2('s08'), 1.0],
  ['S09', v2('s09'), 0.9],
  ['S10', v2('s10'), 1.2],
];
// silêncio extra depois de uma frase: [cena, frase (palavras faladas), segundos]
const INSERTS = [
  ['S01', 'como ficou.', 1.1], // a tarja SPOILER bate e fica parada
  ['S07', 'A lei mordeu.', 0.5],
];
const BEFORE = [
  ['S05', 'Olha o outro lado.', 0.6], // virada para as pesquisas negativas
  ['S07', 'É uma lei que mudou a porta.', 0.4],
];
const TAIL = 0.9;

const falaFile = (take) => {
  const t = take.replace(/_v2$/, '');
  if (take.endsWith('_v2')) return `${RAW}/fala_${take}.txt`;
  if (t === 's01v2') return null;
  return `${RAW}/fala_${t}.txt`;
};
const norm = (x) => x.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
const ext = (file) => execFileSync('python3', ['scripts/extenso.py', file]).toString();

// Regras da legenda: sequência de tokens da fala (com dígitos) → texto na tela. `$1`… = grupos.
const CAPTION = [
  [/^PL quatro mil seiscentos e setenta e cinco de dois mil e vinte e cinco([.,]?)$/, 'PL 4.675/2025$1'],
  [/^Regulamento da União Europeia 2022 barra 1925([.,]?)$/, 'Regulamento (UE) 2022/1925$1'],
  [/^7 bilhões e meio de euros$/, '€7,5 bilhões'],
  [/^([\d.,]+) (bilhões|milhões) de euros([.,]?)$/, '€$1 $2$3'],
  [/^([\d.,]+) (bilhões|milhões) de reais([.,]?)$/, 'R$ $1 $2$3'],
  [/^([\d.,]+) (bilhões|milhões) de dólares([.,]?)$/, 'US$ $1 $2$3'],
  [/^versus$/, '×'],
];
const MAXJOIN = 16;

const takeWords = (take) => JSON.parse(fs.readFileSync(`${RAW}/words_${take}.json`, 'utf8')).words.filter((w) => (w.type ?? 'word') === 'word');

// Palavras da tomada com o texto da legenda: casa token a token (dígitos → n palavras por extenso).
const captionWords = (take) => {
  const W = takeWords(take);
  const ff = falaFile(take);
  if (!ff) throw new Error(`sem texto para ${take}`);
  const fala = fs.readFileSync(ff, 'utf8').split(/\s+/).filter(Boolean);
  const out = [];
  let k = 0;
  for (const tok of fala) {
    const tmp = '/tmp/claude-0/-home-user-Folheano/b11a833c-0d4c-53ac-94bb-20ea0f9fde28/scratchpad/ep03/tok.txt';
    fs.writeFileSync(tmp, tok);
    let sp = /\d/.test(tok) ? ext(tmp).trim().split(/\s+/) : [tok];
    // "PL" foi falado "pê éle"
    if (tok === 'PL' && W[k] && norm(W[k].text) === 'pe') sp = ['pê', 'éle'];
    const a = W[k];
    const b = W[k + sp.length - 1];
    if (!a || !b) throw new Error(`${take}: faltam palavras em "${tok}"`);
    if (norm(a.text) !== norm(sp[0])) throw new Error(`${take}: esperava "${sp[0]}" (${tok}), veio "${a.text}" na palavra ${k}`);
    out.push({text: tok, raw: sp.join(' '), start: a.start, end: b.end});
    k += sp.length;
  }
  if (k !== W.length) throw new Error(`${take}: sobraram ${W.length - k} palavras`);
  // junta sequências pelas regras da legenda
  const res = [];
  for (let i = 0; i < out.length; i++) {
    let done = false;
    for (let L = Math.min(MAXJOIN, out.length - i); L >= 1 && !done; L--) {
      const s = out.slice(i, i + L).map((w) => w.text).join(' ');
      for (const [re, rep] of CAPTION) {
        if (re.test(s)) {
          const g = out.slice(i, i + L);
          res.push({text: s.replace(re, rep), raw: g.map((w) => w.raw).join(' '), start: g[0].start, end: g[L - 1].end});
          i += L - 1;
          done = true;
          break;
        }
      }
    }
    if (!done) res.push(out[i]);
  }
  return res;
};

const findPhrase = (ws, phrase) => {
  const p = phrase.split(/\s+/).map(norm);
  const toks = ws.flatMap((w, wi) => w.raw.split(/\s+/).map((r) => ({n: norm(r), wi})));
  for (let i = 0; i + p.length <= toks.length; i++) if (p.every((x, k) => toks[i + k].n === x)) return {first: toks[i].wi, last: toks[i + p.length - 1].wi};
  throw new Error(`não achei "${phrase}"`);
};

const words = [];
const scenes = [];
const parts = [];
const inputs = [];
let t = 0.25;
parts.push(`aevalsrc=0:d=0.250:s=44100[lead]`);
inputs.push('[lead]');
let ix = 0;
for (const [id, take, pause] of TAKES) {
  const cw = captionWords(take);
  // pontos de corte dentro da tomada (silêncio extra)
  const cuts = [];
  for (const [sid, ph, sec] of INSERTS) if (sid === id && sec > 0) {
    const {last} = findPhrase(cw, ph);
    if (last + 1 < cw.length) cuts.push({at: (cw[last].end + cw[last + 1].start) / 2, sec});
  }
  for (const [sid, ph, sec] of BEFORE) if (sid === id && sec > 0) {
    const {first} = findPhrase(cw, ph);
    if (first > 0) cuts.push({at: (cw[first - 1].end + cw[first].start) / 2, sec});
  }
  cuts.sort((a, b) => a.at - b.at);
  if (scenes.length) {
    parts.push(`aevalsrc=0:d=${pause.toFixed(3)}:s=44100[p${ix}]`);
    inputs.push(`[p${ix}]`);
    t += pause;
  }
  const a0 = Math.max(0, cw[0].start - 0.05);
  const a1 = cw[cw.length - 1].end + 0.15;
  const bounds = [a0, ...cuts.map((c) => c.at), a1];
  const extra = [0, ...cuts.map((c) => c.sec)];
  let shiftAcc = 0;
  const startT = t;
  for (let s = 0; s < bounds.length - 1; s++) {
    if (extra[s] > 0) {
      parts.push(`aevalsrc=0:d=${extra[s].toFixed(3)}:s=44100[x${ix}_${s}]`);
      inputs.push(`[x${ix}_${s}]`);
      shiftAcc += extra[s];
    }
    parts.push(`[${TAKES.findIndex((x) => x[0] === id)}:a]atrim=${bounds[s].toFixed(3)}:${bounds[s + 1].toFixed(3)},asetpts=PTS-STARTPTS,aresample=44100,aformat=channel_layouts=mono[s${ix}_${s}]`);
    inputs.push(`[s${ix}_${s}]`);
    for (const w of cw) if (w.start >= bounds[s] - 1e-6 && w.start < bounds[s + 1]) words.push({...w, start: +(startT + shiftAcc + w.start - a0).toFixed(3), end: +(startT + shiftAcc + w.end - a0).toFixed(3)});
  }
  t = startT + shiftAcc + (a1 - a0);
  const sw = words.filter((w) => w.start >= startT - 0.01);
  scenes.push({id, start: +(sw[0].start - 0.2).toFixed(3), end: +sw[sw.length - 1].end.toFixed(3)});
  ix++;
}
// Sub-cenas do S01 com os nomes da prévia (A01…A11), para reaproveitar as cenas de src/spoiler03/Previa.tsx.
const ALIAS = [
  ['A01', 'A regulação'],
  ['A02', 'Olha só'],
  ['A03', 'O texto cria'],
  ['A04', 'Pensa comigo'],
  ['A05', 'O projeto ainda'],
  ['A06', 'Porque a Europa'],
  ['A07', 'E o final europeu'],
  ['A08', 'Repara no desenho'],
  ['A09', 'O Brasil ainda'],
  ['A10', 'O projeto fala'],
  ['A11', 'Então segura'],
];
const s01 = words.filter((w) => w.start <= scenes[0].end + 0.01);
const aliasStart = ALIAS.map(([, ph]) => s01[findPhrase(s01, ph).first]);
const alias = ALIAS.map(([id], i) => {
  const st = aliasStart[i].start;
  const nx = aliasStart[i + 1];
  const last = s01.filter((w) => w.start < (nx ? nx.start - 0.01 : 1e9)).pop();
  return {id, start: +(st - 0.2).toFixed(3), end: last.end, alias: true};
});
alias.forEach((s, n) => (s.pauseEnd = alias[n + 1]?.start ?? scenes[1].start));
scenes.forEach((s, n) => (s.pauseEnd = scenes[n + 1]?.start ?? +(s.end + TAIL).toFixed(3)));
const end = +(t + TAIL).toFixed(3);

const fc = `${parts.join(';')};${inputs.join('')}concat=n=${inputs.length}:v=0:a=1[out]`;
const args = ['-v', 'error', '-y'];
for (const [, take] of TAKES) args.push('-i', `${RAW}/take_${take}.mp3`);
args.push('-filter_complex', fc, '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '192k', `${OUT}/ep_narracao.mp3`);
execFileSync('ffmpeg', args);

fs.mkdirSync('src/spoiler03/ep', {recursive: true});
fs.writeFileSync('src/spoiler03/ep/timeline.json', JSON.stringify({fps: FPS, durationInFrames: Math.ceil(end * FPS), end, scenes: [...scenes, ...alias], stings: [], words}, null, 1));
const mmss = (x) => `${Math.floor(x / 60)}:${(x % 60).toFixed(2).padStart(5, '0')}`;
for (const s of [...scenes, ...alias]) console.log(s.id, mmss(s.start), mmss(s.end));
console.log('duração', mmss(end), '·', words.length, 'palavras');
