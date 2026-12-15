// Salva a lista de efeitos (SOM) e os títulos (TIT) da página em sons.json
const { chromium } = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--allow-file-access-from-files'] });
  const pg = await b.newPage(); await pg.goto('file://' + __dirname + '/ep06.html'); await pg.waitForFunction(() => document.title === 'pronto', null, { timeout: 60000 });
  const r = await pg.evaluate(() => ({ som: SOM.slice().sort((a, b) => a[0] - b[0]), tit: TIT.map(([a, b, g, p]) => [+a.toFixed(2), +b.toFixed(2), g, p || '']), cenas: Object.entries(CENA).map(([n, c]) => [n, +c.a.toFixed(2), +c.b.toFixed(2)]) }));
  fs.writeFileSync(__dirname + '/sons.json', JSON.stringify(r)); console.log(r.som.length, 'efeitos', r.cenas.length, 'cenas'); await b.close(); })();
