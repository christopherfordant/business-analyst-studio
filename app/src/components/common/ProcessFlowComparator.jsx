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
          ? "bg-[#FAF8F2] border-[#DDD8C7] text-[#123B32]"
          : "bg-[#152438] border-[#283E5C] text-[#F0F6FC]"
      }`}
    >
      {/* Header & Modes Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-inherit">
        <div>
          <div className="flex items-center gap-2">
            <span
              className={`text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full font-bold ${
                isA
                  ? "bg-[#123B32] text-[#D1E894]"
                  : "bg-[#6DDCCF] text-[#101B2A]"
              }`}
            >
              Modélisation Métier
            </span>
            <span
              className={`text-xs ${isA ? "text-[#4B6358]" : "text-[#8BA2C1]"}`}
            >
              Parcours Sinistre : 5 étapes illustratives
            </span>
          </div>
          <h3
            className={`text-xl sm:text-2xl font-bold mt-1 ${
              isA ? "font-serif text-[#123B32]" : "font-sans text-[#F0F6FC]"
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
              ? "bg-[#F4F2EA] border-[#DDD8C7]"
              : "bg-[#1B2B40] border-[#283E5C]"
          }`}
        >
          <button
            data-testid="process-toggle-as-is"
            aria-pressed={viewMode === "as_is"}
            onClick={() => setViewMode("as_is")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              viewMode === "as_is"
                ? isA
                  ? "bg-[#123B32] text-[#F4F2EA] shadow-sm font-semibold"
                  : "bg-[#6DDCCF] text-[#101B2A] shadow-sm font-semibold"
                : isA
                ? "text-[#4B6358] hover:text-[#123B32]"
                : "text-[#8BA2C1] hover:text-[#F0F6FC]"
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
                  ? "bg-[#123B32] text-[#D1E894] shadow-sm font-semibold"
                  : "bg-[#6DDCCF] text-[#101B2A] shadow-sm font-semibold"
                : isA
                ? "text-[#4B6358] hover:text-[#123B32]"
                : "text-[#8BA2C1] hover:text-[#F0F6FC]"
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
                  ? "bg-[#123B32] text-[#FAF8F2] shadow-sm font-semibold"
                  : "bg-[#6DDCCF] text-[#101B2A] shadow-sm font-semibold"
                : isA
                ? "text-[#4B6358] hover:text-[#123B32]"
                : "text-[#8BA2C1] hover:text-[#F0F6FC]"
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
                    ? "bg-[#123B32] text-[#F4F2EA] shadow-md ring-2 ring-[#D1E894]"
                    : "bg-[#1B2B40] text-[#F0F6FC] shadow-md ring-2 ring-[#6DDCCF]"
                  : isA
                  ? "bg-[#F4F2EA] border-[#DDD8C7] hover:bg-[#EBE6D5] text-[#123B32]"
                  : "bg-[#1B2B40]/60 border-[#283E5C] hover:bg-[#1B2B40] text-[#F0F6FC]"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-mono opacity-80 uppercase">
                  Étape {s.step}/5
                </span>
                {s.saved_time > 0 ? (
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.2 rounded font-bold ${
                      isSelected
                        ? isA
                          ? "bg-[#D1E894] text-[#123B32]"
                          : "bg-[#6DDCCF] text-[#101B2A]"
                        : "bg-emerald-500/20 text-emerald-500"
                    }`}
                  >
                    -{s.saved_time} min
                  </span>
                ) : (
                  <span className="text-[10px] font-mono opacity-50">0 min</span>
                )}
              </div>

              <div className="text-sm font-bold truncate">{s.title}</div>

              <div className="mt-2 text-[11px] font-mono flex items-center justify-between opacity-85">
                <span>
                  {viewMode === "to_be" ? `${s.to_be_time} min` : `${s.as_is_time} min`}
                </span>
                {viewMode === "compare" && (
                  <span className="text-[10px]">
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
            ? "bg-[#F4F2EA] border-[#DDD8C7]"
            : "bg-[#1B2B40] border-[#283E5C]"
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-inherit">
          <div className="flex items-center gap-2">
            <span
              className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${
                isA
                  ? "bg-[#123B32] text-[#D1E894]"
                  : "bg-[#6DDCCF] text-[#101B2A]"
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
                ? "bg-[#EBE6D5] text-[#123B32]"
                : "bg-[#152438] text-[#8BA2C1]"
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
                ? "bg-[#FAF8F2] border-[#DDD8C7]"
                : "bg-[#152438] border-[#283E5C]"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono font-bold text-rose-500 uppercase tracking-wider">
                État actuel (AS-IS) · {currentStepData.as_is_time} min
              </span>
              <Clock className="w-3.5 h-3.5 text-rose-500" />
            </div>
            <p className="text-xs sm:text-sm leading-relaxed opacity-90">
              {currentStepData.as_is}
            </p>
          </div>

          {/* Solution Cible TO-BE */}
          <div
            className={`p-4 rounded-xl border ${
              isA
                ? "bg-[#FAF8F2] border-[#BDD876]"
                : "bg-[#152438] border-[#6DDCCF]/40"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono font-bold text-emerald-500 uppercase tracking-wider">
                Cible optimisée (TO-BE) · {currentStepData.to_be_time} min
              </span>
              <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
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
            <span className="font-mono text-[11px] opacity-90">
              {currentStepData.systemImpact}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
