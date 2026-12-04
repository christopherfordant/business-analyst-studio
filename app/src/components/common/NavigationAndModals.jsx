import React, { useEffect, useRef } from "react";
import { useSlidingPill } from "@/lib/useSlidingPill";
import { announceNavigation } from "@/lib/scrollToSection";
import { BarChart3, BookOpen, Box, FileSearch, HelpCircle, RotateCcw, ShieldCheck, ExternalLink } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

// Single journey (DEC-025): le cas → l'atelier → le pilotage → le détail. The A/B composition switch is gone.
export const JOURNEY_STEPS = [
  { id: "section-overview", num: "01", name: "Le cas", label: "1 · Le cas", icon: BookOpen },
  { id: "section-atelier", num: "02", name: "L'atelier", label: "2 · L'atelier", icon: Box },
  { id: "section-pilotage", num: "03", name: "Le pilotage", label: "3 · Le pilotage", icon: BarChart3 },
  { id: "section-detail", num: "04", name: "Le détail", label: "4 · Le détail", icon: FileSearch },
];

// Reading progress, written straight to a transform (no React render per scroll event).
function ScrollProgress() {
  const bar = useRef(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.current?.style.setProperty("--progress", String(max > 0 ? Math.min(1, scrollY / max) : 0));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(frame); };
  }, []);
  return <div ref={bar} className="header-progress" aria-hidden="true"><span /></div>;
}

