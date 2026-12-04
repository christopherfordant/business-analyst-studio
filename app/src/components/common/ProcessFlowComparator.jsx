import React, { useRef, useState } from "react";
import { useSlidingPill } from "@/lib/useSlidingPill";
import {
  Clock,
  ArrowRight,
  TrendingDown,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Sparkles,
} from "lucide-react";
import { PROCESS_STEPS } from "@/data/caseStudyData";

export function ProcessFlowComparator({ isA }) {
  const [viewMode, setViewMode] = useState("compare"); // "as_is", "to_be", "compare"
  const [selectedStep, setSelectedStep] = useState(1);
  const switchTrack = useRef(null);
  useSlidingPill(switchTrack, viewMode);

  const totalAsIs = PROCESS_STEPS.reduce((acc, s) => acc + s.as_is_time, 0);
  const totalToBe = PROCESS_STEPS.reduce((acc, s) => acc + s.to_be_time, 0);
  const totalSaved = totalAsIs - totalToBe;

  const currentStepData =
    PROCESS_STEPS.find((s) => s.step === selectedStep) || PROCESS_STEPS[0];

  return (
    <div
      data-testid="process-comparator-container"
      className={`rounded-3xl border transition-colors p-5 sm:p-8 ${
        isA
          ? "bg-paper-bg border-paper-line text-studio-deep"
          : "bg-studio-panel border-studio-line text-studio-ink"
      }`}
    >
      {/* Header & Modes Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-inherit">
        <div>
          <div className="flex items-center gap-2">
            <span
              className={`text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full font-bold ${
                isA
                  ? "bg-studio-deep text-paper-lime"
                  : "bg-studio-teal text-studio-page"
              }`}
            >
              Modélisation Métier
            </span>
            <span
              className={`text-xs ${isA ? "text-paper-ink" : "text-studio-slate"}`}
            >
              Parcours Sinistre : 5 étapes illustratives
            </span>
          </div>
          <h3
            className={`text-xl sm:text-2xl font-bold mt-1 text-balance ${
              isA ? "font-serif text-studio-deep" : "font-sans text-studio-ink"
            }`}
          >
            Séquence AS-IS (30 min) vs Cible TO-BE (24 min)
          </h3>
        </div>

        {/* AS-IS / TO-BE Switch */}
        <div
          ref={switchTrack}
          role="group"
          aria-label="Vue du processus"
          className={`pill-track flex items-center p-1 rounded-xl border self-start sm:self-auto ${
            isA
              ? "bg-paper-alt border-paper-line"
              : "bg-studio-raise border-studio-line"
          }`}
        >
          <button
            data-testid="process-toggle-as-is"
            aria-pressed={viewMode === "as_is"}
            onClick={() => setViewMode("as_is")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              viewMode === "as_is"
                ? isA
                  ? "bg-studio-deep text-paper-alt shadow-sm font-semibold"
                  : "bg-studio-teal text-studio-page shadow-sm font-semibold"
                : isA
                ? "text-paper-ink hover:text-studio-deep"
                : "text-studio-slate hover:text-studio-ink"
            }`}
          >
            Vue AS-IS (30 min)
          </button>
          <button
            data-testid="process-toggle-to-be"
            aria-pressed={viewMode === "to_be"}
            onClick={() => setViewMode("to_be")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              viewMode === "to_be"
                ? isA
                  ? "bg-studio-deep text-paper-lime shadow-sm font-semibold"
                  : "bg-studio-teal text-studio-page shadow-sm font-semibold"
                : isA
                ? "text-paper-ink hover:text-studio-deep"
                : "text-studio-slate hover:text-studio-ink"
            }`}
          >
            Vue TO-BE (24 min)
          </button>
          <button
            data-testid="process-toggle-compare"
            aria-pressed={viewMode === "compare"}
            onClick={() => setViewMode("compare")}
            className={`hidden sm:block px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              viewMode === "compare"
                ? isA
                  ? "bg-studio-deep text-paper-bg shadow-sm font-semibold"
                  : "bg-studio-teal text-studio-page shadow-sm font-semibold"
                : isA
                ? "text-paper-ink hover:text-studio-deep"
                : "text-studio-slate hover:text-studio-ink"
            }`}
          >
            Comparaison
          </button>
        </div>
      </div>

      {/* Process Bar Sequence (5 Steps) */}
      <div className="my-6 grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-3">
        {PROCESS_STEPS.map((s) => {
          const isSelected = selectedStep === s.step;
          return (
            <button
              key={s.step}
              data-testid={`process-step-${s.step}`}
              onClick={() => setSelectedStep(s.step)}
              className={`text-left p-3 rounded-2xl border transition-all ${
                isSelected
                  ? isA
                    ? "bg-studio-deep text-paper-alt shadow-md ring-2 ring-paper-lime"
                    : "bg-studio-raise text-studio-ink shadow-md ring-2 ring-studio-teal"
                  : isA
                  ? "bg-paper-alt border-paper-line hover:bg-paper-line-2 text-studio-deep"
                  : "bg-studio-raise/60 border-studio-line hover:bg-studio-raise text-studio-ink"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] font-mono opacity-80 uppercase">
                  Étape {s.step}/5
                </span>
                {s.saved_time > 0 ? (
                  <span
                    className={`text-[11px] font-mono px-1.5 py-0.5 rounded font-bold ${
                      isSelected
                        ? isA
                          ? "bg-paper-lime text-studio-deep"
                          : "bg-studio-teal text-studio-page"
                        : "bg-emerald-500/20 text-emerald-400"
                    }`}
                  >
                    -{s.saved_time} min
                  </span>
                ) : (
                  <span className="text-[11px] font-mono opacity-50">0 min</span>
                )}
              </div>

              <div className="text-sm font-bold truncate">{s.title}</div>

              <div className="mt-2 text-[11px] font-mono flex items-center justify-between opacity-85">
                <span>
                  {viewMode === "to_be" ? `${s.to_be_time} min` : `${s.as_is_time} min`}
                </span>
                {viewMode === "compare" && (
                  <span className="text-[11px]">
                    {s.as_is_time}m → {s.to_be_time}m
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Step Detailed Breakdown */}
      <div
        className={`p-5 rounded-2xl border transition-colors ${
          isA
            ? "bg-paper-alt border-paper-line"
            : "bg-studio-raise border-transparent"
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-inherit">
          <div className="flex items-center gap-2">
            <span
              className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${
                isA
                  ? "bg-studio-deep text-paper-lime"
                  : "bg-studio-teal text-studio-page"
              }`}
            >
              {currentStepData.step}
            </span>
            <h4 className="text-base sm:text-lg font-bold font-sans">
              Étape {currentStepData.step} : {currentStepData.title}
            </h4>
          </div>
          <div
            className={`text-xs font-mono px-2.5 py-1 rounded-full ${
              isA
                ? "bg-paper-line-2 text-studio-deep"
                : "bg-studio-panel text-studio-slate"
            }`}
          >
            Rôle clé : {currentStepData.role}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          {/* Situation AS-IS */}
          <div
            className={`p-4 rounded-xl border ${
              isA
                ? "bg-paper-bg border-paper-line"
                : "bg-studio-panel border-transparent"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono font-bold text-rose-400 uppercase tracking-wider">
                État actuel (AS-IS) · {currentStepData.as_is_time} min
              </span>
              <Clock className="w-3.5 h-3.5 text-rose-400" />
            </div>
            <p className="text-xs sm:text-sm leading-relaxed opacity-90">
              {currentStepData.as_is}
            </p>
          </div>

          {/* Solution Cible TO-BE */}
          <div
            className={`p-4 rounded-xl border ${
              isA
                ? "bg-paper-bg border-paper-lime-2"
                : "bg-studio-panel border-transparent"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
                Cible optimisée (TO-BE) · {currentStepData.to_be_time} min
              </span>
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <p className="text-xs sm:text-sm leading-relaxed opacity-90">
              {currentStepData.to_be}
            </p>
          </div>
        </div>

        {/* Justification du gain & impact SI */}
        <div className="mt-4 pt-3 border-t border-inherit grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs leading-relaxed">
          <div>
            <span className="font-bold opacity-80 font-mono">
              Justification fonctionnelle du gain :
            </span>{" "}
            <span className="opacity-90">{currentStepData.gain_reason}</span>
          </div>
          <div>
            <span className="font-bold opacity-80 font-mono">
              Composant SI mobilisé :
            </span>{" "}
            <span className="font-mono text-xs opacity-90">
              {currentStepData.systemImpact}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
