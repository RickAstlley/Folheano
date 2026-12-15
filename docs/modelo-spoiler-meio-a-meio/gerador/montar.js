// Monta pagina.html autocontida: junta js/*.js em ordem e injeta tempos, mapa e fontes.
const fs = require('fs'), path = require('path'), D = __dirname;
const js = fs.readdirSync(path.join(D, 'js')).filter((f) => f.endsWith('.js')).sort().map((f) => `/* ---- ${f} ---- */\n` + fs.readFileSync(path.join(D, 'js', f), 'utf8')).join('\n');
let h = fs.readFileSync(path.join(D, 'pagina.html'), 'utf8').replace('%%JS%%', () => js);
h = h.replace('%%TEMPOS%%', () => fs.readFileSync(path.join(D, 'tempos.json'), 'utf8')).replace('%%MAPA%%', () => fs.readFileSync(path.join(D, '..', 'src', 'mapa.json'), 'utf8'))
  .replace(/%%FONTES%%/g, 'file://' + path.join(D, '..', 'node_modules', '@fontsource'));
fs.writeFileSync(path.join(D, 'ep06.html'), h); console.log('ok', (h.length / 1024).toFixed(0) + ' KB');
