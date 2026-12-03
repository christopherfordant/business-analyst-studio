// Fictional pilot data <-> SQL (lot 4). Uses node:sqlite (built into Node 22.13+ without flag), no extra dependency.
//   node tools/pilot-sql.mjs           run the 3 queries of docs/cas-sinistres/donnees/requetes and print the results
//   node tools/pilot-sql.mjs --export  rewrite docs/cas-sinistres/donnees/donnees.sql from the generator
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { generatePilotData } from '../src/data/cases/sinistresPilote.js';

export const DATA_DIR = fileURLToPath(new URL('../../docs/cas-sinistres/donnees/', import.meta.url));
const TABLES = ['cellule', 'gestionnaire', 'calendrier', 'dossier', 'temps_passe', 'correction', 'appel_suivi', 'reaffectation'];
const KEYS = { temps_passe: 'temps', appel_suivi: 'appels', correction: 'corrections', reaffectation: 'reaffectations', cellule: 'cellules', gestionnaire: 'gestionnaires', dossier: 'dossiers', calendrier: 'calendrier' };

const lit = v => (v === null ? 'NULL' : typeof v === 'number' ? String(v) : `'${String(v).replace(/'/g, "''")}'`);

export function toInsertSql(data) {
  const out = ['-- Données fictives du pilote, générées par app/src/data/cases/sinistresPilote.js (graine fixe).',
    '-- Ne pas modifier à la main : node app/tools/pilot-sql.mjs --export', 'BEGIN;'];
  for (const table of TABLES) {
    const rows = data[KEYS[table]];
    const cols = Object.keys(rows[0]);
    out.push(`INSERT INTO ${table} (${cols.join(', ')}) VALUES`);
    out.push(rows.map(r => `(${cols.map(c => lit(r[c])).join(',')})`).join(',\n') + ';');
  }
  out.push('COMMIT;');
  return out.join('\n') + '\n';
}

export async function openDb(data = generatePilotData()) {
  const { DatabaseSync } = await import('node:sqlite');
  const db = new DatabaseSync(':memory:');
  db.exec(readFileSync(DATA_DIR + 'schema.sql', 'utf8'));
  db.exec(toInsertSql(data));
  return db;
}

export function queries() {
  const dir = DATA_DIR + 'requetes/';
  return readdirSync(dir).filter(f => f.endsWith('.sql')).sort().map(f => ({ file: f, sql: readFileSync(dir + f, 'utf8') }));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  if (process.argv.includes('--export')) {
    writeFileSync(DATA_DIR + 'donnees.sql', toInsertSql(generatePilotData()));
    console.log('donnees.sql écrit');
  } else {
    const db = await openDb();
    for (const q of queries()) { console.log(`\n== ${q.file}`); console.table(db.prepare(q.sql).all()); }
  }
}
