import React, { useState, useMemo } from "react";
import { PersistentNav } from "@/components/common/NavigationAndModals";
import { CompositionRecit } from "@/components/composition-a/CompositionRecit";
import { CompositionAtelier } from "@/components/composition-b/CompositionAtelier";
import {
  INITIAL_PARAMS,
  computeSimulation,
  validateParams,
} from "@/lib/simulationEngine";
import { PROFILES } from "@/data/caseStudyData";

export default function App() {
  // Sélection de composition : 'recit' (A · Récit) ou 'atelier' (B · Atelier)
  // Conforme au choix utilisateur : A · Récit active par défaut
  const [composition, setComposition] = useState("atelier");

  // Navigation par section : 'overview', 'casestudy', 'simulator'
  const [activeTab, setActiveTab] = useState("simulator");

  // Profil métier : 'recruteur', 'decideur', 'expert'
  const [profileId, setProfileId] = useState("recruteur");

  // Modal "À propos de la comparaison"
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  // État partagé des 8 paramètres de simulation
  const [simulationParams, setSimulationParams] = useState(INITIAL_PARAMS);

  // Profil actif complet
  const currentProfile = useMemo(() => {
    return PROFILES.find((p) => p.id === profileId) || PROFILES[0];
  }, [profileId]);

  // Calculs financiers et opérationnels stricts synchronisés
  const simulationResults = useMemo(() => {
    return computeSimulation(simulationParams);
  }, [simulationParams]);

  // Gestionnaire de mise à jour d'un paramètre
  const handleParamChange = (key, value) => {
    setSimulationParams((prev) => {
      const next = { ...prev, [key]: value };
      const { clean } = validateParams(next);
      return clean;
    });
  };

  // Réinitialisation stricte aux 8 valeurs par défaut
  const handleResetSimulation = () => {
    setSimulationParams(INITIAL_PARAMS);
  };

  // CTA fonctionnels
  const handleExploreCase = () => {
    setActiveTab("casestudy");
    const el = document.getElementById("section-casestudy");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleManipulateScenario = () => {
    setActiveTab("simulator");
    const el = document.getElementById("section-simulator");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans transition-colors duration-200">
      {/* Sélecteur persistant et barre d'en-tête commune */}
      <PersistentNav
        composition={composition}
        setComposition={setComposition}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        profile={currentProfile}
        setProfile={setProfileId}
        onResetSimulation={handleResetSimulation}
        isAboutOpen={isAboutOpen}
        setIsAboutOpen={setIsAboutOpen}
      />

      {/* Rendu dynamique de la composition choisie avec conservation d'état */}
      <main className="flex-1">
        {composition === "recit" ? (
          <CompositionRecit
            params={simulationParams}
            onParamChange={handleParamChange}
            onResetSimulation={handleResetSimulation}
            results={simulationResults}
            profile={currentProfile}
            setProfile={setProfileId}
            onExploreCase={handleExploreCase}
            onManipulateScenario={handleManipulateScenario}
          />
        ) : (
          <CompositionAtelier
            params={simulationParams}
            onParamChange={handleParamChange}
            onResetSimulation={handleResetSimulation}
            results={simulationResults}
            profile={currentProfile}
            setProfile={setProfileId}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />
        )}
      </main>
    </div>
  );
}
