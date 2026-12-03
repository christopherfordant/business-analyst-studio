import { test } from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_PARAMS, computeSimulation } from '../src/lib/simulationEngine.js';
import { ATELIER_CONTRACT, PARAM_KEYS, checkCase, assertCase, paramMeta } from '../src/lib/atelierContract.js';
import { buildVisualModel } from '../src/lib/visualModel.js';
import { sinistresCase } from '../src/data/cases/sinistres.js';
import { TRACEABILITY, KPIS, IRRITANTS, CRITERIA, OPTIONS, optionScore } from '../src/data/cases/sinistresJourney.js';

// A second, test-only case: proves a new case is pure data (no component or engine change).
const notesDeFrais = {
  contract: ATELIER_CONTRACT, id: 'notes-de-frais', title: 'Traitement des notes de frais', shortTitle: 'Notes de frais',
  summary: 'Cas de test du contrat.', fictional: true, item: { singular: 'note', plural: 'notes' },
  defaults: { volume: 400, tempsInitial: 12, tempsCible: 5, coutHoraire: 35, coutRecurrent: 300, investissement: 6000, tauxRealisation: 50, horizon: 24 },
  params: Object.fromEntries(PARAM_KEYS.map(k => [k, { label: `Libellé ${k}`, unit: k === 'volume' ? 'notes/mois' : 'u', help: `Aide ${k}` }])),
};

test('claims case satisfies atelier-case/1 and keeps the engine defaults', () => {
  assert.deepEqual(checkCase(sinistresCase), []);
  assert.deepEqual(sinistresCase.defaults, INITIAL_PARAMS);
  assert.equal(paramMeta(sinistresCase, 'volume').unit, 'dossiers/mois');
  assert.equal(paramMeta(sinistresCase, 'volume').max, 2000); // engine limits kept
});

test('a second case is accepted and changes only wording, never figures', () => {
  assert.deepEqual(checkCase(notesDeFrais), []);
  const results = computeSimulation(notesDeFrais.defaults);
  const model = buildVisualModel(notesDeFrais.defaults, results, notesDeFrais);
  const plain = buildVisualModel(notesDeFrais.defaults, results);
  assert.equal(model.nodes.find(n => n.id === 'volume').unit, 'notes/mois');
  assert.deepEqual(model.nodes.map(n => n.value), plain.nodes.map(n => n.value));
  assert.deepEqual(model.buildings, plain.buildings);
});

test('contract violations are reported', () => {
  assert.match(checkCase({ ...sinistresCase, contract: 'atelier-case/0' }).join(), /contrat attendu/);
  const { horizon, ...partial } = sinistresCase.params;
  assert.match(checkCase({ ...sinistresCase, params: partial }).join(), /paramètre incomplet : horizon/);
  assert.match(checkCase({ ...sinistresCase, defaults: { ...sinistresCase.defaults, volume: 99999 } }).join(), /hors limites : volume/);
  assert.throws(() => assertCase({}), /Cas invalide/);
});

test('option scores match recommandation.md and the pilot stays first under ±10 weight shifts', () => {
  const score = Object.fromEntries(OPTIONS.map(o => [o.id, optionScore(o)]));
  assert.deepEqual(score, { A: 56, E: 67, B: 75, C: 52, D: 68 });
  const eligible = OPTIONS.filter(o => !o.failed);
  let minLead = Infinity;
  for (const a of CRITERIA) for (const b of CRITERIA) {
    if (a === b) continue;
    const shifted = CRITERIA.map(c => ({ ...c, weight: c.weight + (c === a ? 10 : c === b ? -10 : 0) }));
    const ranked = eligible.map(o => ({ id: o.id, s: optionScore(o, shifted) })).sort((x, y) => y.s - x.s);
    assert.equal(ranked[0].id, 'B');
    minLead = Math.min(minLead, ranked[0].s - ranked[1].s);
  }
  assert.equal(minLead, 2);
});

test('traceability covers US-01 to US-10 once, with known needs, indicators and screens', () => {
  assert.deepEqual(TRACEABILITY.map(r => r.story), Array.from({ length: 10 }, (_, i) => `US-${String(i + 1).padStart(2, '0')}`));
  const anchors = new Set(['section-casestudy', 'section-atelier', 'detail-bpmn']);
  for (const r of TRACEABILITY) {
    assert.ok(IRRITANTS[r.need], r.need);
    r.kpis.forEach(k => assert.ok(KPIS[k], k));
    assert.ok(anchors.has(r.screen.anchor), r.screen.anchor);
  }
});
