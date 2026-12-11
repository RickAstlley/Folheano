// Spoiler do Brasil — EP02 (bets), episódio completo (S01–S81), 16:9 a 60 fps.
// Junta as tomadas da ElevenLabs (public/spoiler02/raw/take_*.mp3) com as palavras de cada uma (words_*.json:
// Scribe em s01/b1–b5, alinhamento local em b6–b8 — scripts/align-local.py), encurta os silêncios dentro de
// cada tomada (só onde o áudio está abaixo de −60 dB), põe as pausas entre cenas e as vinhetas de bloco,
// gera os efeitos e escreve src/spoiler02/ep/timeline.json + public/spoiler02/ep_narracao.mp3.
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';

const FPS = 60;
const RAW = 'public/spoiler02/raw';
const OUT = 'public/spoiler02';
const TMP = fs.mkdtempSync('/tmp/spoiler02ep-');
const sh = (args) => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args]);
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
const STING_PAUSE = 1.5;

// [cena, tomada, frase de abertura, silêncio antes dela (s), vinheta antes dela]
const SCENES = [
  ['S01', 's01', 'O fim', 0],
  ['S02', 'b1', 'Mas tem uma', 0.3],
  ['S03', 'b1', 'Mas antes do', 0.28],
  ['S04', 'b1', 'Em setembro', 0.26],
  ['S05', 'b1', 'No Reino Unido, fizeram', 0.28],
  ['S06', 'b1', 'Olha o que estava', STING_PAUSE, {n: 2, title: 'O PREÇO'}],
  ['S07', 'b2', 'No país inteiro', 0.3],
  ['S08', 'b2', 'E teve gente', 0.28],
  ['S09', 'b2', 'E não foi só', 0.28],
  ['S10', 'b3', 'Pra entender', STING_PAUSE, {n: 3, title: 'BRASIL AGORA'}],
  ['S11', 'b3', 'Cota fixa é', 0.26],
  ['S12', 'b3', 'Com a lei', 0.26],
  ['S13', 'b3', 'e essa autorização', 0.26],
  ['S14', 'b3', 'Depois, o número', 0.26],
  ['S15', 'b3', 'Agora, o número', 0.28],
  ['S16', 'b3', 'GGR não é', 0.26],
  ['S17', 'b3', 'E quanta gente', 0.26],
  ['S18', 'b3', 'Pro governo', 0.26],
  ['S19', 'b3', 'Ao mesmo tempo', 0.26],
  ['S20', 'b3', 'Teve também', 0.26],
  ['S21', 'b3', 'Resumindo o Brasil', 0.28],
  ['S22', 'b4', '25 de setembro', STING_PAUSE, {n: 4, title: 'A PROIBIÇÃO'}],
  ['S23', 'b4', 'Traduzindo', 0.26],
  ['S24', 'b4', 'Lembra das', 0.26],
  ['S25', 'b4', 'Pensa do lado', 0.28],
  ['S26', 'b4', 'Mas e quem', 0.28],
  ['S27', 'b4', 'A partir do dia', 0.24],
  ['S28', 'b4', 'e a partir de quinze', 0.24],
  ['S29', 'b4', 'E as apostas', 0.26],
  ['S30', 'b4', 'A regra também', 0.26],
  ['S31', 'b4', 'Repara na velocidade', 0.26],
  ['S32', 'b4', 'A reação veio', 0.26],
  ['S33', 'b4', 'Em nove de novembro', 0.26],
  ['S34', 'b4', 'Mas atenção', 0.3],
  ['S35', 'b4', 'E o Congresso tem', 0.24],
  ['S36', 'b4', 'Então, sem rodeio', 0.3],
  ['S37', 'b5', 'Agora vamos', STING_PAUSE, {n: 5, title: 'ANTES, LÁ FORA'}],
  ['S38', 'b5', 'E eles já', 0.26],
  ['S39', 'b5', 'Além disso', 0.24],
  ['S40', 'b5', 'Em abril de 2023', 0.26],
  ['S41', 'b5', 'Uma das perguntas', 0.26],
  ['S42', 'b5', 'No fim, ficou', 0.28],
  ['S43', 'b5', 'Repara, das', 0.26],
  ['S44', 'b5', 'E aqui tem um detalhe', 0.28],
  ['S45', 'b5', 'Ou seja, esse limite', 0.24],
  ['S46', 'b5', 'E vale só', 0.24],
  ['S47', 'b5', 'Teve mais', 0.26],
  ['S48', 'b5', 'Desde 6 de abril', 0.26],
  ['S49', 'b5', 'Então pensa comigo', 0.3],
  ['S50', 'b5', 'Caiu?', 0.3],
  ['S51', 'b6', 'Ano fiscal', STING_PAUSE, {n: 6, title: 'O FINAL'}],
  ['S52', 'b6', 'A receita dos', 0.5],
  ['S53', 'b6', 'E aqui vale', 0.3],
  ['S54', 'b6', 'Agora, segura', 0.28],
  ['S55', 'b6', 'Então os dois fatos', 0.28],
  ['S56', 'b6', 'Como as duas', 0.28],
  ['S57', 'b6', 'Um ano depois', 0.28],
  ['S58', 'b6', 'Só que, no total', 0.26],
  ['S59', 'b6', 'Ou seja: sessões', 0.26],
  ['S60', 'b6', 'E o mercado inteiro', 0.28],
  ['S61', 'b6', 'E o jogo problemático', 0.26],
  ['S62', 'b6', 'Agora, dois cuidados', 0.3],
  ['S63', 'b6', 'Isso importa porque', 0.26],
  ['S64', 'b6', 'Então o que dá', 0.3],
  ['S65', 'b6', 'Quem defende', 0.28],
  ['S66', 'b7', 'Agora, coloca', STING_PAUSE, {n: 7, title: 'BRASIL X REINO UNIDO'}],
  ['S67', 'b7', 'A diferença está', 0.26],
  ['S68', 'b7', 'O Brasil também apertou', 0.26],
  ['S69', 'b7', 'Até que, em setembro', 0.26],
  ['S70', 'b7', 'Na prática', 0.28],
  ['S71', 'b7', 'Outra diferença', 0.28],
  ['S72', 'b7', 'E os dois têm', 0.26],
  ['S73', 'b7', 'Então, o que o Reino', 0.3],
  ['S74', 'b7', 'Isso quer dizer', 0.3],
  ['S75', 'b7', 'E o Brasil ainda', 0.3],
  ['S76', 'b8', 'O Reino Unido limitou', STING_PAUSE, {n: 8, title: 'VEREDITO'}],
  ['S77', 'b8', 'O Brasil escolheu', 0.3],
  ['S78', 'b8', 'E essa proibição', 0.3],
  ['S79', 'b8', 'Então eu te pergunto', STING_PAUSE, {n: 9, title: 'A PERGUNTA'}],
  ['S80', 'b8', 'No próximo episódio', 0.4],
  ['S81', 'b8', 'Lá, essa história', 0.3],
];
// Pausas dramáticas (curtas: a fala tem que ficar contínua). [tomada, frase, silêncio antes]
const HOLD = [
  ['b1', 'Setenta e nove', 0.4],
  ['b1', 'Só que eu', 0.4],
  ['b1', 'E a lei', 0.22],
  ['b4', 'Sem efeito', 0.3],
  ['b4', 'Suspendeu os processos. Não', 0.22],
  ['b5', 'Ficou parecido', 0.3],
  ['b5', 'Subiu? Escolhe', 0.3],
  ['b5', 'Escolhe a sua', 0.3],
  ['b6', 'Mas pista', 0.24],
  ['b6', 'Acontecer junto', 0.3],
  ['b7', 'Você decide', 0.3],
  ['b8', 'Limitar não matou', 0.3],
  ['b8', 'Aqui, ainda não', 0.3],
  ['b8', 'E eu sei como', 0.3],
];
const TAKES = ['s01', 'b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8'];
const TAIL = 3.2; // tela final depois da última palavra

