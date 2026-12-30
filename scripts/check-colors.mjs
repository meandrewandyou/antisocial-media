// Fails if any category's text colour is below WCAG AA (4.5:1) on its card colour.
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../src/data/categories.ts', import.meta.url), 'utf8');
const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
  .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
const bgs = new Map(); let bad = 0;
for (const [, id, bg, fg] of src.matchAll(/^\s+c\('(\w+)'.*?'(#\w{6})', '(#\w{6})'/gm)) {
  const [a, b] = [lum(bg), lum(fg)].sort((x, y) => y - x);
  const r = (a + 0.05) / (b + 0.05);
  if (r < 4.5) { bad++; console.error(`${id}: contrast ${r.toFixed(2)}`); }
  if (bgs.has(bg)) { bad++; console.error(`${id}: same background as ${bgs.get(bg)}`); }
  bgs.set(bg, id);
}
console.log(`${bgs.size} palettes checked, ${bad} problems`);
process.exit(bad ? 1 : 0);
