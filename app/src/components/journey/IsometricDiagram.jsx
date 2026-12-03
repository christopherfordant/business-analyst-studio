import React, { useState } from "react";
import {
  Layers,
  ChevronRight,
  Database,
  Cpu,
  GitBranch,
  Scale,
  Sparkles,
  Info,
} from "lucide-react";
import { ISOMETRIC_LAYERS } from "@/data/caseStudyData";

export function IsometricDiagram() {
  const [activeLayerId, setActiveLayerId] = useState("decision");

  const activeLayer =
    ISOMETRIC_LAYERS.find((l) => l.id === activeLayerId) || ISOMETRIC_LAYERS[0];

  return (
    <div
      data-testid="isometric-diagram-container"
      className="p-5 sm:p-7 rounded-3xl bg-[#FAF8F2] border border-[#DDD8C7] shadow-sm text-[#123B32]"
    >
      <div className="flex items-center justify-between pb-3 border-b border-[#DDD8C7]">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#123B32]" />
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#123B32]">
            Cartographie d'Architecture 4 Couches
          </span>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#EBE6D5] text-[#123B32]">
          SVG / CSS Isométrique interactif
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-5 items-center">
        {/* SVG Isométrique 3D empilé */}
        <div className="md:col-span-7 flex justify-center py-2">
          <svg
            viewBox="0 0 460 380"
            className="w-full max-w-[420px] select-none filter drop-shadow-md"
            role="img"
            aria-label="Diagramme isométrique en 4 couches empilées : Décision, Données, Systèmes, Processus"
          >
            <defs>
              <linearGradient id="grad-decision" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#D1E894" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#BDD876" stopOpacity="0.85" />
              </linearGradient>
              <linearGradient id="grad-donnees" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6DDCCF" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#45B6A8" stopOpacity="0.8" />
              </linearGradient>
              <linearGradient id="grad-systemes" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#A8BDD8" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#7B93B5" stopOpacity="0.75" />
              </linearGradient>
              <linearGradient id="grad-processus" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#123B32" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#0B2620" stopOpacity="0.95" />
              </linearGradient>
            </defs>

            {/* Couche 1 : Processus Métier (base y=280) */}
            <g
              data-testid="diagram-layer-processus"
              className="cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
              onClick={() => setActiveLayerId("processus")}
            >
              {/* Face supérieure polygon isométrique */}
              <polygon
                points="230,240 390,290 230,340 70,290"
                fill={activeLayerId === "processus" ? "url(#grad-processus)" : "#224A40"}
                stroke="#123B32"
                strokeWidth={activeLayerId === "processus" ? "3" : "1.5"}
              />
              {/* Épaisseur latérale gauche */}
              <polygon
                points="70,290 230,340 230,355 70,305"
                fill="#0A1D18"
              />
              {/* Épaisseur latérale droite */}
              <polygon
                points="230,340 390,290 390,305 230,355"
                fill="#061411"
              />
              <text
                x="230"
                y="295"
                textAnchor="middle"
                fill="#F4F2EA"
                fontSize="12"
                fontWeight="bold"
                fontFamily="sans-serif"
              >
                Couche 1 · Processus Métier Opérationnel
              </text>
            </g>

            {/* Couche 2 : Systèmes & Connecteurs (y=190) */}
            <g
              data-testid="diagram-layer-systemes"
              className="cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
              onClick={() => setActiveLayerId("systemes")}
            >
              <polygon
                points="230,165 390,215 230,265 70,215"
                fill={activeLayerId === "systemes" ? "url(#grad-systemes)" : "#B2C5DA"}
                stroke="#4E6788"
                strokeWidth={activeLayerId === "systemes" ? "3" : "1.5"}
                opacity={activeLayerId === "systemes" ? "1" : "0.85"}
              />
              <polygon
                points="70,215 230,265 230,277 70,227"
                fill="#4D6687"
              />
              <polygon
                points="230,265 390,215 390,227 230,277"
                fill="#39506E"
              />
              <text
                x="230"
                y="220"
                textAnchor="middle"
                fill="#123B32"
                fontSize="12"
                fontWeight="bold"
                fontFamily="sans-serif"
              >
                Couche 2 · Systèmes & Connecteurs Core SI
              </text>
            </g>

            {/* Couche 3 : Données & Référentiels (y=105) */}
            <g
              data-testid="diagram-layer-donnees"
              className="cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
              onClick={() => setActiveLayerId("donnees")}
            >
              <polygon
                points="230,90 390,140 230,190 70,140"
                fill={activeLayerId === "donnees" ? "url(#grad-donnees)" : "#6DDCCF"}
                stroke="#1B7A6E"
                strokeWidth={activeLayerId === "donnees" ? "3" : "1.5"}
                opacity={activeLayerId === "donnees" ? "1" : "0.85"}
              />
              <polygon
                points="70,140 230,190 230,202 70,152"
                fill="#278C7F"
              />
              <polygon
                points="230,190 390,140 390,152 230,202"
                fill="#18675D"
              />
              <text
                x="230"
                y="145"
                textAnchor="middle"
                fill="#0E2D27"
                fontSize="12"
                fontWeight="bold"
                fontFamily="sans-serif"
              >
                Couche 3 · Données & Référentiels Contrat
              </text>
            </g>

            {/* Couche 4 : Décision & Gouvernance (y=20) */}
            <g
              data-testid="diagram-layer-decision"
              className="cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
              onClick={() => setActiveLayerId("decision")}
            >
              <polygon
                points="230,20 390,70 230,120 70,70"
                fill={activeLayerId === "decision" ? "url(#grad-decision)" : "#E2F2AF"}
                stroke="#123B32"
                strokeWidth={activeLayerId === "decision" ? "3" : "1.5"}
              />
              <polygon
                points="70,70 230,120 230,132 70,82"
                fill="#8EAA37"
              />
              <polygon
                points="230,120 390,70 390,82 230,132"
                fill="#708728"
              />
              <text
                x="230"
                y="75"
                textAnchor="middle"
                fill="#123B32"
                fontSize="12"
                fontWeight="bold"
                fontFamily="sans-serif"
              >
                Couche 4 · Décision & Gouvernance
              </text>
            </g>
          </svg>
        </div>

        {/* Panneau d'inspection de la couche sélectionnée */}
        <div className="md:col-span-5 space-y-3">
          <div className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: activeLayer.color }}
            />
            <span className="text-[11px] font-mono uppercase tracking-wider font-bold text-[#4B6358]">
              Couche {activeLayer.layerNumber} / 4
            </span>
          </div>

          <h4 className="text-xl font-bold font-serif text-[#123B32]">
            {activeLayer.name}
          </h4>

          <p className="text-xs sm:text-sm text-[#4B6358] leading-relaxed">
            {activeLayer.description}
          </p>

          <div className="pt-2">
            <span className="text-[11px] font-mono font-bold uppercase text-[#123B32]">
              Points d'attention BA :
            </span>
            <ul className="mt-2 space-y-1.5">
              {activeLayer.keyPoints.map((pt, i) => (
                <li
                  key={i}
                  className="text-xs text-[#123B32] flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#123B32]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick layer tabs */}
          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#DDD8C7]">
            {ISOMETRIC_LAYERS.map((layer) => (
              <button
                key={layer.id}
                onClick={() => setActiveLayerId(layer.id)}
                className={`text-[11px] font-mono px-2.5 py-1 rounded-lg border transition-all ${
                  activeLayerId === layer.id
                    ? "bg-[#123B32] text-[#F4F2EA] font-bold border-[#123B32]"
                    : "bg-[#FAF8F2] text-[#4B6358] hover:bg-[#EBE6D5] border-[#DDD8C7]"
                }`}
              >
                C{layer.layerNumber} : {layer.name.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
