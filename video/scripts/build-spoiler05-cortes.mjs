// Spoiler do Brasil — EP05, cortes 9:16 com tema próprio, montados a partir da narração inteira do episódio
// (raw/take_parte01..05.mp3, enviadas pelo dono do canal; take_parte06.mp3 = pedaços de 40 s do Drive juntados). Sem voz nova: cada corte junta frases que já existem.
// Tempos das palavras: raw/disp_parteNN.json (scripts/align-local.py + scripts/disp-words.py).
// Escreve public/spoiler05/corteN.mp3 e src/spoiler05/cortes.json (palavras no tempo do corte).
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';

const OUT = 'public/spoiler05';
const RAW = `${OUT}/raw`;
const TAIL = 2.6; // chamada final "episódio completo no canal"

// [parte, frase inicial, frase final (inclusive)]
const CORTES = [
  {
    id: '1',
    tema: '75 centavos',
    segs: [
      ['05', 'Na compra de cem reais', 'setenta e cinco centavos.'],
      ['02', 'Pega uma compra só.', 'Economista chama isso de repasse.'],
      ['02', 'E o Mercado Livre já disse', 'de quem vende lá.'],
      ['02', 'Se ele joga tudo em você', 'Número de exemplo.'],
      ['02', 'O problema é repasse maior', 'mediram na Europa.'],
      ['03', 'Depois eles foram ver o preço final.', 'duas vezes e meia.'],
      ['04', 'Só que o Brasil não é a França.', 'Mas parte de menos.'],
      ['06', 'O veredito.', 'a cobrança começar.'],
    ],
  },
  {
    id: '2',
    tema: 'Mensagem no WhatsApp',
    segs: [
      ['01', 'Seu celular vibra', 'esse recado pra você?'],
      ['01', 'A alíquota é de 5%.', 'dados de usuários.'],
      ['01', 'O imposto não cai no preço', 'ficam de fora.'],
      ['01', 'É imposto de gigante.', 'No papel.'],
      ['02', 'Até aqui:', 'chegou no seu celular?'],
      ['03', 'Porque imposto que ninguém vê', 'mensagem tem lado.'],
      ['02', 'E o Mercado Livre já disse', 'Ninguém de fora conferiu.'],
      ['05', 'E a mensagem do Mercado Livre?', 'Não a empresa.'],
      ['06', 'E se a mensagem do Mercado Livre', 'o que ela dizia.'],
    ],
  },
  {
    id: '3',
    tema: 'Quem perde',
    segs: [
      ['05', 'O imposto é das gigantes —', 'conta no final?'],
      ['05', 'O Mercado Livre já disse que vai cobrar', 'cada euro de imposto.'],
      ['04', 'Quem ganha e quem perde.', 'é o repasse.'],
      ['05', 'Quem ganha primeiro é o governo.', 'em comparação.'],
      ['05', 'Quem perde primeiro', 'Segurou, perde a margem.'],
      ['05', 'E no fim da fila', 'na sua nota fiscal.'],
      ['05', 'O imposto é das gigantes, isso é verdade.', 'do tamanho do imposto.'],
      ['06', 'Agora é com você.', 'Comenta A ou B.'],
    ],
  },
];

const norm = (x) => x.toLowerCase().normalize('NFD').replace(/[^a-z0-9—%]/g, '');
const W = {};
for (const p of ['01', '02', '03', '04', '05', '06']) W[p] = JSON.parse(fs.readFileSync(`${RAW}/disp_parte${p}.json`, 'utf8')).words;
const find = (ws, phrase, from = 0) => {
  const p = phrase.split(/\s+/).map(norm);
  for (let i = from; i < ws.length; i++) if (p.every((x, k) => ws[i + k] && norm(ws[i + k].text) === x)) return i;
  throw new Error(`não achei "${phrase}"`);
};

const out = [];
for (const c of CORTES) {
  const words = [];
  const segs = [];
  const parts = [];
  let t = 0.2;
  c.segs.forEach(([p, a, b], si) => {
    const ws = W[p];
    const i = find(ws, a);
    const j = find(ws, b, i) + b.split(/\s+/).length - 1;
    const prevEnd = i > 0 ? ws[i - 1].end : 0;
    const nextStart = j < ws.length - 1 ? ws[j + 1].start : ws[j].end + 0.4;
    const from = Math.max(prevEnd + (ws[i].start - prevEnd) * 0.5, ws[i].start - 0.22, 0);
    const to = Math.min(ws[j].end + (nextStart - ws[j].end) * 0.5, ws[j].end + 0.22);
    const gap = si ? 0.12 : 0;
    t += gap;
    const shift = t - from;
    for (let k = i; k <= j; k++) if (ws[k].text !== '—') words.push({text: ws[k].text, raw: ws[k].raw, start: +(ws[k].start + shift).toFixed(3), end: +(ws[k].end + shift).toFixed(3)});
    segs.push({part: p, from: +from.toFixed(3), to: +to.toFixed(3), at: +t.toFixed(3), end: +(t + to - from).toFixed(3)});
    parts.push({p, from, to, gap, lead: si ? 0 : 0.2});
    t += to - from;
  });
  const end = +(t + TAIL).toFixed(3);
  // áudio: trechos com pequenas fusões (8 ms) para não estalar
  const inputs = [...new Set(parts.map((x) => x.p))];
  const fc = [];
  const lab = [];
  parts.forEach((x, n) => {
    const ii = inputs.indexOf(x.p);
    const pre = x.lead || x.gap;
    if (pre) fc.push(`aevalsrc=0:d=${pre.toFixed(3)}:s=44100[z${n}]`), lab.push(`[z${n}]`);
    fc.push(`[${ii}:a]atrim=${x.from.toFixed(3)}:${x.to.toFixed(3)},asetpts=PTS-STARTPTS,aresample=44100,aformat=channel_layouts=mono,afade=t=in:d=0.008,afade=t=out:st=${(x.to - x.from - 0.01).toFixed(3)}:d=0.01[s${n}]`);
    lab.push(`[s${n}]`);
  });
  const filter = `${fc.join(';')};${lab.join('')}concat=n=${lab.length}:v=0:a=1[out]`;
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...inputs.flatMap((p) => ['-i', `${RAW}/take_parte${p}.mp3`]), '-filter_complex', filter, '-map', '[out]', '-c:a', 'libmp3lame', '-b:a', '192k', `${OUT}/corte${c.id}.mp3`]);
  out.push({id: c.id, tema: c.tema, end, voiceEnd: +t.toFixed(3), segs, words});
  console.log(`corte ${c.id} (${c.tema}): ${t.toFixed(1)} s de voz + ${TAIL} s`);
}
fs.writeFileSync('src/spoiler05/cortes.json', JSON.stringify({fps: 60, cortes: out}, null, 1));
