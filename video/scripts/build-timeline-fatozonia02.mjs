// Linha do tempo do FatoZonia #02 (tela touch): acha na narração o início de cada cena e as marcas internas.
// Com public/fatozonia02/raw/narracao_words.json (Scribe) usa os tempos reais; sem ele, estima pela fala do roteiro.
import fs from 'node:fs';

const FPS = 30;
const HOLD = 1.6;
const RAW = 'public/fatozonia02/raw/narracao_words.json';
const roteiro = fs.readFileSync('../roteiros/FatoZonia_02_Touch.md', 'utf8').split('## Texto corrido para a voz')[1].trim();

let words;
if (fs.existsSync(RAW)) {
  words = JSON.parse(fs.readFileSync(RAW, 'utf8')).words.filter((w) => w.type === 'word').map((w) => ({text: w.text, start: w.start, end: w.end, speaker: 'narradora'}));
} else {
  // Estimativa: ~15 letras por segundo, respiro depois de pontuação.
  let t = 0.25;
  words = roteiro.split(/\s+/).map((text) => {
    const d = 0.07 + text.replace(/[^\p{L}\p{N}]/gu, '').length * 0.062;
    const w = {text, start: +t.toFixed(3), end: +(t + d).toFixed(3), speaker: 'narradora'};
    t += d + (/[.!?…]$/.test(text) ? 0.42 : /[,:]$/.test(text) ? 0.2 : 0.04);
    return w;
  });
}
const narrEnd = words.at(-1).end;

const NUM = {'1': 'um', '2': 'dois', '5': 'cinco', '7': 'sete'};
const norm = (s) => (NUM[s] ?? s).toLowerCase().normalize('NFD').replace(/[^\p{L}\p{N}]/gu, '').replace(/\p{M}/gu, '');
function find(seq, after = 0) {
  const parts = seq.split(' ').map(norm);
  for (let i = 0; i < words.length; i++) {
    if (words[i].start < after) continue;
    if (parts.every((p, k) => words[i + k] && norm(words[i + k].text).startsWith(p))) return words[i].start;
  }
  throw new Error(`Não achei: ${seq}`);
}

// Cenas: [id, frase que abre]
const SCENES = [
  ['gancho', 'Você passa'],
  ['placa', 'Olha só'],
  ['inducao', 'e a plaquinha'],
  ['campo', 'Entre as duas'],
  ['nomes', 'A placa A'],
  ['dedo', 'Agora chega'],
  ['queda', 'Resultado'],
  ['parabens', 'Parabéns Sem'],
  ['onde', 'Só que um'],
  ['grade', 'Ideia de gênio'],
  ['bateria', 'Mas peraí'],
  ['fios', 'Fácil'],
  ['pontos', 'Só que aí'],
  ['rodizio', 'Calma'],
  ['achou', 'Quando o chip'],
  ['celular', 'E aí'],
  ['tampa', 'Ops'],
  ['ito', 'Você precisa'],
  ['vidro', 'Troca todo'],
  ['final', 'Parabéns você acabou'],
];
// Marcas internas: [nome, frase] procuradas a partir do início da cena indicada
const MARKS = [
  ['gancho', 'onde', 'onde tá'], ['gancho', 'inventar', 'inventar'],
  ['placa', 'positiva', 'positiva'],
  ['inducao', 'negativa', 'negativa'], ['inducao', 'inducao', 'indução'],
  ['campo', 'arco', 'arco'], ['campo', 'borda', 'efeito de borda'],
  ['nomes', 'emissora', 'emissora'], ['nomes', 'receptora', 'receptora'],
  ['dedo', 'rouba', 'rouba'], ['dedo', 'foge', 'foge'],
  ['queda', 'menos', 'menos carga'], ['queda', 'temdedo', 'Tem dedo'],
  ['onde', 'naosabe', 'não sabe'], ['onde', 'aqui1', 'Foi aqui'], ['onde', 'aqui2', 'Ou aqui'],
  ['grade', 'copia', 'copia'], ['grade', 'qual', 'qual receptora'], ['grade', 'achou', 'achou o dedo'],
  ['bateria', 'bateria', 'bateria'], ['bateria', 'lerdo', 'lerdo'],
  ['fios', 'colunas', 'colunas'], ['fios', 'linhas', 'linhas'], ['fios', 'dezenas', 'dezenas'], ['fios', 'qualLinha', 'qual linha'],
  ['pontos', 'pontos', 'pontos'], ['pontos', 'q1', 'É aqui'], ['pontos', 'q2', 'Aqui Ou'], ['pontos', 'q3', 'Ou aqui'],
  ['rodizio', 'rodizio', 'rodízio'], ['rodizio', 'c1', 'Primeira'], ['rodizio', 'c2', 'segunda'], ['rodizio', 'c3', 'terceira'], ['rodizio', 'c4', 'quarta'], ['rodizio', 'assim', 'assim vai'],
  ['achou', 'col5', 'coluna cinco'], ['achou', 'lin7', 'linha sete'], ['achou', 'pa', 'pá'],
  ['celular', 'bota', 'bota'],
  ['tampa', 'nada', 'Não dá'],
  ['ito', 'existe', 'existe'], ['ito', 'oxido', 'óxido'], ['ito', 'conduz', 'Conduz'], ['ito', 'luz', 'luz'],
  ['vidro', 'vidro', 'vidro'],
  ['final', 'capacitiva', 'capacitiva'], ['final', 'curtir', 'curtir'], ['final', 'seguir', 'seguir'],
];

let last = 0;
const starts = SCENES.map(([id, ph], i) => {
  const at = i === 0 ? 0 : find(ph, last) - 0.15;
  last = at + 0.2;
  return [id, +at.toFixed(3)];
});
const end = +(narrEnd + HOLD).toFixed(3);
const scenes = starts.map(([id, from], i) => ({id, from, to: i + 1 < starts.length ? starts[i + 1][1] : end}));
const marks = {};
for (const [sc, name, ph] of MARKS) {
  const s = scenes.find((x) => x.id === sc);
  marks[name] = +find(ph, s.from).toFixed(3);
}
for (const s of scenes) console.log(s.from.toFixed(2).padStart(7), s.to.toFixed(2).padStart(7), s.id);
fs.mkdirSync('src/fatozonia02', {recursive: true});
fs.writeFileSync('src/fatozonia02/timeline.json', JSON.stringify({fps: FPS, durationInFrames: Math.ceil(end * FPS), end, estimated: !fs.existsSync(RAW), scenes, marks, words}, null, 1));
console.log('frames', Math.ceil(end * FPS), fs.existsSync(RAW) ? '(voz real)' : '(estimado)');
