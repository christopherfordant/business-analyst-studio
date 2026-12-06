import React, { useEffect, useMemo, useState } from "react";
import { ExternalLink } from "lucide-react";
import { AppShell, PageHeader } from "@/components/app/AppShell";
import { Landing } from "@/components/app/Landing";
import { CasPage } from "@/components/app/pages/CasPage";
import { DetailSection } from "@/components/journey/DetailSection";
import { PilotageSection } from "@/components/journey/PilotageSection";
import { Atelier } from "@/components/atelier/Atelier";
import { PROFILES } from "@/data/caseStudyData";
import { getCase } from "@/data/cases";
import { PILOT, generatePilotData } from "@/data/cases/sinistresPilote";
import { computePilotKpis } from "@/lib/pilotKpis";
import { useCaseSimulation } from "@/lib/useCaseSimulation";
import { useLivingSurfaces } from "@/lib/useLivingSurfaces";
import { usePrefetchScene } from "@/lib/usePrefetchScene";
import { useRoute } from "@/lib/router";
import "@/components/journey/journey.css";

const caseData = getCase("sinistres");

/**
 * Landing page + application (DEC-036, replaces the single long page of DEC-025).
 * "#/" is the landing page; "#/cas", "#/atelier", "#/pilotage", "#/detail" are the application pages.
 * One parameter state for every page, so measures sent from the pilot arrive in the atelier.
 * The atelier is the reusable component also served alone at /atelier/.
 */
export default function App() {
  const route = useRoute();
  const sim = useCaseSimulation(caseData);
  const [profileId, setProfileId] = useState("recruteur");
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const profile = useMemo(() => PROFILES.find(p => p.id === profileId) || PROFILES[0], [profileId]);
  const verdict = useMemo(() => computePilotKpis(generatePilotData(), PILOT).verdictLabel, []);
  useLivingSurfaces();
  usePrefetchScene();

  // Section headings settle into place once, when they first enter the viewport (motion allowed only).
  useEffect(() => {
    const targets = document.querySelectorAll(".section-title, .page-title, .pilot-chart");
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    targets.forEach(t => { t.classList.add("reveal"); io.observe(t); });
    return () => io.disconnect();
  }, [route]);

  if (route === "home") return <Landing isAboutOpen={isAboutOpen} setIsAboutOpen={setIsAboutOpen} />;

  return (
    <AppShell route={route} verdict={verdict} onReset={sim.onReset} isAboutOpen={isAboutOpen} setIsAboutOpen={setIsAboutOpen}>
      {route === "cas" && <CasPage profile={profile} setProfile={setProfileId} />}

      {route === "atelier" && (
        <div id="section-atelier" className="page atelier-page">
          <PageHeader
            num="02"
            step="L'atelier"
            titleId="atelier-title"
            title="Tester les hypothèses"
            lead="Chaque curseur recalcule la capacité libérée, le gain net, le cumul et le délai de retour. Commencez par le taux de concrétisation : à 0 %, le projet perd de l'argent ; il faut dépasser 33,3 % pour équilibrer chaque mois."
            aside={(
              <a className="btn btn-ghost btn-sm focus-ring" href={`${import.meta.env.BASE_URL}atelier/`}>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />Ouvrir l'atelier seul
              </a>
            )}
          />
          <Atelier caseData={caseData} profile={profile} {...sim} />
        </div>
      )}

      {route === "pilotage" && (
        <PilotageSection onInject={measured => Object.entries(measured).forEach(([k, v]) => sim.onParamChange(k, v))} />
      )}

      {route === "detail" && <DetailSection caseData={caseData} />}
    </AppShell>
  );
}
