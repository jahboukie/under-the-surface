/**
 * Pillar 2: Economic Feasibility (EF)
 * Determines whether automating a task produces positive ROI.
 * 
 * Inputs:
 *   - annualSalary: total compensation for the role
 *   - timeAllocation: % of workday spent on this task
 *   - aiTool: { monthly_cost_usd, integration_hours, maintenance_annual }
 *   - companySize: 'small' | 'mid' | 'enterprise'
 *   - currencyRate: conversion factor to USD (1.0 for USD)
 *   - devHourlyRate: cost of integration work (default $75/hr)
 * 
 * Formula:
 *   task_wage_value = annualSalary × (timeAllocation / 100)
 *   annual_ai_cost = (tool.monthly × 12) + (integration / 3yr amortization) + maintenance
 *   savings = task_wage_value - annual_ai_cost
 *   roi = (savings / annual_ai_cost) × 100
 *   payback_months = integration_cost / (savings / 12)
 *   EF = normalized 0-100 from ROI% and payback
 */

const COMPANY_SIZE_MULTIPLIERS = {
  small: 0.7,    // Lower integration costs, simpler environments
  mid: 1.0,      // Baseline
  enterprise: 1.5, // More complex integration, compliance, testing
};

const DEFAULT_DEV_RATE = 75; // USD/hour

export function calculateEF(task, salary, currencyRate = 1.0, companySize = 'mid', bestTool = null) {
  const salaryUSD = salary * currencyRate;
  const timeAllocation = task.time_allocation ?? 5;
  const taskWageValue = salaryUSD * (timeAllocation / 100);

  // If no AI tool match, return zero feasibility
  if (!bestTool) {
    return {
      score: 0,
      taskWageValue: Math.round(taskWageValue),
      annualAICost: 0,
      savings: 0,
      roi: 0,
      paybackMonths: Infinity,
      verdict: 'No AI tool available',
    };
  }

  const sizeMultiplier = COMPANY_SIZE_MULTIPLIERS[companySize] || 1.0;
  const monthlyCost = bestTool.monthly_cost_usd || 0;
  const integrationHours = (bestTool.integration_hours || 16) * sizeMultiplier;
  const integrationCost = integrationHours * DEFAULT_DEV_RATE;
  const maintenanceAnnual = (bestTool.maintenance_annual || 500) * sizeMultiplier;

  const annualAICost = (monthlyCost * 12) + (integrationCost / 3) + maintenanceAnnual;
  const savings = taskWageValue - annualAICost;
  const roi = annualAICost > 0 ? (savings / annualAICost) * 100 : 0;
  const paybackMonths = savings > 0 ? integrationCost / (savings / 12) : Infinity;

  // Normalize to 0-100 score
  const score = normalizeEF(roi, paybackMonths);

  let verdict;
  if (score >= 80) verdict = 'Strong economic case';
  else if (score >= 50) verdict = 'Moderate — worth piloting';
  else if (score >= 20) verdict = 'Marginal — context-dependent';
  else verdict = 'Not economically justified';

  return {
    score: Math.round(score * 100) / 100,
    taskWageValue: Math.round(taskWageValue),
    annualAICost: Math.round(annualAICost),
    savings: Math.round(savings),
    roi: Math.round(roi * 10) / 10,
    paybackMonths: paybackMonths === Infinity ? Infinity : Math.round(paybackMonths * 10) / 10,
    verdict,
  };
}

/**
 * Normalize ROI% and payback period into a 0-100 EF score.
 * ROI contributes 60%, payback speed contributes 40%.
 */
function normalizeEF(roi, paybackMonths) {
  // ROI component: map -100% to 0, 0% to 30, 200%+ to 100
  let roiScore;
  if (roi <= -100) roiScore = 0;
  else if (roi <= 0) roiScore = 30 * ((roi + 100) / 100);
  else if (roi <= 200) roiScore = 30 + (roi / 200) * 70;
  else roiScore = 100;

  // Payback component: < 3 months = 100, > 36 months = 0
  let paybackScore;
  if (paybackMonths === Infinity || paybackMonths > 36) paybackScore = 0;
  else if (paybackMonths <= 3) paybackScore = 100;
  else paybackScore = 100 * (1 - (paybackMonths - 3) / 33);

  return roiScore * 0.6 + paybackScore * 0.4;
}

/**
 * Currency conversion rates to USD (static for determinism).
 * Updated periodically — not live market data.
 */
export const CURRENCY_RATES = {
  USD: 1.0,
  EUR: 1.08,
  GBP: 1.26,
  CAD: 0.74,
  AUD: 0.65,
  JPY: 0.0067,
  CHF: 1.12,
  CNY: 0.14,
  INR: 0.012,
  BRL: 0.20,
  MXN: 0.058,
  KRW: 0.00074,
  SGD: 0.74,
  HKD: 0.13,
  SEK: 0.096,
  NOK: 0.094,
  DKK: 0.145,
  NZD: 0.61,
  ZAR: 0.055,
  AED: 0.27,
  SAR: 0.27,
  NGN: 0.00063,
  KES: 0.0077,
  GHS: 0.065,
  JMD: 0.0064,
  TTD: 0.15,
  BBD: 0.50,
};
