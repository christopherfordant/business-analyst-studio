import React from "react";
import { AtelierVisualizations } from "@/components/visuals/AtelierVisualizations";
import { SharedSimulator } from "@/components/common/SharedSimulator";
import { PROFILES } from "@/data/caseStudyData";

/**
 * Reusable atelier: 3D observatory + formula detail, fed only by a case that follows
 * atelier-case/1 (src/lib/atelierContract.js) and by the shared engine results.
 * Used inside the single journey (App.jsx) and alone on the /atelier/ page.
 */
export function Atelier({ caseData, params, onParamChange, onReset, results, profile = PROFILES[0] }) {
  return (
    <div className="space-y-6" data-testid="atelier" data-case={caseData.id}>
      <AtelierVisualizations
        caseData={caseData}
        params={params}
        results={results}
        onParamChange={onParamChange}
        onReset={onReset}
      />
      <SharedSimulator
        caseData={caseData}
        params={params}
        onParamChange={onParamChange}
        onReset={onReset}
        results={results}
        profile={profile}
        isA={false}
      />
    </div>
  );
}
