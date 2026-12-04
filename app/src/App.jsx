import React, { useEffect, useMemo, useState } from "react";
import { ExternalLink } from "lucide-react";
import { JourneyHeader, JOURNEY_STEPS } from "@/components/common/NavigationAndModals";
import { RecitSection } from "@/components/journey/RecitSection";
import { DetailSection } from "@/components/journey/DetailSection";
import { PilotageSection } from "@/components/journey/PilotageSection";
import { JourneyFooter } from "@/components/journey/JourneyFooter";
import { Atelier } from "@/components/atelier/Atelier";
import { PROFILES } from "@/data/caseStudyData";
import { getCase } from "@/data/cases";
import { useCaseSimulation } from "@/lib/useCaseSimulation";
import { useLivingSurfaces } from "@/lib/useLivingSurfaces";
import "@/components/journey/journey.css";
import { scrollToSection } from "@/lib/scrollToSection";

const caseData = getCase("sinistres");


/**
 * Single journey (DEC-025): 1 · le cas (récit), 2 · l'atelier (3D + formules), 3 · le pilotage (lot 4), 4 · le détail.
 * One parameter state for the whole page; the atelier itself is the reusable component also served at /atelier/.
 */
export default function App() {
  const sim = useCaseSimulation(caseData);
  const [profileId, setProfileId] = useState("recruteur");
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(JOURNEY_STEPS[0].id);
  useLivingSurfaces();
  const profile = useMemo(() => PROFILES.find(p => p.id === profileId) || PROFILES[0], [profileId]);

  // Highlights the journey step whose section crosses the upper third of the viewport.
  // During a navigation (click on a step or a link), the destination is shown at once and the observer
  // waits for the scroll to end, so the pill moves once instead of through every section crossed.
  useEffect(() => {
    let locked = false;
    let fallback = 0;
    const unlock = () => { locked = false; clearTimeout(fallback); };
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => !locked && e.isIntersecting && setActiveSection(e.target.id)),
      { rootMargin: "-30% 0px -60% 0px" },
    );
    const onNavigate = e => {
      setActiveSection(e.detail);
      locked = true;
      clearTimeout(fallback);
      fallback = setTimeout(unlock, 4000);
    };
    JOURNEY_STEPS.forEach(s => { const el = document.getElementById(s.id); if (el) observer.observe(el); });
    window.addEventListener("journey:navigate", onNavigate);
    window.addEventListener("scrollend", unlock);
    return () => {
      observer.disconnect();
      clearTimeout(fallback);
      window.removeEventListener("journey:navigate", onNavigate);
      window.removeEventListener("scrollend", unlock);
    };
  }, []);

  // Section headings rise into place once, when they first enter the viewport (journey.css, motion allowed only).
  useEffect(() => {
    const targets = document.querySelectorAll(".journey-title, .atelier-band-head h2, .journey-eyebrow, .atelier-band-head .step");
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    targets.forEach(t => { t.classList.add("reveal"); io.observe(t); });
    return () => io.disconnect();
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
      <JourneyFooter onAbout={() => setIsAboutOpen(true)} />
    </div>
  );
}
