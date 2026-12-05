import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PILOT, generatePilotData } from '../src/data/cases/sinistresPilote.js';
import { computePilotKpis, median } from '../src/lib/pilotKpis.js';
import { computeSimulation, INITIAL_PARAMS } from '../src/lib/simulationEngine.js';
import { DATA_DIR, openDb, queries, toInsertSql } from '../tools/pilot-sql.mjs';

const data = generatePilotData();
const kpis = computePilotKpis(data, PILOT);
const close = (a, b, tol = 0.006) => assert.ok(Math.abs(a - b) <= tol, `${a} ≠ ${b}`);

test('committed donnees.sql is exactly what the generator produces', () => {
  assert.equal(readFileSync(DATA_DIR + 'donnees.sql', 'utf8').replace(/\r\n/g, '\n'), toInsertSql(data));
});

test('data respects the schema: keys, checks and foreign keys', async () => {
  const db = await openDb(data);
  assert.deepEqual(db.prepare('PRAGMA foreign_key_check').all(), []);
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM dossier').get().n, data.dossiers.length);
  // Every closed dossier has its 5 steps, no open dossier has any.
  const bad = db.prepare(`SELECT COUNT(*) AS n FROM dossier d
    WHERE (d.date_decision IS NOT NULL) <> ((SELECT COUNT(*) FROM temps_passe t WHERE t.dossier_id = d.dossier_id) = 5)`).get().n;
  assert.equal(bad, 0);
});

test('query 1 (KPI-01, difference in differences) matches the dashboard', async () => {
  const db = await openDb(data);
  const [p, t] = db.prepare(queries()[0].sql).all();
  close(p.minutes_reference, kpis.windows.pilote.reference.kpi01);
  close(p.minutes_fin, kpis.windows.pilote.fin.kpi01);
  close(t.minutes_fin, kpis.windows.temoin.fin.kpi01);
  close(p.effet_attribuable, kpis.effect.kpi01.attribuable);
  assert.equal(p.dossiers_fin, kpis.windows.pilote.fin.clos);
});

test('query 2 (KPI-02, working-day median) matches the dashboard', async () => {
  const db = await openDb(data);
  for (const r of db.prepare(queries()[1].sql).all()) {
    assert.equal(r.delai_median_jours_ouvres, kpis.windows[r.groupe][r.fenetre].kpi02, `${r.groupe} ${r.fenetre}`);
  }
});

test('query 3 (decision) matches the dashboard month by month and gives the same verdict', async () => {
  const db = await openDb(data);
  const rows = db.prepare(queries()[2].sql).all();
  assert.deepEqual(rows.map(r => r.mois), PILOT.pilot);
  rows.forEach((r, i) => close(r.kpi06_mois, kpis.kpi06Monthly[i].kpi06, 0.051));
  close(rows[0].kpi06_trois_derniers_mois, kpis.windows.pilote.fin.kpi06, 0.051);
  close(rows[0].kpi07_trois_derniers_mois, kpis.windows.pilote.fin.kpi07, 0.051);
  assert.equal(kpis.verdict, 'Généraliser');
  assert.equal(kpis.verdictLabel, "Étendre l'outil à toutes les équipes");
  assert.match(rows[0].decision, /^Généraliser/);
});

test('the pitfalls named in the queries are real on this data', async () => {
  const db = await openDb(data);
  // Averaging step rows instead of dossiers gives the time of one step, not of a dossier.
  const perRow = db.prepare('SELECT AVG(minutes) AS m FROM temps_passe').get().m;
  assert.ok(perRow < 7, `average per row ${perRow}`);
  // Counting correction rows instead of dossiers overstates KPI-07.
  const rowsCount = db.prepare('SELECT COUNT(*) AS n FROM correction').get().n;
  const dossiersCount = db.prepare('SELECT COUNT(DISTINCT dossier_id) AS n FROM correction').get().n;
  assert.ok(rowsCount > dossiersCount);
  // The control cell matters: the raw drop overstates the attributable one.
  assert.ok(kpis.effect.kpi01.pilote < kpis.effect.kpi01.attribuable);
});

test('decision rule: same data with less reallocation gives "prolonger", without any gives "arrêter"', () => {
  const scaled = f => computePilotKpis({ ...data, reaffectations: data.reaffectations.map(r => ({ ...r, heures: r.heures * f })) }, PILOT);
  assert.equal(scaled(0.7).verdict, 'Prolonger et corriger');
  assert.equal(scaled(0).verdict, 'Arrêter');
  assert.equal(scaled(0).verdictShort, 'Arrêter le pilote');
  const moreCorrections = computePilotKpis({ ...data, corrections: data.dossiers.filter(d => d.pre_rempli).map((d, i) => ({ correction_id: i + 1, dossier_id: d.dossier_id, champ: 'description' })) }, PILOT);
  assert.equal(moreCorrections.verdict, 'Prolonger et corriger');
});

test('measured values injected in the atelier keep the verdict consistent with the simulator', () => {
  const { tempsCible, tauxRealisation } = kpis.injection;
  assert.equal(tempsCible, 24);
  assert.equal(tauxRealisation, 65);
  const sim = computeSimulation({ ...INITIAL_PARAMS, tempsCible, tauxRealisation });
  assert.ok(sim.netMensuel > 0 && sim.cumul >= 0, 'généraliser = investissement remboursé en 12 mois');
});

test('median helper', () => {
  assert.equal(median([3, 1, 2]), 2);
  assert.equal(median([4, 1, 3, 2]), 2.5);
  assert.equal(median([]), null);
});
