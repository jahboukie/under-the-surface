/**
 * Pillar 1: Technical Exposure (TE)
 * Measures whether current AI systems have the technical capability to perform a task.
 * 
 * 5 sub-dimensions (0–100 each):
 *   - cognitiveRoutineness: How rule-based vs. novel is the reasoning?
 *   - languageProcessability: Can AI handle the communication component?
 *   - sensoryIndependence: Does the task require physical presence? (high = no physical needed = more exposed)
 *   - decisionDeterminism: How predictable are the "right" answers?
 *   - dataAvailability: Does structured training data exist for this task?
 * 
 * @param {Object} task - Task record with dimension scores
 * @returns {{ score: number, breakdown: Object }}
 */

const TE_WEIGHTS = {
  cognitiveRoutineness: 0.25,
  languageProcessability: 0.20,
  sensoryIndependence: 0.15,
  decisionDeterminism: 0.25,
  dataAvailability: 0.15,
};

export function calculateTE(task) {
  const dimensions = {
    cognitiveRoutineness: clamp(task.cognitive_routineness ?? 50),
    languageProcessability: clamp(task.language_processability ?? 50),
    sensoryIndependence: clamp(task.sensory_independence ?? 80),
    decisionDeterminism: clamp(task.decision_determinism ?? 50),
    dataAvailability: clamp(task.data_availability ?? 50),
  };

  const score =
    dimensions.cognitiveRoutineness * TE_WEIGHTS.cognitiveRoutineness +
    dimensions.languageProcessability * TE_WEIGHTS.languageProcessability +
    dimensions.sensoryIndependence * TE_WEIGHTS.sensoryIndependence +
    dimensions.decisionDeterminism * TE_WEIGHTS.decisionDeterminism +
    dimensions.dataAvailability * TE_WEIGHTS.dataAvailability;

  return {
    score: Math.round(score * 100) / 100,
    breakdown: dimensions,
    weights: { ...TE_WEIGHTS },
  };
}

function clamp(value, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value));
}
