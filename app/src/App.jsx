import React, { useEffect, useMemo, useState } from "react";
import { ExternalLink } from "lucide-react";
import { JourneyHeader, JOURNEY_STEPS } from "@/components/common/NavigationAndModals";
import { RecitSection } from "@/components/journey/RecitSection";
import { DetailSection } from "@/components/journey/DetailSection";
import { PilotageSection } from "@/components/journey/PilotageSection";
import { Atelier } from "@/components/atelier/Atelier";
import { PROFILES } from "@/data/caseStudyData";
import { getCase } from "@/data/cases";
import { useCaseSimulation } from "@/lib/useCaseSimulation";
import "@/components/journey/journey.css";

const caseData = getCase("sinistres");

function scrollToSection(id) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
}

/**
 * Single journey (DEC-025): 1 · le cas (récit), 2 · l'atelier (3D + formules), 3 · le pilotage (lot 4), 4 · le détail.
 * One parameter state for the whole page; the atelier itself is the reusable component also served at /atelier/.
 */
export default function App() {
  const sim = useCaseSimulation(caseData);
  const [profileId, setProfileId] = useState("recruteur");
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(JOURNEY_STEPS[0].id);
  const profile = useMemo(() => PROFILES.find(p => p.id === profileId) || PROFILES[0], [profileId]);

  // Highlights the journey step whose section crosses the upper third of the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActiveSection(e.target.id)),
      { rootMargin: "-30% 0px -60% 0px" },
    );
    JOURNEY_STEPS.forEach(s => { const el = document.getElementById(s.id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-sans" data-testid="journey">
      <a href="#main" className="skip-link">Aller au contenu</a>
      <JourneyHeader
        activeSection={activeSection}
        onResetSimulation={sim.onReset}
        isAboutOpen={isAboutOpen}
        setIsAboutOpen={setIsAboutOpen}
      />
      <main id="main" className="flex-1">
        <RecitSection
          profile={profile}
          setProfile={setProfileId}
          onExploreCase={() => scrollToSection("section-casestudy")}
          onManipulateScenario={() => scrollToSection("section-atelier")}
        />

        <section id="section-atelier" aria-labelledby="atelier-title" className="atelier-band">
          <div className="atelier-band-inner">
            <header className="atelier-band-head">
              <p className="step">2 · L'atelier</p>
              <h2 id="atelier-title">Tester les hypothèses</h2>
              <p>
                Chaque curseur recalcule la capacité libérée, le gain net, le cumul et le délai de retour.
                Commencez par le taux de concrétisation : à 0 %, le projet perd de l'argent ; il faut dépasser 33,3 % pour équilibrer chaque mois.
              </p>
              <a className="atelier-standalone-link focus-ring" href={`${import.meta.env.BASE_URL}atelier/`}>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                Ouvrir l'atelier seul (composant réutilisable)
              </a>
            </header>
            <Atelier caseData={caseData} profile={profile} {...sim} />
          </div>
        </section>

        <PilotageSection onInject={measured => Object.entries(measured).forEach(([k, v]) => sim.onParamChange(k, v))} />

        <DetailSection caseData={caseData} />
      </main>
      <footer className="border-t border-[#DDD8C7] bg-[#FAF8F2] py-8 text-xs text-[#758A80]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono">
          <div>Business Analyst Studio · portfolio de Christopher Fordant</div>
          <div>Cas fictif d'assurance · données et formules simulées</div>
        </div>
      </footer>
    </div>
  );
}