const loadWords = (id) => {
  const W = JSON.parse(fs.readFileSync(`${RAW}/words_${id}.json`, 'utf8'))
    .words.filter((w) => (w.type ?? 'word') === 'word')
    .map((w) => ({text: w.text, start: w.start, end: w.end}));
  return W;
};
const findIn = (W, phrase, from = 0) => {
  const p = phrase.split(/\s+/).map(norm);
  for (let i = from; i < W.length; i++) if (p.every((x, k) => W[i + k] && norm(W[i + k].text).startsWith(x))) return i;
  throw new Error(`Não achei "${phrase}"`);
};

const envOf = (file) => {
  const pcm = execFileSync('ffmpeg', ['-v', 'error', '-i', file, '-ar', '16000', '-ac', '1', '-f', 's16le', '-'], {maxBuffer: 1 << 30});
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
  return e;
};

let k = 0;
const parts = [];
const piece = (file, a, b) => {
  if (b - a < 0.005) return 0;
  const f = `${TMP}/p${k++}.wav`;
  sh(['-ss', a.toFixed(4), '-to', b.toFixed(4), '-i', file, '-ar', '44100', '-ac', '1', '-af', `afade=t=in:d=0.006,afade=t=out:st=${Math.max(0, b - a - 0.006).toFixed(4)}:d=0.006`, f]);
  parts.push(f);
  return b - a;
};
const silence = (d) => {
  if (d < 0.005) return 0;
  const f = `${TMP}/s${k++}.wav`;
  sh(['-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', d.toFixed(4), f]);
  parts.push(f);
  return d;
};

