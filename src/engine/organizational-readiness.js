/**
 * Pillar 3: Organizational Readiness (OR)
 * Gathered via a questionnaire the user completes once per analysis.
 * Measures whether the company can realistically deploy AI for this function.
 * 
 * 7 readiness factors (0–100 each from user input):
 *   - dataInfrastructure: Is data digitized, structured, API-accessible?
 *   - processDocumentation: Are SOPs/runbooks in place?
 *   - itMaturity: Dedicated IT staff or managed services?
 *   - changeTolerance: Recent successful software adoption?
 *   - leadershipBuyIn: Executive AI champions?
 *   - workforceAdaptability: Tech-comfortable employees?
 *   - vendorEcosystem: Already using SaaS with AI features?
 */

const OR_WEIGHTS = {
  dataInfrastructure: 0.20,
  processDocumentation: 0.15,
  itMaturity: 0.15,
  changeTolerance: 0.15,
  leadershipBuyIn: 0.15,
  workforceAdaptability: 0.10,
  vendorEcosystem: 0.10,
};

const OR_QUESTIONS = [
  {
    key: 'dataInfrastructure',
    label: 'Data Infrastructure',
    question: 'How digitized and accessible is the data used in this job function?',
    lowAnchor: 'Mostly paper / spreadsheets',
    highAnchor: 'Fully digitized with APIs',
    tooltip: 'AI tools need structured, accessible data to function. Paper-based processes require digitization first.',
  },
  {
    key: 'processDocumentation',
    label: 'Process Documentation',
    question: 'Are the procedures for this job function documented in SOPs or runbooks?',
    lowAnchor: 'Undocumented / tribal knowledge',
    highAnchor: 'Fully documented SOPs',
    tooltip: 'Well-documented processes are easier to automate because the rules are already explicit.',
  },
  {
    key: 'itMaturity',
    label: 'IT Maturity',
    question: 'Does your organization have dedicated IT support or managed services?',
    lowAnchor: 'No IT staff / ad-hoc support',
    highAnchor: 'Dedicated IT team with DevOps',
    tooltip: 'AI tools require integration, monitoring, and maintenance that IT teams provide.',
  },
  {
    key: 'changeTolerance',
    label: 'Change Tolerance',
    question: 'Has your organization successfully adopted new software tools in the last 2 years?',
    lowAnchor: 'Change-resistant / failed rollouts',
    highAnchor: 'Agile adopters / recent successes',
    tooltip: 'Organizations that handle change well can deploy AI tools faster with less friction.',
  },
  {
    key: 'leadershipBuyIn',
    label: 'Leadership Buy-In',
    question: 'Does executive leadership actively support AI and automation initiatives?',
    lowAnchor: 'Skeptical / no AI strategy',
    highAnchor: 'Active AI champions with budget',
    tooltip: 'AI adoption without leadership backing typically stalls due to budget and cultural resistance.',
  },
  {
    key: 'workforceAdaptability',
    label: 'Workforce Adaptability',
    question: 'Are the employees in this function generally comfortable with technology?',
    lowAnchor: 'Low digital literacy',
    highAnchor: 'Tech-savvy, self-serve learners',
    tooltip: 'Augmentation strategies (human + AI) require employees who can work alongside AI tools.',
  },
  {
    key: 'vendorEcosystem',
    label: 'Vendor Ecosystem',
    question: 'Are you already using SaaS platforms that offer AI features (e.g., Salesforce, Slack, Office 365)?',
    lowAnchor: 'No SaaS / legacy on-prem only',
    highAnchor: 'Full SaaS stack with AI features',
    tooltip: 'Existing SaaS subscriptions often include AI features that can be activated at marginal cost.',
  },
];

/**
 * Calculate Organizational Readiness score from questionnaire answers.
 * @param {Object} answers - { dataInfrastructure: 0-100, processDocumentation: 0-100, ... }
 * @returns {{ score: number, factors: Object, allDefault: boolean }}
 */
export function calculateOR(answers = {}) {
  const factors = {};
  let allDefault = true;

  for (const q of OR_QUESTIONS) {
    const value = clamp(answers[q.key] ?? 50);
    factors[q.key] = value;
    if (value !== 50) allDefault = false;
  }

  const score = Object.entries(OR_WEIGHTS).reduce((sum, [key, weight]) => {
    return sum + (factors[key] ?? 50) * weight;
  }, 0);

  return {
    score: Math.round(score * 100) / 100,
    factors,
    allDefault, // Flag if user didn't customize anything
    weights: { ...OR_WEIGHTS },
  };
}

export { OR_QUESTIONS, OR_WEIGHTS };

function clamp(value, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value));
}
