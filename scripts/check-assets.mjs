// Confere se todo arquivo local referenciado em src/index.html e src/styles.css existe.
// Também lista assets que estão em src/assets mas não são usados (aviso, não falha).
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const SRC = fileURLToPath(new URL('../src/', import.meta.url));
const html = readFileSync(join(SRC, 'index.html'), 'utf8');
const css = readFileSync(join(SRC, 'styles.css'), 'utf8');
const js = readFileSync(join(SRC, 'app.js'), 'utf8');

const refs = new Set();
for (const [, u] of html.matchAll(/(?:src|href|poster)="([^"#?]+)"/g)) refs.add(u);
for (const [, u] of css.matchAll(/url\(["']?([^"')?#]+)["']?\)/g)) refs.add(u);
const locais = [...refs].filter((u) => !/^(https?:|mailto:|tel:|data:|\/\/)/.test(u));

const faltando = locais.filter((u) => !existsSync(join(SRC, u.replace(/^\//, ''))));
if (faltando.length) {
  console.error('Arquivos referenciados que não existem:\n  ' + faltando.join('\n  '));
  process.exit(1);
}

const walk = (d) => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
const todos = walk(join(SRC, 'assets')).map((p) => relative(SRC, p)).filter((p) => !p.endsWith('.DS_Store'));
const usados = (html + css + js);
const sobrando = todos.filter((p) => !usados.includes(p.split('/').pop()));
if (sobrando.length) console.warn('Aviso: assets sem uso:\n  ' + sobrando.join('\n  '));

console.log(`OK: ${locais.length} referências locais conferidas.`);
