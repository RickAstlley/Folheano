// Tira quadros de amostra: node amostra.cjs ini fim passo pasta  (gera pasta/a_<t>.jpg e lista de erros)
const { chromium } = require('playwright'); const fs = require('fs');
const [ini, fim, passo] = process.argv.slice(2, 5).map(Number), DIR = process.argv[5]; fs.mkdirSync(DIR, { recursive: true });
const ts = []; for (let t = ini; t <= fim + 1e-6; t += passo) ts.push(+t.toFixed(3));
(async () => { const P = 4;
  await Promise.all([...Array(P).keys()].map(async (k) => {
    const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--use-angle=swiftshader', '--allow-file-access-from-files'] });
    const pg = await b.newPage({ viewport: { width: 1920, height: 1080 } }); pg.on('pageerror', (e) => console.log('ERRO', e.message));
    await pg.goto('file://' + __dirname + '/ep06.html'); await pg.waitForFunction(() => document.title === 'pronto', null, { timeout: 60000 });
    if (k === 0) console.log('ids repetidos:', await pg.evaluate(() => { const c = {}; document.querySelectorAll('[id]').forEach((e) => c[e.id] = (c[e.id] || 0) + 1); return Object.keys(c).filter((k) => c[k] > 1).join(' '); }));
    for (let j = k; j < ts.length; j += P) { await pg.evaluate((t) => render(t), ts[j]);
      await pg.screenshot({ path: `${DIR}/a_${ts[j].toFixed(2).padStart(7, '0')}.jpg`, type: 'jpeg', quality: 80 }); }
    await b.close(); }));
  console.log(ts.length, 'quadros');
})();
