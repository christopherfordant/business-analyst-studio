import React from "react";
import ReactDOM from "react-dom/client";
import "@/index.css";
import "@/tailwind.css";
import "@/components/journey/journey.css";
import { Atelier } from "@/components/atelier/Atelier";
import { getCase } from "@/data/cases";
import { useCaseSimulation } from "@/lib/useCaseSimulation";
import { ATELIER_CONTRACT } from "@/lib/atelierContract";

// Standalone atelier (/atelier/?cas=<id>): same component as in the journey, its own state.
function AtelierPage() {
  const caseData = getCase(new URLSearchParams(location.search).get("cas"));
  const sim = useCaseSimulation(caseData);
  const home = import.meta.env.BASE_URL;
  return (
    <div className="min-h-screen bg-[#101B2A] text-[#F0F6FC] font-sans" data-testid="atelier-page">
      <a href="#atelier-main" className="skip-link">Aller à l’atelier</a>
      <header className="border-b border-[#283E5C] bg-[#152438]">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-[#6DDCCF]">
              Atelier · {caseData.fictional ? "Cas fictif · données simulées" : "Cas réel"}
            </p>
            <h1 className="text-lg sm:text-xl font-bold">{caseData.title}</h1>
          </div>
          <a href={home} className="text-xs font-semibold px-3 py-2 rounded-lg border border-[#283E5C] hover:bg-[#1B2B40] text-[#F0F6FC]" data-testid="atelier-back-link">
            ← Le cas complet : problème, processus, recommandation
          </a>
        </div>
      </header>
      <main id="atelier-main" className="max-w-[1600px] mx-auto px-2 sm:px-6 py-4 sm:py-6">
        <p className="text-sm text-[#8BA2C1] mb-4 max-w-3xl">{caseData.summary}</p>
        <Atelier caseData={caseData} {...sim} />
      </main>
      <footer className="border-t border-[#283E5C] py-4 text-[11px] font-mono text-[#8BA2C1] text-center">
        Composant réutilisable · contrat de données {ATELIER_CONTRACT} · moteur de calcul partagé
      </footer>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AtelierPage />
  </React.StrictMode>,
);
