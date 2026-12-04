#!/usr/bin/env node
// Passerelle de vérification : un seul point d'entrée pour tous les contrôles du dépôt.
// Chaque contrôle écrit son journal complet dans .qa/runs/<horodatage>-<profil>/<contrôle>.log ;
// la console ne montre qu'une ligne par contrôle. Le détail se lit dans le fichier, au besoin.
//
//   node tools/gate.mjs quick           unit, build, classes, links, json, pdf, detect, hygiene
//   node tools/gate.mjs full            quick + e2e (Playwright)
//   node tools/gate.mjs <contrôle>...   contrôles choisis, dans l'ordre donné
//   node tools/gate.mjs shots <tag> [route...]   captures pleine page (mouvement réduit) dans .qa/shots/<tag>/
//   node tools/gate.mjs diff <tagA> <tagB>       écart en pixels entre deux séries (tolérance QA_FUZZ, 1 % par défaut)
//   node tools/gate.mjs deploy          dernier déploiement GitHub Pages et version servie en ligne
//   node tools/gate.mjs last            rappelle le résumé du dernier passage
//
// Code de sortie : 0 si aucun contrôle n'échoue (un avertissement ne fait pas échouer), 1 sinon, 2 usage, 3 passage déjà en cours.
// Rétention : 20 passages, 6 séries de captures ; .qa/ n'est pas versionné.
// Référence des écarts connus et acceptés : tools/gate-baseline.json. Un écart nouveau échoue.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const APP = path.join(ROOT, 'app');
const QA = path.join(ROOT, '.qa');
const WIN = process.platform === 'win32';
const BASELINE = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'gate-baseline.json'), 'utf8'));
const DEMO = 'https://christopherfordant.github.io/business-analyst-studio/';

