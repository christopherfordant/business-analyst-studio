import React, { useEffect, useRef } from "react";
import { useSlidingPill } from "@/lib/useSlidingPill";
import { ShieldCheck } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

// Reading progress, written straight to a transform (no React render per scroll event).
export function ScrollProgress() {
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

export function AboutDialog({ isOpen, onClose }) {
  const repo = "https://github.com/christopherfordant/business-analyst-studio";
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent data-testid="modal-about-dialog" className="max-w-xl p-6 rounded-2xl shadow-2xl border bg-studio-panel border-studio-line text-studio-ink">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold font-serif text-studio-ink">À propos de ce portfolio</DialogTitle>
          <DialogDescription className="text-sm mt-2 leading-relaxed text-studio-slate">
            Un cas de business analyst traité de bout en bout, sur un assureur fictif.
          </DialogDescription>
        </DialogHeader>
        <ol className="space-y-3 my-2 text-sm text-studio-slate list-decimal pl-5">
          <li><strong className="text-studio-ink">Le cas</strong> : le problème, la démarche et la comparaison des processus AS-IS et TO-BE.</li>
          <li><strong className="text-studio-ink">L'atelier</strong> : le simulateur 3D. Il applique les mêmes formules à chaque hypothèse que vous modifiez. C'est un composant réutilisable, alimenté par un contrat de données ; il existe aussi seul, à l'adresse /atelier/.</li>
          <li><strong className="text-studio-ink">Le pilotage</strong> : six mois de pilote simulé, les indicateurs mesurés et la décision calculée, avec les mêmes définitions que les requêtes SQL.</li>
          <li><strong className="text-studio-ink">Le détail</strong> : la recommandation, les options comparées, le BPMN et la matrice de traçabilité.</li>
        </ol>
        <p className="p-3 rounded-lg border text-xs flex items-start gap-2 bg-studio-raise border-studio-line text-studio-gold">
          <ShieldCheck className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
          <span>Toutes les données sont fictives. La capacité libérée n'est pas une économie encaissée tant qu'elle n'est pas réaffectée.</span>
        </p>
        <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
          <a href={repo} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold underline">Code et documents sur GitHub<span className="sr-only"> (s'ouvre dans un nouvel onglet)</span></a>
          <Button data-testid="modal-about-close" onClick={onClose} className="text-xs px-4 py-2 rounded-lg font-medium bg-studio-teal text-studio-page hover:bg-studio-teal-2">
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
          ? "bg-studio-panel border-studio-line"
          : "bg-studio-panel border-studio-line"
      }`}
    >
      <div className="flex items-center justify-between px-2 pb-1.5 mb-1 border-b border-inherit">
        <span
          className={`text-[11px] font-mono uppercase tracking-wider font-semibold ${
            isA ? "text-studio-slate" : "text-studio-slate"
          }`}
        >
          Perspective de lecture
        </span>
        <span
          className={`text-[11px] px-2 py-0.5 rounded-full ${
            isA
              ? "bg-studio-raise text-studio-ink"
              : "bg-studio-raise text-studio-teal"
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
                    ? "bg-studio-teal text-studio-page shadow-md ring-1 ring-studio-teal"
                    : "bg-studio-teal text-studio-page shadow-md font-semibold"
                  : isA
                  ? "hover:bg-studio-raise/60 text-studio-ink"
                  : "hover:bg-studio-raise text-studio-ink"
              }`}
            >
              <div className="text-xs font-bold leading-tight">{p.label}</div>
              <div
                className={`text-[11px] mt-0.5 truncate ${
                  isSelected
                    ? isA
                      ? "text-studio-teal"
                      : "text-studio-page/80 font-medium"
                    : isA
                    ? "text-studio-slate"
                    : "text-studio-slate"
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
