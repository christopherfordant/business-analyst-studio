import React, { useRef, useState } from "react";
import { useSlidingPill } from "@/lib/useSlidingPill";
import { goTo as routeTo } from "@/lib/router";
import { PageHeader } from "@/components/app/AppShell";
import { FileText, GitBranch, ListChecks, Scale, ArrowRight } from "lucide-react";
import asIsPng from "../../../../docs/cas-sinistres/bpmn/as-is.png";
import toBePng from "../../../../docs/cas-sinistres/bpmn/to-be.png";
import "./journey.css";
import {
  TRACEABILITY, IRRITANTS, KPIS, KNOCKOUTS, CRITERIA, OPTIONS, optionScore,
} from "@/data/cases/sinistresJourney";

const BPMN = {
  "as-is": { src: asIsPng, alt: "Processus AS-IS en BPMN : l'assuré déclare par téléphone ou e-mail, le gestionnaire saisit, vérifie la complétude, relance si besoin, instruit, fait valider au-dessus du seuil, décide et informe.", caption: "AS-IS : 30 minutes de temps gestionnaire par dossier." },
  "to-be": { src: toBePng, alt: "Processus TO-BE en BPMN : déclaration en ligne, pré-remplissage et contrôle de complétude par l'outil, relance automatique, le gestionnaire contrôle, instruit et décide, le responsable valide au-dessus du seuil, l'outil notifie après relecture.", caption: "TO-BE : 24 minutes de temps gestionnaire par dossier ; l'instruction et la décision restent humaines." },
};

const goTo = routeTo;

function Heading({ icon: Icon, children, id }) {
  return (
    <h2 id={id} className="section-title detail-heading">
      <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
      {children}
    </h2>
  );
}

