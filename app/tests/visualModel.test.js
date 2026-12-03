import { test } from 'node:test';
import assert from 'node:assert/strict';
import { computeSimulation, INITIAL_PARAMS, PARAM_LIMITS } from '../src/lib/simulationEngine.js';
import { buildVisualModel, explainScenario, formatMetric, graphDefinitions, sceneScale, sceneTicks, SCALE_RUNGS } from '../src/lib/visualModel.js';

const model = (patch = {}) => {
  const p = { ...INITIAL_PARAMS, ...patch };
  return buildVisualModel(p, computeSimulation(p));
};
test('city shares the engine projection, same EUR scale and signed values', () => {
  const m = model();
  assert.equal(m.buildings.length, 26);
  assert.equal(m.buildings.find(b => b.id === 'net-12').value, -2200);
  assert.equal(m.buildings.find(b => b.id === 'capacity-12').value, 3600);
  assert.equal(m.buildings.find(b => b.id === 'net-0').value, -1000);
  assert.ok(m.buildings.every(b => b.unit === '€' && Number.isFinite(b.height)));
  assert.ok(m.buildings.find(b => b.id === 'net-12').height < 0);
  assert.equal(m.buildings.find(b => b.id === 'capacity-0').height, 0);
});
test('cash realization updates both scenes from the same results', () => {
  const m = model({ tauxRealisation: 100 });
  assert.equal(m.buildings.find(b => b.id === 'net-12').value, 1400);
  assert.equal(m.nodes.find(n => n.id === 'net').value, 200);
  assert.equal(m.nodes.find(n => n.id === 'roi').value, 140);
  assert.equal(m.nodes.find(n => n.id === 'payback').value, 5);
});
test('zero setup and zero volume preserve undefined values and negative costs', () => {
  const m = model({ volume: 0, investissement: 0 });
  assert.equal(m.nodes.find(n => n.id === 'roi').value, null);
  assert.equal(m.nodes.find(n => n.id === 'payback').value, null);
  assert.equal(m.nodes.find(n => n.id === 'net').value, -100);
  assert.ok(m.nodes.every(n => Number.isFinite(n.radius)));
  const positive = model({ investissement: 0, tauxRealisation: 100 });
  assert.equal(positive.nodes.find(n => n.id === 'payback').value, 0);
});
test('slower target remains a capacity loss, IDs and layout are deterministic', () => {
  const a = model(); const b = model({ tempsCible: 60 });
  assert.equal(b.nodes.find(n => n.id === 'hours').value, -50);
  assert.equal(b.buildings.find(n => n.id === 'capacity-12').value, -18000);
  assert.deepEqual(a.nodes.map(n => [n.id, n.position]), b.nodes.map(n => [n.id, n.position]));
  assert.deepEqual(a.buildings.map(n => n.id), b.buildings.map(n => n.id));
});
test('horizon changes month count, no orphan graph edges or fabricated topology', () => {
  const m = model({ horizon: 1 });
  assert.equal(m.buildings.length, 4);
  const ids = new Set(m.nodes.map(n => n.id));
  assert.ok(m.links.every(l => ids.has(l.source) && ids.has(l.target)));
  assert.deepEqual(m.links, graphDefinitions.links);
  assert.ok(m.links.some(l => l.source === 'rate' && l.target === 'gross'));
  assert.ok(!m.links.some(l => l.source === 'volume' && l.target === 'rate'));
});

test('scale depends only on the criteria; a rung change never shrinks towers by more than 20 %', () => {
  assert.equal(model().scale, 3900);                                           // capacity 3 600 €
  assert.equal(model({ coutHoraire: 15 }).scale, 2200);                        // net cumul −2 200 € dominates
  assert.equal(model({ coutHoraire: 60 }).scale, 8200);
  assert.equal(model({ horizon: 60 }).scale, 18000);
  const at = max => sceneScale({ projection: [{ netCumule: -max, capaciteCumulee: 0 }] });
  assert.deepEqual([0, 1000, 1001, 4000, 25000, 25001, 72e6].map(at), [1000, 1000, 1200, 4700, 27000, 27000, 82e6]);
  const rungs = [...SCALE_RUNGS, 10];
  for (let i = 1; i < rungs.length; i++) assert.ok(rungs[i] / rungs[i - 1] <= 1.25 + 1e-9, `${rungs[i - 1]} → ${rungs[i]}`);
  // Growing the volume: the tallest tower never loses more than 20 % of its height between two slider steps.
  let before = null;
  for (let v = 0; v <= 2000; v += 10) {
    const m = model({ volume: v, tauxRealisation: 100 }), h = Math.max(...m.buildings.map(b => Math.abs(b.height)));
    if (before !== null && h < before) assert.ok(h >= 0.8 * before - 1e-9, `volume ${v}: ${before} → ${h}`);
    before = h;
  }
});
test('axis marks use a round step and stay within the scale', () => {
  assert.deepEqual(sceneTicks(3900), [0, 1000, 2000, 3000, -1000]);
  assert.deepEqual(sceneTicks(18000), [0, 5000, 10000, 15000, -5000]);
  for (const k of [1e3, 1e4, 1e5]) for (const r of SCALE_RUNGS) {
    const t = sceneTicks(Math.round(r * k)), up = t.filter(v => v > 0);
    assert.ok(up.length >= 1 && up.length <= 4 && Math.max(...up) <= Math.round(r * k), `${r * k}: ${t}`);
  }
});

