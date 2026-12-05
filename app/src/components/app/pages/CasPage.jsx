import React from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { CASE_STUDY_METADATA } from "@/data/caseStudyData";
import { IRRITANTS } from "@/data/cases/sinistresJourney";
import { IsometricDiagram } from "@/components/journey/IsometricDiagram";
import { ProcessFlowComparator } from "@/components/common/ProcessFlowComparator";
import { ProfileSelector } from "@/components/common/NavigationAndModals";
import { PageHeader, PageSection, Stat } from "../AppShell";

const PAIN_POINTS = ["I-1", "I-2", "I-3", "I-4", "I-5"];

/** Page 01 · Le cas: who reads, what hurts, how the process changes, what the project touches, how the work was done. */
export function CasPage({ profile, setProfile }) {
  return (
    <div id="section-overview" className="page">
      <PageHeader
        num="01"
        step="Le cas"
        titleId="cas-title"
        title="Le problème et le processus cible"
        lead="Une cellule traite 100 sinistres habitation simples par mois, en 30 minutes de temps gestionnaire par dossier. Où se perd ce temps, et que changer sans retirer la décision humaine ?"
        aside={<>
          <Stat value="30 → 24 min" label="temps gestionnaire par dossier" tone="teal" />
          <Stat value="5" label="irritants, chacun relié à une user story" />
        </>}
      />

      <PageSection
        id="cas-lecture"
        title="Lire le cas selon votre rôle"
        intro="Le contenu est le même ; l'accent change selon ce que vous cherchez."
        action={<div className="lecture-picker"><ProfileSelector profile={profile} setProfile={setProfile} isA={false} /></div>}
      >
        <div className="card lecture-card">
          <div className="lecture-intro">
            <p className="card-kicker">Mode {profile.label} · {profile.tagline}</p>
            <h3 className="card-title">{profile.roleName}</h3>
            <p className="card-text">{profile.summary}</p>
          </div>
          <ul className="check-list lecture-list">
            {profile.deliverables.map(item => (
              <li key={item.title}>
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span><b>{item.title}</b> {item.desc}</span>
              </li>
            ))}
          </ul>
        </div>
      </PageSection>

      <PageSection id="cas-irritants" title="Cinq irritants" intro="Relevés dans les échanges avec les gestionnaires, chacun avec sa cause racine dans le cadrage.">
        <ol className="tile-grid tile-grid-5">
          {PAIN_POINTS.map(id => (
            <li key={id} className="tile approach-card">
              <span className="tile-code">{id}</span>
              <span className="tile-text">{IRRITANTS[id]}</span>
            </li>
          ))}
        </ol>
      </PageSection>

      <PageSection id="section-casestudy" title="Le processus, étape par étape" intro="Les cinq étapes du traitement, avant et après l'outil. L'instruction et la décision restent humaines.">
        <ProcessFlowComparator isA={false} />
      </PageSection>

      <PageSection id="cas-architecture" title="Ce que touche le projet" intro="Quatre couches, du processus métier à la gouvernance. Choisissez une couche pour voir ses points d'attention.">
        <IsometricDiagram />
      </PageSection>

      <PageSection id="cas-methode" title="La démarche" intro={CASE_STUDY_METADATA.contextSummary}>
        <ol className="steps steps-7">
          {CASE_STUDY_METADATA.approachSteps.map(step => (
            <li key={step.num} className="step-card approach-card">
              <span className="step-card-num">{step.num}</span>
              <span className="step-card-title">{step.title}</span>
              <span className="step-card-text">{step.desc}</span>
              <a href={`https://github.com/christopherfordant/business-analyst-studio/blob/main/docs/cas-sinistres/${step.doc}`} target="_blank" rel="noreferrer" className="method-doc focus-ring" aria-label={`${step.label} (${step.doc}, GitHub)`}>{step.label}<ArrowUpRight className="w-3 h-3" aria-hidden="true" /></a>
            </li>
          ))}
        </ol>
      </PageSection>
    </div>
  );
}
