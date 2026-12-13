// Import jurnal (.txt): adaugă la sfârșit, respinge fișiere goale/binare.
// Rulare: PW_ROOT=/opt/npm-tools/package.json node tests/jurnal-import.test.mjs
import { createRequire } from 'module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const { chromium } = require('playwright');
const url = 'file://' + path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../index.html');
const b = await chromium.launch(); const pg = await b.newPage(); let fail = 0;
const chk = (n, c) => { console.log((c ? 'ok  ' : 'FAIL ') + n); if (!c) fail = 1; };
await pg.goto(url); await pg.waitForTimeout(300);
for (let i = 0; i < 5; i++) { await pg.click('a[data-target="jurnal"]'); if (await pg.waitForSelector('#journalText', {state: 'visible', timeout: 1500}).catch(() => null)) break; }
await pg.fill('#journalText', 'Ziua 1');
await pg.setInputFiles('#journalFile', { name: 'a.txt', mimeType: 'text/plain', buffer: Buffer.from('Ziua 2 ăâ') });
await pg.waitForTimeout(300);
chk('adaugă la sfârșit', (await pg.inputValue('#journalText')) === 'Ziua 1\n\nZiua 2 ăâ');
chk('salvat în localStorage', (await pg.evaluate(() => localStorage.getItem('reiki.jurnal'))) === 'Ziua 1\n\nZiua 2 ăâ');
await pg.setInputFiles('#journalFile', { name: 'b.txt', mimeType: 'text/plain', buffer: Buffer.from([65, 0, 66]) });
await pg.waitForTimeout(300);
chk('binar respins', (await pg.inputValue('#journalText')) === 'Ziua 1\n\nZiua 2 ăâ');
for (const l of ['en', 'hu']) { await pg.evaluate((l) => window.RI.set(l), l); chk('etichetă ' + l, (await pg.textContent('#journalImport')).includes('(.txt)')); }
await b.close(); process.exit(fail);
