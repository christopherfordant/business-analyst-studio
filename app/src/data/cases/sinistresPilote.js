/**
 * Fictional pilot dataset for the claims case (lot 4).
 *
 * Two comparable cells over 7 months: one month of reference (January 2026), then six months of pilot.
 * "C-NORD" gets the tool, "C-SUD" is the control cell (indicateurs.md, protocole de mesure).
 * The generator is seeded, so the dashboard, the SQL export (docs/cas-sinistres/donnees/donnees.sql)
 * and the tests all read exactly the same rows. Every name, date and figure is invented.
 */

export const PILOT = {
  reference: ['2026-01'],
  pilot: ['2026-02', '2026-03', '2026-04', '2026-05', '2026-06', '2026-07'],
  // Decision window: "sur les trois derniers mois" (recommandation.md).
  decision: ['2026-05', '2026-06', '2026-07'],
  extraction: '2026-08-14', // a dossier decided after this date is still open in the extract
  calendar: ['2026-01-01', '2026-09-30'],
  holidays: ['2026-01-01', '2026-04-06', '2026-05-01', '2026-05-08', '2026-05-14', '2026-05-25', '2026-07-14', '2026-08-15'],
  seed: 20260101,
};

export const STEPS = ['saisie', 'completude', 'instruction', 'decision', 'notification'];
// Minutes per step, from processus.md: AS-IS 6/8/10/3/3 = 30 min, TO-BE 4/5/10/3/2 = 24 min.
const PROFILE = { asIs: [6, 8, 10, 3, 3], toBe: [4, 5, 10, 3, 2] };
const TYPES = [['auto', 0.5], ['habitation', 0.35], ['bris_de_glace', 0.15]];
export const PREFILL_FIELDS = ['date_sinistre', 'type_sinistre', 'description', 'liste_pieces'];

// Monthly targets the rows are drawn around (index 0 = reference month). The KPIs are measured on the rows, not read from here.
const PLAN = {
  'C-NORD': {
    label: 'Cellule Nord', groupe: 'pilote', tool: true,
    minutes: [30.2, 27.6, 26.1, 25.0, 24.2, 23.8, 23.6],
    online: [0, 0.2, 0.3, 0.38, 0.45, 0.5, 0.55],
    calls: [0.45, 0.43, 0.39, 0.36, 0.33, 0.31, 0.3],
    delay: [12, 11.5, 10.5, 9.5, 8.5, 8, 7.5],
    reallocation: [0, 0.25, 0.4, 0.52, 0.62, 0.66, 0.7],
  },
  'C-SUD': {
    label: 'Cellule Sud', groupe: 'temoin', tool: false,
    minutes: [30.1, 30.2, 30.0, 29.9, 29.8, 29.6, 29.5],
    online: [0, 0, 0, 0, 0, 0, 0],
    calls: [0.45, 0.46, 0.44, 0.44, 0.43, 0.43, 0.42],
    delay: [12, 12, 11.8, 11.6, 11.5, 11.4, 11.2],
    reallocation: null,
  },
};

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const iso = d => d.toISOString().slice(0, 10);
const day = s => new Date(`${s}T00:00:00Z`);
const addDays = (s, n) => iso(new Date(day(s).getTime() + n * 86400000));

/** Calendar table: one row per day, `ouvre` = 1 on weekdays that are not public holidays. */
export function buildCalendar(p = PILOT) {
  const rows = [];
  const holidays = new Set(p.holidays);
  for (let d = p.calendar[0]; d <= p.calendar[1]; d = addDays(d, 1)) {
    const wd = day(d).getUTCDay();
    rows.push({ jour: d, ouvre: wd !== 0 && wd !== 6 && !holidays.has(d) ? 1 : 0 });
  }
  return rows;
}

