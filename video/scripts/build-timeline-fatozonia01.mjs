// Linha do tempo do FatoZonia #01 (cana): casa cada trecho do vídeo base com a frase da narração que fala dele.
// O vídeo de cada trecho acelera ou desacelera (playbackRate) para durar o mesmo que a frase.
import fs from 'node:fs';

const FPS = 30;
const SRC_END = 127.2; // fim útil do vídeo base (s)
const HOLD = 1.2; // respiro depois da última palavra
const words = JSON.parse(fs.readFileSync('public/fatozonia01/raw/narracao_words.json', 'utf8'))
  .words.filter((w) => w.type === 'word')
  .map((w) => ({text: w.text.replace(/^candi\.$/, 'cande.'), start: w.start, end: w.end, speaker: 'narradora'}));
// Scribe separa compostos; junta de volta para a legenda.
for (let i = 0; i < words.length - 1; i++) {
  const a = words[i].text.toLowerCase(), b = words[i + 1].text.toLowerCase().replace(/[.,:]$/, '');
  if (a === 'algodão' && b === 'doce') {
    words[i] = {...words[i], text: words[i].text + '-' + words[i + 1].text, end: words[i + 1].end};
    words.splice(i + 1, 1);
  }
}
const narrEnd = words.at(-1).end;

const norm = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
function find(seq, after = 0) {
  const parts = seq.split(' ').map(norm);
  for (let i = 0; i < words.length; i++) {
    if (words[i].start < after) continue;
    if (parts.every((p, k) => words[i + k] && norm(words[i + k].text).startsWith(p))) return words[i].start;
  }
  throw new Error(`Não achei: ${seq}`);
}

// [início no vídeo base, frase que abre o trecho, título, palavra do título, caixa do texto chinês removido (x0,y0,x1,y1), janela dele no vídeo base]
const SEG = [
  [0, 'Uma única', 'O QUE SAI DE\nUMA CANA?', 'Uma', [250, 360, 830, 900], [2.0, 3.6]],
  [3.5, 'Parece bambu', 'CANA-DE-AÇÚCAR', 'a cana de', [146, 514, 938, 954], [9.4, 10.5]],
  [10.5, 'E quem já', 'EMBAIXO É\nMAIS DOCE', 'baixo', [146, 396, 924, 840], [14.7, 17.3]],
  [17.4, 'A de casca fina', 'CANA DE\nCHUPAR', 'cana de chupar', [190, 456, 908, 858], [20.4, 21.8]],
  [21.8, 'Já a de casca', 'CANA DE\nUSINA', 'usina', [170, 452, 904, 852], [25.9, 27.3]],
  [27.3, 'Ela passa', 'GARAPA', 'garapa', [182, 892, 908, 1152], [32.1, 33.4]],
  [33.5, 'A fibra', 'BAGAÇO', 'bagaço', [144, 804, 936, 1244], [36.3, 37.5]],
  [40.0, 'Agora leva', 'MELADO', 'melado', [176, 444, 978, 868], [45.0, 46.3]],
  [46.4, 'Mais fogo', 'RAPADURA', 'Rapadura', [152, 292, 924, 696], [52.4, 53.5]],
  [53.5, 'Fervendo', 'AÇÚCAR\nMASCAVO', 'açúcar mascavo', [166, 362, 922, 766], [58.5, 59.9]],
  [60.0, 'Na usina', 'MELAÇO', 'melaço', [148, 556, 922, 972], [64.4, 65.6]],
  [65.6, 'Fermenta', 'RUM', 'rum', [158, 716, 924, 974], [70.2, 71.4]],
  [71.4, 'Os grãos', 'DEMERARA', 'demerara', [162, 808, 926, 1228], [74.2, 75.4]],
  [75.4, 'Clareia', 'AÇÚCAR\nCRISTAL', 'açúcar cristal', [206, 602, 880, 848], [79.7, 81.1]],
  [81.1, 'Com cristais', 'REFINADO', 'refinado', [208, 602, 878, 846], [85.6, 87.0]],
  [87.0, 'Moendo', 'AÇÚCAR DE\nCONFEITEIRO', 'açúcar de confeiteiro', [238, 572, 828, 880], [91.1, 92.3]],
  [92.3, 'Prensa', 'EM CUBOS', 'cubos', [18, 574, 820, 878], [95.9, 97.4]],
  [97.4, 'Dissolve', 'AÇÚCAR\nCANDE', 'o açúcar cande', [248, 568, 828, 878], [101.6, 103.2]],
  [103.2, 'Açúcar na panela', 'CARAMELO', 'Caramelo', [262, 576, 818, 868], [108.1, 109.7]],
  [109.7, 'Derrete joga', 'ALGODÃO-\nDOCE', 'algodão', [132, 342, 944, 634], [113.8, 115.7]],
  [115.8, 'E o caldo fermentado', 'ETANOL', 'etanol', [140, 610, 946, 826], [119.9, 121.4]],
  [121.4, 'Uma cana simples', 'FatoZonia', 'Segue', [156, 386, 924, 588], [125.7, 127.3]],
];

let last = 0;
const segs = SEG.map(([src, phrase, title, kw, box, win], i) => {
  const at = i === 0 ? 0 : find(phrase, last) - 0.12;
  last = at;
  return {src, at, title, kw, box, win};
});
const end = +(narrEnd + HOLD).toFixed(3);
const out = segs.map((s, i) => {
  const next = segs[i + 1];
  const srcEnd = next ? next.src : SRC_END;
  const to = next ? next.at : end;
  const rate = (srcEnd - s.src) / (to - s.at);
  const map = (t) => s.at + (t - s.src) / rate; // tempo do vídeo base -> tempo final
  const kwAt = find(s.kw, s.at - 0.2);
  const titleFrom = Math.max(s.at, Math.min(kwAt, map(s.win[0])));
  const titleTo = Math.max(to, map(s.win[1]));
  return {
    from: +s.at.toFixed(3), to: +to.toFixed(3), src: s.src, rate: +rate.toFixed(4),
    title: s.title, titleFrom: +titleFrom.toFixed(3), titleTo: +titleTo.toFixed(3), box: s.box,
  };
});
for (const o of out) console.log(o.from.toFixed(2).padStart(7), o.to.toFixed(2).padStart(7), 'x' + o.rate.toFixed(2), o.titleFrom.toFixed(2), '→', o.titleTo.toFixed(2), o.title.replace('\n', ' '));
fs.writeFileSync('src/fatozonia01/timeline.json', JSON.stringify({fps: FPS, durationInFrames: Math.ceil(end * FPS), end, segs: out, words}, null, 1));
console.log('frames', Math.ceil(end * FPS));