const run = (cmd, args, opts = {}) => {
  const t = Date.now();
  const r = spawnSync(cmd, args, { cwd: opts.cwd || ROOT, encoding: 'utf8', shell: WIN, maxBuffer: 64 * 1024 * 1024, env: { ...process.env, FORCE_COLOR: '0', NO_COLOR: '1', ...opts.env }, timeout: opts.timeout || 15 * 60 * 1000 });
  return { code: r.status ?? 1, out: `${r.stdout || ''}${r.stderr || ''}${r.error ? `\n${r.error}` : ''}`, ms: Date.now() - t };
};
const strip = s => s.replace(/\x1b\[[0-9;]*m/g, '');
// trimEnd seulement : « git status --porcelain » commence parfois par une espace qui fait partie du format.
const git = (...a) => run('git', a).out.trimEnd();

// ---------- contrôles ----------
const CHECKS = {
  unit() {
    const r = run('npm', ['test'], { cwd: APP });
    const n = k => Number((strip(r.out).match(new RegExp(`ℹ ${k} (\\d+)`)) || [])[1] ?? NaN);
    const pass = n('pass'), fail = n('fail');
    return { status: r.code === 0 && fail === 0 ? 'pass' : 'fail', metric: `${pass}/${pass + fail}`, log: r.out, ms: r.ms };
  },
  build() {
    const r = run('npm', ['run', 'build'], { cwd: APP });
    const dir = path.join(APP, 'dist', 'assets');
    const js = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.js')).map(f => [f, fs.statSync(path.join(dir, f)).size]).sort((a, b) => b[1] - a[1]) : [];
    const big = js[0] ? `${js[0][0].replace(/-[\w-]{8}\.js$/, '')} ${(js[0][1] / 1024).toFixed(0)} ko` : '?';
    // L'avertissement de taille du module 3D est connu et accepté (three.js, chargé à la demande) ; tout autre avertissement compte.
    const rest = strip(r.out).replace(/\(!\) Some chunks are larger[\s\S]*?chunkSizeWarningLimit\./, '');
    const warn = /\(!\)|\bwarn(ing)?\b/i.test(rest);
    return { status: r.code !== 0 ? 'fail' : warn ? 'warn' : 'pass', metric: `plus gros module : ${big}`, log: r.out + '\n' + js.map(([f, s]) => `${s}\t${f}`).join('\n'), ms: r.ms };
  },
  e2e() {
    const before = new Set(git('status', '--porcelain', '--', 'artifacts').split('\n').filter(Boolean));
    const r = run('npx', ['playwright', 'test'], { cwd: APP, timeout: 30 * 60 * 1000 });
    const res = path.join(ROOT, 'artifacts', 'atelier-3d', 'playwright-results.json');
    let metric = '?', status = r.code === 0 ? 'pass' : 'fail', detail = '';
    if (fs.existsSync(res)) {
      const j = JSON.parse(fs.readFileSync(res, 'utf8'));
      const s = j.stats || {};
      const tests = [];
      const walk = suite => { (suite.specs || []).forEach(sp => sp.tests.forEach(t => tests.push({ title: `${sp.file}:${sp.line} ${sp.title}`, status: t.status, retries: t.results.length - 1 }))); (suite.suites || []).forEach(walk); };
      (j.suites || []).forEach(walk);
      metric = `${s.expected}/${s.expected + s.unexpected + s.flaky} réussis, ${s.flaky} instable(s), ${s.skipped} ignoré(s), ${(s.duration / 60000).toFixed(1)} min`;
      if (s.unexpected) status = 'fail'; else if (s.flaky) status = 'warn';
      detail = tests.filter(t => t.status !== 'expected').map(t => `${t.status.toUpperCase()} ${t.title}`).join('\n');
    }
    // Les tests réécrivent des preuves suivies par git : on les remet en état et on le dit.
    const after = git('status', '--porcelain', '--', 'artifacts').split('\n').filter(Boolean).filter(l => !before.has(l));
    const restored = after.filter(l => l.startsWith(' M')).map(l => l.slice(3));
    if (restored.length) run('git', ['checkout', '--', ...restored]);
    return { status, metric: metric + (restored.length ? `, ${restored.length} preuve(s) remise(s) en état` : ''), detail, log: r.out + (restored.length ? `\nRemis en état : ${restored.join(', ')}` : ''), ms: r.ms };
  },
  classes() {
    const files = ['src/App.jsx', ...['components', 'components/app/pages'].flatMap(d => fs.readdirSync(path.join(APP, 'src', d), { withFileTypes: true }).flatMap(e => e.isDirectory() && d === 'components' ? fs.readdirSync(path.join(APP, 'src', d, e.name)).filter(f => f.endsWith('.jsx')).map(f => `src/${d}/${e.name}/${f}`) : e.isFile() && e.name.endsWith('.jsx') ? [`src/${d}/${e.name}`] : []))];
    const r = run('node', ['tools/class-check.mjs', ...files], { cwd: APP });
    const found = strip(r.out).split('\n').filter(l => /\.jsx: /.test(l)).flatMap(l => { const [f, cls] = l.split(': '); return cls.trim().split(/\s+/).map(c => `${f.replace(/\\/g, '/')} ${c}`); });
    const known = new Set(BASELINE.classes);
    const fresh = found.filter(x => !known.has(x));
    return { status: fresh.length ? 'fail' : 'pass', metric: `${found.length} classe(s) sans règle, ${fresh.length} nouvelle(s)`, detail: fresh.join('\n'), log: r.out, ms: r.ms };
  },
  links() {
    const t = Date.now();
    const mds = ['README.md', ...walkMd(path.join(ROOT, 'docs'))];
    const slug = s => s.trim().toLowerCase().replace(/[`*_]/g, '').replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/\s/g, '-');
    const anchorsOf = f => { const seen = {}; return new Set(fs.readFileSync(f, 'utf8').split('\n').filter(l => /^#{1,6} /.test(l)).map(l => { const b = slug(l.replace(/^#+ /, '')); const n = seen[b] = (seen[b] ?? -1) + 1; return n ? `${b}-${n}` : b; })); };
    const broken = [];
    for (const f of mds) {
      const src = fs.readFileSync(f, 'utf8').replace(/```[\s\S]*?```/g, '');
      for (const m of src.matchAll(/\]\(([^)\s]+)\)/g)) {
        const href = m[1];
        if (/^(https?:|mailto:)/.test(href)) continue;
        const [p, a] = href.split('#');
        const target = p ? path.resolve(path.dirname(f), decodeURI(p)) : f;
        const rel = path.relative(ROOT, f).replace(/\\/g, '/');
        if (!fs.existsSync(target)) { broken.push(`${rel} -> ${href} (fichier absent)`); continue; }
        if (a && target.endsWith('.md') && !anchorsOf(target).has(decodeURI(a))) broken.push(`${rel} -> ${href} (ancre absente)`);
      }
    }
    const known = new Set(BASELINE.links);
    const fresh = broken.filter(x => !known.has(x));
    return { status: fresh.length ? 'fail' : 'pass', metric: `${mds.length} fichiers, ${broken.length} lien(s) cassé(s), ${fresh.length} nouveau(x)`, detail: fresh.join('\n'), log: broken.join('\n') || 'aucun lien cassé', ms: Date.now() - t };
  },
  json() {
    const t = Date.now();
    const files = ['docs/context/STATE.json', 'docs/context/MANIFEST.json', 'app/package.json'];
    const bad = files.filter(f => { try { JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8')); return false; } catch { return true; } });
    return { status: bad.length ? 'fail' : 'pass', metric: `${files.length - bad.length}/${files.length} valides`, detail: bad.join('\n'), log: bad.join('\n') || 'ok', ms: Date.now() - t };
  },
  detect() {
    const bin = path.join(ROOT, '.claude', 'skills', 'impeccable', 'scripts', WIN ? 'impeccable.cmd' : 'impeccable');
    if (!fs.existsSync(bin)) return { status: 'warn', metric: 'détecteur absent', log: bin, ms: 0 };
    const r = run(bin, ['detect', '--json', 'app/src']);
    let n = NaN; try { n = JSON.parse(r.out.slice(r.out.indexOf('['))).length; } catch { /* sortie non JSON */ }
    return { status: n === 0 ? 'pass' : Number.isNaN(n) ? 'warn' : 'fail', metric: Number.isNaN(n) ? 'sortie illisible' : `${n} alerte(s) dans le code`, log: r.out, ms: r.ms };
  },
  hygiene() {
    const t = Date.now();
    const st = git('status', '--porcelain').split('\n').filter(Boolean);
    const stray = st.filter(l => l.startsWith('??') && /(^|\/)_[^/]*\.(mjs|js|jsx|py|png|md|json)$/.test(l.slice(3)));
    const tracked = st.filter(l => /^ ?M/.test(l) && l.slice(3).startsWith('artifacts/'));
    const issues = [...stray.map(l => `fichier temporaire : ${l.slice(3)}`), ...tracked.map(l => `preuve modifiée : ${l.slice(3)}`)];
    return { status: issues.length ? 'warn' : 'pass', metric: `${st.length} changement(s) en cours, ${issues.length} à vérifier`, detail: issues.join('\n'), log: st.join('\n') || 'arbre propre', ms: Date.now() - t };
  },
};
// La synthèse PDF est le premier livrable lu par un recruteur : 2 pages, et pas plus ancienne que sa source HTML.
CHECKS.pdf = () => {
  const t = Date.now();
  const html = path.join(ROOT, 'docs', 'cas-sinistres', 'synthese-ba.html'), pdf = html.replace(/\.html$/, '.pdf');
  if (!fs.existsSync(pdf)) return { status: 'fail', metric: 'synthese-ba.pdf absent', log: pdf, ms: 0 };
  const pages = (fs.readFileSync(pdf, 'latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  // Date de dernière modification selon git si le fichier est propre, sinon selon le disque.
  const when = f => { const dirty = git('status', '--porcelain', '--', f); const c = dirty ? '' : git('log', '-1', '--format=%ct', '--', f); return c ? Number(c) * 1000 : fs.statSync(f).mtimeMs; };
  const stale = when(pdf) + 1000 < when(html);
  const issues = [pages !== 2 && `${pages} page(s) au lieu de 2`, stale && 'PDF plus ancien que synthese-ba.html : relancer node tools/synthese-pdf.mjs dans app/'].filter(Boolean);
  return { status: issues.length ? 'fail' : 'pass', metric: `${pages} page(s)${stale ? ', périmé' : ', à jour'}`, detail: issues.join('\n'), log: issues.join('\n') || 'ok', ms: Date.now() - t };
};
CHECKS.deploy = () => {
  const t = Date.now();
  const r = run('gh', ['run', 'list', '--limit', '1', '--json', 'conclusion,status,displayTitle,headSha']);
  let last = {}; try { [last] = JSON.parse(r.out); } catch { /* gh absent */ }
  const html = run('curl', ['-s', `${DEMO}?v=${Date.now()}`]).out;
  const bundle = (html.match(/assets\/main-[\w-]+\.js/) || ['?'])[0];
  const ok = last.conclusion === 'success' && last.headSha?.startsWith(git('rev-parse', 'origin/main').slice(0, 7));
  return { status: ok ? 'pass' : last.status === 'in_progress' || last.status === 'queued' ? 'warn' : 'fail', metric: `${last.displayTitle || '?'} : ${last.conclusion || last.status || '?'} ; en ligne ${bundle}`, log: r.out + '\n' + bundle, ms: Date.now() - t };
};

function walkMd(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walkMd(path.join(dir, e.name)) : e.name.endsWith('.md') ? [path.join(dir, e.name)] : []);
}

const PROFILES = { quick: ['unit', 'build', 'classes', 'links', 'json', 'pdf', 'detect', 'hygiene'] };
PROFILES.full = [...PROFILES.quick.slice(0, -1), 'e2e', 'hygiene'];

// ---------- exécution ----------
const [cmd = 'quick', ...rest] = process.argv.slice(2);

if (cmd === 'last') {
  const p = path.join(QA, 'latest.txt');
  console.log(fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : 'aucun passage enregistré');
  process.exit(0);
}
if (cmd === 'shots') {
  const [tag, ...routes] = rest;
  if (!tag) { console.log('usage : gate shots <tag> [route...]'); process.exit(2); }
  const out = path.join(QA, 'shots', tag);
  fs.mkdirSync(out, { recursive: true });
  const shotsDirs = fs.readdirSync(path.join(QA, 'shots'), { withFileTypes: true }).filter(e => e.isDirectory()).map(e => [e.name, fs.statSync(path.join(QA, 'shots', e.name)).mtimeMs]).sort((x, y) => x[1] - y[1]);
  shotsDirs.slice(0, -6).filter(([n]) => n !== tag).forEach(([n]) => fs.rmSync(path.join(QA, 'shots', n), { recursive: true, force: true }));
  const r = run('node', ['tools/qa-shots.mjs', out, ...routes], { cwd: APP });
  console.log(strip(r.out).trim().split('\n').slice(-12).join('\n'));
  process.exit(r.code);
}
if (cmd === 'diff') {
  const [a, b] = rest;
  const da = path.join(QA, 'shots', a), db = path.join(QA, 'shots', b);
  if (!a || !b || !fs.existsSync(da) || !fs.existsSync(db)) { console.log('usage : gate diff <tagA> <tagB> (séries existantes dans .qa/shots/)'); process.exit(2); }
  // Tolérance par pixel (QA_FUZZ, 1 % par défaut) : ignore le lissage et le tramage des dégradés, invisibles à l'œil.
  const FUZZ = process.env.QA_FUZZ || '1%';
  let worst = 0;
  for (const f of fs.readdirSync(da).filter(f => f.endsWith('.png'))) {
    if (!fs.existsSync(path.join(db, f))) { console.log(`ABSENT ${f}`); worst = Infinity; continue; }
    const r = run('magick', ['compare', '-fuzz', FUZZ, '-metric', 'AE', path.join(da, f), path.join(db, f), path.join(QA, 'shots', `diff-${a}-${b}-${f}`)]);
    const px = Number((r.out.match(/^[\d.e+]+/) || ['NaN'])[0]);
    worst = Math.max(worst, Number.isNaN(px) ? Infinity : px);
    console.log(`${String(Number.isNaN(px) ? 'taille différente' : px).padStart(10)} px  ${f}`);
  }
  console.log(`écart maximal : ${worst} px, tolérance ${FUZZ} (comparer au bruit : gate shots deux fois sur le même code, puis gate diff)`);
  process.exit(0);
}

const names = PROFILES[cmd] || [cmd, ...rest];
const unknown = names.filter(n => !CHECKS[n]);
if (unknown.length) { console.log(`contrôle inconnu : ${unknown.join(', ')}. Contrôles : ${Object.keys(CHECKS).join(', ')} ; profils : quick, full ; outils : shots, diff, last`); process.exit(2); }

// Verrou : deux passages simultanés écriraient les mêmes résultats Playwright et le même latest.txt.
const LOCK = path.join(QA, 'lock');
fs.mkdirSync(QA, { recursive: true });
if (fs.existsSync(LOCK)) {
  const pid = Number(fs.readFileSync(LOCK, 'utf8'));
  let alive = false; try { process.kill(pid, 0); alive = true; } catch { /* processus terminé : verrou périmé */ }
  if (alive) { console.log(`passage déjà en cours (processus ${pid}) ; attendre sa fin ou supprimer .qa/lock s'il est bloqué`); process.exit(3); }
}
fs.writeFileSync(LOCK, String(process.pid));
process.on('exit', () => { try { fs.unlinkSync(LOCK); } catch { /* déjà retiré */ } });
// Rétention : garder les 20 derniers passages et les 6 dernières séries de captures.
const prune = (d, keep) => { if (!fs.existsSync(d)) return; fs.readdirSync(d, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name).sort().slice(0, -keep).forEach(n => fs.rmSync(path.join(d, n), { recursive: true, force: true })); };
prune(path.join(QA, 'runs'), 20);

const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
const dir = path.join(QA, 'runs', `${stamp}-${PROFILES[cmd] ? cmd : names.join('+')}`);
fs.mkdirSync(dir, { recursive: true });
const results = [];
for (const name of names) {
  const res = CHECKS[name]();
  fs.writeFileSync(path.join(dir, `${name}.log`), strip(res.log || ''));
  results.push({ check: name, status: res.status, metric: res.metric, seconds: +(res.ms / 1000).toFixed(1), detail: res.detail || '', log: path.relative(ROOT, path.join(dir, `${name}.log`)).replace(/\\/g, '/') });
  const line = `${res.status.toUpperCase().padEnd(4)} ${name.padEnd(8)} ${res.metric} (${(res.ms / 1000).toFixed(1)} s)`;
  console.log(line);
  if (res.detail) console.log(res.detail.split('\n').slice(0, 5).map(l => `       ${l}`).join('\n'));
}
const failed = results.filter(r => r.status === 'fail').length, warned = results.filter(r => r.status === 'warn').length;
const meta = { profile: cmd, commit: git('rev-parse', '--short', 'HEAD'), branch: git('rev-parse', '--abbrev-ref', 'HEAD'), node: process.version, renderer: process.env.PW_SWIFTSHADER === '1' ? 'swiftshader' : 'gpu', date: new Date().toISOString(), failed, warned };
fs.writeFileSync(path.join(dir, 'summary.json'), JSON.stringify({ ...meta, results }, null, 2));
const verdict = `${failed ? 'ÉCHEC' : warned ? 'RÉUSSI avec avertissement(s)' : 'RÉUSSI'} — ${results.length} contrôle(s), ${failed} échec(s), ${warned} avertissement(s) — ${meta.commit} ${meta.branch} — détail : ${path.relative(ROOT, dir).replace(/\\/g, '/')}/`;
console.log(verdict);
fs.writeFileSync(path.join(QA, 'latest.txt'), results.map(r => `${r.status.toUpperCase().padEnd(4)} ${r.check.padEnd(8)} ${r.metric}`).join('\n') + '\n' + verdict + '\n');
process.exit(failed ? 1 : 0);
