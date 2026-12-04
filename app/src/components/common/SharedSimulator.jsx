import React, { useState } from "react";
import { paramMeta } from "@/lib/atelierContract";
import {
  RotateCcw,
  TrendingUp,
  AlertTriangle,
  Info,
  Calendar,
  CheckCircle2,
  DollarSign,
  Clock,
  ArrowUpRight,
  HelpCircle,
} from "lucide-react";
import {
  PARAM_LIMITS,
  formatEUR,
  formatNumber,
  formatPercent,
} from "@/lib/simulationEngine";

export function SharedSimulator({
  params,
  onParamChange,
  onReset,
  results,
  profile,
  isA,
  caseData,
}) {
  const [activeInfoKey, setActiveInfoKey] = useState(null);

  const { delai, projection, deltaMinutes } = results;
  // + 0 : jamais de « -0 » affiché
  const heures = results.heures + 0;
  const capaciteValorisee = results.capaciteValorisee + 0;
  const netMensuel = results.netMensuel + 0;
  const cumul = results.cumul + 0;
  const roiTheorique =
    results.roiTheorique === null ? null : results.roiTheorique + 0;

  // Calculs du SVG pour le graphique d'évolution
  const svgWidth = 600;
  const svgHeight = 220;
  const padding = { top: 20, right: 30, bottom: 35, left: 55 };

  const plotWidth = svgWidth - padding.left - padding.right;
  const plotHeight = svgHeight - padding.top - padding.bottom;

  // Valeurs min et max pour l'échelle Y
  const yValues = projection.map((p) => p.netCumule);
  const minY = Math.min(...yValues, -params.investissement, 0);
  const maxY = Math.max(...yValues, 1000, 0);
  const yRange = maxY - minY || 1;

  const getX = (mois) => padding.left + (mois / params.horizon) * plotWidth;
  const getY = (val) =>
    padding.top + plotHeight - ((val - minY) / yRange) * plotHeight;

  // Ligne de zéro (break-even horizontal)
  const zeroY = getY(0);

  // Construction du chemin SVG (path)
  const pathData = projection
    .map((p, idx) => `${idx === 0 ? "M" : "L"} ${getX(p.mois)} ${getY(p.netCumule)}`)
    .join(" ");

  // Surface d'aire
  const areaData = `${pathData} L ${getX(params.horizon)} ${zeroY} L ${getX(0)} ${zeroY} Z`;

  return (
    <div
      data-testid="shared-simulation-container"
      className={`rounded-3xl border transition-colors ${
        isA
          ? "bg-paper-bg border-paper-line text-studio-deep"
          : "bg-studio-panel border-studio-line text-studio-ink"
      } p-5 sm:p-8`}
    >
      {/* Simulation Header & Imperative Warning */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-inherit">
        <div>
          <div className="flex items-center gap-2">
            <span
              className={`text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full font-bold ${
                isA
                  ? "bg-studio-deep text-paper-lime"
                  : "bg-studio-teal text-studio-page"
              }`}
            >
              Moteur Paramétrique
            </span>
            <span
              className={`text-xs ${isA ? "text-paper-ink" : "text-studio-slate"}`}
            >
              Mêmes formules que la scène 3D ci-dessus
            </span>
          </div>
          <h3
            className={`text-xl sm:text-2xl font-bold mt-1 text-balance ${
              isA ? "font-serif text-studio-deep" : "font-sans text-studio-ink"
            }`}
          >
            Modèle d'impact & retour sur investissement
          </h3>
        </div>

        {/* Reset Button */}
        <button
          data-testid="sim-reset-button"
          onClick={onReset}
          className={`self-start md:self-auto flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
            isA
              ? "bg-paper-alt border-paper-line text-studio-deep hover:bg-paper-line-2"
              : "bg-studio-raise border-studio-line text-studio-teal hover:bg-studio-hover"
          }`}
          title="Rétablir exactement les 8 paramètres initiaux"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Réinitialiser les paramètres</span>
        </button>
      </div>

      {/* MANDATORY WARNING BANNER */}
      <div
        data-testid="sim-imperative-warning"
        className={`my-6 p-4 rounded-2xl border flex items-start gap-3 ${
          isA
            ? "bg-paper-note border-paper-note-line text-paper-note-ink"
            : "bg-studio-note border-transparent text-studio-note-ink"
        }`}
      >
        <AlertTriangle className="w-5 h-5 mt-0.5 shrink-0 text-studio-amber" />
        <div className="text-xs sm:text-sm leading-relaxed">
          <p className="font-bold text-sm">
            Règle de gouvernance & honnêteté économique :
          </p>
          <p className="mt-0.5 font-medium">
            « La capacité libérée n'est pas automatiquement une économie
            encaissée. »
          </p>
          <p className="mt-1 text-xs opacity-90">
            Une réduction du temps de traitement ({caseData.defaults.tempsInitial} min → {caseData.defaults.tempsCible} min) ne génère
            aucun gain monétaire dans les comptes de l'entreprise si le taux de
            concrétisation est à 0 % (aucune réaffectation du temps libéré vers une
            activité mesurable).
          </p>
        </div>
      </div>

      {/* Grid: 2 columns (Inputs controls / Outputs & Chart) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Paramètres d'entrée */}
        <div className="lg:col-span-5 space-y-5">
          <div className="flex items-center justify-between pb-2 border-b border-inherit">
            <span className="text-xs font-mono font-bold uppercase tracking-wider">
              Variables d'entrée
            </span>
            <span
              className={`text-xs ${
                isA ? "text-paper-muted" : "text-studio-slate"
              }`}
            >
              8 paramètres éditables
            </span>
          </div>

          <div className="space-y-4">
            {/* Volume */}
            <SliderField
              name="volume"
              label={paramMeta(caseData, "volume").label}
              value={params.volume}
              unit={paramMeta(caseData, "volume").unit}
              limits={PARAM_LIMITS.volume}
              onChange={(v) => onParamChange("volume", v)}
              isA={isA}
              help={paramMeta(caseData, "volume").help}
            />

            {/* Temps initial & Temps cible */}
            <div className="grid grid-cols-2 gap-3">
              <SliderField
                name="tempsInitial"
                label={paramMeta(caseData, "tempsInitial").label}
                value={params.tempsInitial}
                unit={paramMeta(caseData, "tempsInitial").unit}
                limits={PARAM_LIMITS.tempsInitial}
                onChange={(v) => onParamChange("tempsInitial", v)}
                isA={isA}
                help={paramMeta(caseData, "tempsInitial").help}
              />
              <SliderField
                name="tempsCible"
                label={paramMeta(caseData, "tempsCible").label}
                value={params.tempsCible}
                unit={paramMeta(caseData, "tempsCible").unit}
                limits={PARAM_LIMITS.tempsCible}
                onChange={(v) => onParamChange("tempsCible", v)}
                isA={isA}
                help={paramMeta(caseData, "tempsCible").help}
              />
            </div>

            {/* Coût Horaire & Coût Récurrent */}
            <div className="grid grid-cols-2 gap-3">
              <SliderField
                name="coutHoraire"
                label={paramMeta(caseData, "coutHoraire").label}
                value={params.coutHoraire}
                unit={paramMeta(caseData, "coutHoraire").unit}
                limits={PARAM_LIMITS.coutHoraire}
                onChange={(v) => onParamChange("coutHoraire", v)}
                isA={isA}
                help={paramMeta(caseData, "coutHoraire").help}
              />
              <SliderField
                name="coutRecurrent"
                label={paramMeta(caseData, "coutRecurrent").label}
                value={params.coutRecurrent}
                unit={paramMeta(caseData, "coutRecurrent").unit}
                limits={PARAM_LIMITS.coutRecurrent}
                onChange={(v) => onParamChange("coutRecurrent", v)}
                isA={isA}
                help={paramMeta(caseData, "coutRecurrent").help}
              />
            </div>

            {/* Investissement Initial */}
            <SliderField
              name="investissement"
              label={paramMeta(caseData, "investissement").label}
              value={params.investissement}
              unit={paramMeta(caseData, "investissement").unit}
              limits={PARAM_LIMITS.investissement}
              onChange={(v) => onParamChange("investissement", v)}
              isA={isA}
              help={paramMeta(caseData, "investissement").help}
            />

            {/* Taux de Réalisation */}
            <div
              className={`p-3.5 rounded-2xl border transition-colors ${
                params.tauxRealisation === 0
                  ? isA
                    ? "bg-paper-risk border-paper-risk-line"
                    : "bg-studio-risk border-transparent"
                  : isA
                  ? "bg-paper-bg border-paper-line"
                  : "bg-studio-raise border-transparent"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-1.5">
                  <label
                    htmlFor="sim-input-tauxRealisation"
                    className="text-xs font-bold"
                  >
                    Taux de concrétisation / réallocation
                  </label>
                  <span
                    className={`text-[11px] px-1.5 py-0.5 rounded font-mono font-bold ${
                      params.tauxRealisation === 0
                        ? "bg-red-500/20 text-rose-400"
                        : "bg-emerald-500/20 text-emerald-400"
                    }`}
                  >
                    {params.tauxRealisation}%
                  </span>
                </div>
                <span
                  data-testid="sim-value-tauxRealisation"
                  className="font-mono text-xs font-bold"
                >
                  {params.tauxRealisation} %
                </span>
              </div>
              <input
                id="sim-input-tauxRealisation"
                data-testid="sim-input-tauxRealisation"
                type="range"
                min={PARAM_LIMITS.tauxRealisation.min}
                max={PARAM_LIMITS.tauxRealisation.max}
                step={PARAM_LIMITS.tauxRealisation.step}
                value={params.tauxRealisation}
                onChange={(e) =>
                  onParamChange("tauxRealisation", Number(e.target.value))
                }
                className="sim-range w-full min-h-6 accent-studio-teal cursor-pointer"
              />
              <p className="text-xs mt-1.5 opacity-80 leading-snug text-pretty">
                {params.tauxRealisation === 0 ? (
                  <strong className="text-amber-500">
                    À 0% : Aucune heure n'est monétisée. Le net mensuel est égal
                    au coût récurrent en négatif ({formatEUR(netMensuel)}/mois).
                  </strong>
                ) : (
                  <span>
                    Pourcentage d'heures libérées effectivement réallouées à des
                    activités rémunératrices ou de prévention.
                  </span>
                )}
              </p>
            </div>

            {/* Horizon d'analyse */}
            <SliderField
              name="horizon"
              label={paramMeta(caseData, "horizon").label}
              value={params.horizon}
              unit={paramMeta(caseData, "horizon").unit}
              limits={PARAM_LIMITS.horizon}
              onChange={(v) => onParamChange("horizon", v)}
              isA={isA}
              help={paramMeta(caseData, "horizon").help}
            />
          </div>
        </div>

        {/* Colonne Résultats & Graphique SVG */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between pb-2 border-b border-inherit">
            <span className="text-xs font-mono font-bold uppercase tracking-wider">
              Indicateurs & Performance Calculée
            </span>
            <span
              className={`text-[11px] font-mono ${
                isA ? "text-studio-deep" : "text-studio-teal"
              }`}
            >
              Δ Temps: {deltaMinutes > 0 ? `-${deltaMinutes} min` : deltaMinutes < 0 ? `+${-deltaMinutes} min` : "0 min"} par {caseData.item.singular}
            </span>
          </div>

          {/* Cartes de résultats clés */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* Capacité libérée */}
            <div
              className={`p-4 rounded-2xl border min-w-0 transition-all ${
                isA
                  ? "bg-paper-bg border-paper-line"
                  : "bg-studio-raise border-transparent"
              }`}
            >
              <div
                className={`text-[11px] uppercase font-mono font-bold tracking-wider ${
                  isA ? "text-paper-muted" : "text-studio-slate"
                }`}
              >
                Capacité libérée
              </div>
              <div
                data-testid="sim-value-heures"
                className={`text-xl font-bold font-mono mt-1 ${
                  heures >= 0
                    ? isA
                      ? "text-studio-deep"
                      : "text-studio-teal"
                    : "text-rose-400"
                }`}
              >
                {formatNumber(heures, "h/mois", true)}
              </div>
              <div className="text-xs opacity-75 mt-0.5">
                Temps humain mensuel
              </div>
            </div>

            {/* Capacité valorisée brute */}
            <div
              className={`p-4 rounded-2xl border min-w-0 transition-all ${
                isA
                  ? "bg-paper-bg border-paper-line"
                  : "bg-studio-raise border-transparent"
              }`}
            >
              <div
                className={`text-[11px] uppercase font-mono font-bold tracking-wider ${
                  isA ? "text-paper-muted" : "text-studio-slate"
                }`}
              >
                Capacité valorisée
              </div>
              <div
                data-testid="sim-value-capaciteValorisee"
                className={`text-xl font-bold font-mono mt-1 ${
                  capaciteValorisee >= 0
                    ? isA
                      ? "text-studio-deep"
                      : "text-studio-ink"
                    : "text-rose-400"
                }`}
              >
                {formatEUR(capaciteValorisee, true)}/mois
              </div>
              <div className="text-xs opacity-75 mt-0.5">
                Valeur théorique brute
              </div>
            </div>

            {/* Gain monétaire net mensuel */}
            <div
              className={`p-4 rounded-2xl border min-w-0 transition-all ${
                netMensuel >= 0
                  ? isA
                    ? "bg-paper-gain border-paper-lime-2"
                    : "bg-studio-gain border-transparent"
                  : isA
                  ? "bg-paper-loss border-paper-loss-line"
                  : "bg-studio-loss border-transparent"
              }`}
            >
              <div
                className={`text-[11px] uppercase font-mono font-bold tracking-wider ${
                  netMensuel >= 0 ? "text-emerald-400" : "text-rose-400"
                }`}
              >
                Net mensuel
              </div>
              <div
                data-testid="sim-value-netMensuel"
                className={`text-xl font-bold font-mono mt-1 ${
                  netMensuel >= 0 ? "text-emerald-400" : "text-rose-400"
                }`}
              >
                {formatEUR(netMensuel, true)}/mois
              </div>
              <div className="text-xs opacity-75 mt-0.5">
                Après coût récurrent
              </div>
            </div>

            {/* Cumul sur l'horizon */}
            <div
              className={`p-4 rounded-2xl border min-w-0 transition-all ${
                cumul >= 0
                  ? isA
                    ? "bg-paper-gain border-paper-lime-2"
                    : "bg-studio-gain border-transparent"
                  : isA
                  ? "bg-paper-loss border-paper-loss-line"
                  : "bg-studio-loss border-transparent"
              }`}
            >
              <div
                className={`text-[11px] uppercase font-mono font-bold tracking-wider ${
                  cumul >= 0 ? "text-emerald-400" : "text-rose-400"
                }`}
              >
                Cumul net ({params.horizon} mois)
              </div>
              <div
                data-testid="sim-value-cumul"
                className={`text-xl font-bold font-mono mt-1 ${
                  cumul >= 0 ? "text-emerald-400" : "text-rose-400"
                }`}
              >
                {formatEUR(cumul, true)}
              </div>
              <div className="text-xs opacity-75 mt-0.5">
                Après invest. {formatEUR(params.investissement)}
              </div>
            </div>
          </div>

          {/* Ratios ROI théorique et Délai d'amortissement */}
          <div
            className={`p-4 rounded-2xl border grid grid-cols-1 sm:grid-cols-2 gap-4 ${
              isA
                ? "bg-paper-bg border-paper-line"
                : "bg-studio-raise border-transparent"
            }`}
          >
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider">
                ROI théorique sur l'horizon
              </span>
              <div
                data-testid="sim-value-roiTheorique"
                className={`text-2xl font-mono font-extrabold mt-1 ${
                  roiTheorique !== null && roiTheorique >= 0
                    ? "text-emerald-600"
                    : "text-rose-400"
                }`}
              >
                {roiTheorique !== null
                  ? formatPercent(roiTheorique, true)
                  : "Non défini (investissement = 0 €)"}
              </div>
              <p className="text-xs opacity-75 mt-0.5">
                Formule : 100 × (Cumul / Investissement)
              </p>
            </div>

            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider">
                Délai d'amortissement (Payback)
              </span>
              <div
                data-testid="sim-value-delai"
                className={`text-2xl font-mono font-extrabold mt-1 ${
                  delai !== null
                    ? isA
                      ? "text-studio-deep"
                      : "text-studio-teal"
                    : "text-amber-500"
                }`}
              >
                {delai !== null
                  ? `${Math.round(delai * 10) / 10} mois`
                  : "Non défini (gain net mensuel ≤ 0 €)"}
              </div>
              <p className="text-xs opacity-75 mt-0.5">
                Formule : Investissement / NetMensuel (si &gt; 0)
              </p>
            </div>
          </div>

          {/* Graphique SVG Synchronisé */}
          <div
            className={`p-4 rounded-2xl border transition-colors ${
              isA
                ? "bg-paper-bg border-paper-line"
                : "bg-studio-raise border-transparent"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-studio-teal" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider">
                  Trajectoire financière cumulée (€)
                </span>
              </div>
              <span className="text-[11px] font-mono opacity-80">
                0 à {params.horizon} mois
              </span>
            </div>

            <div className="relative w-full overflow-hidden">
              <svg
                data-testid="sim-projection-chart-svg"
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="w-full h-auto select-none"
                role="img"
                aria-label={`Graphique de projection financière de 0 à ${params.horizon} mois`}
              >
                {/* Grille horizontale */}
                <line
                  x1={padding.left}
                  y1={zeroY}
                  x2={svgWidth - padding.right}
                  y2={zeroY}
                  stroke={isA ? "#123B32" : "#F0F6FC"}
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  opacity="0.5"
                />
                <text
                  x={padding.left - 8}
                  y={zeroY + 4}
                  textAnchor="end"
                  fontSize="10"
                  fontFamily="monospace"
                  fill={isA ? "#123B32" : "#8BA2C1"}
                >
                  0 €
                </text>

                {/* Axe Y - Min et Max */}
                <text
                  x={padding.left - 8}
                  y={padding.top + 8}
                  textAnchor="end"
                  fontSize="9"
                  fontFamily="monospace"
                  fill={isA ? "#758A80" : "#5B7394"}
                >
                  {maxY > 0 ? `+${Math.round(maxY)} €` : `${Math.round(maxY)} €`}
                </text>
                <text
                  x={padding.left - 8}
                  y={svgHeight - padding.bottom}
                  textAnchor="end"
                  fontSize="9"
                  fontFamily="monospace"
                  fill={isA ? "#758A80" : "#5B7394"}
                >
                  {minY > 0 ? `+${Math.round(minY)} €` : `${Math.round(minY)} €`}
                </text>

                {/* Axe X (Mois 0, milieu, horizon) */}
                <text
                  x={getX(0)}
                  y={svgHeight - 12}
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="monospace"
                  fill={isA ? "#758A80" : "#8BA2C1"}
                >
                  M0
                </text>
                <text
                  x={getX(Math.round(params.horizon / 2))}
                  y={svgHeight - 12}
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="monospace"
                  fill={isA ? "#758A80" : "#8BA2C1"}
                >
                  M{Math.round(params.horizon / 2)}
                </text>
                <text
                  x={getX(params.horizon)}
                  y={svgHeight - 12}
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="monospace"
                  fill={isA ? "#758A80" : "#8BA2C1"}
                >
                  M{params.horizon}
                </text>

                {/* Zone d'aire sous/sur la courbe */}
                <path
                  d={areaData}
                  fill={
                    cumul >= 0
                      ? isA
                        ? "#D1E894"
                        : "#6DDCCF"
                      : isA
                      ? "#F5C2C2"
                      : "#E55353"
                  }
                  opacity="0.15"
                />

                {/* Courbe principale */}
                <path
                  d={pathData}
                  fill="none"
                  stroke={
                    cumul >= 0
                      ? isA
                        ? "#123B32"
                        : "#6DDCCF"
                      : isA
                      ? "#C93B2B"
                      : "#FF6B6B"
                  }
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Point final à horizon */}
                <circle
                  cx={getX(params.horizon)}
                  cy={getY(cumul)}
                  r="5"
                  fill={cumul >= 0 ? "#10B981" : "#EF4444"}
                  stroke={isA ? "#FAF8F2" : "#1B2B40"}
                  strokeWidth="2"
                />
              </svg>
            </div>

            {/* Lecture textuelle accessible synchronisée */}
            <div
              className={`mt-2 p-2.5 rounded-xl border text-xs leading-relaxed font-mono ${
                isA
                  ? "bg-paper-bg border-paper-line text-paper-ink"
                  : "bg-transparent border-transparent px-0 text-studio-slate"
              }`}
            >
              <strong>Synthèse de la projection :</strong> Investissement initial
              de {formatEUR(params.investissement)} au mois 0. Au terme de{" "}
              {params.horizon} mois avec un net mensuel de{" "}
              {formatEUR(netMensuel, true)}/mois, le résultat cumulé est de{" "}
              <span className="font-bold">{formatEUR(cumul, true)}</span>.{" "}
              {delai !== null ? (
                <span>
                  Le seuil de rentabilité est atteint au{" "}
                  <strong>{Math.round(delai * 10) / 10}e mois</strong>.
                </span>
              ) : (
                <span>Le projet ne s'amortit pas dans cette configuration.</span>
              )}
            </div>
          </div>

          {/* Détail méthodologique et Formules (Exposées pour Décideur & Expert) */}
          <div
            className={`p-4 rounded-2xl border ${
              isA
                ? "bg-paper-bg border-paper-line"
                : "bg-studio-panel border-transparent"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5" />
                <span>Règles de calcul & formules explicites</span>
              </span>
              <span
                className={`text-[11px] px-2 py-0.5 rounded-full font-mono ${
                  profile.id === "expert"
                    ? "bg-studio-teal/20 text-studio-teal font-bold"
                    : "opacity-70"
                }`}
              >
                Mode {profile.label}
              </span>
            </div>

            <div className="space-y-2 text-xs font-mono opacity-90 leading-relaxed">
              <div className="p-2 rounded bg-black/5 dark:bg-black/20">
                <code>heures = volume × (tempsInitial - tempsCible) / 60</code>
                <div className="text-xs mt-0.5 opacity-70">
                  = {params.volume} × ({params.tempsInitial} - {params.tempsCible}) / 60 ={" "}
                  <strong>{heures.toFixed(2)} h/mois</strong>
                </div>
              </div>

              <div className="p-2 rounded bg-black/5 dark:bg-black/20">
                <code>
                  netMensuel = (heures × coûtHoraire) × (taux / 100) -
                  coûtRécurrent
                </code>
                <div className="text-xs mt-0.5 opacity-70">
                  = ({heures.toFixed(1)} × {params.coutHoraire} €) × (
                  {params.tauxRealisation}/100) - {params.coutRecurrent} € ={" "}
                  <strong>{netMensuel.toFixed(2)} €/mois</strong>
                </div>
              </div>

              <div className="p-2 rounded bg-black/5 dark:bg-black/20">
                <code>cumul = netMensuel × horizon - investissement</code>
                <div className="text-xs mt-0.5 opacity-70">
                  = {netMensuel.toFixed(2)} € × {params.horizon} -{" "}
                  {params.investissement} € ={" "}
                  <strong>{cumul.toFixed(2)} €</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SliderField({
  name,
  label,
  value,
  unit,
  limits,
  onChange,
  isA,
  help,
}) {
  return (
    <div
      className={`p-3 rounded-2xl border transition-colors ${
        isA
          ? "bg-paper-bg border-paper-line"
          : "bg-studio-raise border-transparent"
      }`}
    >
      <div className="flex items-center justify-between mb-1">
        <label
          htmlFor={`sim-input-${name}`}
          className="text-xs font-semibold cursor-pointer"
        >
          {label}
        </label>
        <span
          data-testid={`sim-value-${name}`}
          className="font-mono text-xs font-bold"
        >
          {value} {unit}
        </span>
      </div>
      <input
        id={`sim-input-${name}`}
        data-testid={`sim-input-${name}`}
        type="range"
        min={limits.min}
        max={limits.max}
        step={limits.step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="sim-range w-full min-h-6 accent-studio-teal cursor-pointer"
      />
      {help && (
        <p className="text-xs mt-1 opacity-80 leading-snug text-pretty">{help}</p>
      )}
    </div>
  );
}