// q14-B3: 28 pairs × {min, default, max}², against formulas written here (not the engine).
const keys = Object.keys(INITIAL_PARAMS), values = k => [PARAM_LIMITS[k].min, INITIAL_PARAMS[k], PARAM_LIMITS[k].max];
const near = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
const configs = keys.flatMap((a, i) => keys.slice(i + 1).flatMap(b => values(a).flatMap(x => values(b).map(y => ({ ...INITIAL_PARAMS, [a]: x, [b]: y })))));
test('252 paired configurations: engine = independent oracle, finite heights, correct signs', () => {
  assert.equal(configs.length, 252);
  for (const p of configs) {
    const r = computeSimulation(p), cap = p.volume * (p.tempsInitial - p.tempsCible) / 60 * p.coutHoraire, net = (cap > 0 ? cap * p.tauxRealisation / 100 : cap) - p.coutRecurrent;
    const total = net * p.horizon - p.investissement, m = buildVisualModel(p, r);
    assert.ok(near(r.capaciteValorisee, cap) && near(r.netMensuel, net) && near(r.cumul, total), JSON.stringify(p));
    assert.ok(p.investissement > 0 ? near(r.roiTheorique, 100 * total / p.investissement) : r.roiTheorique === null);
    assert.ok(net > 0 ? near(r.delai, p.investissement / net) : r.delai === null);
    assert.equal(m.buildings.length, 2 * (p.horizon + 1));
    for (const b of m.buildings) {
      const v = b.series === 'capacity' ? cap * b.month : net * b.month - p.investissement;
      assert.ok(near(b.value, v) && near(b.height, 4 * v / m.scale) && Math.abs(b.height) <= 4 + 1e-9, `${b.id} ${JSON.stringify(p)}`);
    }
  }
});
test('252 paired configurations: the « sans effet » notes are exactly true', () => {
  const series = (p, s) => buildVisualModel({ ...p }, computeSimulation(p)).buildings.filter(b => b.series === s).map(b => b.value);
  const same = (a, b) => a.every((v, i) => near(v, b[i]));
  for (const p of configs) {
    const e = explainScenario(p, computeSimulation(p));
    for (const k of ['volume', 'tempsInitial', 'tempsCible', 'coutHoraire', 'tauxRealisation']) {
      const others = [PARAM_LIMITS[k].min, 7, PARAM_LIMITS[k].max].filter(v => v !== p[k]).map(v => ({ ...p, [k]: v }));
      assert.equal(e.noEffectOnNet.includes(k), others.every(q => same(series(p, 'net'), series(q, 'net'))), `net ${k} ${JSON.stringify(p)}`);
      if (k !== 'tauxRealisation') assert.equal(e.noEffectOnCapacity.includes(k), others.every(q => same(series(p, 'capacity'), series(q, 'capacity'))), `cap ${k} ${JSON.stringify(p)}`);
    }
    assert.doesNotMatch(e.text + e.notes.join(' '), /NaN|Infinity|[^\d]-0 /);
  }
});
test('loss, break-even and profit are worded strictly; −0 is never displayed', () => {
  const say = patch => { const p = { ...INITIAL_PARAMS, ...patch }; return explainScenario(p, computeSimulation(p)).text; };
  assert.match(say({ investissement: 0, coutRecurrent: 0 }), /exactement à zéro/);
  assert.match(say({ investissement: 0, tauxRealisation: 100 }), /équilibre au mois 0, bénéfice dès le mois 1/);
  assert.match(say({ tauxRealisation: 100 }), /équilibre exact \(0 €\) au mois 5, bénéfice ensuite/);
  assert.match(say({ tauxRealisation: 100, investissement: 1250 }), /au-dessus du zéro au mois 7/);
  assert.match(say({ tauxRealisation: 100, investissement: 2400 }), /équilibre exact \(0 €\) au mois 12/);
  assert.match(say({ tauxRealisation: 100, investissement: 30000 }), /au-delà de l'horizon/);
  assert.match(say({ coutRecurrent: 0 }), /constant et reste sous le zéro/);
  assert.equal(formatMetric(-0, '€'), '0 €');
});