let offset = 0; // tempo de saída no início da tomada atual
const allWords = [];
const sceneOut = []; // {id, wi (índice global da 1ª palavra), sting, pause}
let cutTotal = 0;
let addTotal = 0;

for (const id of TAKES) {
  const FILE = `${RAW}/take_${id}.mp3`;
  const W = loadWords(id);
  const env = envOf(FILE);
  const mine = SCENES.filter((s) => s[1] === id);
  // Cenas desta tomada (sequencial).
  let cur = 0;
  const idx = mine.map(([sid, , phrase, pause, sting]) => {
    const i = findIn(W, phrase, cur);
    cur = i + 1;
    return {id: sid, i, pause, sting};
  });
  const i0 = idx[0].i; // b1 começa em S02 (o S01 antigo fica de fora)
  // Pontuação antes de cada abertura de cena (quebra a legenda e conta como fim de frase).
  for (const s of idx) if (s.i > 0 && !/[.!?:,;]$/.test(W[s.i - 1].text)) W[s.i - 1].text += '.';

  const target = new Map();
  const explicit = new Set();
  // Vinheta dentro da tomada: o alvo vale para o trecho calado, que é menor que o intervalo entre palavras.
  for (const s of idx.slice(1)) target.set(s.i, s.sting ? 1.9 : s.pause), explicit.add(s.i);
  for (const [tk, phrase, s] of HOLD) {
    if (tk !== id) continue;
    const i = findIn(W, phrase, i0);
    target.set(i, s), explicit.add(i);
  }
  for (let i = i0 + 1; i < W.length; i++) {
    if (target.has(i)) continue;
    const p = W[i - 1].text;
    target.set(i, /[.!?]$/.test(p) ? 0.18 : /:$/.test(p) ? 0.14 : /[,;]$/.test(p) ? 0.09 : 0.05);
  }

  const silentRun = (prevEnd, start) => {
    const lo = Math.max(0, Math.round((prevEnd - 0.2) * 100));
    const hi = Math.min(env.length - 1, Math.round((start + 0.05) * 100));
    if (hi <= lo) return null;
    let best = null;
    let run = null;
    for (let j = lo; j <= hi + 1; j++) {
      if (j <= hi && env[j] <= -60) run = run ? [run[0], j] : [j, j];
      else if (run) {
        if (!best || run[1] - run[0] > best[1] - best[0]) best = run;
        run = null;
      }
    }
    return best && {a: best[0] * 0.01, b: (best[1] + 1) * 0.01};
  };

  // Início: fim do silêncio antes da 1ª palavra usada (−30 ms); fim: última voz audível + 80 ms.
  let a0;
  {
    const r = i0 > 0 ? silentRun(W[i0 - 1].end, W[i0].start) : null;
    if (r) a0 = Math.max(0, r.b - 0.03);
    else {
      let j = 0;
      while (j < env.length && env[j] < -50) j++;
      a0 = Math.max(0, j * 0.01 - 0.05);
    }
  }
  let b0;
  {
    let j = env.length - 1;
    while (j > 0 && env[j] < -50) j--;
    b0 = Math.min(env.length * 0.01, Math.max(W[W.length - 1].end, j * 0.01) + 0.08);
  }

  const ops = [];
  for (let i = i0 + 1; i < W.length; i++) {
    const r = silentRun(W[i - 1].end, W[i].start);
    const tgt = target.get(i);
    if (!r) continue;
    const L = r.b - r.a;
    const mid = (r.a + r.b) / 2;
    if (L > tgt + 0.03) ops.push({at: mid - (L - tgt) / 2, rm: L - tgt});
    else if (explicit.has(i) && tgt - L > 0.05) ops.push({at: mid, add: tgt - L});
  }
  ops.sort((x, y) => x.at - y.at);

  // Pausa antes da tomada (cena de abertura): silêncio menos as margens já cortadas.
  // Na junção de tomadas o intervalo entre a última palavra e a próxima fica exato (vinheta: 1,8 s).
  if (allWords.length) {
    const lw = allWords[allWords.length - 1];
    if (!/[.!?:,;]$/.test(lw.text)) (lw.text += '.'), (lw.raw += '.');
    const prevEnd = allWords[allWords.length - 1].end;
    const want = idx[0].sting ? 1.8 : idx[0].pause + 0.12;
    offset += silence(Math.max(0.05, want - (offset - prevEnd) - (W[i0].start - a0)));
  }

  let s = a0;
  let len = 0;
  for (const o of ops) {
    len += piece(FILE, s, o.at);
    if (o.rm) s = o.at + o.rm;
    else {
      len += silence(o.add);
      s = o.at;
    }
  }
  len += piece(FILE, s, b0);
  const map = (x) => {
    let d = 0;
    for (const o of ops) {
      if (o.at >= x) break;
      if (o.rm) d -= Math.min(o.rm, x - o.at);
      else d += o.add;
    }
    return +(offset + x - a0 + d).toFixed(3);
  };
  const base = allWords.length;
  for (let i = i0; i < W.length; i++) allWords.push({text: W[i].text, raw: W[i].text, start: map(W[i].start), end: map(W[i].end), take: id});
  for (const sc of idx) sceneOut.push({id: sc.id, wi: base + sc.i - i0, sting: sc.sting, pause: sc.pause});
  cutTotal += ops.filter((o) => o.rm).reduce((x, o) => x + o.rm, 0);
  addTotal += ops.filter((o) => o.add).reduce((x, o) => x + o.add, 0);
  offset += len;
}
offset += silence(TAIL);
fs.writeFileSync(`${TMP}/list.txt`, parts.map((p) => `file '${p}'`).join('\n'));
sh(['-f', 'concat', '-safe', '0', '-i', `${TMP}/list.txt`, '-c:a', 'libmp3lame', '-b:a', '192k', `${OUT}/ep_narracao.mp3`]);

