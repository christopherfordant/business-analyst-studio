import React, { useState } from "react";
import {
  Terminal,
  Activity,
  Layers,
  Sliders,
  RotateCcw,
  Clock,
  TrendingUp,
  Cpu,
  Database,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  FileSpreadsheet,
  Settings,
  Flame,
  LayoutGrid,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { PROCESS_STEPS, ISOMETRIC_LAYERS } from "@/data/caseStudyData";
import { SharedSimulator } from "@/components/common/SharedSimulator";
import { AtelierVisualizations } from "@/components/visuals/AtelierVisualizations";
import { ProcessFlowComparator } from "@/components/common/ProcessFlowComparator";
import { ProfileSelector } from "@/components/common/NavigationAndModals";
import { formatEUR, formatNumber, formatPercent } from "@/lib/simulationEngine";

export function CompositionAtelier({
  params,
  onParamChange,
  onResetSimulation,
  results,
  profile,
  setProfile,
  activeTab,
  setActiveTab,
}) {
  const [activeWorkspaceTab, setActiveWorkspaceTab] = useState(() => {
    if (activeTab === "simulator") return "simulator";
    return "pipeline";
  });
  const [selectedProcessStep, setSelectedProcessStep] = useState(1);
  // Sidebar repliée par défaut sur mobile pour accéder vite au canevas
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Synchronisation bidirectionnelle entre navigation globale (activeTab) et panneau de travail B
  React.useEffect(() => {
    if (activeTab === "simulator") {
      setActiveWorkspaceTab("simulator");
    } else if (activeTab === "casestudy") {
      setActiveWorkspaceTab("pipeline");
    } else if (activeTab === "overview") {
      setActiveWorkspaceTab("pipeline");
    }
  }, [activeTab]);

  const {
    heures,
    capaciteValorisee,
    netMensuel,
    cumul,
    roiTheorique,
    delai,
    deltaMinutes,
  } = results;

  return (
    <div
      data-testid="composition-b-atelier"
      className="min-h-screen bg-[#101B2A] text-[#F0F6FC] font-sans selection:bg-[#6DDCCF] selection:text-[#101B2A]"
    >
      {/* ATELIER TOP CONTEXT STRIP */}
      <div className="border-b border-[#283E5C] bg-[#152438] px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between text-xs font-mono">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-[#6DDCCF]">
            <Terminal className="w-3.5 h-3.5" />
            <span className="font-bold">STUDIO WORKSPACE · B · ATELIER</span>
          </div>
          <span className="text-[#8BA2C1]">|</span>
          <span className="text-[#8BA2C1] hidden sm:inline">
            Session d'analyse interactive : Sinistre Dommages Conventionné
          </span>
        </div>

        <div className="flex items-center gap-4 text-[11px]">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse motion-reduce:animate-none" />
            <span className="text-[#8BA2C1]">Moteur Actif : 8 variables liées</span>
          </div>
          <span className="text-[#8BA2C1]">|</span>
          <span className="text-[#6DDCCF] font-bold">
            Net: {formatEUR(netMensuel, true)}/mois
          </span>
        </div>
      </div>

      {/* MAIN WORKBENCH LAYOUT: SIDEBAR + CENTRAL CANVAS */}
      <div className="max-w-[1600px] mx-auto px-2 sm:px-6 py-4 sm:py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Mobile toggle button for sidebar */}
        <div className="block lg:hidden col-span-1">
          <button
            data-testid="atelier-mobile-sidebar-toggle"
            onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
            className="w-full flex items-center justify-between p-3 rounded-xl bg-[#152438] border border-[#283E5C] text-xs font-mono text-[#F0F6FC] transition-colors"
            aria-expanded={isMobileSidebarOpen}
          >
            <div className="flex items-center gap-2">
              <Settings className="w-4 h-4 text-[#6DDCCF]" />
              <span className="font-bold">Contexte et indicateurs</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#1B2B40] text-[#6DDCCF]">
                {profile.label}
              </span>
            </div>
            <div className="flex items-center gap-2 text-[#8BA2C1]">
              <span className="text-[11px]">{isMobileSidebarOpen ? "Masquer" : "Afficher"}</span>
              {isMobileSidebarOpen ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </div>
          </button>
        </div>

        {/* GAUCHE : SIDEBAR DE CONTRÔLE ET PILOTAGE (3 cols) */}
        <aside
          data-testid="atelier-sidebar-container"
          className={`lg:col-span-3 space-y-4 ${
            isMobileSidebarOpen ? "block" : "hidden lg:block"
          }`}
        >
          {/* Module Profil & Angle BA */}
          <div className="p-4 rounded-2xl bg-[#152438] border border-[#283E5C]">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono uppercase tracking-wider text-[#8BA2C1] font-bold flex items-center gap-1.5">
                <Settings className="w-3.5 h-3.5 text-[#6DDCCF]" />
                <span>Angle Métier</span>
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#1B2B40] text-[#6DDCCF] font-mono">
                {profile.label}
              </span>
            </div>

            <ProfileSelector
              profile={profile}
              setProfile={setProfile}
              isA={false}
            />

            <div className="mt-3 p-3 rounded-xl bg-[#1B2B40] border border-[#283E5C] text-xs space-y-1">
              <div className="font-bold text-[#F0F6FC]">
                {profile.roleName}
              </div>
              <p className="text-[#8BA2C1] text-[11px] leading-relaxed">
                {profile.summary}
              </p>
            </div>
          </div>

          {/* Sommaire des KPI direct en temps réel */}
          <div className="p-4 rounded-2xl bg-[#152438] border border-[#283E5C] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-[#8BA2C1] font-bold">
                Télémétrie Cible
              </span>
              <button
                onClick={onResetSimulation}
                className="text-[10px] flex items-center gap-1 text-[#6DDCCF] hover:underline"
              >
                <RotateCcw className="w-2.5 h-2.5" />
                <span>Reset</span>
              </button>
            </div>

            <div className="space-y-2 text-xs font-mono">
              <div className="flex items-center justify-between p-2 rounded-lg bg-[#1B2B40]">
                <span className="text-[#8BA2C1]">Gain unitaire</span>
                <span className="font-bold text-[#6DDCCF]">
                  {deltaMinutes > 0 ? `-${deltaMinutes} min` : `+${Math.abs(deltaMinutes)} min`}
                </span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-[#1B2B40]">
                <span className="text-[#8BA2C1]">Capacité libérée</span>
                <span className="font-bold text-[#F0F6FC]">
                  {formatNumber(heures, "h/m", true)}
                </span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-[#1B2B40]">
                <span className="text-[#8BA2C1]">Capacité valorisée</span>
                <span className="font-bold text-[#F0F6FC]">
                  {formatEUR(capaciteValorisee, true)}
                </span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-[#1B2B40]">
                <span className="text-[#8BA2C1]">Gain net mensuel</span>
                <span
                  className={`font-bold ${
                    netMensuel >= 0 ? "text-emerald-400" : "text-rose-400"
                  }`}
                >
                  {formatEUR(netMensuel, true)}
                </span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-[#1B2B40]">
                <span className="text-[#8BA2C1]">Cumul ({params.horizon}m)</span>
                <span
                  className={`font-bold ${
                    cumul >= 0 ? "text-emerald-400" : "text-rose-400"
                  }`}
                >
                  {formatEUR(cumul, true)}
                </span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-[#1B2B40]">
                <span className="text-[#8BA2C1]">ROI théorique</span>
                <span
                  className={`font-bold ${
                    roiTheorique !== null && roiTheorique >= 0
                      ? "text-emerald-400"
                      : "text-rose-400"
                  }`}
                >
                  {roiTheorique !== null
                    ? formatPercent(roiTheorique, true)
                    : "N/A"}
                </span>
              </div>
            </div>
          </div>

          {/* Note sur l'éthique de la simulation */}
          <div className="p-3.5 rounded-2xl bg-[#1F1B12] border border-[#5E481D] text-xs text-[#E5C16C] leading-relaxed">
            <span className="font-bold block mb-1">
              Prudence d'analyse :
            </span>
            « La capacité libérée n'est pas automatiquement une économie
            encaissée. » Aucune économie réelle sans réallocation effective.
          </div>
        </aside>

        {/* CENTRE / DROITE : CANEVAS DE TRAVAIL (9 cols) */}
        <main className="lg:col-span-9 space-y-6">
          {/* Barre d'outils du canevas */}
          <div className="p-2 rounded-2xl bg-[#152438] border border-[#283E5C] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1">
              {[
                { id: "pipeline", label: "Canevas de Processus (5 étapes)", icon: Activity },
                { id: "simulator", label: "Simulateur Paramétrique & Formules", icon: Sliders },
                { id: "architecture", label: "Architecture Système & Données", icon: Layers },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeWorkspaceTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveWorkspaceTab(tab.id);
                      if (setActiveTab) {
                        if (tab.id === "simulator") setActiveTab("simulator");
                        else if (tab.id === "pipeline") setActiveTab("casestudy");
                      }
                    }}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? "bg-[#6DDCCF] text-[#101B2A] shadow-md"
                        : "text-[#8BA2C1] hover:text-[#F0F6FC] hover:bg-[#1B2B40]"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="text-xs font-mono text-[#8BA2C1] px-3">
              Horizon : {params.horizon} mois | Taux : {params.tauxRealisation}%
            </div>
          </div>

          {/* VUE 1 : CANEVAS DE PROCESSUS AS-IS / TO-BE */}
          {activeWorkspaceTab === "pipeline" && (
            <div className="space-y-6">
              <ProcessFlowComparator isA={false} />

              {/* Matrice détaillée des livrables de cadrage */}
              <div className="p-5 rounded-2xl bg-[#152438] border border-[#283E5C] space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider font-bold text-[#6DDCCF]">
                    Matrice de cadrage fonctionnel par étape
                  </span>
                  <span className="text-xs text-[#8BA2C1]">
                    Règles d'exceptions et contrôles de risque
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-mono">
                    <thead className="bg-[#1B2B40] text-[#8BA2C1] border-b border-[#283E5C]">
                      <tr>
                        <th className="p-2.5">Étape</th>
                        <th className="p-2.5">Acteur</th>
                        <th className="p-2.5">AS-IS</th>
                        <th className="p-2.5">TO-BE</th>
                        <th className="p-2.5">Gain</th>
                        <th className="p-2.5">Risque résiduel & mitigation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#283E5C]">
                      {PROCESS_STEPS.map((s) => (
                        <tr key={s.step} className="hover:bg-[#1B2B40]/50">
                          <td className="p-2.5 font-bold text-[#F0F6FC]">
                            {s.step}. {s.title}
                          </td>
                          <td className="p-2.5 text-[#8BA2C1]">{s.role}</td>
                          <td className="p-2.5 text-rose-400">{s.as_is_time} min</td>
                          <td className="p-2.5 text-emerald-400 font-bold">
                            {s.to_be_time} min
                          </td>
                          <td className="p-2.5 text-[#6DDCCF]">
                            {s.saved_time > 0 ? `-${s.saved_time} min` : "0 min"}
                          </td>
                          <td className="p-2.5 text-[#8BA2C1] text-[11px]">
                            {s.step === 4
                              ? "Contrôle d'échantillonnage interne sur délégation"
                              : s.step === 5
                              ? "Maintien de l'écoute assurée pour situations complexes"
                              : "Contrôle des doublons et repli en cas d'incident"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* VUE 2 : SIMULATEUR PARAMÉTRIQUE PARTAGÉ */}
          {activeWorkspaceTab === "simulator" && (
            <div className="space-y-6">
              <AtelierVisualizations params={params} results={results} onParamChange={onParamChange} onReset={onResetSimulation} />
              <SharedSimulator
                params={params}
                onParamChange={onParamChange}
                onReset={onResetSimulation}
                results={results}
                profile={profile}
                isA={false}
              />
            </div>
          )}

          {/* VUE 3 : ARCHITECTURE SYSTÈMES & DONNÉES EN COUCHES */}
          {activeWorkspaceTab === "architecture" && (
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-[#152438] border border-[#283E5C] space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider font-bold text-[#6DDCCF]">
                    Cartographie fonctionnelle & adhérences techniques
                  </span>
                  <span className="text-xs text-[#8BA2C1]">
                    4 couches de gouvernance
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {ISOMETRIC_LAYERS.map((layer) => (
                    <div
                      key={layer.id}
                      className="p-4 rounded-xl bg-[#1B2B40] border border-[#283E5C] space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className="text-xs font-mono font-bold uppercase px-2 py-0.5 rounded-full"
                          style={{
                            backgroundColor: `${layer.color}20`,
                            color: layer.color,
                          }}
                        >
                          Couche {layer.layerNumber} · {layer.tag}
                        </span>
                        <span className="text-[10px] text-[#8BA2C1]">
                          Impact BA élevé
                        </span>
                      </div>

                      <h4 className="text-base font-bold text-[#F0F6FC]">
                        {layer.name}
                      </h4>

                      <p className="text-xs text-[#8BA2C1] leading-relaxed">
                        {layer.description}
                      </p>

                      <div className="pt-2 border-t border-[#283E5C] space-y-1">
                        {layer.keyPoints.map((kp, idx) => (
                          <div
                            key={idx}
                            className="text-[11px] text-[#6DDCCF] flex items-center gap-1.5"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#6DDCCF]" />
                            <span>{kp}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* FOOTER ATELIER */}
      <footer className="border-t border-[#283E5C] bg-[#152438] py-6 text-xs text-[#8BA2C1] font-mono">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            Business Analyst Studio — Mode B · Atelier (Cadrage & Modélisation)
          </div>
          <div>Moteur partagé · Aucune donnée confidentielle réelle</div>
        </div>
      </footer>
    </div>
  );
}
