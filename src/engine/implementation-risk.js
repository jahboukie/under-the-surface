/**
 * Pillar 4: Implementation Risk (IR)
 * Measures the downside risk of automating a specific task.
 * Higher risk = lower recommendation to automate.
 * 
 * 5 risk sub-dimensions (0–100 each, pre-scored per task):
 *   - regulatoryRisk: GDPR, HIPAA, SOX, industry-specific AI rules
 *   - errorSeverity: Consequence of AI mistakes
 *   - reputationalExposure: Customer-facing? Publicly visible errors?
 *   - reversibilityRisk: Can mistakes be undone? (high = hard to undo)
 *   - dependencyChainRisk: How many downstream processes break?
 * 
 * IR is an INVERSE indicator: high IR = less suitable for automation.
 * When fed into the composite Readiness Index, it's inverted: (100 - IR).
 */

const IR_WEIGHTS = {
  regulatoryRisk: 0.25,
  errorSeverity: 0.25,
  reputationalExposure: 0.20,
  reversibilityRisk: 0.15,
  dependencyChainRisk: 0.15,
};

/**
 * Calculate Implementation Risk score for a task.
 * @param {Object} task - Task record with risk dimension scores
 * @returns {{ score: number, factors: Object }}
 */
export function calculateIR(task) {
  const factors = {
    regulatoryRisk: clamp(task.regulatory_risk ?? 10),
    errorSeverity: clamp(task.error_severity ?? 30),
    reputationalExposure: clamp(task.reputational_exposure ?? 20),
    reversibilityRisk: clamp(task.reversibility_risk ?? 20),
    dependencyChainRisk: clamp(task.dependency_chain_risk ?? 20),
  };

  const score =
    factors.regulatoryRisk * IR_WEIGHTS.regulatoryRisk +
    factors.errorSeverity * IR_WEIGHTS.errorSeverity +
    factors.reputationalExposure * IR_WEIGHTS.reputationalExposure +
    factors.reversibilityRisk * IR_WEIGHTS.reversibilityRisk +
    factors.dependencyChainRisk * IR_WEIGHTS.dependencyChainRisk;

  return {
    score: Math.round(score * 100) / 100,
    factors,
    weights: { ...IR_WEIGHTS },
  };
}

function clamp(value, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value));
}