const words = allWords;
const scenes = sceneOut.map((s, n) => {
  const next = sceneOut[n + 1];
  const lastWord = next ? next.wi - 1 : words.length - 1;
  return {id: s.id, start: s.wi === 0 ? 0 : +(words[s.wi].start - 0.2).toFixed(3), end: words[lastWord].end};
});
scenes.forEach((s, n) => n && (s.start = +Math.max(s.start, scenes[n - 1].end + 0.03).toFixed(3)));
const end = +offset.toFixed(3);
scenes.forEach((s, n) => (s.pauseEnd = scenes[n + 1]?.start ?? end));
const stings = sceneOut
  .map((s, n) => s.sting && {...s.sting, scene: s.id, from: +(scenes[n - 1].end + 0.12).toFixed(3), to: +(words[s.wi].start - 0.12).toFixed(3)})
  .filter(Boolean);

// ── Legenda: números por extenso viram algarismos (a voz fala por extenso; o Scribe às vezes já devolve algarismos).
const N1 = {zero: 0, um: 1, uma: 1, dois: 2, duas: 2, tres: 3, quatro: 4, cinco: 5, seis: 6, sete: 7, oito: 8, nove: 9, dez: 10, onze: 11, doze: 12, treze: 13, catorze: 14, quatorze: 14, quinze: 15, dezesseis: 16, dezessete: 17, dezoito: 18, dezenove: 19, vinte: 20, trinta: 30, quarenta: 40, cinquenta: 50, sessenta: 60, setenta: 70, oitenta: 80, noventa: 90, cem: 100, cento: 100, duzentos: 200, trezentos: 300, quatrocentos: 400, quinhentos: 500, seiscentos: 600, setecentos: 700, oitocentos: 800, novecentos: 900};
const MONTHS = ['janeiro', 'fevereiro', 'marco', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const punct = (s) => s.match(/[%.,?!:;]+$/)?.[0] ?? '';
const nrm = (q) => (words[q] ? norm(words[q].text) : '');
// Lê um inteiro por extenso a partir de i: {v, n (palavras), milEnd (terminou em "mil")}.
const readInt = (i) => {
  let total = 0;
  let group = 0;
  let n = 0;
  let milEnd = false;
  while (i + n < words.length) {
    const w = nrm(i + n);
    if (w === 'mil') {
      total += (group || 1) * 1000;
      group = 0;
      n++;
      milEnd = true;
      if (punct(words[i + n - 1].text)) break;
      if (nrm(i + n) === 'e' && nrm(i + n + 1) in N1) {
        n++;
        continue;
      }
      if (nrm(i + n) in N1) continue;
      break;
    }
    if (!(w in N1)) break;
    const v = N1[w];
    group += v;
    n++;
    milEnd = false;
    if (punct(words[i + n - 1].text)) break;
    if (nrm(i + n) === 'e' && nrm(i + n + 1) in N1) {
      const vv = N1[nrm(i + n + 1)];
      // continuação válida: vinte e cinco, cento e dez (não "dez e quinze")
      if ((v >= 100 && v % 100 === 0 && vv < 100) || (v >= 20 && v < 100 && v % 10 === 0 && vv < 10)) {
        n++;
        continue;
      }
      break;
    }
    if (nrm(i + n) === 'mil') continue;
    break;
  }
  return n ? {v: total + group, n, milEnd} : null;
};
const fmtInt = (v, milEnd) => {
  if (milEnd && v % 1000 === 0 && v < 1e6 && !(v >= 1900 && v <= 2100)) return `${v / 1000} mil`;
  if (v >= 1000 && !(v >= 1900 && v <= 2100)) return v.toLocaleString('pt-BR');
  return String(v);
};
const out = [];
for (let i = 0; i < words.length; ) {
  const r = readInt(i);
  if (!r) {
    out.push(words[i]);
    i++;
    continue;
  }
  let n = r.n;
  let txt = fmtInt(r.v, r.milEnd);
  let dec = false;
  // decimal: X vírgula Y
  if (!punct(words[i + n - 1].text) && words[i + n] && norm(words[i + n].text) === 'virgula') {
    const r2 = readInt(i + n + 1);
    if (r2) {
      txt = `${r.v},${r2.v}`;
      n += 1 + r2.n;
      dec = true;
    }
  }
  const w0 = (q) => (words[i + n + q] ? norm(words[i + n + q].text) : '');
  const lastP = () => punct(words[i + n - 1].text);
  let unit = false;
  if (!lastP()) {
    if (w0(0) === 'por' && w0(1) === 'cento') (txt += '%'), (n += 2), (unit = true);
    else if (['bilhoes', 'bilhao', 'milhoes', 'milhao'].includes(w0(0))) {
      const big = words[i + n].text.replace(/[.,?!:;]+$/, '');
      if (!punct(words[i + n].text) && w0(1) === 'de' && w0(2) === 'reais') (txt = `R$ ${txt} ${big}`), (n += 3);
      else if (!punct(words[i + n].text) && w0(1) === 'de' && w0(2) === 'libras') (txt = `£${txt} ${big}`), (n += 3);
      else (txt = `${txt} ${big}`), (n += 1);
      unit = true;
    } else if (w0(0) === 'reais') (txt = `R$ ${txt}`), (n += 1), (unit = true);
    else if (w0(0) === 'libras') (txt = `£${txt}`), (n += 1), (unit = true);
    else if (w0(0) === 'mil' && w0(1) === 'reais') (txt = `R$ ${txt} mil`), (n += 2), (unit = true);
    else if ((w0(0) === 'de' && MONTHS.includes(w0(1))) || (w0(0) === 'a' && w0(1) in N1) || ['anos', 'dias', 'segundos', 'giros', 'opcoes'].includes(w0(0))) unit = true;
  }
  if (!dec && !unit && r.v < 10) {
    out.push(words[i]);
    i++;
    continue;
  }
  const lastW = words[i + n - 1];
  out.push({text: txt + punct(lastW.text), raw: words.slice(i, i + n).map((w) => w.raw).join(' '), start: words[i].start, end: lastW.end, take: words[i].take});
  i += n;
}
// Trocas fixas de grafia.
const FIX = [[['ponto', 'bet', 'ponto', 'br'], '.bet.br']];
const fixed = [];
for (let i = 0; i < out.length; i++) {
  const seq = FIX[0][0];
  if (seq.every((x, q) => out[i + q] && norm(out[i + q].text) === x)) {
    const last = out[i + 3];
    fixed.push({text: '.bet.br' + punct(last.text), raw: 'ponto bet ponto br', start: out[i].start, end: last.end, take: out[i].take});
    i += 3;
    continue;
  }
  fixed.push(out[i]);
}
for (const w of fixed) {
  w.text = w.text
    .replace(/^([A-Z])-([A-Z])-([A-Z])/, '$1$2$3')
    .replace(/^([A-Z])-([A-Z])\b/, '$1$2')
    .replace(/^[Cc]ota\b/, (m) => (m[0] === 'C' ? 'Quota' : 'quota'))
    .replace(/^virgula/, 'vírgula')
    .replace(/^leve,$/, 'levy,')
    .replace(/^Pix/, 'Pix')
    .replace(/^pix/, 'Pix');
}
// "Ano fiscal vinte e cinco, vinte e seis" → 2025/26
for (let i = 0; i < fixed.length - 2; i++)
  if (norm(fixed[i].text) === 'fiscal' && fixed[i + 1].text === '25,' && /^26/.test(fixed[i + 2].text)) {
    fixed[i + 1] = {...fixed[i + 1], text: '2025/26' + punct(fixed[i + 2].text), end: fixed[i + 2].end};
    fixed.splice(i + 2, 1);
  }
// "duas, cinco, dez e quinze libras por giro" → £2, £5, £10 e £15
for (let i = 0; i < fixed.length; i++) {
  const t = fixed.slice(i, i + 5).map((w) => norm(w.text));
  if (t[0] === 'duas' && t[1] === 'cinco' && t[2] === '10' && t[3] === 'e' && t[4].startsWith('15')) {
    fixed[i].text = '£2,';
    fixed[i + 1].text = '£5,';
    fixed[i + 2].text = '£10';
    fixed[i + 4].text = fixed[i + 4].text.replace(/^£?15/, '£15');
  }
}
const W2 = fixed.map(({take, ...w}) => w);
// Índices das cenas mudam com a junção de palavras: as cenas usam tempos, não índices (mk procura pela frase).

// ── Efeitos sonoros (ffmpeg, sem trilha).
const FX = `${OUT}/sfx`;
fs.mkdirSync(FX, {recursive: true});
const gen = (name, src0, af, d) => sh(['-f', 'lavfi', '-i', src0, ...(af ? ['-af', af] : []), ...(d ? ['-t', `${d}`] : []), '-ar', '44100', '-ac', '1', `${FX}/${name}.wav`]);
gen('impacto', "aevalsrc='0.9*sin(2*PI*(38+70*exp(-12*t))*t)*exp(-7*t)+0.35*(random(0)-0.5)*exp(-28*t)':s=44100:d=0.8", 'lowpass=f=900,volume=1.6');
gen('whoosh', 'anoisesrc=d=0.7:c=pink:a=0.6:seed=7', "bandpass=f=1800:t=h:w=1600,volume='2.4*if(lt(t,0.45),t/0.45,(0.7-t)/0.25)':eval=frame,afade=t=out:st=0.55:d=0.15");
gen('swish', 'anoisesrc=d=0.35:c=pink:a=0.5:seed=7', "highpass=f=900,lowpass=f=5000,volume='1.8*if(lt(t,0.2),t/0.2,(0.35-t)/0.15)':eval=frame,afade=t=out:st=0.28:d=0.07");
gen('tick', "aevalsrc='0.6*sin(2*PI*1320*t)*exp(-60*t)+0.25*sin(2*PI*2640*t)*exp(-90*t)':s=44100:d=0.12", 'afade=t=in:d=0.002');
gen('carimbo', "aevalsrc='0.9*sin(2*PI*(70+90*exp(-30*t))*t)*exp(-14*t)+0.5*(random(0)-0.5)*exp(-45*t)':s=44100:d=0.4", 'lowpass=f=2200,volume=1.4');
gen('risco', 'anoisesrc=d=0.32:c=white:a=0.5:seed=7', "bandpass=f=3200:t=h:w=2400,tremolo=f=38:d=0.7,afade=t=in:d=0.02,afade=t=out:st=0.22:d=0.1");
gen('pulso', "aevalsrc='0.5*sin(2*PI*880*t)*exp(-40*t)':s=44100:d=0.08");
gen('seco', "aevalsrc='0.95*sin(2*PI*(55+40*exp(-40*t))*t)*exp(-18*t)+0.4*(random(0)-0.5)*exp(-70*t)':s=44100:d=0.45", 'lowpass=f=1200,volume=1.5');
gen('pagina', 'anoisesrc=d=0.09:c=white:a=0.35:seed=3', "highpass=f=2500,lowpass=f=9000,afade=t=in:d=0.005,afade=t=out:st=0.03:d=0.06");
// tarja arrancada (papel rasgando: ruído com estalos)
gen('rasgo', 'anoisesrc=d=0.55:c=white:a=0.7:seed=11', "bandpass=f=2600:t=h:w=3000,tremolo=f=55:d=0.9,volume='1.6*if(lt(t,0.08),t/0.08,exp(-3*(t-0.08)))':eval=frame,afade=t=out:st=0.45:d=0.1");
// tecla de máquina de escrever
gen('tecla', "aevalsrc='0.7*sin(2*PI*(1800+600*exp(-80*t))*t)*exp(-70*t)+0.4*(random(0)-0.5)*exp(-120*t)':s=44100:d=0.06", 'highpass=f=600');
// sino curto (resposta / revelação positiva)
gen('ding', "aevalsrc='0.45*sin(2*PI*1568*t)*exp(-6*t)+0.2*sin(2*PI*3136*t)*exp(-9*t)':s=44100:d=0.9");

fs.mkdirSync('src/spoiler02/ep', {recursive: true});
fs.writeFileSync('src/spoiler02/ep/timeline.json', JSON.stringify({fps: FPS, durationInFrames: Math.ceil(end * FPS), end, scenes, stings, words: W2}, null, 1));
fs.rmSync(TMP, {recursive: true});
const mmss = (x) => `${Math.floor(x / 60)}:${(x % 60).toFixed(2).padStart(5, '0')}`;
for (const s of scenes) console.log(s.id.padEnd(5), mmss(s.start).padStart(8), mmss(s.end).padStart(8));
console.log('vinhetas', stings.map((s) => `${s.title} ${mmss(s.from)}–${mmss(s.to)}`).join(' | '));
console.log(`silêncio tirado ${cutTotal.toFixed(2)} s · posto ${addTotal.toFixed(2)} s`);
console.log('duração', mmss(end), `(${Math.ceil(end * FPS)} quadros)`);
