import { useMemo, useState } from "react";
import { computeSimulation, validateParams } from "@/lib/simulationEngine";

/** Shared parameter state for one case: starts from the case defaults, clamps every change with the engine's limits. */
export function useCaseSimulation(caseData) {
  const [params, setParams] = useState(caseData.defaults);
  const results = useMemo(() => computeSimulation(params), [params]);
  const onParamChange = (key, value) => setParams(prev => validateParams({ ...prev, [key]: value }).clean);
  const onReset = () => setParams(caseData.defaults);
  return { params, results, onParamChange, onReset };
}
