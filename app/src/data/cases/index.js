// Registry of the cases the atelier can open (?cas=<id> on the /atelier/ page).
import { assertCase } from '../../lib/atelierContract.js';
import { sinistresCase } from './sinistres.js';

export const CASES = Object.fromEntries([sinistresCase].map(c => [assertCase(c).id, c]));
export const DEFAULT_CASE_ID = 'sinistres';
export const getCase = id => CASES[id] || CASES[DEFAULT_CASE_ID];
