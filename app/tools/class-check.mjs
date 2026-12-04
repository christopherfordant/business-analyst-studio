// Lists className tokens used in the given JSX files that no stylesheet defines.
// index.css is a frozen utility build; since the audit fixes, Tailwind 3.4.17 also compiles the utilities
// the sources use (src/tailwind.css), so its output counts too. A class with no rule still renders nothing.
// Usage: node tools/class-check.mjs src/App.jsx src/components/journey/*.jsx
import fs from 'node:fs';
import path from 'node:path';
import postcss from 'postcss';
import tailwindcss from 'tailwindcss';
import config from '../tailwind.config.js';
const compiled = (await postcss([tailwindcss(config)]).process('@tailwind utilities;', { from: undefined })).css;
const css = [...['src/index.css', ...fs.readdirSync('src', { recursive: true }).filter(f => f.endsWith('.css')).map(f => path.join('src', f))]
  .map(f => fs.readFileSync(f, 'utf8')), compiled].join('\n');
const escape = t => t.replace(/([:\[\]#\/.%()!,])/g, '\\$1');
let missing = 0;
for (const file of process.argv.slice(2)) {
  const src = fs.readFileSync(file, 'utf8'), tokens = new Set();
  for (const m of src.matchAll(/className=(?:"([^"]*)"|\{`([^`]*)`\})/g)) {
    const raw = (m[1] ?? m[2]).replace(/\$\{[^}]*\}/g, ' ');
    raw.split(/\s+/).filter(Boolean).forEach(t => tokens.add(t));
  }
  for (const m of src.matchAll(/"([a-z][\w:-]*(?:\[[^\]"]+\])?[\w\/-]*)"/g)) if (/^(bg|text|border|hover|font|p[xy]?|m[xy]?|w|h|rounded|is)-/.test(m[1])) tokens.add(m[1]);
  const lost = [...tokens].filter(t => !css.includes('.' + escape(t)) && !css.includes('.' + t));
  if (lost.length) { missing += lost.length; console.log(`${file}: ${lost.join(' ')}`); }
}
console.log(missing ? `${missing} classe(s) sans règle CSS` : 'toutes les classes ont une règle CSS');
process.exit(missing ? 1 : 0);
