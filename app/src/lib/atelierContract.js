// Data contract between a business case and the atelier (DEC-015, DEC-025).
// The atelier components read every case-specific text from an object that passes checkCase();
// a second case is added as data only, without touching the components or the engine.
import { PARAM_LIMITS, validateParams } from './simulationEngine.js';

export const ATELIER_CONTRACT = 'atelier-case/1';
export const PARAM_KEYS = Object.keys(PARAM_LIMITS);

const text = v => typeof v === 'string' && v.trim().length > 0;

/** Returns the list of contract violations (empty when the case is valid). */
export function checkCase(c) {
  const errors = [];
  if (!c || typeof c !== 'object') return ['le cas doit être un objet'];
  if (c.contract !== ATELIER_CONTRACT) errors.push(`contrat attendu ${ATELIER_CONTRACT}, reçu ${c.contract}`);
  for (const k of ['id', 'title', 'shortTitle', 'summary']) if (!text(c[k])) errors.push(`champ texte manquant : ${k}`);
  if (typeof c.fictional !== 'boolean') errors.push('champ booléen manquant : fictional');
  if (!c.item || !text(c.item.singular) || !text(c.item.plural)) errors.push('champ manquant : item.singular / item.plural');
  for (const key of PARAM_KEYS) {
    const p = c.params?.[key];
    if (!p || !text(p.label) || !text(p.unit) || !text(p.help)) errors.push(`paramètre incomplet : ${key} (label, unit, help)`);
    if (typeof c.defaults?.[key] !== 'number') errors.push(`valeur par défaut manquante : ${key}`);
  }
  if (c.defaults) {
    const { errors: range } = validateParams(c.defaults);
    for (const [key, message] of Object.entries(range)) errors.push(`valeur par défaut hors limites : ${key} (${message})`);
  }
  if (c.sources !== undefined && (!Array.isArray(c.sources) || c.sources.some(s => !text(s.label) || !text(s.href)))) errors.push('sources : liste de { label, href }');
  return errors;
}

/** Throws when the case breaks the contract, so a bad case fails loudly instead of rendering wrong labels. */
export function assertCase(c) {
  const errors = checkCase(c);
  if (errors.length) throw new Error(`Cas invalide pour ${ATELIER_CONTRACT} : ${errors.join(' ; ')}`);
  return c;
}

/** Engine limits merged with the case's wording for one parameter. */
export function paramMeta(c, key) {
  return { ...PARAM_LIMITS[key], ...c.params[key] };
}
