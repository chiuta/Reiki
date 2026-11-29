// Antet „Ce este / Ce nu este / Ce spun dovezile” (static, fără browser). Rulare: node tests/antet.test.mjs [fișier.html]
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const file = process.argv[2] || path.join(HERE, '..', 'index.html');
const h = fs.readFileSync(file, 'utf8');
let ok = 0, bad = 0; const t = (n, c, x) => { if (c) { ok++; console.log('  ok  ', n); } else { bad++; console.log('  FAIL', n, x ?? ''); } };
const m = h.match(/<div class="ced" role="note" data-ced="1">([\s\S]*?)\n<\/div>\n/);
t('blocul .ced există o singură dată', !!m && (h.match(/data-ced="1"/g) || []).length === 1);
const body = m ? m[1] : '';
for (const L of ['ro', 'en', 'fr', 'it', 'es', 'pt', 'de', 'hu']) {
  const d = body.match(new RegExp(`<div lang="${L}">([\\s\\S]*?)</div>`));
  t(`${L}: trei paragrafe etichetate`, !!d && (d[1].match(/<p><strong>[^<]+<\/strong> [^<]{25,}<\/p>/g) || []).length === 3);
}
t('regula CSS pentru html[lang] și rezerva en', /html\[lang\^="ro"\] \.ced>div\[lang="ro"\]/.test(h) && /\.ced>div\[lang="en"\]/.test(h));
t('fără script nou în bloc', !/<script/i.test(body));
console.log(`\n${ok} reușite, ${bad} eșuate`); process.exit(bad ? 1 : 0);
