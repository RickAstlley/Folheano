/* Trechos em vídeo real (clipes do Drive, quadros a 30 qps em src/m/<clipe>/NNNN.jpg), por cima da animação e por baixo do título e da legenda.
   [clipe, início, fim, deslocamento no clipe em s]. Nenhum clipe se repete no mesmo minuto. */
const MID = 'file:///CAMINHO/src/m';
const NQV = { A01: 433, A03: 94, A05: 323, A09: 330, A13: 251, A25: 403, B19: 349, B21: 253, B22: 293, D31: 514, D32: 212 };
const VIDEO = [
  ['A09', fi(6) - .1, fi(9), 0],          // 154 milhões de usuários, 89%, 1 bilhão de chaves
  ['A05', fi(18) - .1, fi(19), 0],        // o pastel da feira, a vaquinha, o aluguel
  ['A03', fi(22) - .1, fi(23), 0, .7],        // o PIX já era o principal pra 46,1%
  ['A25', fi(30) - .1, fi(31), 0],        // a nota de papel ainda paga a semana
  ['A09', fi(34) - .1, fi(36), 0],        // quem vive no digital / quem vive no papel
  ['A13', fi(36) - .1, fi(37), 0],        // os dois moram no mesmo Brasil
  ['A01', fi(39) - .1, fi(40), 0],        // o PIX dá conta de tudo sozinho
  ['B22', fi(44) - .1, fi(46), 2],        // encosta o cartão ou o celular na maquininha
  ['D32', fi(134) + 4.3, fi(135), 3.8],      // o cartão continua passando sem rede
  ['B19', fi(150) - .1, fi(151), 0],      // quando o PIX não passa, fica com o que tem na mão
  ['A25', fi(154) - .1, fi(155), 6],      // o mercadinho do bairro aceita
  ['D31', fi(166) - .1, fi(168), 0],      // ter umas notas em casa, num lugar que você lembre
  ['B22', fi(186) - .1, fi(187), 5],      // pode largar o dinheiro vivo no dia a dia
];
async function renderVideo(t) {
  const el = $('video'), img = $('vidA'), v = VIDEO.find(([, a, b]) => t >= a - .01 && t < b + .01);
  if (!v) { el.style.opacity = 0; return; }
  const [c, a, b, off] = v, u = t - a;
  el.style.opacity = Math.min(1, u / .35, (b - t) / .35);
  img.style.transform = `scale(${1.02 + .05 * (u / (b - a))})`;
  const i = 1 + Math.min(NQV[c] - 1, Math.floor((off + u * (v[4] || 1)) * 30));
  const src = `${MID}/${c}/${String(i).padStart(4, '0')}.jpg`;
  if (img.getAttribute('src') !== src) { img.src = src; await img.decode().catch(() => {}); }
}
