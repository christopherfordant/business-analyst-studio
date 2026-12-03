import React from "react";
import {
  Layers,
  Terminal,
  HelpCircle,
  Sliders,
  RotateCcw,
  BookOpen,
  PieChart,
  GitCompare,
  TrendingUp,
  Clock,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  ArrowRight,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function PersistentNav({
  composition,
  setComposition,
  activeTab,
  setActiveTab,
  profile,
  setProfile,
  onResetSimulation,
  isAboutOpen,
  setIsAboutOpen,
}) {
  const isA = composition === "recit";

  return (
    <header
      data-testid="persistent-header"
      className={`sticky top-0 z-50 w-full transition-colors duration-300 border-b backdrop-blur-md ${
        isA
          ? "bg-[#F4F2EA]/90 border-[#DDD8C7] text-[#123B32]"
          : "bg-[#101B2A]/95 border-[#283E5C] text-[#F0F6FC]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand & Badge */}
        <div className="flex items-center gap-3">
          <div
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center font-bold text-sm tracking-wider shadow-sm transition-transform hover:scale-105 ${
              isA
                ? "bg-[#123B32] text-[#D1E894]"
                : "bg-[#6DDCCF] text-[#101B2A]"
            }`}
          >
            BA
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-xs sm:text-sm tracking-tight font-mono">
                STUDIO · BA
              </span>
              <span
                data-testid="compliance-badge-header"
                className={`text-[10px] sm:text-xs px-2 py-0.5 rounded-full font-medium border ${
                  isA
                    ? "bg-[#FAF8F2] text-[#4B6358] border-[#DDD8C7]"
                    : "bg-[#1B2B40] text-[#8BA2C1] border-[#283E5C]"
                }`}
              >
                Cas fictif · Données simulées
              </span>
            </div>
            <div
              className={`hidden sm:block text-[11px] truncate ${
                isA ? "text-[#4B6358]" : "text-[#8BA2C1]"
              }`}
            >
              Parcours Sinistre Assurance
            </div>
          </div>
        </div>

        {/* Section Navigation Tabs */}
        <nav className="hidden md:flex items-center gap-1 rounded-full p-1 border shadow-inner transition-colors">
          {[
            { id: "overview", label: "Vue d'ensemble", icon: BookOpen },
            { id: "casestudy", label: "Étude de cas", icon: GitCompare },
            { id: "simulator", label: "Simulateur", icon: Sliders },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                data-testid={`nav-tab-${tab.id}`}
                onClick={() => {
                  setActiveTab(tab.id);
                  const el = document.getElementById(`section-${tab.id}`);
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  isActive
                    ? isA
                      ? "bg-[#123B32] text-[#F4F2EA] shadow-sm"
                      : "bg-[#6DDCCF] text-[#101B2A] font-semibold shadow-sm"
                    : isA
                    ? "text-[#4B6358] hover:text-[#123B32] hover:bg-[#FAF8F2]"
                    : "text-[#8BA2C1] hover:text-[#F0F6FC] hover:bg-[#1B2B40]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Persistent Switches & Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Persistent Composition Switch A / B */}
          <div
            data-testid="composition-switch-container"
            className={`flex items-center p-1 rounded-xl border shadow-sm ${
              isA
                ? "bg-[#FAF8F2] border-[#DDD8C7]"
                : "bg-[#152438] border-[#283E5C]"
            }`}
          >
            <button
              data-testid="composition-toggle-recit"
              aria-label="Activer la composition A Récit"
              onClick={() => setComposition("recit")}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                isA
                  ? "bg-[#123B32] text-[#D1E894] shadow-sm font-semibold"
                  : "text-[#8BA2C1] hover:text-[#F0F6FC]"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>A · Récit</span>
            </button>
            <button
              data-testid="composition-toggle-atelier"
              aria-label="Activer la composition B Atelier"
              onClick={() => setComposition("atelier")}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                !isA
                  ? "bg-[#6DDCCF] text-[#101B2A] shadow-sm font-semibold"
                  : "text-[#4B6358] hover:text-[#123B32]"
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>B · Atelier</span>
            </button>
          </div>

          {/* About comparator button */}
          <button
            data-testid="modal-about-comparator-trigger"
            onClick={() => setIsAboutOpen(true)}
            aria-label="À propos de la comparaison front-end"
            className={`p-2 rounded-lg border transition-colors flex items-center justify-center ${
              isA
                ? "border-[#DDD8C7] hover:bg-[#FAF8F2] text-[#4B6358]"
                : "border-[#283E5C] hover:bg-[#1B2B40] text-[#8BA2C1]"
            }`}
            title="À propos de la comparaison"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mobile nav sub-bar */}
      <div className="flex md:hidden border-t px-4 py-2 justify-between items-center text-xs overflow-x-auto gap-2">
        <div className="flex items-center gap-1">
          {[
            { id: "overview", label: "Vue d'ensemble" },
            { id: "casestudy", label: "Étude de cas" },
            { id: "simulator", label: "Simulateur" },
          ].map((tab) => (
            <button
              key={tab.id}
              data-testid={`mobile-nav-tab-${tab.id}`}
              onClick={() => {
                setActiveTab(tab.id);
                const el = document.getElementById(`section-${tab.id}`);
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className={`px-2.5 py-1 rounded-md ${
                activeTab === tab.id
                  ? isA
                    ? "bg-[#123B32] text-[#F4F2EA]"
                    : "bg-[#6DDCCF] text-[#101B2A]"
                  : isA
                  ? "text-[#4B6358]"
                  : "text-[#8BA2C1]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Global Reset shortcut */}
        <button
          data-testid="header-sim-reset-btn"
          onClick={onResetSimulation}
          className={`flex items-center gap-1 text-[11px] px-2 py-0.5 rounded border ${
            isA
              ? "border-[#DDD8C7] text-[#4B6358] hover:bg-[#FAF8F2]"
              : "border-[#283E5C] text-[#8BA2C1] hover:bg-[#1B2B40]"
          }`}
          title="Réinitialiser les paramètres à l'état initial"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* About Modal Dialog */}
      <AboutDialog
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
        isA={isA}
      />
    </header>
  );
}

export function AboutDialog({ isOpen, onClose, isA }) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        data-testid="modal-about-comparator-dialog"
        className={`max-w-xl p-6 rounded-2xl shadow-2xl border ${
          isA
            ? "bg-[#FAF8F2] border-[#DDD8C7] text-[#123B32]"
            : "bg-[#152438] border-[#283E5C] text-[#F0F6FC]"
        }`}
      >
        <DialogHeader>
          <div className="flex items-center gap-2 mb-1">
            <span
              className={`text-xs px-2.5 py-0.5 rounded-full font-mono font-medium ${
                isA
                  ? "bg-[#123B32] text-[#D1E894]"
                  : "bg-[#6DDCCF] text-[#101B2A]"
              }`}
            >
              Note de conception & cadrage
            </span>
          </div>
          <DialogTitle
            className={`text-xl font-bold font-serif ${
              isA ? "text-[#123B32]" : "text-[#F0F6FC]"
            }`}
          >
            À propos de la comparaison (A · Récit vs B · Atelier)
          </DialogTitle>
          <DialogDescription
            className={`text-sm mt-2 leading-relaxed ${
              isA ? "text-[#4B6358]" : "text-[#8BA2C1]"
            }`}
          >
            Cette maquette exploratoire front-end présente deux partis-pris de
            restitution pour un même cas d'étude Business Analyst en assurance :
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 my-2 text-xs sm:text-sm">
          <div
            className={`p-3.5 rounded-xl border ${
              isA
                ? "bg-[#F4F2EA] border-[#DDD8C7]"
                : "bg-[#1B2B40] border-[#283E5C]"
            }`}
          >
            <div className="font-semibold flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-[#123B32] dark:bg-[#6DDCCF]" />
              A · Récit (Éditorial & Stratégie)
            </div>
            <p className={isA ? "text-[#4B6358]" : "text-[#8BA2C1]"}>
              Évoque une future architecture <strong>Next.js statique</strong>{" "}
              hautement éditoriale, pensée pour une revue de gouvernance, un
              comité de direction ou une consultation approfondie sur grand
              écran avec diagramme isométrique en couches.
            </p>
          </div>

          <div
            className={`p-3.5 rounded-xl border ${
              isA
                ? "bg-[#F4F2EA] border-[#DDD8C7]"
                : "bg-[#1B2B40] border-[#283E5C]"
            }`}
          >
            <div className="font-semibold flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-[#6DDCCF]" />
              B · Atelier (Cockpit & Modélisation)
            </div>
            <p className={isA ? "text-[#4B6358]" : "text-[#8BA2C1]"}>
              Évoque un outil de travail réactif <strong>React / Vite</strong>{" "}
              façon studio de conception, pensé pour les ateliers collaboratifs
              avec les gestionnaires métier, avec canevas de processus central et
              panneaux de paramétrage direct.
            </p>
          </div>

          <div
            className={`p-3 rounded-lg border text-xs flex items-start gap-2 ${
              isA
                ? "bg-[#FFF9EA] border-[#F2DEB0] text-[#7A5A18]"
                : "bg-[#2A2312] border-[#5E481D] text-[#E5C16C]"
            }`}
          >
            <ShieldCheck className="w-4 h-4 mt-0.5 shrink-0" />
            <span>
              <strong>Périmètre technique :</strong> Il ne s'agit{" "}
              <em>pas</em> de deux déploiements distincts ou de frameworks
              multiples, mais bien d'une seule et même application front-end
              partageant les mêmes données et le même moteur mathématique
              rigoureux.
            </span>
          </div>
        </div>

        <div className="flex justify-end mt-4">
          <Button
            data-testid="modal-about-comparator-close"
            onClick={onClose}
            className={`text-xs px-4 py-2 rounded-lg font-medium ${
              isA
                ? "bg-[#123B32] text-[#F4F2EA] hover:bg-[#0B2620]"
                : "bg-[#6DDCCF] text-[#101B2A] hover:bg-[#8BE8DC] font-semibold"
            }`}
          >
            Fermer et poursuivre la visite
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function ProfileSelector({ profile, setProfile, isA }) {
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
          ? "bg-[#FAF8F2] border-[#DDD8C7]"
          : "bg-[#152438] border-[#283E5C]"
      }`}
    >
      <div className="flex items-center justify-between px-2 pb-1.5 mb-1 border-b border-inherit">
        <span
          className={`text-[11px] font-mono uppercase tracking-wider font-semibold ${
            isA ? "text-[#4B6358]" : "text-[#8BA2C1]"
          }`}
        >
          Perspective de lecture
        </span>
        <span
          className={`text-[10px] px-2 py-0.5 rounded-full ${
            isA
              ? "bg-[#EBE6D5] text-[#123B32]"
              : "bg-[#1B2B40] text-[#6DDCCF]"
          }`}
        >
          3 modes actifs
        </span>
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {profiles.map((p) => {
          const isSelected = profile.id === p.id;
          return (
            <button
              key={p.id}
              data-testid={`profile-selector-${p.id}`}
              onClick={() => setProfile(p.id)}
              className={`text-left p-2.5 rounded-xl transition-all ${
                isSelected
                  ? isA
                    ? "bg-[#123B32] text-[#F4F2EA] shadow-md ring-1 ring-[#D1E894]"
                    : "bg-[#6DDCCF] text-[#101B2A] shadow-md font-semibold"
                  : isA
                  ? "hover:bg-[#EBE6D5]/60 text-[#123B32]"
                  : "hover:bg-[#1B2B40] text-[#F0F6FC]"
              }`}
            >
              <div className="text-xs font-bold leading-tight">{p.label}</div>
              <div
                className={`text-[10px] mt-0.5 truncate ${
                  isSelected
                    ? isA
                      ? "text-[#D1E894]"
                      : "text-[#101B2A]/80 font-medium"
                    : isA
                    ? "text-[#758A80]"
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
