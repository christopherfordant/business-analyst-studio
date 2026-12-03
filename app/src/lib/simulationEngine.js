/**
 * Moteur de calcul partagé pour la simulation du Business Analyst Studio
 * Totalement isolé du rendu graphique et partagé à 100% entre A · Récit et B · Atelier
 */

export const INITIAL_PARAMS = {
  volume: 100, // dossiers / mois
  tempsInitial: 30, // min
  tempsCible: 24, // min
  coutHoraire: 30, // €/h
  coutRecurrent: 100, // €/mois
  investissement: 1000, // €
  tauxRealisation: 0, // %
  horizon: 12, // mois
};

export const PARAM_LIMITS = {
  volume: { min: 0, max: 2000, step: 10, unit: "dossiers/mois", label: "Volume mensuel" },
  tempsInitial: { min: 0, max: 180, step: 1, unit: "min", label: "Temps unitaire AS-IS" },
  tempsCible: { min: 0, max: 180, step: 1, unit: "min", label: "Temps unitaire cible (TO-BE)" },
  coutHoraire: { min: 0, max: 200, step: 5, unit: "€/h", label: "Coût horaire moyen chargé" },
  coutRecurrent: { min: 0, max: 3000, step: 25, unit: "€/mois", label: "Coût récurrent des outils" },
  investissement: { min: 0, max: 30000, step: 250, unit: "€", label: "Investissement initial (cadrage & build)" },
  tauxRealisation: { min: 0, max: 100, step: 5, unit: "%", label: "Taux de concrétisation / réallocation" },
  horizon: { min: 1, max: 60, step: 1, unit: "mois", label: "Horizon d'analyse" },
};

export function validateParams(raw) {
  const errors = {};
  const clean = { ...raw };

  for (const [key, limit] of Object.entries(PARAM_LIMITS)) {
    const val = Number(raw[key]);
    if (isNaN(val)) {
      errors[key] = "Valeur numérique invalide";
      clean[key] = INITIAL_PARAMS[key];
    } else if (val < limit.min) {
      errors[key] = `Minimum ${limit.min} ${limit.unit}`;
      clean[key] = limit.min;
    } else if (val > limit.max) {
      errors[key] = `Maximum ${limit.max} ${limit.unit}`;
      clean[key] = limit.max;
    } else {
      clean[key] = val;
    }
  }

  // Contrôles entiers
  clean.volume = Math.round(clean.volume);
  clean.horizon = Math.max(1, Math.round(clean.horizon));

  return { clean, errors };
}

/**
 * Calculs financiers et opérationnels stricts :
 * heures = volume * (tempsInitial - tempsCible) / 60
 * capaciteValorisee = heures * coutHoraire
 * gainRealise = capaciteValorisee > 0 ? capaciteValorisee * (tauxRealisation / 100) : capaciteValorisee
 *   (le taux ne s'applique qu'au temps gagné ; un temps perdu est un coût certain, compté en totalité, DEC-030)
 * netMensuel = gainRealise - coutRecurrent
 * cumul = netMensuel * horizon - investissement
 * roiTheorique = investissement > 0 ? (100 * cumul / investissement) : null
 * delai = netMensuel > 0 ? (investissement / netMensuel) : null
 */
export function computeSimulation(params) {
  const { clean } = validateParams(params);
  const {
    volume,
    tempsInitial,
    tempsCible,
    coutHoraire,
    coutRecurrent,
    investissement,
    tauxRealisation,
    horizon,
  } = clean;

  const deltaMinutes = tempsInitial - tempsCible;
  // heures libérées par mois (peut être négatif si tempsCible > tempsInitial)
  const heures = (volume * deltaMinutes) / 60;
  
  // Capacité valorisée brute (€/mois)
  const capaciteValorisee = heures * coutHoraire;

  // Part monétaire réalisée (€/mois) : le taux de concrétisation ne porte que sur un gain de temps.
  // Une perte de temps (temps cible > temps initial) est un coût certain, comptée en totalité (DEC-030).
  const gainRealise = capaciteValorisee > 0 ? capaciteValorisee * (tauxRealisation / 100) : capaciteValorisee;

  // Gain monétaire net mensuel (€/mois)
  const netMensuel = gainRealise - coutRecurrent;

  // Gain cumulé sur l'horizon après déduction de l'investissement
  const cumul = netMensuel * horizon - investissement;

  // ROI théorique (%)
  const roiTheorique = investissement > 0 ? (100 * cumul) / investissement : null;

  // Délai de rentabilité / amortissement (en mois)
  const delai = netMensuel > 0 ? investissement / netMensuel : null;

  // Projection mensuelle pour graphique SVG (mois 0 à horizon)
  const projection = [];
  for (let m = 0; m <= horizon; m++) {
    const netCumule = m === 0 ? -investissement : (netMensuel * m) - investissement;
    const capaciteCumulee = capaciteValorisee * m;
    projection.push({
      mois: m,
      netCumule,
      capaciteCumulee,
    });
  }

  return {
    params: clean,
    deltaMinutes,
    heures,
    capaciteValorisee,
    gainRealise,
    netMensuel,
    cumul,
    roiTheorique,
    delai,
    projection,
  };
}

/**
 * Formatage standard français pour devises et nombres
 */
export function formatEUR(val, withSign = false) {
  if (val === null || val === undefined || isNaN(val)) return "Non défini";
  const formatted = new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(val);

  if (withSign && val > 0) {
    return `+${formatted}`;
  }
  return formatted;
}

export function formatNumber(val, unit = "", withSign = false) {
  if (val === null || val === undefined || isNaN(val)) return "Non défini";
  const formatted = new Intl.NumberFormat("fr-FR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(val);

  const prefix = withSign && val > 0 ? "+" : "";
  return `${prefix}${formatted}${unit ? ` ${unit}` : ""}`;
}

export function formatPercent(val, withSign = false) {
  if (val === null || val === undefined || isNaN(val)) return "Non défini";
  const formatted = new Intl.NumberFormat("fr-FR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  }).format(val);

  const prefix = withSign && val > 0 ? "+" : "";
  return `${prefix}${formatted} %`;
}
