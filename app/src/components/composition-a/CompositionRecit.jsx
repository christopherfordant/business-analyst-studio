import React from "react";
import {
  ArrowRight,
  Sliders,
  CheckCircle2,
  FileText,
  Sparkles,
  Compass,
  Briefcase,
  ChevronRight,
  TrendingUp,
} from "lucide-react";
import { CASE_STUDY_METADATA } from "@/data/caseStudyData";
import { IsometricDiagram } from "./IsometricDiagram";
import { ProcessFlowComparator } from "@/components/common/ProcessFlowComparator";
import { SharedSimulator } from "@/components/common/SharedSimulator";
import { ProfileSelector } from "@/components/common/NavigationAndModals";

export function CompositionRecit({
  params,
  onParamChange,
  onResetSimulation,
  results,
  profile,
  setProfile,
  onExploreCase,
  onManipulateScenario,
}) {
  return (
    <div
      data-testid="composition-a-recit"
      className="min-h-screen bg-[#F4F2EA] text-[#123B32] font-sans selection:bg-[#D1E894] selection:text-[#0B2620]"
    >
      {/* SECTION 1: HERO ÉDITORIAL AVEC DIAGRAMME ISOMÉTRIQUE À DROITE */}
      <section
        id="section-overview"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 pb-12 sm:pb-20 border-b border-[#DDD8C7]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Colonne Gauche : Titre éditorial, promesse concrète et CTA */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF8F2] border border-[#DDD8C7]">
              <span className="w-2 h-2 rounded-full bg-[#123B32]" />
              <span
                data-testid="hero-eyebrow-label"
                className="text-xs font-mono font-bold uppercase tracking-wider text-[#123B32]"
              >
                ANALYSE MÉTIER · DONNÉES · DÉCISION
              </span>
            </div>

            <h1
              data-testid="hero-main-title"
              className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight leading-[1.08] text-[#123B32]"
            >
              Rendre les décisions métier évidentes.
            </h1>

            <p className="text-base sm:text-lg text-[#4B6358] leading-relaxed max-w-xl">
              Explorer comment un Business Analyst structure un problème flou,
              démêle les adhérences applicatives d'un assureur et transforme un
              goulot d'étranglement de 30 minutes en une cible hypothétique de 24
              minutes, avec un modèle financier transparent et sans promesse
              démesurée.
            </p>

            {/* CTA fonctionnels demandés */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                data-testid="hero-cta-explore-case"
                onClick={onExploreCase}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#123B32] text-[#F4F2EA] hover:bg-[#0B2620] font-semibold text-sm transition-all shadow-md group"
              >
                <span>Explorer le cas</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                data-testid="hero-cta-manipulate-scenario"
                onClick={onManipulateScenario}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FAF8F2] text-[#123B32] hover:bg-[#EBE6D5] border border-[#DDD8C7] font-semibold text-sm transition-all shadow-sm"
              >
                <Sliders className="w-4 h-4 text-[#123B32]" />
                <span>Manipuler le scénario</span>
              </button>
            </div>

            {/* Sélecteur de profil intégré dans le Hero */}
            <div className="pt-4 max-w-md">
              <ProfileSelector
                profile={profile}
                setProfile={setProfile}
                isA={true}
              />
            </div>
          </div>

          {/* Colonne Droite : Diagramme Isométrique SVG en 4 couches interactives */}
          <div className="lg:col-span-6">
            <IsometricDiagram />
          </div>
        </div>
      </section>

      {/* SECTION 2: SYNTHÈSE ADAPTÉE AU PROFIL SÉLECTIONNÉ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-b border-[#DDD8C7]">
        <div className="p-6 sm:p-8 rounded-3xl bg-[#FAF8F2] border border-[#DDD8C7] shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#DDD8C7]">
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[#123B32]" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#4B6358]">
                Lecture orientée : Mode {profile.label}
              </span>
            </div>
            <div className="text-xs font-mono text-[#758A80]">
              {profile.tagline}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-4 items-center">
            <div className="md:col-span-7 space-y-3">
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#123B32]">
                {profile.roleName}
              </h3>
              <p className="text-sm text-[#4B6358] leading-relaxed">
                {profile.summary}
              </p>
              <div className="pt-2 text-xs italic text-[#123B32] font-serif">
                {profile.highlightQuote}
              </div>
            </div>

            <div className="md:col-span-5 space-y-2">
              <div className="text-xs font-mono font-bold uppercase text-[#123B32] mb-2">
                Livrables concrets attendus :
              </div>
              {profile.deliverables.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-[#F4F2EA] border border-[#DDD8C7] text-xs space-y-0.5"
                >
                  <div className="font-bold text-[#123B32] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#123B32]" />
                    <span>{item.title}</span>
                  </div>
                  <div className="text-[#4B6358] text-[11px] leading-tight">
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: ÉTUDE DE CAS & DÉMARCHE BA (Comprendre -> Modéliser -> Comparer -> Recommander) */}
      <section
        id="section-casestudy"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-b border-[#DDD8C7]"
      >
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF8F2] border border-[#DDD8C7] text-xs font-mono text-[#4B6358]">
            <Compass className="w-3.5 h-3.5" />
            <span>Démarche Méthodologique</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#123B32] mt-2">
            Comprendre · Modéliser · Comparer · Recommander
          </h2>
          <p className="text-sm sm:text-base text-[#4B6358] mt-2 leading-relaxed">
            {CASE_STUDY_METADATA.contextSummary}
          </p>
        </div>

        {/* 4 Piliers Démarche */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {CASE_STUDY_METADATA.approachSteps.map((step) => (
            <div
              key={step.num}
              className="p-5 rounded-2xl bg-[#FAF8F2] border border-[#DDD8C7] space-y-2"
            >
              <div className="font-mono text-xl font-bold text-[#123B32]/40">
                {step.num}
              </div>
              <div className="text-base font-bold font-serif text-[#123B32]">
                {step.title}
              </div>
              <p className="text-xs text-[#4B6358] leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Comparateur de Processus AS-IS / TO-BE */}
        <ProcessFlowComparator isA={true} />
      </section>

      {/* SECTION 4: SIMULATEUR OPÉRATIONNEL & FINANCIER */}
      <section
        id="section-simulator"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20"
      >
        <div className="max-w-3xl mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF8F2] border border-[#DDD8C7] text-xs font-mono text-[#4B6358]">
            <Sliders className="w-3.5 h-3.5" />
            <span>Bac à Sable Décisionnel</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#123B32] mt-2">
            Simulateur d'arbitrage économique & capacitaire
          </h2>
          <p className="text-sm sm:text-base text-[#4B6358] mt-2 leading-relaxed">
            Testez la sensibilité du modèle en direct en modifiant les volumes,
            coûts et taux de réallocation. Les valeurs et formules sont
            strictement partagées avec la composition B · Atelier.
          </p>
        </div>

        <SharedSimulator
          params={params}
          onParamChange={onParamChange}
          onReset={onResetSimulation}
          results={results}
          profile={profile}
          isA={true}
        />
      </section>

      {/* FOOTER ÉDITORIAL ÉPURÉ */}
      <footer className="border-t border-[#DDD8C7] bg-[#FAF8F2] py-8 text-xs text-[#758A80]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono">
          <div>
            Business Analyst Studio · Maquette exploratoire front-end (A ·
            Récit)
          </div>
          <div>Cas fictif d'assurance · Données et formules simulées</div>
        </div>
      </footer>
    </div>
  );
}
