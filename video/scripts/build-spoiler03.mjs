// Spoiler do Brasil — EP03 (Big Techs: PL 4.675/2025 x DMA), prévia de ~1 min (começo do S01 do roteiro final).
// Escreve src/spoiler03/timeline.json no formato do kit (cenas, palavras com texto da legenda e fala).
// Sem narração gravada (public/spoiler03/raw/take_previa.mp3 + words_previa.json), estima os tempos pelo ritmo
// medido na voz do EP02 (Fernando Will): 6,4 sílabas/s na fala, pausa 0,31 s no ponto, 0,18 s na vírgula.
// Com a narração, usa os tempos das palavras (Scribe ou scripts/align-local.py) e copia o áudio.
import fs from 'node:fs';

const FPS = 60;
const OUT = 'public/spoiler03';
const RAW = `${OUT}/raw`;

// Cenas da prévia. {legenda|fala}: o que aparece na legenda e o que a voz diz (números por extenso).
// O número depois do texto é o silêncio antes da cena (s).
const SCENES = [
  ['A01', 0, 'Isso que está chegando no Brasil já aconteceu na União Europeia. E eu sei como termina.'],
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

const takeFile = `${RAW}/take_previa.mp3`;
const wordsFile = `${RAW}/words_previa.json`;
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
  // Narração real: palavras do Scribe/alinhamento na ordem do texto; legenda volta aos números.
  const W = JSON.parse(fs.readFileSync(wordsFile, 'utf8')).words.filter((w) => w.type === 'word');
  let k = 0;
  for (const [id, , txt] of SCENES) {
    const tk = tokens(txt);
    const first = k;
    for (const w of tk) {
      const n = w.raw.split(/\s+/).length;
      const a = W[k];
      const b = W[k + n - 1];
      if (!a || !b) throw new Error(`faltam palavras na narração em ${id}`);
      words.push({text: w.text, raw: w.raw, start: a.start, end: b.end});
      k += n;
    }
    scenes.push({id, start: +(W[first].start - 0.2).toFixed(3), end: W[k - 1].end});
  }
  fs.copyFileSync(takeFile, `${OUT}/previa_narracao.mp3`);
}
scenes.forEach((s, n) => (s.pauseEnd = scenes[n + 1]?.start ?? +(s.end + TAIL).toFixed(3)));
const end = +(scenes[scenes.length - 1].end + TAIL).toFixed(3);

fs.mkdirSync('src/spoiler03', {recursive: true});
fs.writeFileSync('src/spoiler03/timeline.json', JSON.stringify({fps: FPS, durationInFrames: Math.ceil(end * FPS), end, estimated: !real, scenes, stings: [], words}, null, 1));
const mmss = (x) => `${Math.floor(x / 60)}:${(x % 60).toFixed(2).padStart(5, '0')}`;
for (const s of scenes) console.log(s.id, mmss(s.start), mmss(s.end));
console.log(real ? 'narração gravada' : 'tempos ESTIMADOS (sem narração)', '· duração', mmss(end));
