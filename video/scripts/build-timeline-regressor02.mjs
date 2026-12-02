// O Regressor · Cap. 2: junta as três partes da narração, põe as palavras no tempo global
// e marca o início de cada plano pela palavra-âncora. Grava src/regressor02/timeline.json.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const pub = (f) => path.join(root, 'public', 'regressor02', f);

const FPS = 30;
const PARTS = [
  {id: 'n1', dur: 29.649},
  {id: 'n2', dur: 39.889},
  {id: 'n3', dur: 64.4},
];
const LEAD = 0.25; // a voz entra quase junto com o primeiro quadro
const GAP = 0.55; // respiro entre as partes
const TAIL = 1.4; // depois da última palavra

let at = LEAD;
const audio = [];
const words = [];
const partStart = {};
PARTS.forEach((p, i) => {
  partStart[i + 1] = at;
  audio.push({id: p.id, src: `regressor02/${p.id}.mp3`, from: +at.toFixed(3), duration: p.dur});
  const w = JSON.parse(fs.readFileSync(pub(`${p.id}_words.json`), 'utf8'));
  w.forEach(([text, s, e]) => words.push({text, start: +(at + s).toFixed(3), end: +(at + e).toFixed(3), speaker: 'narrador', part: i + 1}));
  at += p.dur + GAP;
});
const total = audio.at(-1).from + audio.at(-1).duration + TAIL;

// Planos: [parte, índice da palavra-âncora, plano]. y = centro do recorte na tira (800 px de largura, 105 000 de altura).
// w = largura do recorte (a altura sai de 9:16). y2/w2 = para onde a câmera anda até o fim do plano.
const SHOTS = [
  [1, 0, {y: 6150, w: 800, y2: 6050, w2: 700, title: '33ª VEZ', titleColor: 'white', sfx: 'impacto'}],
  [1, 6, {y: 2200, w: 800, y2: 2900}],
  [1, 20, {y: 7750, w: 800, w2: 680}],
  [1, 32, {y: 10050, w: 800, y2: 9800}],
  [1, 38, {y: 11250, w: 800, w2: 640}],
  [1, 48, {y: 15800, w: 800, y2: 15900, sfx: 'batida'}],
  [1, 56, {y: 18400, w: 800, y2: 19300, sfx: 'impacto', flash: true}],
  [1, 61, {y: 20950, w: 800, y2: 21650}],
  [1, 66, {y: 26300, w: 800, y2: 26950}],
  [1, 72, {y: 29700, w: 640, w2: 520}],
  [2, 0, {y: 32700, w: 800, y2: 33600}],
  [2, 12, {y: 35950, w: 800, w2: 700}],
  [2, 22, {y: 39300, w: 800, y2: 39950}],
  [2, 39, {y: 41750, w: 800, w2: 700}],
  [2, 50, {y: 46050, w: 800, w2: 620}],
  [2, 59, {y: 48100, w: 800, y2: 48150, w2: 740}],
  [2, 75, {y: 50950, w: 800, y2: 51400}],
  [2, 93, {y: 53300, w: 800, w2: 720}],
  [3, 0, {y: 56600, w: 800, y2: 56650}],
  [3, 16, {y: 58900, w: 800, y2: 58250}],
  [3, 22, {y: 61950, w: 800, w2: 660, shake: true}],
  [3, 26, {y: 63700, w: 800, w2: 700}],
  [3, 33, {y: 65750, w: 800, w2: 640}],
  [3, 38, {y: 69250, w: 800, y2: 69500, title: 'MORTE 33', titleColor: 'red', sfx: 'impacto', flash: true}],
  [3, 42, {y: 72950, w: 800, w2: 700, sfx: 'glitch', flash: true}],
  [3, 50, {y: 75500, w: 800, y2: 75700}],
  [3, 57, {y: 74750, w: 800, w2: 720}],
  [3, 64, {y: 77950, w: 800, y2: 78300, shake: true}],
  [3, 75, {y: 80800, w: 800, w2: 640, sfx: 'batida'}],
  [3, 79, {y: 82700, w: 800, y2: 83250}],
  [3, 91, {y: 90100, w: 800, y2: 90200, sfx: 'batida'}],
  [3, 96, {y: 92300, w: 720, w2: 600}],
  [3, 103, {y: 97300, w: 800, y2: 97000, sfx: 'batida'}],
  [3, 105, {y: 100100, w: 800, w2: 720}],
  [3, 118, {y: 102200, w: 800, w2: 720}],
  [3, 125, {y: 103740, w: 620, w2: 600, title: '+10 VEZES', titleColor: 'yellow'}],
  [3, 138, {y: 104289, w: 800, w2: 700}],
  [3, 150, {kind: 'end'}],
  [3, 168, {y: 9950, w: 800, w2: 640, title: 'TENTATIVA 34', titleColor: 'red', sfx: 'impacto'}],
];

const shots = SHOTS.map(([part, idx, s]) => {
  const w = words.filter((x) => x.part === part)[idx];
  if (!w) throw new Error(`âncora inexistente: parte ${part}, palavra ${idx}`);
  return {...s, start: Math.max(0, +(w.start - 0.12).toFixed(3)), anchor: w.text};
});
shots[0].start = 0;
shots.forEach((s, i) => (s.end = i + 1 < shots.length ? shots[i + 1].start : +total.toFixed(3)));

const out = {
  fps: FPS,
  durationInFrames: Math.ceil(total * FPS),
  audio,
  words: words.map(({part, ...w}) => w),
  shots,
};
fs.writeFileSync(path.join(root, 'src', 'regressor02', 'timeline.json'), JSON.stringify(out, null, 1));
console.log(`${shots.length} planos · ${total.toFixed(2)} s · ${out.durationInFrames} quadros`);
