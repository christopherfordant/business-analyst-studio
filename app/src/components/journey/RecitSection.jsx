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
import { ProfileSelector } from "@/components/common/NavigationAndModals";

// Part 1 of the single journey (DEC-025): the case told as a story, then the AS-IS / TO-BE comparison.
export function RecitSection({
  profile,
  setProfile,
  onExploreCase,
  onManipulateScenario,
}) {
  return (
    <div
      data-testid="journey-recit"
      className="journey-surface text-[#F0F6FC] font-sans selection:bg-[#6DDCCF] selection:text-[#101B2A]"
    >
      {/* SECTION 1: HERO ÉDITORIAL AVEC DIAGRAMME ISOMÉTRIQUE À DROITE */}
      <section
        id="section-overview"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 pb-12 sm:pb-20 border-b border-[#283E5C]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Colonne Gauche : Titre éditorial, promesse concrète et CTA */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#152438] border border-[#283E5C]">
              <span className="w-2 h-2 rounded-full bg-[#6DDCCF]" />
              <span
                data-testid="hero-eyebrow-label"
                className="text-xs font-mono font-bold uppercase tracking-wider text-[#F0F6FC]"
              >
                1 · LE CAS · ANALYSE MÉTIER · DÉCISION
              </span>
            </div>

            <h1
              data-testid="hero-main-title"
              className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight leading-[1.08] text-[#F0F6FC]"
            >
              Outiller la gestion des sinistres : à quelle condition ?
            </h1>

            <p className="text-base sm:text-lg text-[#8BA2C1] leading-relaxed max-w-xl">
              <strong className="text-[#F0F6FC]">Réponse : oui, en pilote de 6 mois, si le temps libéré est réaffecté.</strong>{" "}
              Le travail d'un business analyst sur un assureur fictif : irritants, processus AS-IS et TO-BE,
              user stories, indicateurs, données et SQL, puis une décision vérifiée sur six mois de pilote simulé.
              Le temps de traitement visé passe de 30 à 24 minutes par dossier.
            </p>

            {/* CTA fonctionnels demandés */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                data-testid="hero-cta-explore-case"
                onClick={onExploreCase}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#6DDCCF] text-[#101B2A] hover:bg-[#8EE6DB] font-semibold text-sm transition-all shadow-md group"
              >
                <span>Explorer le cas</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" aria-hidden="true" />
              </button>

              <button
                data-testid="hero-cta-manipulate-scenario"
                onClick={onManipulateScenario}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#152438] text-[#F0F6FC] hover:bg-[#1B2B40] border border-[#283E5C] font-semibold text-sm transition-all shadow-sm"
              >
                <Sliders className="w-4 h-4 text-[#F0F6FC]" aria-hidden="true" />
                <span>Manipuler le scénario</span>
              </button>
            </div>

            {/* Sélecteur de profil intégré dans le Hero */}
            <div className="pt-4 max-w-md">
              <ProfileSelector
                profile={profile}
                setProfile={setProfile}
                isA={false}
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
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-b border-[#283E5C]">
        <div className="p-6 sm:p-8 rounded-3xl bg-[#152438] border border-[#283E5C] shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#283E5C]">
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[#F0F6FC]" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#8BA2C1]">
                Lecture orientée : Mode {profile.label}
              </span>
            </div>
            <div className="text-xs font-mono text-[#8BA2C1]">
              {profile.tagline}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-4 items-center">
            <div className="md:col-span-7 space-y-3">
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#F0F6FC]">
                {profile.roleName}
              </h3>
              <p className="text-sm text-[#8BA2C1] leading-relaxed">
                {profile.summary}
              </p>
              <div className="pt-2 text-xs italic text-[#F0F6FC] font-serif">
                {profile.highlightQuote}
              </div>
            </div>

            <div className="md:col-span-5 space-y-2">
              <div className="text-xs font-mono font-bold uppercase text-[#F0F6FC] mb-2">
                Livrables concrets attendus :
              </div>
              {profile.deliverables.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-[#101B2A] border border-[#283E5C] text-xs space-y-0.5"
                >
                  <div className="font-bold text-[#F0F6FC] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#F0F6FC]" />
                    <span>{item.title}</span>
                  </div>
                  <div className="text-[#8BA2C1] text-[11px] leading-tight">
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
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-b border-[#283E5C]"
      >
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#152438] border border-[#283E5C] text-xs font-mono text-[#8BA2C1]">
            <Compass className="w-3.5 h-3.5" />
            <span>Démarche Méthodologique</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#F0F6FC] mt-2">
            Comprendre · Modéliser · Comparer · Recommander
          </h2>
          <p className="text-sm sm:text-base text-[#8BA2C1] mt-2 leading-relaxed">
            {CASE_STUDY_METADATA.contextSummary}
          </p>
        </div>

        {/* 4 Piliers Démarche */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {CASE_STUDY_METADATA.approachSteps.map((step) => (
            <div
              key={step.num}
              className="approach-card p-5 rounded-2xl bg-[#152438] border border-[#283E5C] space-y-2"
            >
              <div className="font-mono text-xl font-bold text-[#F0F6FC]/40">
                {step.num}
              </div>
              <div className="text-base font-bold font-serif text-[#F0F6FC]">
                {step.title}
              </div>
              <p className="text-xs text-[#8BA2C1] leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Comparateur de Processus AS-IS / TO-BE */}
        <ProcessFlowComparator isA={false} />
      </section>

    </div>
  );
}