export function generatePilotData(p = PILOT) {
  const rnd = mulberry32(p.seed);
  // Only exactly rounded operations (+ − × ÷, floor, round): Math.log, Math.exp or a random sort comparator
  // give different last bits or orders in Node and in browsers, and the dashboard must show the SQL figures.
  const normal = () => { let z = -6; for (let k = 0; k < 12; k++) z += rnd(); return z; }; // Irwin-Hall approximation
  const counts = (mean, trials = 4) => { let k = 0; for (let t = 0; t < trials; t++) if (rnd() < mean / trials) k++; return k; };
  const pick = weighted => { let r = rnd(); for (const [v, w] of weighted) { if ((r -= w) < 0) return v; } return weighted[weighted.length - 1][0]; };

  const calendrier = buildCalendar(p);
  const workdays = calendrier.filter(c => c.ouvre).map(c => c.jour);
  const addWorkdays = (from, n) => { let i = workdays.findIndex(d => d > from); return workdays[i + n - 1]; };
  const months = [...p.reference, ...p.pilot];

  const cellules = Object.entries(PLAN).map(([id, c]) => ({ cellule_id: id, libelle: c.label, groupe: c.groupe }));
  const gestionnaires = [];
  const dossiers = [], temps = [], corrections = [], appels = [], reaffectations = [];

  for (const [cellId, plan] of Object.entries(PLAN)) {
    const team = [1, 2, 3].map(i => `G-${cellId.slice(2, 3)}${i}`);
    team.forEach(g => gestionnaires.push({ gestionnaire_id: g, cellule_id: cellId }));

    months.forEach((mois, m) => {
      const inPilot = plan.tool && m > 0;
      const profile = inPilot ? PROFILE.toBe : PROFILE.asIs;
      const profileTotal = profile.reduce((a, b) => a + b, 0);
      const days = workdays.filter(d => d.startsWith(mois));
      const n = 100 + Math.round(normal() * 4);
      let freed = 0;

      for (let i = 1; i <= n; i++) {
        const id = `${cellId.slice(2, 3)}${mois.slice(2, 4)}${mois.slice(5)}-${String(i).padStart(3, '0')}`;
        const declared = days[Math.floor(rnd() * days.length)];
        const online = rnd() < plan.online[m];
        const complete = rnd() < (online ? 0.9 : 0.55);
        const delay = Math.max(2, Math.round(plan.delay[m] * Math.max(0.4, 1 + normal() * 0.3) - (complete ? 1 : 0)));
        const decided = addWorkdays(declared, delay);
        const open = !decided || decided > p.extraction;
        const handler = team[Math.floor(rnd() * team.length)];
        dossiers.push({
          dossier_id: id, cellule_id: cellId, type_sinistre: pick(TYPES),
          canal: online ? 'en_ligne' : rnd() < 0.8 ? 'telephone' : 'email',
          date_declaration: declared, date_decision: open ? null : decided,
          complet_premier_depot: complete ? 1 : 0, pre_rempli: online ? 1 : 0,
        });

        // Handler time is only recorded on closed dossiers (the step times are logged at closure).
        if (!open) {
          const total = Math.min(50, Math.max(15, plan.minutes[m] + normal() * 2.5));
          profile.forEach((share, s) => {
            const minutes = Math.max(1, Math.round(total * share / profileTotal));
            temps.push({ temps_id: temps.length + 1, dossier_id: id, gestionnaire_id: handler, etape: STEPS[s], minutes });
          });
          freed += (plan.minutes[0] - plan.minutes[m]) / 60;
        }

        for (let k = counts(plan.calls[m]); k > 0; k--) {
          appels.push({ appel_id: appels.length + 1, dossier_id: id, date_appel: addDays(declared, 1 + Math.floor(rnd() * delay)) });
        }

        if (online && rnd() < 0.07) {
          const fields = [...PREFILL_FIELDS];
          for (let a = fields.length - 1; a > 0; a--) { const b = Math.floor(rnd() * (a + 1)); [fields[a], fields[b]] = [fields[b], fields[a]]; }
          fields.length = rnd() < 0.2 ? 2 : 1;
          fields.forEach(champ => corrections.push({ correction_id: corrections.length + 1, dossier_id: id, champ }));
        }
      }

      if (plan.reallocation && m > 0) {
        const hours = Math.round(freed * plan.reallocation[m] * 2) / 2;
        const stock = Math.round(hours * 0.6 * 2) / 2;
        reaffectations.push({ reaffectation_id: reaffectations.length + 1, cellule_id: cellId, mois, activite: 'resorption_stock', heures: stock });
        reaffectations.push({ reaffectation_id: reaffectations.length + 1, cellule_id: cellId, mois, activite: 'dossiers_supplementaires', heures: Math.round((hours - stock) * 2) / 2 });
      }
    });
  }

  return { cellules, gestionnaires, calendrier, dossiers, temps, corrections, appels, reaffectations };
}
