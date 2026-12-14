/*
 * stat-card: the pattern's markup is the StatCard markup the pinned theme renders for its reference case (markup/reference.json,
 * key statCard). Fails when they differ, so the pattern can't drift from the theme's StatCard while it still exists there.
 * The file's leading comment (its header) isn't markup and is left out of the comparison.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const ref = JSON.parse(readFileSync(join(ROOT, 'node_modules', 'marccent-theme', 'markup', 'reference.json'), 'utf8'));
const cases = ref.statCard ?? [];
if (cases.length !== 1) {
  console.log(`FAIL statCard: expected one reference case in the pinned theme, got ${cases.length}`);
  process.exit(1);
}
const expected = cases[0].html;
const file = readFileSync(join(ROOT, 'patterns', 'stat-card.html'), 'utf8');
const markup = file.replace(/^<!--[\s\S]*?-->\n/, '').replace(/\n$/, '');
if (markup !== expected) {
  console.log('FAIL patterns/stat-card.html: the markup is not the theme\'s statCard reference markup');
  process.exit(1);
}
console.log(`ok   patterns/stat-card.html: the reference markup (${expected.length} characters)`);
