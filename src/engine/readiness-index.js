/**
 * Readiness Index (RI) — Composite Scoring Engine
 * 
 * Combines all 4 pillars into a single actionable score per task,
 * then classifies each task into an iceberg tier.
 * 
 * RI = (TE × W_te) + (EF × W_ef) + (OR × W_or) + ((100 - IR) × W_ir)
 * 
 * Default weights: TE=0.30, EF=0.30, OR=0.25, IR=0.15
 * Users can adjust via dashboard sliders.
 */

import { calculateTE } from './technical-exposure.js';
import { calculateEF } from './economic-feasibility.js';
import { calculateOR } from './organizational-readiness.js';
import { calculateIR } from './implementation-risk.js';

export const DEFAULT_WEIGHTS = {
  te: 0.30,
  ef: 0.30,
  or: 0.25,
  ir: 0.15,
};

export const TIER_THRESHOLDS = {
  surface: 75,     // >= 75: "Automate Now"
  belowSurface: 45, // 45–74: "Augment / Pilot"
  // < 45: "Keep Human"
};

export const TIER_LABELS = {
  surface: { label: 'Automate Now', emoji: '🟢', color: '#00D4FF' },
  belowSurface: { label: 'Augment / Pilot', emoji: '🟡', color: '#FFB547' },
  deep: { label: 'Keep Human', emoji: '🔴', color: '#FF4757' },
};

/**
 * Classify a task's Readiness Index into an iceberg tier.
 */
export function classifyTier(ri) {
  if (ri >= TIER_THRESHOLDS.surface) return 'surface';
  if (ri >= TIER_THRESHOLDS.belowSurface) return 'belowSurface';
  return 'deep';
}

/**
 * Calculate the composite Readiness Index for a single task.
 */
export function calculateRI(teScore, efScore, orScore, irScore, weights = DEFAULT_WEIGHTS) {
  const ri =
    teScore * weights.te +
    efScore * weights.ef +
    orScore * weights.or +
    (100 - irScore) * weights.ir; // Invert IR: low risk = high readiness

  const roundedRI = Math.round(ri * 100) / 100;
  const tier = classifyTier(roundedRI);

  return {
    index: roundedRI,
    tier,
    ...TIER_LABELS[tier],
  };
}

/**
 * Run the full scoring pipeline on a single task.
 * Returns all pillar scores + composite RI.
 */
export function scoreTask(task, salary, currencyRate, companySize, orAnswers, bestTool, weights = DEFAULT_WEIGHTS) {
  const te = calculateTE(task);
  const ef = calculateEF(task, salary, currencyRate, companySize, bestTool);
  const or_ = calculateOR(orAnswers);
  const ir = calculateIR(task);
  const ri = calculateRI(te.score, ef.score, or_.score, ir.score, weights);

  return {
    taskId: task.id,
    taskDescription: task.description,
    timeAllocation: task.time_allocation,
    importanceWeight: task.importance_weight,
    pillar1_TE: te,
    pillar2_EF: ef,
    pillar3_OR: or_,
    pillar4_IR: ir,
    readinessIndex: ri,
    bestTool: bestTool ? { name: bestTool.name, vendor: bestTool.vendor, monthlyCost: bestTool.monthly_cost_usd } : null,
  };
}

/**
 * Orchestrates the full evaluation of an occupation's tasks.
 * Returns scored tasks + aggregate statistics for the UTS Report.
 */
export function scoreOccupation(tasks, salary, currencyRate, companySize, orAnswers, toolMatches, weights = DEFAULT_WEIGHTS) {
  const scoredTasks = tasks.map(task => {
    const bestTool = toolMatches[task.id] || null;
    return scoreTask(task, salary, currencyRate, companySize, orAnswers, bestTool, weights);
  });

  // Aggregate by tier
  const tiers = { surface: [], belowSurface: [], deep: [] };
  let totalWageValue = 0;
  let totalSavings = 0;

  for (const st of scoredTasks) {
    tiers[st.readinessIndex.tier].push(st);
    totalWageValue += st.pillar2_EF.taskWageValue;
    if (st.pillar2_EF.savings > 0) {
      totalSavings += st.pillar2_EF.savings;
    }
  }

  // Calculate tier percentages (by wage value)
  const tierWageValues = {};
  for (const [tierName, tierTasks] of Object.entries(tiers)) {
    tierWageValues[tierName] = tierTasks.reduce((sum, t) => sum + t.pillar2_EF.taskWageValue, 0);
  }

  const tierPercentages = {};
  for (const [tierName, wageValue] of Object.entries(tierWageValues)) {
    tierPercentages[tierName] = totalWageValue > 0
      ? Math.round((wageValue / totalWageValue) * 1000) / 10
      : 0;
  }

  // Average RI across all tasks (importance-weighted)
  const totalImportance = scoredTasks.reduce((sum, t) => sum + (t.importanceWeight || 0.5), 0);
  const weightedRI = scoredTasks.reduce((sum, t) => {
    return sum + t.readinessIndex.index * (t.importanceWeight || 0.5);
  }, 0);
  const averageRI = totalImportance > 0 ? weightedRI / totalImportance : 0;

  // Average pillar scores
  const avgPillars = {
    te: avg(scoredTasks.map(t => t.pillar1_TE.score)),
    ef: avg(scoredTasks.map(t => t.pillar2_EF.score)),
    or: avg(scoredTasks.map(t => t.pillar3_OR.score)),
    ir: avg(scoredTasks.map(t => t.pillar4_IR.score)),
  };

  return {
    scoredTasks: scoredTasks.sort((a, b) => b.readinessIndex.index - a.readinessIndex.index),
    tiers,
    tierPercentages,
    tierWageValues,
    totalWageValue: Math.round(totalWageValue),
    totalSavings: Math.round(totalSavings),
    averageRI: Math.round(averageRI * 100) / 100,
    averagePillars: avgPillars,
    overallTier: classifyTier(averageRI),
    taskCount: scoredTasks.length,
  };
}

function avg(arr) {
  if (arr.length === 0) return 0;
  return Math.round((arr.reduce((s, v) => s + v, 0) / arr.length) * 100) / 100;
}