export function JourneyHeader({ activeSection, onResetSimulation, isAboutOpen, setIsAboutOpen }) {
  const atelierHref = `${import.meta.env.BASE_URL}atelier/`;
  const desktopNav = useRef(null);
  const mobileNav = useRef(null);
  useSlidingPill(desktopNav, activeSection);
  useSlidingPill(mobileNav, activeSection);
  return (
    <header
      data-testid="persistent-header"
      className="journey-header sticky top-0 z-50 w-full border-b bg-[#101B2A]/90 border-[#283E5C] text-[#F0F6FC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
        <a href="#section-overview" className="brand focus-ring" aria-label="Business Analyst Studio, retour au début">
          <span className="brand-mark" aria-hidden="true">BA</span>
          <span>
            <span className="flex items-center gap-2">
              <span className="brand-word">studio.ba<span className="caret" aria-hidden="true" /></span>
              <span data-testid="compliance-badge-header" className="live-badge">
                <span className="live-dot" aria-hidden="true" />
                Cas fictif · Données simulées
              </span>
            </span>
            <span className="hidden sm:block text-[11px] truncate text-[#8BA2C1]">Gestion des sinistres simples</span>
          </span>
        </a>

        <nav ref={desktopNav} aria-label="Parcours" className="journey-steps pill-track">
          {JOURNEY_STEPS.map(({ id, num, name, label, icon: Icon }) => (
            <a key={id} href={`#${id}`} data-testid={`nav-${id}`} aria-label={label} aria-current={activeSection === id ? "true" : undefined} onClick={() => announceNavigation(id)} className="focus-ring">
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="step-num">{num}</span>
              <span>{name}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a href={atelierHref} data-testid="open-standalone-atelier" className="header-ghost hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#283E5C] text-xs font-medium focus-ring">
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Atelier seul</span>
          </a>
          <button
            type="button"
            data-testid="modal-about-trigger"
            onClick={() => setIsAboutOpen(true)}
            aria-label="À propos du projet"
            className="header-ghost p-2 rounded-lg border flex items-center justify-center border-[#283E5C] text-[#8BA2C1] focus-ring"
          >
            <HelpCircle className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="journey-steps-mobile items-center justify-between">
        <nav ref={mobileNav} aria-label="Parcours (mobile)" className="flex items-center gap-1 pill-track">
          {JOURNEY_STEPS.map(({ id, num, name, label }) => (
            <a key={id} href={`#${id}`} data-testid={`mobile-nav-${id}`} aria-label={label} aria-current={activeSection === id ? "true" : undefined} onClick={() => announceNavigation(id)} className="focus-ring">
              <span className="step-num">{num}</span> {name}
            </a>
          ))}
        </nav>
        <button
          type="button"
          data-testid="header-sim-reset-btn"
          onClick={onResetSimulation}
          className="flex items-center gap-1 text-[11px] px-2 py-0.5 rounded border border-[#283E5C] text-[#8BA2C1] hover:bg-[#152438]"
          title="Réinitialiser les paramètres à l'état initial"
        >
          <RotateCcw className="w-3 h-3" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      <ScrollProgress />
      <AboutDialog isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
    </header>
  );
}

export function AboutDialog({ isOpen, onClose }) {
  const repo = "https://github.com/christopherfordant/business-analyst-studio";
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent data-testid="modal-about-dialog" className="max-w-xl p-6 rounded-2xl shadow-2xl border bg-[#152438] border-[#283E5C] text-[#F0F6FC]">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold font-serif text-[#F0F6FC]">À propos de ce portfolio</DialogTitle>
          <DialogDescription className="text-sm mt-2 leading-relaxed text-[#8BA2C1]">
            Un cas de business analyst traité de bout en bout, sur un assureur fictif.
          </DialogDescription>
        </DialogHeader>
        <ol className="space-y-3 my-2 text-sm text-[#8BA2C1] list-decimal pl-5">
          <li><strong className="text-[#F0F6FC]">Le cas</strong> : le problème, la démarche et la comparaison des processus AS-IS et TO-BE.</li>
          <li><strong className="text-[#F0F6FC]">L'atelier</strong> : le simulateur 3D. Il applique les mêmes formules à chaque hypothèse que vous modifiez. C'est un composant réutilisable, alimenté par un contrat de données ; il existe aussi seul, à l'adresse /atelier/.</li>
          <li><strong className="text-[#F0F6FC]">Le pilotage</strong> : six mois de pilote simulé, les indicateurs mesurés et la décision calculée, avec les mêmes définitions que les requêtes SQL.</li>
          <li><strong className="text-[#F0F6FC]">Le détail</strong> : la recommandation, les options comparées, le BPMN et la matrice de traçabilité.</li>
        </ol>
        <p className="p-3 rounded-lg border text-xs flex items-start gap-2 bg-[#1B2B40] border-[#283E5C] text-[#E8CF9F]">
          <ShieldCheck className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
          <span>Toutes les données sont fictives. La capacité libérée n'est pas une économie encaissée tant qu'elle n'est pas réaffectée.</span>
        </p>
        <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
          <a href={repo} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold underline">Code et documents sur GitHub<span className="sr-only"> (s'ouvre dans un nouvel onglet)</span></a>
          <Button data-testid="modal-about-close" onClick={onClose} className="text-xs px-4 py-2 rounded-lg font-medium bg-[#6DDCCF] text-[#101B2A] hover:bg-[#8EE6DB]">
            Fermer
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function ProfileSelector({ profile, setProfile, isA }) {
  const track = useRef(null);
  useSlidingPill(track, profile.id);
  const profiles = [
    { id: "recruteur", label: "Recruteur", subtitle: "Synthèse & livrables" },
    { id: "decideur", label: "Décideur", subtitle: "Arbitrages & risques" },
    { id: "expert", label: "Expert", subtitle: "Formules & règles" },
  ];

  return (
    <div
      data-testid="profile-selector-group"
      className={`p-2 rounded-2xl border transition-colors ${
        isA
          ? "bg-[#152438] border-[#283E5C]"
          : "bg-[#152438] border-[#283E5C]"
      }`}
    >
      <div className="flex items-center justify-between px-2 pb-1.5 mb-1 border-b border-inherit">
        <span
          className={`text-[11px] font-mono uppercase tracking-wider font-semibold ${
            isA ? "text-[#8BA2C1]" : "text-[#8BA2C1]"
          }`}
        >
          Perspective de lecture
        </span>
        <span
          className={`text-[10px] px-2 py-0.5 rounded-full ${
            isA
              ? "bg-[#1B2B40] text-[#F0F6FC]"
              : "bg-[#1B2B40] text-[#6DDCCF]"
          }`}
        >
          3 modes actifs
        </span>
      </div>
      <div ref={track} className="grid grid-cols-3 gap-1.5 pill-track">
        {profiles.map((p) => {
          const isSelected = profile.id === p.id;
          return (
            <button
              key={p.id}
              data-testid={`profile-selector-${p.id}`}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setProfile(p.id)}
              className={`text-left p-2.5 rounded-xl transition-all ${
                isSelected
                  ? isA
                    ? "bg-[#6DDCCF] text-[#101B2A] shadow-md ring-1 ring-[#6DDCCF]"
                    : "bg-[#6DDCCF] text-[#101B2A] shadow-md font-semibold"
                  : isA
                  ? "hover:bg-[#1B2B40]/60 text-[#F0F6FC]"
                  : "hover:bg-[#1B2B40] text-[#F0F6FC]"
              }`}
            >
              <div className="text-xs font-bold leading-tight">{p.label}</div>
              <div
                className={`text-[10px] mt-0.5 truncate ${
                  isSelected
                    ? isA
                      ? "text-[#6DDCCF]"
                      : "text-[#101B2A]/80 font-medium"
                    : isA
                    ? "text-[#8BA2C1]"
                    : "text-[#8BA2C1]"
                }`}
              >
                {p.subtitle}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