export function DetailSection({ caseData }) {
  const [view, setView] = useState("to-be");
  const bpmnTrack = useRef(null);
  useSlidingPill(bpmnTrack, view);
  const best = Math.max(...OPTIONS.filter(o => !o.failed).map(o => optionScore(o)));
  return (
    <div id="section-detail" className="page">
      <PageHeader
        num="04"
        step="Le détail"
        titleId="detail-title"
        title="Du besoin à la décision"
        lead="La recommandation, les options écartées, le processus en BPMN et la traçabilité de chaque besoin jusqu'à l'écran qui le montre. Toutes les données sont fictives."
      />
      <div className="detail-layout">
      <nav className="detail-toc" aria-label="Sur cette page">
        <p className="detail-toc-title">Sur cette page</p>
        {[["detail-recommendation-title", "Recommandation"], ["detail-options", "Options comparées"], ["detail-bpmn", "Processus BPMN"], ["detail-traceability", "Traçabilité"], ["detail-documents", "Documents"]].map(([id, label]) => (
          <a key={id} href={`#${id}`} onClick={e => { e.preventDefault(); goTo(id); }} className="focus-ring">{label}</a>
        ))}
      </nav>
      <div className="detail-main">
        {/* Recommendation */}
        <div className="reco-card" data-testid="detail-recommendation">
          <h2 id="detail-recommendation-title" className="reco-label">Recommandation</h2>
          <p className="text-lg sm:text-2xl font-serif font-bold mt-2 leading-snug">
            Un pilote de 6 mois sur 100 dossiers par mois, à condition qu'un plan de réaffectation du temps libéré soit approuvé avant le démarrage.
          </p>
          <dl className="detail-grid-3 mt-6 text-sm">
            <div><dt>Sous 33,3 % du temps libéré réaffecté</dt><dd className="mt-1">Chaque mois coûte plus qu'il ne rapporte : arrêter.</dd></div>
            <div><dt>Entre 33,3 % et 61,1 %</dt><dd className="mt-1">Le mois s'équilibre, l'investissement n'est pas remboursé : prolonger et corriger.</dd></div>
            <div><dt>À partir de 61,1 %</dt><dd className="mt-1">Investissement remboursé en 12 mois : étendre l'outil à toutes les équipes, si les autres indicateurs suivent.</dd></div>
          </dl>
          <button type="button" onClick={() => goTo("section-atelier")} className="reco-cta focus-ring">
            Vérifier ces seuils dans l'atelier <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Options */}
        <div className="page-section">
          <Heading icon={Scale} id="detail-options">Options comparées</Heading>
          <p className="text-sm text-studio-slate max-w-3xl">
            Deux critères sont éliminatoires : {KNOCKOUTS.map(k => `${k.id}, ${k.label.toLowerCase()}`).join(" ; ")}.
            Les autres sont notés de 1 à 5 et pondérés. Le pilote reste premier quand on déplace 10 points de pondération entre deux critères, avec 2 points d'avance dans le pire cas.
          </p>
          <div className="journey-table-wrap">
            <table className="journey-table" data-testid="options-table">
              <caption className="sr-only">Comparaison pondérée de cinq options, avec critères éliminatoires</caption>
              <thead>
                <tr>
                  <th scope="col">Critère</th>
                  <th scope="col">Poids</th>
                  {OPTIONS.map(o => <th key={o.id} scope="col" className={o.recommended ? "is-recommended" : ""}>{o.id}. {o.label}</th>)}
                </tr>
              </thead>
              <tbody>
                {CRITERIA.map(c => (
                  <tr key={c.id}>
                    <th scope="row" className="font-medium">{c.label}</th>
                    <td className="font-mono">{c.weight}</td>
                    {OPTIONS.map(o => <td key={o.id} className={`font-mono ${o.recommended ? "is-recommended" : ""}`}>{o.scores[c.id]}</td>)}
                  </tr>
                ))}
                <tr className="font-bold">
                  <th scope="row">Score sur 100</th>
                  <td />
                  {OPTIONS.map(o => (
                    <td key={o.id} className={`font-mono ${o.recommended ? "is-recommended" : ""}`} data-testid={`option-score-${o.id}`}>
                      {o.failed ? <span><s>{optionScore(o)}</s> écartée ({o.failed})</span> : optionScore(o)}
                      {!o.failed && optionScore(o) === best && <span className="block text-[11px] font-sans font-semibold text-studio-ink">recommandée</span>}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* BPMN */}
        <div className="page-section">
          <Heading icon={GitBranch} id="detail-bpmn">Processus en BPMN 2.0</Heading>
          <div ref={bpmnTrack} className="bpmn-switch pill-track flex gap-2" role="group" aria-label="Choisir le processus">
            {Object.keys(BPMN).map(k => (
              <button key={k} type="button" aria-pressed={view === k} onClick={() => setView(k)} data-testid={`bpmn-${k}`}
                className="focus-ring">
                {k.toUpperCase()}
              </button>
            ))}
          </div>
          <figure className="bpmn-figure">
            <div className="bpmn-scroll focus-ring" tabIndex={0} aria-label="Schéma BPMN, défilable horizontalement">
              <img src={BPMN[view].src} alt={BPMN[view].alt} className="bpmn-img" data-testid="bpmn-image" />
            </div>
            <figcaption>
              {BPMN[view].caption}{" "}
              <a href={BPMN[view].src} target="_blank" rel="noopener noreferrer" className="trace-link focus-ring" data-testid="bpmn-full-size">Voir en taille réelle<span className="sr-only"> (s'ouvre dans un nouvel onglet)</span></a>.
              {" "}Fichiers source ouvrables dans tout outil BPMN : voir « Processus » dans les documents ci-dessous.
            </figcaption>
          </figure>
        </div>

        {/* Traceability */}
        <div className="page-section">
          <Heading icon={ListChecks} id="detail-traceability">Matrice de traçabilité</Heading>
          <p className="text-sm text-studio-slate max-w-3xl">Chaque besoin mène à une user story, à l'indicateur qui la mesure et à l'endroit de la démo qui la montre.</p>
          <div className="journey-table-wrap">
            <table className="journey-table is-wide" data-testid="traceability-table">
              <caption className="sr-only">Traçabilité besoin, user story, indicateur, écran</caption>
              <thead>
                <tr><th scope="col">Besoin</th><th scope="col">User story</th><th scope="col">Priorité</th><th scope="col">Indicateur</th><th scope="col">Où le voir</th></tr>
              </thead>
              <tbody>
                {TRACEABILITY.map(r => (
                  <tr key={r.story} data-testid={`trace-${r.story}`}>
                    <td><span className="code">{r.need}</span>{IRRITANTS[r.need]}</td>
                    <th scope="row" className="font-medium"><span className="code">{r.story}</span>{r.title}</th>
                    <td className="font-mono">{r.priority}</td>
                    <td>{r.kpis.length ? r.kpis.map(k => <span key={k} className="block"><span className="code">{k}</span>{KPIS[k]}</span>) : <span className="text-studio-slate">Garde-fou, sans indicateur de gain</span>}</td>
                    <td>
                      <button type="button" onClick={() => goTo(r.screen.anchor)} className="trace-link focus-ring">
                        {r.screen.label}{r.screen.step ? `, étape ${r.screen.step}` : ""}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Documents */}
        <div className="page-section">
          <Heading icon={FileText} id="detail-documents">Documents du cas</Heading>
          <ul className="detail-docs" data-testid="case-documents">
            {caseData.sources.map(s => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="doc-link focus-ring">
                  {s.label}<span className="sr-only"> (s'ouvre dans un nouvel onglet)</span><ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      </div>
    </div>
  );
}
