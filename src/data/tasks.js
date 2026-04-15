/**
 * Seed data: Pre-scored tasks for all 50 occupations.
 * Each task is scored across 10 dimensions:
 *   - 5 Technical Exposure (TE): cognitive_routineness, language_processability, sensory_independence, decision_determinism, data_availability
 *   - 5 Implementation Risk (IR): regulatory_risk, error_severity, reputational_exposure, reversibility_risk, dependency_chain_risk
 * Plus time_allocation (% of workday) and importance_weight (0-1).
 * 
 * Scoring rationale is embedded in each task's dimensions:
 *   High cognitive_routineness + high decision_determinism = highly automatable rule-based work
 *   Low sensory_independence = physical task, hard to automate
 *   High regulatory_risk = dangerous to automate even if technically possible
 */

export const TASKS = [
  // ═══════════════════════════════════════════
  // OCCUPATION 1: Customer Service Representative
  // ═══════════════════════════════════════════
  { id: 1, occupation_id: 1, description: 'Respond to customer inquiries via email', time_allocation: 20, importance_weight: 0.9,
    cognitive_routineness: 80, language_processability: 92, sensory_independence: 98, decision_determinism: 70, data_availability: 85,
    regulatory_risk: 10, error_severity: 25, reputational_exposure: 60, reversibility_risk: 30, dependency_chain_risk: 15 },
  { id: 2, occupation_id: 1, description: 'Handle inbound phone calls and resolve issues', time_allocation: 25, importance_weight: 0.95,
    cognitive_routineness: 55, language_processability: 70, sensory_independence: 90, decision_determinism: 45, data_availability: 60,
    regulatory_risk: 15, error_severity: 40, reputational_exposure: 75, reversibility_risk: 35, dependency_chain_risk: 20 },
  { id: 3, occupation_id: 1, description: 'Process order modifications and returns', time_allocation: 15, importance_weight: 0.8,
    cognitive_routineness: 85, language_processability: 60, sensory_independence: 98, decision_determinism: 88, data_availability: 92,
    regulatory_risk: 15, error_severity: 45, reputational_exposure: 40, reversibility_risk: 25, dependency_chain_risk: 40 },
  { id: 4, occupation_id: 1, description: 'Update customer records in CRM system', time_allocation: 10, importance_weight: 0.6,
    cognitive_routineness: 92, language_processability: 40, sensory_independence: 98, decision_determinism: 95, data_availability: 95,
    regulatory_risk: 20, error_severity: 30, reputational_exposure: 10, reversibility_risk: 15, dependency_chain_risk: 35 },
  { id: 5, occupation_id: 1, description: 'Escalate complex complaints to supervisor', time_allocation: 8, importance_weight: 0.85,
    cognitive_routineness: 35, language_processability: 60, sensory_independence: 95, decision_determinism: 30, data_availability: 40,
    regulatory_risk: 25, error_severity: 60, reputational_exposure: 80, reversibility_risk: 50, dependency_chain_risk: 45 },
  { id: 6, occupation_id: 1, description: 'Generate daily activity and ticket reports', time_allocation: 7, importance_weight: 0.5,
    cognitive_routineness: 90, language_processability: 50, sensory_independence: 98, decision_determinism: 92, data_availability: 95,
    regulatory_risk: 5, error_severity: 15, reputational_exposure: 10, reversibility_risk: 10, dependency_chain_risk: 20 },
  { id: 7, occupation_id: 1, description: 'Live chat customer support', time_allocation: 15, importance_weight: 0.85,
    cognitive_routineness: 72, language_processability: 88, sensory_independence: 98, decision_determinism: 60, data_availability: 80,
    regulatory_risk: 10, error_severity: 30, reputational_exposure: 65, reversibility_risk: 20, dependency_chain_risk: 15 },

  // ═══════════════════════════════════════════
  // OCCUPATION 5: Data Entry Clerk
  // ═══════════════════════════════════════════
  { id: 8, occupation_id: 5, description: 'Key data from paper forms into database', time_allocation: 35, importance_weight: 0.95,
    cognitive_routineness: 95, language_processability: 30, sensory_independence: 85, decision_determinism: 95, data_availability: 90,
    regulatory_risk: 10, error_severity: 35, reputational_exposure: 5, reversibility_risk: 15, dependency_chain_risk: 40 },
  { id: 9, occupation_id: 5, description: 'Verify accuracy of entered data against source', time_allocation: 20, importance_weight: 0.9,
    cognitive_routineness: 88, language_processability: 25, sensory_independence: 90, decision_determinism: 90, data_availability: 92,
    regulatory_risk: 15, error_severity: 50, reputational_exposure: 10, reversibility_risk: 20, dependency_chain_risk: 50 },
  { id: 10, occupation_id: 5, description: 'Sort and organize incoming documents', time_allocation: 15, importance_weight: 0.6,
    cognitive_routineness: 80, language_processability: 40, sensory_independence: 70, decision_determinism: 75, data_availability: 70,
    regulatory_risk: 5, error_severity: 20, reputational_exposure: 5, reversibility_risk: 15, dependency_chain_risk: 25 },
  { id: 11, occupation_id: 5, description: 'Correct data errors and reconcile discrepancies', time_allocation: 15, importance_weight: 0.85,
    cognitive_routineness: 65, language_processability: 30, sensory_independence: 95, decision_determinism: 60, data_availability: 75,
    regulatory_risk: 15, error_severity: 55, reputational_exposure: 10, reversibility_risk: 20, dependency_chain_risk: 45 },
  { id: 12, occupation_id: 5, description: 'Maintain filing system and archive records', time_allocation: 10, importance_weight: 0.5,
    cognitive_routineness: 85, language_processability: 20, sensory_independence: 60, decision_determinism: 85, data_availability: 80,
    regulatory_risk: 10, error_severity: 20, reputational_exposure: 5, reversibility_risk: 15, dependency_chain_risk: 20 },
  { id: 13, occupation_id: 5, description: 'Generate data summary reports', time_allocation: 5, importance_weight: 0.5,
    cognitive_routineness: 88, language_processability: 50, sensory_independence: 98, decision_determinism: 90, data_availability: 92,
    regulatory_risk: 5, error_severity: 20, reputational_exposure: 10, reversibility_risk: 10, dependency_chain_risk: 25 },

  // ═══════════════════════════════════════════
  // OCCUPATION 7: Accountant
  // ═══════════════════════════════════════════
  { id: 14, occupation_id: 7, description: 'Prepare monthly financial statements', time_allocation: 20, importance_weight: 0.95,
    cognitive_routineness: 70, language_processability: 55, sensory_independence: 98, decision_determinism: 75, data_availability: 85,
    regulatory_risk: 60, error_severity: 70, reputational_exposure: 50, reversibility_risk: 40, dependency_chain_risk: 70 },
  { id: 15, occupation_id: 7, description: 'Reconcile bank statements and ledger accounts', time_allocation: 15, importance_weight: 0.9,
    cognitive_routineness: 85, language_processability: 25, sensory_independence: 98, decision_determinism: 90, data_availability: 95,
    regulatory_risk: 30, error_severity: 55, reputational_exposure: 20, reversibility_risk: 25, dependency_chain_risk: 55 },
  { id: 16, occupation_id: 7, description: 'Process accounts payable and receivable', time_allocation: 15, importance_weight: 0.85,
    cognitive_routineness: 88, language_processability: 35, sensory_independence: 98, decision_determinism: 90, data_availability: 92,
    regulatory_risk: 25, error_severity: 50, reputational_exposure: 25, reversibility_risk: 25, dependency_chain_risk: 50 },
  { id: 17, occupation_id: 7, description: 'Analyze budget variances and provide explanations', time_allocation: 12, importance_weight: 0.8,
    cognitive_routineness: 40, language_processability: 65, sensory_independence: 98, decision_determinism: 35, data_availability: 75,
    regulatory_risk: 20, error_severity: 45, reputational_exposure: 40, reversibility_risk: 30, dependency_chain_risk: 40 },
  { id: 18, occupation_id: 7, description: 'Ensure compliance with tax regulations', time_allocation: 12, importance_weight: 0.95,
    cognitive_routineness: 55, language_processability: 50, sensory_independence: 98, decision_determinism: 60, data_availability: 80,
    regulatory_risk: 90, error_severity: 85, reputational_exposure: 60, reversibility_risk: 55, dependency_chain_risk: 65 },
  { id: 19, occupation_id: 7, description: 'Prepare and submit tax filings', time_allocation: 10, importance_weight: 0.9,
    cognitive_routineness: 70, language_processability: 45, sensory_independence: 98, decision_determinism: 72, data_availability: 85,
    regulatory_risk: 85, error_severity: 80, reputational_exposure: 55, reversibility_risk: 50, dependency_chain_risk: 60 },
  { id: 20, occupation_id: 7, description: 'Advise management on financial decisions', time_allocation: 10, importance_weight: 0.85,
    cognitive_routineness: 15, language_processability: 70, sensory_independence: 95, decision_determinism: 15, data_availability: 60,
    regulatory_risk: 30, error_severity: 70, reputational_exposure: 55, reversibility_risk: 45, dependency_chain_risk: 50 },
  { id: 21, occupation_id: 7, description: 'Audit internal financial controls', time_allocation: 6, importance_weight: 0.75,
    cognitive_routineness: 45, language_processability: 50, sensory_independence: 95, decision_determinism: 40, data_availability: 70,
    regulatory_risk: 75, error_severity: 65, reputational_exposure: 45, reversibility_risk: 40, dependency_chain_risk: 55 },

  // ═══════════════════════════════════════════
  // OCCUPATION 8: Bookkeeping Clerk
  // ═══════════════════════════════════════════
  { id: 22, occupation_id: 8, description: 'Record financial transactions in ledgers', time_allocation: 25, importance_weight: 0.95,
    cognitive_routineness: 92, language_processability: 25, sensory_independence: 98, decision_determinism: 93, data_availability: 95,
    regulatory_risk: 15, error_severity: 40, reputational_exposure: 10, reversibility_risk: 15, dependency_chain_risk: 45 },
  { id: 23, occupation_id: 8, description: 'Process invoices and payments', time_allocation: 20, importance_weight: 0.9,
    cognitive_routineness: 90, language_processability: 30, sensory_independence: 95, decision_determinism: 90, data_availability: 92,
    regulatory_risk: 15, error_severity: 45, reputational_exposure: 15, reversibility_risk: 20, dependency_chain_risk: 40 },
  { id: 24, occupation_id: 8, description: 'Reconcile bank and credit card statements', time_allocation: 15, importance_weight: 0.85,
    cognitive_routineness: 88, language_processability: 20, sensory_independence: 98, decision_determinism: 88, data_availability: 95,
    regulatory_risk: 10, error_severity: 40, reputational_exposure: 10, reversibility_risk: 15, dependency_chain_risk: 40 },
  { id: 25, occupation_id: 8, description: 'Prepare payroll calculations', time_allocation: 15, importance_weight: 0.9,
    cognitive_routineness: 85, language_processability: 20, sensory_independence: 98, decision_determinism: 88, data_availability: 90,
    regulatory_risk: 40, error_severity: 60, reputational_exposure: 30, reversibility_risk: 30, dependency_chain_risk: 55 },
  { id: 26, occupation_id: 8, description: 'Generate monthly financial summaries', time_allocation: 10, importance_weight: 0.7,
    cognitive_routineness: 80, language_processability: 55, sensory_independence: 98, decision_determinism: 80, data_availability: 90,
    regulatory_risk: 10, error_severity: 30, reputational_exposure: 20, reversibility_risk: 10, dependency_chain_risk: 35 },
  { id: 27, occupation_id: 8, description: 'Manage petty cash and expense reports', time_allocation: 10, importance_weight: 0.6,
    cognitive_routineness: 82, language_processability: 25, sensory_independence: 80, decision_determinism: 80, data_availability: 75,
    regulatory_risk: 10, error_severity: 25, reputational_exposure: 10, reversibility_risk: 15, dependency_chain_risk: 20 },
  { id: 28, occupation_id: 8, description: 'File and archive financial documents', time_allocation: 5, importance_weight: 0.4,
    cognitive_routineness: 90, language_processability: 15, sensory_independence: 65, decision_determinism: 90, data_availability: 85,
    regulatory_risk: 5, error_severity: 15, reputational_exposure: 5, reversibility_risk: 10, dependency_chain_risk: 15 },

  // ═══════════════════════════════════════════
  // OCCUPATION 13: HR Specialist
  // ═══════════════════════════════════════════
  { id: 29, occupation_id: 13, description: 'Screen resumes and shortlist candidates', time_allocation: 18, importance_weight: 0.9,
    cognitive_routineness: 70, language_processability: 75, sensory_independence: 98, decision_determinism: 55, data_availability: 80,
    regulatory_risk: 40, error_severity: 50, reputational_exposure: 45, reversibility_risk: 35, dependency_chain_risk: 30 },
  { id: 30, occupation_id: 13, description: 'Schedule and coordinate interviews', time_allocation: 12, importance_weight: 0.7,
    cognitive_routineness: 85, language_processability: 65, sensory_independence: 98, decision_determinism: 88, data_availability: 85,
    regulatory_risk: 5, error_severity: 20, reputational_exposure: 30, reversibility_risk: 15, dependency_chain_risk: 20 },
  { id: 31, occupation_id: 13, description: 'Conduct initial phone/video screening interviews', time_allocation: 15, importance_weight: 0.85,
    cognitive_routineness: 35, language_processability: 70, sensory_independence: 90, decision_determinism: 30, data_availability: 45,
    regulatory_risk: 50, error_severity: 55, reputational_exposure: 65, reversibility_risk: 40, dependency_chain_risk: 35 },
  { id: 32, occupation_id: 13, description: 'Draft and post job descriptions', time_allocation: 8, importance_weight: 0.7,
    cognitive_routineness: 65, language_processability: 88, sensory_independence: 98, decision_determinism: 55, data_availability: 75,
    regulatory_risk: 25, error_severity: 25, reputational_exposure: 40, reversibility_risk: 15, dependency_chain_risk: 15 },
  { id: 33, occupation_id: 13, description: 'Process employee onboarding documentation', time_allocation: 10, importance_weight: 0.8,
    cognitive_routineness: 82, language_processability: 50, sensory_independence: 90, decision_determinism: 80, data_availability: 85,
    regulatory_risk: 30, error_severity: 40, reputational_exposure: 25, reversibility_risk: 20, dependency_chain_risk: 35 },
  { id: 34, occupation_id: 13, description: 'Handle employee relations and conflict resolution', time_allocation: 15, importance_weight: 0.95,
    cognitive_routineness: 15, language_processability: 55, sensory_independence: 80, decision_determinism: 10, data_availability: 25,
    regulatory_risk: 65, error_severity: 75, reputational_exposure: 80, reversibility_risk: 60, dependency_chain_risk: 50 },
  { id: 35, occupation_id: 13, description: 'Maintain employee records and HRIS data', time_allocation: 10, importance_weight: 0.7,
    cognitive_routineness: 90, language_processability: 25, sensory_independence: 98, decision_determinism: 92, data_availability: 95,
    regulatory_risk: 25, error_severity: 30, reputational_exposure: 10, reversibility_risk: 15, dependency_chain_risk: 30 },
  { id: 36, occupation_id: 13, description: 'Compile HR metrics and turnover reports', time_allocation: 7, importance_weight: 0.6,
    cognitive_routineness: 85, language_processability: 55, sensory_independence: 98, decision_determinism: 85, data_availability: 90,
    regulatory_risk: 5, error_severity: 20, reputational_exposure: 15, reversibility_risk: 10, dependency_chain_risk: 20 },
  { id: 37, occupation_id: 13, description: 'Administer benefits enrollment and inquiries', time_allocation: 5, importance_weight: 0.65,
    cognitive_routineness: 75, language_processability: 60, sensory_independence: 98, decision_determinism: 70, data_availability: 80,
    regulatory_risk: 35, error_severity: 45, reputational_exposure: 35, reversibility_risk: 25, dependency_chain_risk: 30 },

  // ═══════════════════════════════════════════
  // OCCUPATION 14: Administrative Assistant
  // ═══════════════════════════════════════════
  { id: 38, occupation_id: 14, description: 'Manage calendars and schedule meetings', time_allocation: 20, importance_weight: 0.85,
    cognitive_routineness: 82, language_processability: 70, sensory_independence: 98, decision_determinism: 75, data_availability: 85,
    regulatory_risk: 5, error_severity: 25, reputational_exposure: 30, reversibility_risk: 15, dependency_chain_risk: 25 },
  { id: 39, occupation_id: 14, description: 'Draft correspondence and memos', time_allocation: 15, importance_weight: 0.8,
    cognitive_routineness: 65, language_processability: 90, sensory_independence: 98, decision_determinism: 60, data_availability: 75,
    regulatory_risk: 10, error_severity: 20, reputational_exposure: 35, reversibility_risk: 10, dependency_chain_risk: 15 },
  { id: 40, occupation_id: 14, description: 'Organize and maintain digital filing systems', time_allocation: 10, importance_weight: 0.6,
    cognitive_routineness: 85, language_processability: 30, sensory_independence: 95, decision_determinism: 82, data_availability: 80,
    regulatory_risk: 5, error_severity: 15, reputational_exposure: 5, reversibility_risk: 10, dependency_chain_risk: 20 },
  { id: 41, occupation_id: 14, description: 'Book travel arrangements and accommodations', time_allocation: 10, importance_weight: 0.65,
    cognitive_routineness: 78, language_processability: 65, sensory_independence: 98, decision_determinism: 70, data_availability: 85,
    regulatory_risk: 5, error_severity: 30, reputational_exposure: 20, reversibility_risk: 25, dependency_chain_risk: 15 },
  { id: 42, occupation_id: 14, description: 'Process expense reports and reimbursements', time_allocation: 10, importance_weight: 0.7,
    cognitive_routineness: 88, language_processability: 30, sensory_independence: 95, decision_determinism: 85, data_availability: 90,
    regulatory_risk: 15, error_severity: 35, reputational_exposure: 15, reversibility_risk: 15, dependency_chain_risk: 30 },
  { id: 43, occupation_id: 14, description: 'Take and distribute meeting notes', time_allocation: 10, importance_weight: 0.7,
    cognitive_routineness: 70, language_processability: 85, sensory_independence: 90, decision_determinism: 65, data_availability: 70,
    regulatory_risk: 5, error_severity: 20, reputational_exposure: 20, reversibility_risk: 10, dependency_chain_risk: 15 },
  { id: 44, occupation_id: 14, description: 'Greet visitors and manage front desk', time_allocation: 10, importance_weight: 0.6,
    cognitive_routineness: 60, language_processability: 55, sensory_independence: 20, decision_determinism: 50, data_availability: 40,
    regulatory_risk: 5, error_severity: 15, reputational_exposure: 55, reversibility_risk: 10, dependency_chain_risk: 10 },
  { id: 45, occupation_id: 14, description: 'Order and manage office supplies', time_allocation: 8, importance_weight: 0.4,
    cognitive_routineness: 85, language_processability: 40, sensory_independence: 75, decision_determinism: 80, data_availability: 80,
    regulatory_risk: 5, error_severity: 10, reputational_exposure: 5, reversibility_risk: 10, dependency_chain_risk: 10 },
  { id: 46, occupation_id: 14, description: 'Coordinate office events and catering', time_allocation: 7, importance_weight: 0.45,
    cognitive_routineness: 50, language_processability: 60, sensory_independence: 55, decision_determinism: 40, data_availability: 50,
    regulatory_risk: 5, error_severity: 15, reputational_exposure: 25, reversibility_risk: 20, dependency_chain_risk: 10 },

  // ═══════════════════════════════════════════
  // OCCUPATION 25: Software Developer
  // ═══════════════════════════════════════════
  { id: 47, occupation_id: 25, description: 'Write and debug application code', time_allocation: 30, importance_weight: 0.95,
    cognitive_routineness: 35, language_processability: 55, sensory_independence: 98, decision_determinism: 30, data_availability: 80,
    regulatory_risk: 10, error_severity: 55, reputational_exposure: 20, reversibility_risk: 25, dependency_chain_risk: 60 },
  { id: 48, occupation_id: 25, description: 'Write unit and integration tests', time_allocation: 12, importance_weight: 0.8,
    cognitive_routineness: 65, language_processability: 40, sensory_independence: 98, decision_determinism: 70, data_availability: 85,
    regulatory_risk: 5, error_severity: 40, reputational_exposure: 10, reversibility_risk: 10, dependency_chain_risk: 40 },
  { id: 49, occupation_id: 25, description: 'Review pull requests and provide feedback', time_allocation: 10, importance_weight: 0.85,
    cognitive_routineness: 30, language_processability: 65, sensory_independence: 98, decision_determinism: 25, data_availability: 70,
    regulatory_risk: 10, error_severity: 50, reputational_exposure: 15, reversibility_risk: 15, dependency_chain_risk: 45 },
  { id: 50, occupation_id: 25, description: 'Write technical documentation', time_allocation: 8, importance_weight: 0.65,
    cognitive_routineness: 55, language_processability: 85, sensory_independence: 98, decision_determinism: 50, data_availability: 75,
    regulatory_risk: 5, error_severity: 20, reputational_exposure: 15, reversibility_risk: 10, dependency_chain_risk: 20 },
  { id: 51, occupation_id: 25, description: 'Design system architecture and technical specs', time_allocation: 12, importance_weight: 0.95,
    cognitive_routineness: 15, language_processability: 60, sensory_independence: 98, decision_determinism: 15, data_availability: 55,
    regulatory_risk: 15, error_severity: 75, reputational_exposure: 25, reversibility_risk: 50, dependency_chain_risk: 80 },
  { id: 52, occupation_id: 25, description: 'Attend standup meetings and sprint planning', time_allocation: 8, importance_weight: 0.6,
    cognitive_routineness: 40, language_processability: 55, sensory_independence: 80, decision_determinism: 30, data_availability: 40,
    regulatory_risk: 5, error_severity: 15, reputational_exposure: 20, reversibility_risk: 10, dependency_chain_risk: 15 },
  { id: 53, occupation_id: 25, description: 'Debug production incidents and outages', time_allocation: 8, importance_weight: 0.9,
    cognitive_routineness: 20, language_processability: 40, sensory_independence: 98, decision_determinism: 15, data_availability: 60,
    regulatory_risk: 15, error_severity: 85, reputational_exposure: 40, reversibility_risk: 35, dependency_chain_risk: 75 },
  { id: 54, occupation_id: 25, description: 'Refactor and optimize existing code', time_allocation: 7, importance_weight: 0.7,
    cognitive_routineness: 40, language_processability: 45, sensory_independence: 98, decision_determinism: 35, data_availability: 80,
    regulatory_risk: 5, error_severity: 45, reputational_exposure: 10, reversibility_risk: 20, dependency_chain_risk: 50 },
  { id: 55, occupation_id: 25, description: 'Set up CI/CD pipelines and DevOps configs', time_allocation: 5, importance_weight: 0.65,
    cognitive_routineness: 60, language_processability: 35, sensory_independence: 98, decision_determinism: 65, data_availability: 85,
    regulatory_risk: 10, error_severity: 55, reputational_exposure: 10, reversibility_risk: 20, dependency_chain_risk: 60 },

  // ═══════════════════════════════════════════
  // OCCUPATION 31: Content Writer / Copywriter
  // ═══════════════════════════════════════════
  { id: 56, occupation_id: 31, description: 'Write blog posts and articles', time_allocation: 25, importance_weight: 0.9,
    cognitive_routineness: 40, language_processability: 90, sensory_independence: 98, decision_determinism: 30, data_availability: 80,
    regulatory_risk: 10, error_severity: 20, reputational_exposure: 55, reversibility_risk: 10, dependency_chain_risk: 15 },
  { id: 57, occupation_id: 31, description: 'Create social media captions and posts', time_allocation: 15, importance_weight: 0.75,
    cognitive_routineness: 60, language_processability: 92, sensory_independence: 98, decision_determinism: 50, data_availability: 85,
    regulatory_risk: 10, error_severity: 15, reputational_exposure: 60, reversibility_risk: 15, dependency_chain_risk: 10 },
  { id: 58, occupation_id: 31, description: 'Draft email marketing campaigns', time_allocation: 12, importance_weight: 0.8,
    cognitive_routineness: 65, language_processability: 90, sensory_independence: 98, decision_determinism: 60, data_availability: 85,
    regulatory_risk: 15, error_severity: 20, reputational_exposure: 45, reversibility_risk: 15, dependency_chain_risk: 20 },
  { id: 59, occupation_id: 31, description: 'Research topics and gather source material', time_allocation: 15, importance_weight: 0.7,
    cognitive_routineness: 50, language_processability: 70, sensory_independence: 98, decision_determinism: 40, data_availability: 80,
    regulatory_risk: 5, error_severity: 25, reputational_exposure: 30, reversibility_risk: 10, dependency_chain_risk: 15 },
  { id: 60, occupation_id: 31, description: 'Edit and proofread content', time_allocation: 12, importance_weight: 0.85,
    cognitive_routineness: 70, language_processability: 88, sensory_independence: 98, decision_determinism: 65, data_availability: 85,
    regulatory_risk: 5, error_severity: 25, reputational_exposure: 40, reversibility_risk: 10, dependency_chain_risk: 15 },
  { id: 61, occupation_id: 31, description: 'Develop content strategy and editorial calendar', time_allocation: 10, importance_weight: 0.85,
    cognitive_routineness: 20, language_processability: 60, sensory_independence: 98, decision_determinism: 15, data_availability: 60,
    regulatory_risk: 5, error_severity: 30, reputational_exposure: 35, reversibility_risk: 20, dependency_chain_risk: 25 },
  { id: 62, occupation_id: 31, description: 'Write product descriptions and landing pages', time_allocation: 8, importance_weight: 0.75,
    cognitive_routineness: 60, language_processability: 92, sensory_independence: 98, decision_determinism: 55, data_availability: 82,
    regulatory_risk: 10, error_severity: 20, reputational_exposure: 50, reversibility_risk: 10, dependency_chain_risk: 15 },
  { id: 63, occupation_id: 31, description: 'Collaborate with design team on visual content', time_allocation: 3, importance_weight: 0.5,
    cognitive_routineness: 25, language_processability: 50, sensory_independence: 75, decision_determinism: 20, data_availability: 40,
    regulatory_risk: 5, error_severity: 10, reputational_exposure: 25, reversibility_risk: 10, dependency_chain_risk: 10 },

  // ═══════════════════════════════════════════
  // OCCUPATION 37: Paralegal / Legal Assistant
  // ═══════════════════════════════════════════
  { id: 64, occupation_id: 37, description: 'Research legal precedents and case law', time_allocation: 20, importance_weight: 0.9,
    cognitive_routineness: 50, language_processability: 80, sensory_independence: 98, decision_determinism: 45, data_availability: 85,
    regulatory_risk: 40, error_severity: 60, reputational_exposure: 35, reversibility_risk: 30, dependency_chain_risk: 45 },
  { id: 65, occupation_id: 37, description: 'Draft legal documents and correspondence', time_allocation: 18, importance_weight: 0.9,
    cognitive_routineness: 55, language_processability: 85, sensory_independence: 98, decision_determinism: 50, data_availability: 80,
    regulatory_risk: 55, error_severity: 65, reputational_exposure: 45, reversibility_risk: 35, dependency_chain_risk: 50 },
  { id: 66, occupation_id: 37, description: 'Review and organize discovery documents', time_allocation: 15, importance_weight: 0.8,
    cognitive_routineness: 70, language_processability: 75, sensory_independence: 98, decision_determinism: 60, data_availability: 85,
    regulatory_risk: 45, error_severity: 55, reputational_exposure: 30, reversibility_risk: 25, dependency_chain_risk: 40 },
  { id: 67, occupation_id: 37, description: 'Maintain case files and document management', time_allocation: 12, importance_weight: 0.7,
    cognitive_routineness: 85, language_processability: 35, sensory_independence: 90, decision_determinism: 85, data_availability: 85,
    regulatory_risk: 20, error_severity: 35, reputational_exposure: 10, reversibility_risk: 15, dependency_chain_risk: 30 },
  { id: 68, occupation_id: 37, description: 'Prepare court filings and procedural documents', time_allocation: 12, importance_weight: 0.85,
    cognitive_routineness: 65, language_processability: 75, sensory_independence: 98, decision_determinism: 70, data_availability: 80,
    regulatory_risk: 70, error_severity: 75, reputational_exposure: 50, reversibility_risk: 45, dependency_chain_risk: 55 },
  { id: 69, occupation_id: 37, description: 'Summarize depositions and testimony', time_allocation: 10, importance_weight: 0.75,
    cognitive_routineness: 55, language_processability: 85, sensory_independence: 98, decision_determinism: 50, data_availability: 70,
    regulatory_risk: 35, error_severity: 50, reputational_exposure: 30, reversibility_risk: 20, dependency_chain_risk: 35 },
  { id: 70, occupation_id: 37, description: 'Coordinate with clients and schedule hearings', time_allocation: 8, importance_weight: 0.65,
    cognitive_routineness: 70, language_processability: 65, sensory_independence: 90, decision_determinism: 65, data_availability: 70,
    regulatory_risk: 15, error_severity: 30, reputational_exposure: 40, reversibility_risk: 20, dependency_chain_risk: 25 },
  { id: 71, occupation_id: 37, description: 'Cite-check and verify legal references', time_allocation: 5, importance_weight: 0.7,
    cognitive_routineness: 80, language_processability: 70, sensory_independence: 98, decision_determinism: 85, data_availability: 90,
    regulatory_risk: 30, error_severity: 55, reputational_exposure: 25, reversibility_risk: 15, dependency_chain_risk: 40 },

  // ═══════════════════════════════════════════
  // OCCUPATION 44: Logistics Analyst
  // ═══════════════════════════════════════════
  { id: 72, occupation_id: 44, description: 'Analyze shipping routes and optimize delivery schedules', time_allocation: 20, importance_weight: 0.9,
    cognitive_routineness: 55, language_processability: 40, sensory_independence: 98, decision_determinism: 60, data_availability: 85,
    regulatory_risk: 10, error_severity: 45, reputational_exposure: 25, reversibility_risk: 30, dependency_chain_risk: 55 },
  { id: 73, occupation_id: 44, description: 'Generate logistics performance reports and KPIs', time_allocation: 15, importance_weight: 0.8,
    cognitive_routineness: 80, language_processability: 55, sensory_independence: 98, decision_determinism: 80, data_availability: 90,
    regulatory_risk: 5, error_severity: 25, reputational_exposure: 15, reversibility_risk: 10, dependency_chain_risk: 30 },
  { id: 74, occupation_id: 44, description: 'Monitor inventory levels and trigger reorders', time_allocation: 15, importance_weight: 0.85,
    cognitive_routineness: 85, language_processability: 25, sensory_independence: 95, decision_determinism: 82, data_availability: 90,
    regulatory_risk: 10, error_severity: 40, reputational_exposure: 15, reversibility_risk: 20, dependency_chain_risk: 50 },
  { id: 75, occupation_id: 44, description: 'Negotiate rates with carriers and vendors', time_allocation: 12, importance_weight: 0.85,
    cognitive_routineness: 20, language_processability: 65, sensory_independence: 85, decision_determinism: 15, data_availability: 55,
    regulatory_risk: 15, error_severity: 50, reputational_exposure: 35, reversibility_risk: 40, dependency_chain_risk: 40 },
  { id: 76, occupation_id: 44, description: 'Process customs and compliance documentation', time_allocation: 12, importance_weight: 0.8,
    cognitive_routineness: 75, language_processability: 55, sensory_independence: 98, decision_determinism: 72, data_availability: 80,
    regulatory_risk: 60, error_severity: 55, reputational_exposure: 30, reversibility_risk: 35, dependency_chain_risk: 45 },
  { id: 77, occupation_id: 44, description: 'Coordinate with warehouse teams on fulfillment', time_allocation: 10, importance_weight: 0.75,
    cognitive_routineness: 55, language_processability: 50, sensory_independence: 70, decision_determinism: 50, data_availability: 65,
    regulatory_risk: 5, error_severity: 30, reputational_exposure: 20, reversibility_risk: 20, dependency_chain_risk: 35 },
  { id: 78, occupation_id: 44, description: 'Forecast demand and plan capacity', time_allocation: 10, importance_weight: 0.85,
    cognitive_routineness: 40, language_processability: 45, sensory_independence: 98, decision_determinism: 35, data_availability: 80,
    regulatory_risk: 5, error_severity: 50, reputational_exposure: 20, reversibility_risk: 30, dependency_chain_risk: 60 },
  { id: 79, occupation_id: 44, description: 'Investigate and resolve shipping discrepancies', time_allocation: 6, importance_weight: 0.7,
    cognitive_routineness: 45, language_processability: 55, sensory_independence: 90, decision_determinism: 40, data_availability: 70,
    regulatory_risk: 10, error_severity: 35, reputational_exposure: 30, reversibility_risk: 25, dependency_chain_risk: 30 },

  // ═══════════════════════════════════════════
  // OCCUPATION 19: Medical Records Specialist
  // ═══════════════════════════════════════════
  { id: 80, occupation_id: 19, description: 'Organize and maintain patient medical records', time_allocation: 25, importance_weight: 0.95,
    cognitive_routineness: 82, language_processability: 35, sensory_independence: 90, decision_determinism: 80, data_availability: 85,
    regulatory_risk: 70, error_severity: 60, reputational_exposure: 25, reversibility_risk: 30, dependency_chain_risk: 55 },
  { id: 81, occupation_id: 19, description: 'Process release of information requests', time_allocation: 15, importance_weight: 0.85,
    cognitive_routineness: 72, language_processability: 55, sensory_independence: 95, decision_determinism: 68, data_availability: 78,
    regulatory_risk: 85, error_severity: 75, reputational_exposure: 55, reversibility_risk: 45, dependency_chain_risk: 45 },
  { id: 82, occupation_id: 19, description: 'Verify completeness and accuracy of charts', time_allocation: 15, importance_weight: 0.9,
    cognitive_routineness: 75, language_processability: 40, sensory_independence: 92, decision_determinism: 72, data_availability: 80,
    regulatory_risk: 60, error_severity: 65, reputational_exposure: 30, reversibility_risk: 25, dependency_chain_risk: 50 },
  { id: 83, occupation_id: 19, description: 'Scan and digitize paper medical documents', time_allocation: 12, importance_weight: 0.65,
    cognitive_routineness: 90, language_processability: 20, sensory_independence: 60, decision_determinism: 88, data_availability: 75,
    regulatory_risk: 40, error_severity: 40, reputational_exposure: 10, reversibility_risk: 15, dependency_chain_risk: 35 },
  { id: 84, occupation_id: 19, description: 'Ensure HIPAA compliance in records handling', time_allocation: 10, importance_weight: 0.95,
    cognitive_routineness: 50, language_processability: 45, sensory_independence: 95, decision_determinism: 55, data_availability: 70,
    regulatory_risk: 95, error_severity: 90, reputational_exposure: 70, reversibility_risk: 60, dependency_chain_risk: 65 },
  { id: 85, occupation_id: 19, description: 'Respond to auditor and insurer record requests', time_allocation: 8, importance_weight: 0.75,
    cognitive_routineness: 65, language_processability: 60, sensory_independence: 95, decision_determinism: 60, data_availability: 75,
    regulatory_risk: 70, error_severity: 60, reputational_exposure: 45, reversibility_risk: 35, dependency_chain_risk: 40 },
  { id: 86, occupation_id: 19, description: 'Generate statistical reports on record volumes', time_allocation: 5, importance_weight: 0.5,
    cognitive_routineness: 88, language_processability: 50, sensory_independence: 98, decision_determinism: 88, data_availability: 92,
    regulatory_risk: 10, error_severity: 15, reputational_exposure: 10, reversibility_risk: 10, dependency_chain_risk: 20 },

  // ═══════════════════════════════════════════
  // OCCUPATION 9: Financial Analyst
  // ═══════════════════════════════════════════
  { id: 87, occupation_id: 9, description: 'Build and maintain financial models in Excel', time_allocation: 22, importance_weight: 0.95,
    cognitive_routineness: 45, language_processability: 40, sensory_independence: 98, decision_determinism: 50, data_availability: 85,
    regulatory_risk: 25, error_severity: 65, reputational_exposure: 35, reversibility_risk: 30, dependency_chain_risk: 65 },
  { id: 88, occupation_id: 9, description: 'Analyze quarterly earnings and financial reports', time_allocation: 18, importance_weight: 0.9,
    cognitive_routineness: 55, language_processability: 65, sensory_independence: 98, decision_determinism: 45, data_availability: 90,
    regulatory_risk: 30, error_severity: 55, reputational_exposure: 40, reversibility_risk: 25, dependency_chain_risk: 50 },
  { id: 89, occupation_id: 9, description: 'Prepare investment recommendations and presentations', time_allocation: 15, importance_weight: 0.9,
    cognitive_routineness: 25, language_processability: 75, sensory_independence: 95, decision_determinism: 20, data_availability: 70,
    regulatory_risk: 45, error_severity: 70, reputational_exposure: 65, reversibility_risk: 40, dependency_chain_risk: 55 },
  { id: 90, occupation_id: 9, description: 'Gather and clean market data from multiple sources', time_allocation: 12, importance_weight: 0.7,
    cognitive_routineness: 80, language_processability: 30, sensory_independence: 98, decision_determinism: 82, data_availability: 92,
    regulatory_risk: 10, error_severity: 35, reputational_exposure: 10, reversibility_risk: 10, dependency_chain_risk: 40 },
  { id: 91, occupation_id: 9, description: 'Forecast revenue and cash flow projections', time_allocation: 12, importance_weight: 0.85,
    cognitive_routineness: 40, language_processability: 45, sensory_independence: 98, decision_determinism: 35, data_availability: 80,
    regulatory_risk: 25, error_severity: 60, reputational_exposure: 45, reversibility_risk: 30, dependency_chain_risk: 55 },
  { id: 92, occupation_id: 9, description: 'Monitor market trends and competitor activity', time_allocation: 10, importance_weight: 0.75,
    cognitive_routineness: 50, language_processability: 65, sensory_independence: 98, decision_determinism: 35, data_availability: 85,
    regulatory_risk: 5, error_severity: 25, reputational_exposure: 20, reversibility_risk: 10, dependency_chain_risk: 20 },
  { id: 93, occupation_id: 9, description: 'Conduct due diligence on potential investments', time_allocation: 8, importance_weight: 0.85,
    cognitive_routineness: 20, language_processability: 60, sensory_independence: 92, decision_determinism: 15, data_availability: 65,
    regulatory_risk: 50, error_severity: 80, reputational_exposure: 55, reversibility_risk: 50, dependency_chain_risk: 65 },
  { id: 94, occupation_id: 9, description: 'Create data visualizations and dashboards', time_allocation: 3, importance_weight: 0.55,
    cognitive_routineness: 70, language_processability: 45, sensory_independence: 98, decision_determinism: 65, data_availability: 90,
    regulatory_risk: 5, error_severity: 15, reputational_exposure: 20, reversibility_risk: 10, dependency_chain_risk: 15 },

  // ═══════════════════════════════════════════
  // OCCUPATION 2: Bill and Account Collector
  // ═══════════════════════════════════════════
  { id: 95, occupation_id: 2, description: 'Process daily reports for Bill processes', time_allocation: 9, importance_weight: 0.91,
    cognitive_routineness: 37, language_processability: 34, sensory_independence: 97, decision_determinism: 24, data_availability: 62,
    regulatory_risk: 34, error_severity: 67, reputational_exposure: 40, reversibility_risk: 20, dependency_chain_risk: 25 },
  { id: 96, occupation_id: 2, description: 'Review client accounts for Bill processes', time_allocation: 13, importance_weight: 0.90,
    cognitive_routineness: 25, language_processability: 72, sensory_independence: 89, decision_determinism: 58, data_availability: 90,
    regulatory_risk: 17, error_severity: 67, reputational_exposure: 57, reversibility_risk: 35, dependency_chain_risk: 34 },
  { id: 97, occupation_id: 2, description: 'Process service requests for Bill processes', time_allocation: 19, importance_weight: 0.83,
    cognitive_routineness: 33, language_processability: 41, sensory_independence: 81, decision_determinism: 30, data_availability: 89,
    regulatory_risk: 11, error_severity: 44, reputational_exposure: 36, reversibility_risk: 15, dependency_chain_risk: 50 },
  { id: 98, occupation_id: 2, description: 'Assist with support tickets for Bill processes', time_allocation: 20, importance_weight: 0.63,
    cognitive_routineness: 32, language_processability: 60, sensory_independence: 91, decision_determinism: 56, data_availability: 95,
    regulatory_risk: 20, error_severity: 76, reputational_exposure: 27, reversibility_risk: 33, dependency_chain_risk: 61 },
  { id: 99, occupation_id: 2, description: 'Resolve support tickets for Bill processes', time_allocation: 7, importance_weight: 0.59,
    cognitive_routineness: 38, language_processability: 86, sensory_independence: 90, decision_determinism: 38, data_availability: 67,
    regulatory_risk: 26, error_severity: 65, reputational_exposure: 34, reversibility_risk: 26, dependency_chain_risk: 25 },
  { id: 100, occupation_id: 2, description: 'Assist with customer inquiries for Bill processes', time_allocation: 10, importance_weight: 0.61,
    cognitive_routineness: 34, language_processability: 61, sensory_independence: 93, decision_determinism: 44, data_availability: 62,
    regulatory_risk: 30, error_severity: 35, reputational_exposure: 59, reversibility_risk: 33, dependency_chain_risk: 43 },
  { id: 101, occupation_id: 2, description: 'Manage customer inquiries for Bill processes', time_allocation: 22, importance_weight: 0.51,
    cognitive_routineness: 67, language_processability: 52, sensory_independence: 26, decision_determinism: 83, data_availability: 72,
    regulatory_risk: 25, error_severity: 32, reputational_exposure: 51, reversibility_risk: 31, dependency_chain_risk: 44 },

  // ═══════════════════════════════════════════
  // OCCUPATION 3: Receptionist / Front Desk
  // ═══════════════════════════════════════════
  { id: 102, occupation_id: 3, description: 'Resolve daily reports for Receptionist processes', time_allocation: 15, importance_weight: 0.77,
    cognitive_routineness: 66, language_processability: 88, sensory_independence: 38, decision_determinism: 83, data_availability: 50,
    regulatory_risk: 37, error_severity: 43, reputational_exposure: 36, reversibility_risk: 38, dependency_chain_risk: 52 },
  { id: 103, occupation_id: 3, description: 'Assist with daily reports for Receptionist processes', time_allocation: 12, importance_weight: 0.91,
    cognitive_routineness: 73, language_processability: 87, sensory_independence: 96, decision_determinism: 92, data_availability: 69,
    regulatory_risk: 28, error_severity: 43, reputational_exposure: 35, reversibility_risk: 42, dependency_chain_risk: 36 },
  { id: 104, occupation_id: 3, description: 'Assist with support tickets for Receptionist processes', time_allocation: 16, importance_weight: 0.87,
    cognitive_routineness: 37, language_processability: 46, sensory_independence: 90, decision_determinism: 27, data_availability: 76,
    regulatory_risk: 9, error_severity: 68, reputational_exposure: 12, reversibility_risk: 33, dependency_chain_risk: 37 },
  { id: 105, occupation_id: 3, description: 'Coordinate daily reports for Receptionist processes', time_allocation: 24, importance_weight: 0.90,
    cognitive_routineness: 88, language_processability: 35, sensory_independence: 80, decision_determinism: 80, data_availability: 83,
    regulatory_risk: 28, error_severity: 49, reputational_exposure: 18, reversibility_risk: 19, dependency_chain_risk: 23 },
  { id: 106, occupation_id: 3, description: 'Process escalations for Receptionist processes', time_allocation: 8, importance_weight: 0.89,
    cognitive_routineness: 73, language_processability: 83, sensory_independence: 94, decision_determinism: 72, data_availability: 71,
    regulatory_risk: 26, error_severity: 50, reputational_exposure: 39, reversibility_risk: 45, dependency_chain_risk: 34 },
  { id: 107, occupation_id: 3, description: 'Process service requests for Receptionist processes', time_allocation: 11, importance_weight: 0.95,
    cognitive_routineness: 95, language_processability: 81, sensory_independence: 88, decision_determinism: 83, data_availability: 56,
    regulatory_risk: 33, error_severity: 40, reputational_exposure: 21, reversibility_risk: 36, dependency_chain_risk: 26 },
  { id: 108, occupation_id: 3, description: 'Process daily reports for Receptionist processes', time_allocation: 14, importance_weight: 0.80,
    cognitive_routineness: 23, language_processability: 47, sensory_independence: 88, decision_determinism: 52, data_availability: 80,
    regulatory_risk: 18, error_severity: 58, reputational_exposure: 27, reversibility_risk: 29, dependency_chain_risk: 37 },

  // ═══════════════════════════════════════════
  // OCCUPATION 4: Sales Representative (Inside)
  // ═══════════════════════════════════════════
  { id: 109, occupation_id: 4, description: 'Assist with client accounts for Sales processes', time_allocation: 5, importance_weight: 0.66,
    cognitive_routineness: 22, language_processability: 43, sensory_independence: 91, decision_determinism: 54, data_availability: 66,
    regulatory_risk: 25, error_severity: 48, reputational_exposure: 11, reversibility_risk: 15, dependency_chain_risk: 24 },
  { id: 110, occupation_id: 4, description: 'Assist with support tickets for Sales processes', time_allocation: 25, importance_weight: 0.83,
    cognitive_routineness: 63, language_processability: 71, sensory_independence: 81, decision_determinism: 91, data_availability: 50,
    regulatory_risk: 38, error_severity: 28, reputational_exposure: 41, reversibility_risk: 47, dependency_chain_risk: 23 },
  { id: 111, occupation_id: 4, description: 'Process service requests for Sales processes', time_allocation: 22, importance_weight: 0.88,
    cognitive_routineness: 69, language_processability: 90, sensory_independence: 40, decision_determinism: 73, data_availability: 92,
    regulatory_risk: 5, error_severity: 53, reputational_exposure: 54, reversibility_risk: 20, dependency_chain_risk: 20 },
  { id: 112, occupation_id: 4, description: 'Manage client accounts for Sales processes', time_allocation: 15, importance_weight: 0.65,
    cognitive_routineness: 83, language_processability: 68, sensory_independence: 21, decision_determinism: 88, data_availability: 91,
    regulatory_risk: 31, error_severity: 52, reputational_exposure: 59, reversibility_risk: 24, dependency_chain_risk: 21 },
  { id: 113, occupation_id: 4, description: 'Review service requests for Sales processes', time_allocation: 19, importance_weight: 0.60,
    cognitive_routineness: 43, language_processability: 51, sensory_independence: 96, decision_determinism: 22, data_availability: 73,
    regulatory_risk: 25, error_severity: 39, reputational_exposure: 30, reversibility_risk: 17, dependency_chain_risk: 44 },
  { id: 114, occupation_id: 4, description: 'Review daily reports for Sales processes', time_allocation: 17, importance_weight: 0.86,
    cognitive_routineness: 71, language_processability: 87, sensory_independence: 87, decision_determinism: 88, data_availability: 51,
    regulatory_risk: 5, error_severity: 23, reputational_exposure: 37, reversibility_risk: 41, dependency_chain_risk: 28 },
  { id: 115, occupation_id: 4, description: 'Assist with customer inquiries for Sales processes', time_allocation: -3, importance_weight: 0.65,
    cognitive_routineness: 63, language_processability: 82, sensory_independence: 84, decision_determinism: 70, data_availability: 62,
    regulatory_risk: 9, error_severity: 77, reputational_exposure: 50, reversibility_risk: 44, dependency_chain_risk: 43 },

  // ═══════════════════════════════════════════
  // OCCUPATION 6: Switchboard Operator
  // ═══════════════════════════════════════════
  { id: 116, occupation_id: 6, description: 'Review customer inquiries for Switchboard processes', time_allocation: 7, importance_weight: 0.86,
    cognitive_routineness: 62, language_processability: 88, sensory_independence: 45, decision_determinism: 76, data_availability: 55,
    regulatory_risk: 32, error_severity: 33, reputational_exposure: 48, reversibility_risk: 18, dependency_chain_risk: 34 },
  { id: 117, occupation_id: 6, description: 'Coordinate customer inquiries for Switchboard processes', time_allocation: 25, importance_weight: 0.64,
    cognitive_routineness: 37, language_processability: 84, sensory_independence: 44, decision_determinism: 29, data_availability: 54,
    regulatory_risk: 10, error_severity: 39, reputational_exposure: 13, reversibility_risk: 12, dependency_chain_risk: 31 },
  { id: 118, occupation_id: 6, description: 'Resolve service requests for Switchboard processes', time_allocation: 7, importance_weight: 0.56,
    cognitive_routineness: 88, language_processability: 64, sensory_independence: 31, decision_determinism: 70, data_availability: 70,
    regulatory_risk: 38, error_severity: 34, reputational_exposure: 17, reversibility_risk: 40, dependency_chain_risk: 40 },
  { id: 119, occupation_id: 6, description: 'Assist with escalations for Switchboard processes', time_allocation: 10, importance_weight: 0.83,
    cognitive_routineness: 30, language_processability: 90, sensory_independence: 88, decision_determinism: 32, data_availability: 61,
    regulatory_risk: 26, error_severity: 44, reputational_exposure: 57, reversibility_risk: 38, dependency_chain_risk: 57 },
  { id: 120, occupation_id: 6, description: 'Review daily reports for Switchboard processes', time_allocation: 6, importance_weight: 0.83,
    cognitive_routineness: 45, language_processability: 40, sensory_independence: 37, decision_determinism: 56, data_availability: 79,
    regulatory_risk: 32, error_severity: 67, reputational_exposure: 14, reversibility_risk: 12, dependency_chain_risk: 44 },
  { id: 121, occupation_id: 6, description: 'Resolve daily reports for Switchboard processes', time_allocation: 16, importance_weight: 0.67,
    cognitive_routineness: 44, language_processability: 66, sensory_independence: 36, decision_determinism: 50, data_availability: 73,
    regulatory_risk: 12, error_severity: 50, reputational_exposure: 28, reversibility_risk: 17, dependency_chain_risk: 21 },
  { id: 122, occupation_id: 6, description: 'Coordinate support tickets for Switchboard processes', time_allocation: 29, importance_weight: 0.70,
    cognitive_routineness: 63, language_processability: 80, sensory_independence: 91, decision_determinism: 91, data_availability: 81,
    regulatory_risk: 39, error_severity: 52, reputational_exposure: 29, reversibility_risk: 48, dependency_chain_risk: 66 },

  // ═══════════════════════════════════════════
  // OCCUPATION 10: Tax Preparer
  // ═══════════════════════════════════════════
  { id: 123, occupation_id: 10, description: 'Reconcile invoices for Tax processes', time_allocation: 18, importance_weight: 0.69,
    cognitive_routineness: 33, language_processability: 31, sensory_independence: 95, decision_determinism: 47, data_availability: 79,
    regulatory_risk: 27, error_severity: 71, reputational_exposure: 10, reversibility_risk: 15, dependency_chain_risk: 63 },
  { id: 124, occupation_id: 10, description: 'Process financial models for Tax processes', time_allocation: 24, importance_weight: 0.90,
    cognitive_routineness: 71, language_processability: 33, sensory_independence: 93, decision_determinism: 88, data_availability: 50,
    regulatory_risk: 25, error_severity: 73, reputational_exposure: 10, reversibility_risk: 10, dependency_chain_risk: 50 },
  { id: 125, occupation_id: 10, description: 'Process variance analyses for Tax processes', time_allocation: 13, importance_weight: 0.94,
    cognitive_routineness: 68, language_processability: 57, sensory_independence: 96, decision_determinism: 78, data_availability: 62,
    regulatory_risk: 32, error_severity: 78, reputational_exposure: 19, reversibility_risk: 42, dependency_chain_risk: 33 },
  { id: 126, occupation_id: 10, description: 'Audit tax filings for Tax processes', time_allocation: 9, importance_weight: 0.89,
    cognitive_routineness: 70, language_processability: 77, sensory_independence: 89, decision_determinism: 70, data_availability: 70,
    regulatory_risk: 21, error_severity: 49, reputational_exposure: 37, reversibility_risk: 12, dependency_chain_risk: 50 },
  { id: 127, occupation_id: 10, description: 'Audit variance analyses for Tax processes', time_allocation: 24, importance_weight: 0.64,
    cognitive_routineness: 45, language_processability: 73, sensory_independence: 92, decision_determinism: 32, data_availability: 52,
    regulatory_risk: 25, error_severity: 64, reputational_exposure: 31, reversibility_risk: 48, dependency_chain_risk: 45 },
  { id: 128, occupation_id: 10, description: 'Calculate variance analyses for Tax processes', time_allocation: 11, importance_weight: 0.50,
    cognitive_routineness: 41, language_processability: 83, sensory_independence: 87, decision_determinism: 56, data_availability: 86,
    regulatory_risk: 19, error_severity: 26, reputational_exposure: 59, reversibility_risk: 28, dependency_chain_risk: 21 },
  { id: 129, occupation_id: 10, description: 'Audit variance analyses for Tax processes', time_allocation: 1, importance_weight: 0.92,
    cognitive_routineness: 74, language_processability: 62, sensory_independence: 22, decision_determinism: 64, data_availability: 76,
    regulatory_risk: 20, error_severity: 23, reputational_exposure: 48, reversibility_risk: 15, dependency_chain_risk: 36 },

  // ═══════════════════════════════════════════
  // OCCUPATION 11: Payroll Clerk
  // ═══════════════════════════════════════════
  { id: 130, occupation_id: 11, description: 'Process expense reports for Payroll processes', time_allocation: 17, importance_weight: 0.72,
    cognitive_routineness: 85, language_processability: 58, sensory_independence: 80, decision_determinism: 65, data_availability: 54,
    regulatory_risk: 36, error_severity: 59, reputational_exposure: 46, reversibility_risk: 25, dependency_chain_risk: 47 },
  { id: 131, occupation_id: 11, description: 'Audit financial models for Payroll processes', time_allocation: 17, importance_weight: 0.90,
    cognitive_routineness: 48, language_processability: 35, sensory_independence: 91, decision_determinism: 50, data_availability: 66,
    regulatory_risk: 26, error_severity: 57, reputational_exposure: 32, reversibility_risk: 14, dependency_chain_risk: 35 },
  { id: 132, occupation_id: 11, description: 'Process balance sheets for Payroll processes', time_allocation: 12, importance_weight: 0.63,
    cognitive_routineness: 92, language_processability: 61, sensory_independence: 85, decision_determinism: 87, data_availability: 82,
    regulatory_risk: 17, error_severity: 46, reputational_exposure: 39, reversibility_risk: 31, dependency_chain_risk: 44 },
  { id: 133, occupation_id: 11, description: 'Reconcile tax filings for Payroll processes', time_allocation: 11, importance_weight: 0.62,
    cognitive_routineness: 31, language_processability: 62, sensory_independence: 90, decision_determinism: 58, data_availability: 60,
    regulatory_risk: 20, error_severity: 66, reputational_exposure: 54, reversibility_risk: 41, dependency_chain_risk: 51 },
  { id: 134, occupation_id: 11, description: 'Calculate invoices for Payroll processes', time_allocation: 18, importance_weight: 0.59,
    cognitive_routineness: 33, language_processability: 44, sensory_independence: 98, decision_determinism: 40, data_availability: 53,
    regulatory_risk: 33, error_severity: 39, reputational_exposure: 11, reversibility_risk: 49, dependency_chain_risk: 52 },
  { id: 135, occupation_id: 11, description: 'Calculate invoices for Payroll processes', time_allocation: 23, importance_weight: 0.89,
    cognitive_routineness: 49, language_processability: 65, sensory_independence: 93, decision_determinism: 51, data_availability: 65,
    regulatory_risk: 34, error_severity: 65, reputational_exposure: 10, reversibility_risk: 16, dependency_chain_risk: 36 },
  { id: 136, occupation_id: 11, description: 'Audit variance analyses for Payroll processes', time_allocation: 2, importance_weight: 0.77,
    cognitive_routineness: 83, language_processability: 74, sensory_independence: 96, decision_determinism: 74, data_availability: 69,
    regulatory_risk: 19, error_severity: 44, reputational_exposure: 57, reversibility_risk: 39, dependency_chain_risk: 69 },

  // ═══════════════════════════════════════════
  // OCCUPATION 12: Credit Analyst
  // ═══════════════════════════════════════════
  { id: 137, occupation_id: 12, description: 'Audit invoices for Credit processes', time_allocation: 13, importance_weight: 0.50,
    cognitive_routineness: 29, language_processability: 74, sensory_independence: 87, decision_determinism: 58, data_availability: 85,
    regulatory_risk: 6, error_severity: 26, reputational_exposure: 16, reversibility_risk: 45, dependency_chain_risk: 24 },
  { id: 138, occupation_id: 12, description: 'Process balance sheets for Credit processes', time_allocation: 18, importance_weight: 0.72,
    cognitive_routineness: 23, language_processability: 49, sensory_independence: 84, decision_determinism: 36, data_availability: 59,
    regulatory_risk: 32, error_severity: 39, reputational_exposure: 10, reversibility_risk: 14, dependency_chain_risk: 41 },
  { id: 139, occupation_id: 12, description: 'Audit balance sheets for Credit processes', time_allocation: 8, importance_weight: 0.82,
    cognitive_routineness: 33, language_processability: 60, sensory_independence: 89, decision_determinism: 24, data_availability: 90,
    regulatory_risk: 15, error_severity: 27, reputational_exposure: 39, reversibility_risk: 26, dependency_chain_risk: 58 },
  { id: 140, occupation_id: 12, description: 'Analyze invoices for Credit processes', time_allocation: 14, importance_weight: 0.68,
    cognitive_routineness: 32, language_processability: 74, sensory_independence: 46, decision_determinism: 29, data_availability: 73,
    regulatory_risk: 7, error_severity: 63, reputational_exposure: 56, reversibility_risk: 44, dependency_chain_risk: 62 },
  { id: 141, occupation_id: 12, description: 'Process financial models for Credit processes', time_allocation: 7, importance_weight: 0.85,
    cognitive_routineness: 50, language_processability: 35, sensory_independence: 98, decision_determinism: 44, data_availability: 86,
    regulatory_risk: 23, error_severity: 56, reputational_exposure: 36, reversibility_risk: 35, dependency_chain_risk: 40 },
  { id: 142, occupation_id: 12, description: 'Process variance analyses for Credit processes', time_allocation: 8, importance_weight: 0.93,
    cognitive_routineness: 29, language_processability: 36, sensory_independence: 83, decision_determinism: 28, data_availability: 89,
    regulatory_risk: 21, error_severity: 27, reputational_exposure: 48, reversibility_risk: 25, dependency_chain_risk: 40 },
  { id: 143, occupation_id: 12, description: 'Analyze expense reports for Credit processes', time_allocation: 32, importance_weight: 0.81,
    cognitive_routineness: 92, language_processability: 38, sensory_independence: 91, decision_determinism: 91, data_availability: 79,
    regulatory_risk: 15, error_severity: 51, reputational_exposure: 21, reversibility_risk: 33, dependency_chain_risk: 63 },

  // ═══════════════════════════════════════════
  // OCCUPATION 15: Training Coordinator
  // ═══════════════════════════════════════════
  { id: 144, occupation_id: 15, description: 'Review performance reviews for Training processes', time_allocation: 10, importance_weight: 0.92,
    cognitive_routineness: 32, language_processability: 44, sensory_independence: 40, decision_determinism: 21, data_availability: 59,
    regulatory_risk: 23, error_severity: 21, reputational_exposure: 21, reversibility_risk: 31, dependency_chain_risk: 24 },
  { id: 145, occupation_id: 15, description: 'Schedule candidate pipelines for Training processes', time_allocation: 20, importance_weight: 0.67,
    cognitive_routineness: 88, language_processability: 79, sensory_independence: 88, decision_determinism: 73, data_availability: 70,
    regulatory_risk: 10, error_severity: 60, reputational_exposure: 16, reversibility_risk: 44, dependency_chain_risk: 41 },
  { id: 146, occupation_id: 15, description: 'Schedule candidate pipelines for Training processes', time_allocation: 18, importance_weight: 0.82,
    cognitive_routineness: 89, language_processability: 36, sensory_independence: 90, decision_determinism: 80, data_availability: 76,
    regulatory_risk: 23, error_severity: 53, reputational_exposure: 13, reversibility_risk: 24, dependency_chain_risk: 24 },
  { id: 147, occupation_id: 15, description: 'Review benefits packages for Training processes', time_allocation: 14, importance_weight: 0.87,
    cognitive_routineness: 86, language_processability: 30, sensory_independence: 35, decision_determinism: 93, data_availability: 95,
    regulatory_risk: 28, error_severity: 60, reputational_exposure: 33, reversibility_risk: 37, dependency_chain_risk: 23 },
  { id: 148, occupation_id: 15, description: 'Schedule compliance reports for Training processes', time_allocation: 17, importance_weight: 0.64,
    cognitive_routineness: 89, language_processability: 64, sensory_independence: 80, decision_determinism: 61, data_availability: 84,
    regulatory_risk: 9, error_severity: 30, reputational_exposure: 21, reversibility_risk: 19, dependency_chain_risk: 50 },
  { id: 149, occupation_id: 15, description: 'Schedule benefits packages for Training processes', time_allocation: 18, importance_weight: 0.56,
    cognitive_routineness: 60, language_processability: 43, sensory_independence: 24, decision_determinism: 79, data_availability: 65,
    regulatory_risk: 16, error_severity: 55, reputational_exposure: 51, reversibility_risk: 10, dependency_chain_risk: 22 },
  { id: 150, occupation_id: 15, description: 'Facilitate compliance reports for Training processes', time_allocation: 3, importance_weight: 0.95,
    cognitive_routineness: 28, language_processability: 65, sensory_independence: 94, decision_determinism: 40, data_availability: 62,
    regulatory_risk: 32, error_severity: 49, reputational_exposure: 39, reversibility_risk: 41, dependency_chain_risk: 57 },

  // ═══════════════════════════════════════════
  // OCCUPATION 16: Office Manager
  // ═══════════════════════════════════════════
  { id: 151, occupation_id: 16, description: 'Facilitate compliance reports for Office processes', time_allocation: 25, importance_weight: 0.71,
    cognitive_routineness: 66, language_processability: 80, sensory_independence: 82, decision_determinism: 84, data_availability: 76,
    regulatory_risk: 16, error_severity: 64, reputational_exposure: 14, reversibility_risk: 18, dependency_chain_risk: 38 },
  { id: 152, occupation_id: 16, description: 'Coordinate compliance reports for Office processes', time_allocation: 15, importance_weight: 0.80,
    cognitive_routineness: 92, language_processability: 42, sensory_independence: 90, decision_determinism: 83, data_availability: 56,
    regulatory_risk: 35, error_severity: 45, reputational_exposure: 42, reversibility_risk: 27, dependency_chain_risk: 65 },
  { id: 153, occupation_id: 16, description: 'Review employee records for Office processes', time_allocation: 5, importance_weight: 0.93,
    cognitive_routineness: 41, language_processability: 73, sensory_independence: 35, decision_determinism: 39, data_availability: 89,
    regulatory_risk: 13, error_severity: 73, reputational_exposure: 16, reversibility_risk: 13, dependency_chain_risk: 38 },
  { id: 154, occupation_id: 16, description: 'Administer candidate pipelines for Office processes', time_allocation: 5, importance_weight: 0.53,
    cognitive_routineness: 30, language_processability: 39, sensory_independence: 94, decision_determinism: 51, data_availability: 86,
    regulatory_risk: 25, error_severity: 30, reputational_exposure: 30, reversibility_risk: 20, dependency_chain_risk: 24 },
  { id: 155, occupation_id: 16, description: 'Administer employee records for Office processes', time_allocation: 25, importance_weight: 0.78,
    cognitive_routineness: 90, language_processability: 32, sensory_independence: 91, decision_determinism: 75, data_availability: 75,
    regulatory_risk: 11, error_severity: 29, reputational_exposure: 30, reversibility_risk: 35, dependency_chain_risk: 42 },
  { id: 156, occupation_id: 16, description: 'Administer compliance reports for Office processes', time_allocation: 17, importance_weight: 0.52,
    cognitive_routineness: 93, language_processability: 87, sensory_independence: 97, decision_determinism: 75, data_availability: 87,
    regulatory_risk: 24, error_severity: 33, reputational_exposure: 41, reversibility_risk: 17, dependency_chain_risk: 30 },
  { id: 157, occupation_id: 16, description: 'Manage training schedules for Office processes', time_allocation: 8, importance_weight: 0.80,
    cognitive_routineness: 24, language_processability: 78, sensory_independence: 93, decision_determinism: 30, data_availability: 88,
    regulatory_risk: 37, error_severity: 60, reputational_exposure: 19, reversibility_risk: 18, dependency_chain_risk: 34 },

  // ═══════════════════════════════════════════
  // OCCUPATION 17: Compensation Analyst
  // ═══════════════════════════════════════════
  { id: 158, occupation_id: 17, description: 'Review candidate pipelines for Compensation processes', time_allocation: 19, importance_weight: 0.72,
    cognitive_routineness: 24, language_processability: 50, sensory_independence: 27, decision_determinism: 36, data_availability: 66,
    regulatory_risk: 36, error_severity: 51, reputational_exposure: 28, reversibility_risk: 18, dependency_chain_risk: 57 },
  { id: 159, occupation_id: 17, description: 'Coordinate training schedules for Compensation processes', time_allocation: 18, importance_weight: 0.87,
    cognitive_routineness: 41, language_processability: 83, sensory_independence: 36, decision_determinism: 44, data_availability: 79,
    regulatory_risk: 37, error_severity: 64, reputational_exposure: 23, reversibility_risk: 46, dependency_chain_risk: 37 },
  { id: 160, occupation_id: 17, description: 'Coordinate performance reviews for Compensation processes', time_allocation: 7, importance_weight: 0.68,
    cognitive_routineness: 24, language_processability: 82, sensory_independence: 85, decision_determinism: 39, data_availability: 80,
    regulatory_risk: 33, error_severity: 80, reputational_exposure: 32, reversibility_risk: 17, dependency_chain_risk: 66 },
  { id: 161, occupation_id: 17, description: 'Facilitate performance reviews for Compensation processes', time_allocation: 22, importance_weight: 0.51,
    cognitive_routineness: 84, language_processability: 65, sensory_independence: 89, decision_determinism: 94, data_availability: 87,
    regulatory_risk: 19, error_severity: 65, reputational_exposure: 48, reversibility_risk: 14, dependency_chain_risk: 51 },
  { id: 162, occupation_id: 17, description: 'Schedule training schedules for Compensation processes', time_allocation: 18, importance_weight: 0.50,
    cognitive_routineness: 63, language_processability: 39, sensory_independence: 39, decision_determinism: 75, data_availability: 91,
    regulatory_risk: 22, error_severity: 47, reputational_exposure: 22, reversibility_risk: 26, dependency_chain_risk: 58 },
  { id: 163, occupation_id: 17, description: 'Administer compliance reports for Compensation processes', time_allocation: 18, importance_weight: 0.89,
    cognitive_routineness: 31, language_processability: 49, sensory_independence: 92, decision_determinism: 26, data_availability: 58,
    regulatory_risk: 9, error_severity: 32, reputational_exposure: 57, reversibility_risk: 37, dependency_chain_risk: 30 },
  { id: 164, occupation_id: 17, description: 'Schedule employee records for Compensation processes', time_allocation: -2, importance_weight: 0.80,
    cognitive_routineness: 73, language_processability: 52, sensory_independence: 41, decision_determinism: 92, data_availability: 91,
    regulatory_risk: 30, error_severity: 79, reputational_exposure: 50, reversibility_risk: 15, dependency_chain_risk: 61 },

  // ═══════════════════════════════════════════
  // OCCUPATION 18: HR Manager
  // ═══════════════════════════════════════════
  { id: 165, occupation_id: 18, description: 'Coordinate compliance reports for HR processes', time_allocation: 24, importance_weight: 0.78,
    cognitive_routineness: 91, language_processability: 58, sensory_independence: 95, decision_determinism: 87, data_availability: 52,
    regulatory_risk: 23, error_severity: 78, reputational_exposure: 35, reversibility_risk: 43, dependency_chain_risk: 58 },
  { id: 166, occupation_id: 18, description: 'Facilitate performance reviews for HR processes', time_allocation: 17, importance_weight: 0.52,
    cognitive_routineness: 20, language_processability: 43, sensory_independence: 96, decision_determinism: 42, data_availability: 57,
    regulatory_risk: 29, error_severity: 44, reputational_exposure: 12, reversibility_risk: 23, dependency_chain_risk: 27 },
  { id: 167, occupation_id: 18, description: 'Manage compliance reports for HR processes', time_allocation: 16, importance_weight: 0.69,
    cognitive_routineness: 95, language_processability: 30, sensory_independence: 43, decision_determinism: 79, data_availability: 77,
    regulatory_risk: 21, error_severity: 48, reputational_exposure: 54, reversibility_risk: 32, dependency_chain_risk: 45 },
  { id: 168, occupation_id: 18, description: 'Administer candidate pipelines for HR processes', time_allocation: 12, importance_weight: 0.87,
    cognitive_routineness: 31, language_processability: 51, sensory_independence: 87, decision_determinism: 58, data_availability: 65,
    regulatory_risk: 39, error_severity: 67, reputational_exposure: 56, reversibility_risk: 27, dependency_chain_risk: 70 },
  { id: 169, occupation_id: 18, description: 'Administer training schedules for HR processes', time_allocation: 16, importance_weight: 0.70,
    cognitive_routineness: 33, language_processability: 46, sensory_independence: 89, decision_determinism: 30, data_availability: 61,
    regulatory_risk: 32, error_severity: 38, reputational_exposure: 52, reversibility_risk: 25, dependency_chain_risk: 58 },
  { id: 170, occupation_id: 18, description: 'Facilitate candidate pipelines for HR processes', time_allocation: 12, importance_weight: 0.72,
    cognitive_routineness: 70, language_processability: 30, sensory_independence: 98, decision_determinism: 73, data_availability: 60,
    regulatory_risk: 28, error_severity: 42, reputational_exposure: 53, reversibility_risk: 27, dependency_chain_risk: 25 },
  { id: 171, occupation_id: 18, description: 'Facilitate employee records for HR processes', time_allocation: 3, importance_weight: 0.91,
    cognitive_routineness: 73, language_processability: 70, sensory_independence: 81, decision_determinism: 92, data_availability: 80,
    regulatory_risk: 23, error_severity: 45, reputational_exposure: 29, reversibility_risk: 35, dependency_chain_risk: 42 },

  // ═══════════════════════════════════════════
  // OCCUPATION 20: Medical Secretary
  // ═══════════════════════════════════════════
  { id: 172, occupation_id: 20, description: 'Verify compliance audits for Medical processes', time_allocation: 12, importance_weight: 0.88,
    cognitive_routineness: 40, language_processability: 68, sensory_independence: 90, decision_determinism: 51, data_availability: 55,
    regulatory_risk: 53, error_severity: 34, reputational_exposure: 45, reversibility_risk: 46, dependency_chain_risk: 24 },
  { id: 173, occupation_id: 20, description: 'Record patient charts for Medical processes', time_allocation: 17, importance_weight: 0.50,
    cognitive_routineness: 36, language_processability: 61, sensory_independence: 80, decision_determinism: 56, data_availability: 51,
    regulatory_risk: 89, error_severity: 52, reputational_exposure: 24, reversibility_risk: 44, dependency_chain_risk: 48 },
  { id: 174, occupation_id: 20, description: 'Update compliance audits for Medical processes', time_allocation: 24, importance_weight: 0.91,
    cognitive_routineness: 30, language_processability: 59, sensory_independence: 93, decision_determinism: 33, data_availability: 58,
    regulatory_risk: 86, error_severity: 51, reputational_exposure: 58, reversibility_risk: 21, dependency_chain_risk: 64 },
  { id: 175, occupation_id: 20, description: 'Update billing records for Medical processes', time_allocation: 20, importance_weight: 0.55,
    cognitive_routineness: 27, language_processability: 63, sensory_independence: 97, decision_determinism: 59, data_availability: 57,
    regulatory_risk: 75, error_severity: 49, reputational_exposure: 38, reversibility_risk: 40, dependency_chain_risk: 41 },
  { id: 176, occupation_id: 20, description: 'Audit patient charts for Medical processes', time_allocation: 24, importance_weight: 0.75,
    cognitive_routineness: 44, language_processability: 61, sensory_independence: 82, decision_determinism: 38, data_availability: 89,
    regulatory_risk: 53, error_severity: 41, reputational_exposure: 17, reversibility_risk: 45, dependency_chain_risk: 24 },
  { id: 177, occupation_id: 20, description: 'Audit compliance audits for Medical processes', time_allocation: 15, importance_weight: 0.73,
    cognitive_routineness: 28, language_processability: 67, sensory_independence: 83, decision_determinism: 53, data_availability: 64,
    regulatory_risk: 77, error_severity: 52, reputational_exposure: 11, reversibility_risk: 25, dependency_chain_risk: 28 },
  { id: 178, occupation_id: 20, description: 'Audit medical histories for Medical processes', time_allocation: -12, importance_weight: 0.89,
    cognitive_routineness: 86, language_processability: 81, sensory_independence: 91, decision_determinism: 79, data_availability: 64,
    regulatory_risk: 72, error_severity: 20, reputational_exposure: 15, reversibility_risk: 40, dependency_chain_risk: 42 },

  // ═══════════════════════════════════════════
  // OCCUPATION 21: Medical Coding Specialist
  // ═══════════════════════════════════════════
  { id: 179, occupation_id: 21, description: 'Record insurance claims for Medical processes', time_allocation: 22, importance_weight: 0.71,
    cognitive_routineness: 77, language_processability: 32, sensory_independence: 97, decision_determinism: 81, data_availability: 84,
    regulatory_risk: 83, error_severity: 29, reputational_exposure: 42, reversibility_risk: 49, dependency_chain_risk: 63 },
  { id: 180, occupation_id: 21, description: 'Audit billing records for Medical processes', time_allocation: 17, importance_weight: 0.54,
    cognitive_routineness: 95, language_processability: 66, sensory_independence: 80, decision_determinism: 65, data_availability: 50,
    regulatory_risk: 62, error_severity: 55, reputational_exposure: 16, reversibility_risk: 49, dependency_chain_risk: 68 },
  { id: 181, occupation_id: 21, description: 'Coordinate patient charts for Medical processes', time_allocation: 15, importance_weight: 0.69,
    cognitive_routineness: 70, language_processability: 56, sensory_independence: 85, decision_determinism: 68, data_availability: 60,
    regulatory_risk: 79, error_severity: 51, reputational_exposure: 12, reversibility_risk: 16, dependency_chain_risk: 68 },
  { id: 182, occupation_id: 21, description: 'Update medical histories for Medical processes', time_allocation: 6, importance_weight: 0.68,
    cognitive_routineness: 45, language_processability: 47, sensory_independence: 91, decision_determinism: 48, data_availability: 57,
    regulatory_risk: 56, error_severity: 56, reputational_exposure: 56, reversibility_risk: 38, dependency_chain_risk: 39 },
  { id: 183, occupation_id: 21, description: 'Process insurance claims for Medical processes', time_allocation: 15, importance_weight: 0.56,
    cognitive_routineness: 23, language_processability: 71, sensory_independence: 44, decision_determinism: 35, data_availability: 83,
    regulatory_risk: 66, error_severity: 45, reputational_exposure: 60, reversibility_risk: 15, dependency_chain_risk: 55 },
  { id: 184, occupation_id: 21, description: 'Update appointment schedules for Medical processes', time_allocation: 10, importance_weight: 0.79,
    cognitive_routineness: 41, language_processability: 83, sensory_independence: 86, decision_determinism: 43, data_availability: 75,
    regulatory_risk: 88, error_severity: 69, reputational_exposure: 50, reversibility_risk: 18, dependency_chain_risk: 64 },
  { id: 185, occupation_id: 21, description: 'Audit compliance audits for Medical processes', time_allocation: 15, importance_weight: 0.77,
    cognitive_routineness: 86, language_processability: 78, sensory_independence: 47, decision_determinism: 89, data_availability: 59,
    regulatory_risk: 85, error_severity: 55, reputational_exposure: 36, reversibility_risk: 31, dependency_chain_risk: 56 },

  // ═══════════════════════════════════════════
  // OCCUPATION 22: Healthcare Administrator
  // ═══════════════════════════════════════════
  { id: 186, occupation_id: 22, description: 'Update insurance claims for Healthcare processes', time_allocation: 5, importance_weight: 0.67,
    cognitive_routineness: 29, language_processability: 30, sensory_independence: 94, decision_determinism: 57, data_availability: 71,
    regulatory_risk: 68, error_severity: 78, reputational_exposure: 53, reversibility_risk: 16, dependency_chain_risk: 57 },
  { id: 187, occupation_id: 22, description: 'Coordinate compliance audits for Healthcare processes', time_allocation: 23, importance_weight: 0.58,
    cognitive_routineness: 34, language_processability: 58, sensory_independence: 83, decision_determinism: 56, data_availability: 76,
    regulatory_risk: 79, error_severity: 60, reputational_exposure: 18, reversibility_risk: 40, dependency_chain_risk: 69 },
  { id: 188, occupation_id: 22, description: 'Audit medical histories for Healthcare processes', time_allocation: 25, importance_weight: 0.50,
    cognitive_routineness: 84, language_processability: 90, sensory_independence: 27, decision_determinism: 89, data_availability: 87,
    regulatory_risk: 50, error_severity: 35, reputational_exposure: 10, reversibility_risk: 33, dependency_chain_risk: 20 },
  { id: 189, occupation_id: 22, description: 'Verify insurance claims for Healthcare processes', time_allocation: 23, importance_weight: 0.62,
    cognitive_routineness: 78, language_processability: 75, sensory_independence: 83, decision_determinism: 65, data_availability: 95,
    regulatory_risk: 62, error_severity: 54, reputational_exposure: 16, reversibility_risk: 34, dependency_chain_risk: 47 },
  { id: 190, occupation_id: 22, description: 'Verify appointment schedules for Healthcare processes', time_allocation: 9, importance_weight: 0.74,
    cognitive_routineness: 24, language_processability: 78, sensory_independence: 46, decision_determinism: 35, data_availability: 68,
    regulatory_risk: 58, error_severity: 58, reputational_exposure: 43, reversibility_risk: 35, dependency_chain_risk: 35 },
  { id: 191, occupation_id: 22, description: 'Audit patient charts for Healthcare processes', time_allocation: 11, importance_weight: 0.80,
    cognitive_routineness: 68, language_processability: 83, sensory_independence: 36, decision_determinism: 89, data_availability: 86,
    regulatory_risk: 63, error_severity: 40, reputational_exposure: 15, reversibility_risk: 37, dependency_chain_risk: 24 },
  { id: 192, occupation_id: 22, description: 'Process patient charts for Healthcare processes', time_allocation: 4, importance_weight: 0.57,
    cognitive_routineness: 95, language_processability: 71, sensory_independence: 48, decision_determinism: 69, data_availability: 88,
    regulatory_risk: 73, error_severity: 66, reputational_exposure: 28, reversibility_risk: 41, dependency_chain_risk: 47 },

  // ═══════════════════════════════════════════
  // OCCUPATION 23: Insurance Claims Processor
  // ═══════════════════════════════════════════
  { id: 193, occupation_id: 23, description: 'Coordinate medical histories for Insurance processes', time_allocation: 10, importance_weight: 0.87,
    cognitive_routineness: 41, language_processability: 50, sensory_independence: 88, decision_determinism: 39, data_availability: 60,
    regulatory_risk: 57, error_severity: 43, reputational_exposure: 44, reversibility_risk: 20, dependency_chain_risk: 34 },
  { id: 194, occupation_id: 23, description: 'Coordinate compliance audits for Insurance processes', time_allocation: 25, importance_weight: 0.59,
    cognitive_routineness: 30, language_processability: 53, sensory_independence: 88, decision_determinism: 59, data_availability: 57,
    regulatory_risk: 77, error_severity: 63, reputational_exposure: 17, reversibility_risk: 27, dependency_chain_risk: 42 },
  { id: 195, occupation_id: 23, description: 'Audit medical histories for Insurance processes', time_allocation: 10, importance_weight: 0.71,
    cognitive_routineness: 22, language_processability: 58, sensory_independence: 84, decision_determinism: 49, data_availability: 57,
    regulatory_risk: 74, error_severity: 31, reputational_exposure: 39, reversibility_risk: 39, dependency_chain_risk: 26 },
  { id: 196, occupation_id: 23, description: 'Coordinate patient charts for Insurance processes', time_allocation: 5, importance_weight: 0.78,
    cognitive_routineness: 42, language_processability: 77, sensory_independence: 90, decision_determinism: 22, data_availability: 53,
    regulatory_risk: 85, error_severity: 51, reputational_exposure: 27, reversibility_risk: 32, dependency_chain_risk: 68 },
  { id: 197, occupation_id: 23, description: 'Record compliance audits for Insurance processes', time_allocation: 10, importance_weight: 0.67,
    cognitive_routineness: 68, language_processability: 30, sensory_independence: 89, decision_determinism: 88, data_availability: 70,
    regulatory_risk: 52, error_severity: 69, reputational_exposure: 17, reversibility_risk: 20, dependency_chain_risk: 69 },
  { id: 198, occupation_id: 23, description: 'Audit patient charts for Insurance processes', time_allocation: 23, importance_weight: 0.87,
    cognitive_routineness: 50, language_processability: 72, sensory_independence: 95, decision_determinism: 22, data_availability: 62,
    regulatory_risk: 52, error_severity: 20, reputational_exposure: 43, reversibility_risk: 12, dependency_chain_risk: 20 },
  { id: 199, occupation_id: 23, description: 'Verify patient charts for Insurance processes', time_allocation: 17, importance_weight: 0.69,
    cognitive_routineness: 39, language_processability: 71, sensory_independence: 91, decision_determinism: 27, data_availability: 74,
    regulatory_risk: 88, error_severity: 67, reputational_exposure: 46, reversibility_risk: 11, dependency_chain_risk: 37 },

  // ═══════════════════════════════════════════
  // OCCUPATION 24: Medical Transcriptionist
  // ═══════════════════════════════════════════
  { id: 200, occupation_id: 24, description: 'Audit billing records for Medical processes', time_allocation: 21, importance_weight: 0.53,
    cognitive_routineness: 42, language_processability: 47, sensory_independence: 95, decision_determinism: 27, data_availability: 87,
    regulatory_risk: 61, error_severity: 67, reputational_exposure: 59, reversibility_risk: 44, dependency_chain_risk: 23 },
  { id: 201, occupation_id: 24, description: 'Record insurance claims for Medical processes', time_allocation: 24, importance_weight: 0.79,
    cognitive_routineness: 77, language_processability: 36, sensory_independence: 97, decision_determinism: 94, data_availability: 77,
    regulatory_risk: 70, error_severity: 39, reputational_exposure: 23, reversibility_risk: 15, dependency_chain_risk: 49 },
  { id: 202, occupation_id: 24, description: 'Update patient charts for Medical processes', time_allocation: 8, importance_weight: 0.91,
    cognitive_routineness: 86, language_processability: 43, sensory_independence: 86, decision_determinism: 66, data_availability: 81,
    regulatory_risk: 61, error_severity: 52, reputational_exposure: 36, reversibility_risk: 23, dependency_chain_risk: 30 },
  { id: 203, occupation_id: 24, description: 'Record insurance claims for Medical processes', time_allocation: 5, importance_weight: 0.75,
    cognitive_routineness: 81, language_processability: 81, sensory_independence: 98, decision_determinism: 62, data_availability: 56,
    regulatory_risk: 53, error_severity: 57, reputational_exposure: 16, reversibility_risk: 47, dependency_chain_risk: 41 },
  { id: 204, occupation_id: 24, description: 'Audit medical histories for Medical processes', time_allocation: 5, importance_weight: 0.58,
    cognitive_routineness: 89, language_processability: 67, sensory_independence: 98, decision_determinism: 84, data_availability: 54,
    regulatory_risk: 61, error_severity: 39, reputational_exposure: 21, reversibility_risk: 45, dependency_chain_risk: 46 },
  { id: 205, occupation_id: 24, description: 'Process patient charts for Medical processes', time_allocation: 19, importance_weight: 0.70,
    cognitive_routineness: 77, language_processability: 39, sensory_independence: 95, decision_determinism: 89, data_availability: 80,
    regulatory_risk: 52, error_severity: 45, reputational_exposure: 18, reversibility_risk: 29, dependency_chain_risk: 60 },
  { id: 206, occupation_id: 24, description: 'Process insurance claims for Medical processes', time_allocation: 18, importance_weight: 0.76,
    cognitive_routineness: 84, language_processability: 37, sensory_independence: 91, decision_determinism: 65, data_availability: 86,
    regulatory_risk: 58, error_severity: 23, reputational_exposure: 23, reversibility_risk: 16, dependency_chain_risk: 68 },

  // ═══════════════════════════════════════════
  // OCCUPATION 26: IT Support Specialist
  // ═══════════════════════════════════════════
  { id: 207, occupation_id: 26, description: 'Troubleshoot bug reports for IT processes', time_allocation: 18, importance_weight: 0.51,
    cognitive_routineness: 95, language_processability: 67, sensory_independence: 95, decision_determinism: 85, data_availability: 53,
    regulatory_risk: 20, error_severity: 62, reputational_exposure: 13, reversibility_risk: 29, dependency_chain_risk: 28 },
  { id: 208, occupation_id: 26, description: 'Troubleshoot user access controls for IT processes', time_allocation: 11, importance_weight: 0.53,
    cognitive_routineness: 72, language_processability: 63, sensory_independence: 97, decision_determinism: 77, data_availability: 78,
    regulatory_risk: 17, error_severity: 79, reputational_exposure: 48, reversibility_risk: 13, dependency_chain_risk: 33 },
  { id: 209, occupation_id: 26, description: 'Deploy system infrastructure for IT processes', time_allocation: 7, importance_weight: 0.86,
    cognitive_routineness: 86, language_processability: 39, sensory_independence: 39, decision_determinism: 80, data_availability: 89,
    regulatory_risk: 13, error_severity: 53, reputational_exposure: 59, reversibility_risk: 50, dependency_chain_risk: 32 },
  { id: 210, occupation_id: 26, description: 'Troubleshoot bug reports for IT processes', time_allocation: 18, importance_weight: 0.88,
    cognitive_routineness: 95, language_processability: 53, sensory_independence: 85, decision_determinism: 61, data_availability: 66,
    regulatory_risk: 20, error_severity: 77, reputational_exposure: 37, reversibility_risk: 16, dependency_chain_risk: 48 },
  { id: 211, occupation_id: 26, description: 'Troubleshoot system infrastructure for IT processes', time_allocation: 7, importance_weight: 0.76,
    cognitive_routineness: 93, language_processability: 39, sensory_independence: 87, decision_determinism: 77, data_availability: 95,
    regulatory_risk: 17, error_severity: 59, reputational_exposure: 56, reversibility_risk: 20, dependency_chain_risk: 60 },
  { id: 212, occupation_id: 26, description: 'Configure security patches for IT processes', time_allocation: 21, importance_weight: 0.79,
    cognitive_routineness: 34, language_processability: 86, sensory_independence: 93, decision_determinism: 26, data_availability: 51,
    regulatory_risk: 6, error_severity: 37, reputational_exposure: 44, reversibility_risk: 19, dependency_chain_risk: 64 },
  { id: 213, occupation_id: 26, description: 'Deploy user access controls for IT processes', time_allocation: 18, importance_weight: 0.83,
    cognitive_routineness: 47, language_processability: 35, sensory_independence: 84, decision_determinism: 27, data_availability: 52,
    regulatory_risk: 13, error_severity: 62, reputational_exposure: 20, reversibility_risk: 18, dependency_chain_risk: 47 },

  // ═══════════════════════════════════════════
  // OCCUPATION 27: Network Administrator
  // ═══════════════════════════════════════════
  { id: 214, occupation_id: 27, description: 'Troubleshoot user access controls for Network processes', time_allocation: 13, importance_weight: 0.77,
    cognitive_routineness: 20, language_processability: 52, sensory_independence: 85, decision_determinism: 23, data_availability: 60,
    regulatory_risk: 9, error_severity: 76, reputational_exposure: 58, reversibility_risk: 10, dependency_chain_risk: 68 },
  { id: 215, occupation_id: 27, description: 'Troubleshoot system infrastructure for Network processes', time_allocation: 19, importance_weight: 0.64,
    cognitive_routineness: 50, language_processability: 37, sensory_independence: 97, decision_determinism: 39, data_availability: 58,
    regulatory_risk: 39, error_severity: 54, reputational_exposure: 14, reversibility_risk: 47, dependency_chain_risk: 54 },
  { id: 216, occupation_id: 27, description: 'Optimize software deployments for Network processes', time_allocation: 16, importance_weight: 0.79,
    cognitive_routineness: 93, language_processability: 58, sensory_independence: 93, decision_determinism: 72, data_availability: 62,
    regulatory_risk: 16, error_severity: 72, reputational_exposure: 53, reversibility_risk: 13, dependency_chain_risk: 33 },
  { id: 217, occupation_id: 27, description: 'Configure security patches for Network processes', time_allocation: 22, importance_weight: 0.59,
    cognitive_routineness: 67, language_processability: 63, sensory_independence: 85, decision_determinism: 92, data_availability: 80,
    regulatory_risk: 36, error_severity: 68, reputational_exposure: 26, reversibility_risk: 46, dependency_chain_risk: 70 },
  { id: 218, occupation_id: 27, description: 'Optimize software deployments for Network processes', time_allocation: 5, importance_weight: 0.89,
    cognitive_routineness: 80, language_processability: 31, sensory_independence: 94, decision_determinism: 80, data_availability: 58,
    regulatory_risk: 5, error_severity: 78, reputational_exposure: 26, reversibility_risk: 42, dependency_chain_risk: 31 },
  { id: 219, occupation_id: 27, description: 'Develop network configurations for Network processes', time_allocation: 13, importance_weight: 0.70,
    cognitive_routineness: 61, language_processability: 34, sensory_independence: 85, decision_determinism: 91, data_availability: 83,
    regulatory_risk: 38, error_severity: 20, reputational_exposure: 11, reversibility_risk: 33, dependency_chain_risk: 21 },
  { id: 220, occupation_id: 27, description: 'Optimize network configurations for Network processes', time_allocation: 12, importance_weight: 0.94,
    cognitive_routineness: 77, language_processability: 81, sensory_independence: 25, decision_determinism: 89, data_availability: 92,
    regulatory_risk: 37, error_severity: 72, reputational_exposure: 14, reversibility_risk: 19, dependency_chain_risk: 47 },

  // ═══════════════════════════════════════════
  // OCCUPATION 28: QA / Software Tester
  // ═══════════════════════════════════════════
  { id: 221, occupation_id: 28, description: 'Optimize system infrastructure for QA processes', time_allocation: 19, importance_weight: 0.55,
    cognitive_routineness: 61, language_processability: 58, sensory_independence: 86, decision_determinism: 72, data_availability: 69,
    regulatory_risk: 18, error_severity: 68, reputational_exposure: 34, reversibility_risk: 17, dependency_chain_risk: 63 },
  { id: 222, occupation_id: 28, description: 'Optimize system infrastructure for QA processes', time_allocation: 6, importance_weight: 0.61,
    cognitive_routineness: 81, language_processability: 31, sensory_independence: 96, decision_determinism: 84, data_availability: 77,
    regulatory_risk: 36, error_severity: 31, reputational_exposure: 10, reversibility_risk: 21, dependency_chain_risk: 67 },
  { id: 223, occupation_id: 28, description: 'Develop network configurations for QA processes', time_allocation: 6, importance_weight: 0.70,
    cognitive_routineness: 76, language_processability: 68, sensory_independence: 96, decision_determinism: 66, data_availability: 54,
    regulatory_risk: 33, error_severity: 73, reputational_exposure: 60, reversibility_risk: 16, dependency_chain_risk: 37 },
  { id: 224, occupation_id: 28, description: 'Optimize network configurations for QA processes', time_allocation: 13, importance_weight: 0.88,
    cognitive_routineness: 31, language_processability: 60, sensory_independence: 85, decision_determinism: 31, data_availability: 72,
    regulatory_risk: 38, error_severity: 69, reputational_exposure: 26, reversibility_risk: 32, dependency_chain_risk: 34 },
  { id: 225, occupation_id: 28, description: 'Develop security patches for QA processes', time_allocation: 9, importance_weight: 0.82,
    cognitive_routineness: 21, language_processability: 74, sensory_independence: 86, decision_determinism: 36, data_availability: 95,
    regulatory_risk: 10, error_severity: 57, reputational_exposure: 56, reversibility_risk: 40, dependency_chain_risk: 67 },
  { id: 226, occupation_id: 28, description: 'Deploy user access controls for QA processes', time_allocation: 19, importance_weight: 0.84,
    cognitive_routineness: 41, language_processability: 33, sensory_independence: 94, decision_determinism: 25, data_availability: 84,
    regulatory_risk: 9, error_severity: 47, reputational_exposure: 30, reversibility_risk: 13, dependency_chain_risk: 66 },
  { id: 227, occupation_id: 28, description: 'Troubleshoot system infrastructure for QA processes', time_allocation: 28, importance_weight: 0.51,
    cognitive_routineness: 93, language_processability: 72, sensory_independence: 92, decision_determinism: 69, data_availability: 64,
    regulatory_risk: 38, error_severity: 67, reputational_exposure: 21, reversibility_risk: 38, dependency_chain_risk: 70 },

  // ═══════════════════════════════════════════
  // OCCUPATION 29: DevOps Engineer
  // ═══════════════════════════════════════════
  { id: 228, occupation_id: 29, description: 'Develop software deployments for DevOps processes', time_allocation: 9, importance_weight: 0.92,
    cognitive_routineness: 86, language_processability: 86, sensory_independence: 93, decision_determinism: 92, data_availability: 79,
    regulatory_risk: 24, error_severity: 34, reputational_exposure: 51, reversibility_risk: 24, dependency_chain_risk: 26 },
  { id: 229, occupation_id: 29, description: 'Deploy bug reports for DevOps processes', time_allocation: 8, importance_weight: 0.70,
    cognitive_routineness: 42, language_processability: 78, sensory_independence: 96, decision_determinism: 50, data_availability: 94,
    regulatory_risk: 9, error_severity: 70, reputational_exposure: 11, reversibility_risk: 13, dependency_chain_risk: 29 },
  { id: 230, occupation_id: 29, description: 'Deploy user access controls for DevOps processes', time_allocation: 8, importance_weight: 0.70,
    cognitive_routineness: 68, language_processability: 38, sensory_independence: 93, decision_determinism: 72, data_availability: 85,
    regulatory_risk: 26, error_severity: 58, reputational_exposure: 28, reversibility_risk: 31, dependency_chain_risk: 50 },
  { id: 231, occupation_id: 29, description: 'Deploy system infrastructure for DevOps processes', time_allocation: 11, importance_weight: 0.71,
    cognitive_routineness: 71, language_processability: 65, sensory_independence: 31, decision_determinism: 91, data_availability: 85,
    regulatory_risk: 13, error_severity: 80, reputational_exposure: 45, reversibility_risk: 26, dependency_chain_risk: 69 },
  { id: 232, occupation_id: 29, description: 'Monitor user access controls for DevOps processes', time_allocation: 18, importance_weight: 0.57,
    cognitive_routineness: 41, language_processability: 76, sensory_independence: 89, decision_determinism: 36, data_availability: 78,
    regulatory_risk: 19, error_severity: 80, reputational_exposure: 58, reversibility_risk: 34, dependency_chain_risk: 38 },
  { id: 233, occupation_id: 29, description: 'Deploy system infrastructure for DevOps processes', time_allocation: 19, importance_weight: 0.67,
    cognitive_routineness: 33, language_processability: 68, sensory_independence: 80, decision_determinism: 21, data_availability: 55,
    regulatory_risk: 28, error_severity: 35, reputational_exposure: 51, reversibility_risk: 50, dependency_chain_risk: 33 },
  { id: 234, occupation_id: 29, description: 'Troubleshoot system infrastructure for DevOps processes', time_allocation: 27, importance_weight: 0.75,
    cognitive_routineness: 34, language_processability: 83, sensory_independence: 81, decision_determinism: 23, data_availability: 62,
    regulatory_risk: 30, error_severity: 78, reputational_exposure: 26, reversibility_risk: 16, dependency_chain_risk: 63 },

  // ═══════════════════════════════════════════
  // OCCUPATION 30: Database Administrator
  // ═══════════════════════════════════════════
  { id: 235, occupation_id: 30, description: 'Monitor security patches for Database processes', time_allocation: 6, importance_weight: 0.83,
    cognitive_routineness: 48, language_processability: 34, sensory_independence: 84, decision_determinism: 59, data_availability: 62,
    regulatory_risk: 35, error_severity: 40, reputational_exposure: 42, reversibility_risk: 14, dependency_chain_risk: 24 },
  { id: 236, occupation_id: 30, description: 'Configure system infrastructure for Database processes', time_allocation: 14, importance_weight: 0.83,
    cognitive_routineness: 37, language_processability: 39, sensory_independence: 87, decision_determinism: 44, data_availability: 52,
    regulatory_risk: 19, error_severity: 69, reputational_exposure: 21, reversibility_risk: 34, dependency_chain_risk: 31 },
  { id: 237, occupation_id: 30, description: 'Monitor system infrastructure for Database processes', time_allocation: 18, importance_weight: 0.55,
    cognitive_routineness: 26, language_processability: 35, sensory_independence: 89, decision_determinism: 35, data_availability: 56,
    regulatory_risk: 14, error_severity: 41, reputational_exposure: 53, reversibility_risk: 47, dependency_chain_risk: 27 },
  { id: 238, occupation_id: 30, description: 'Develop software deployments for Database processes', time_allocation: 8, importance_weight: 0.79,
    cognitive_routineness: 31, language_processability: 34, sensory_independence: 97, decision_determinism: 30, data_availability: 59,
    regulatory_risk: 14, error_severity: 36, reputational_exposure: 14, reversibility_risk: 43, dependency_chain_risk: 60 },
  { id: 239, occupation_id: 30, description: 'Troubleshoot system infrastructure for Database processes', time_allocation: 9, importance_weight: 0.94,
    cognitive_routineness: 62, language_processability: 53, sensory_independence: 90, decision_determinism: 60, data_availability: 92,
    regulatory_risk: 18, error_severity: 29, reputational_exposure: 47, reversibility_risk: 12, dependency_chain_risk: 33 },
  { id: 240, occupation_id: 30, description: 'Deploy software deployments for Database processes', time_allocation: 15, importance_weight: 0.56,
    cognitive_routineness: 91, language_processability: 69, sensory_independence: 98, decision_determinism: 81, data_availability: 94,
    regulatory_risk: 11, error_severity: 70, reputational_exposure: 19, reversibility_risk: 44, dependency_chain_risk: 68 },
  { id: 241, occupation_id: 30, description: 'Troubleshoot software deployments for Database processes', time_allocation: 30, importance_weight: 0.65,
    cognitive_routineness: 46, language_processability: 67, sensory_independence: 93, decision_determinism: 30, data_availability: 85,
    regulatory_risk: 14, error_severity: 63, reputational_exposure: 55, reversibility_risk: 14, dependency_chain_risk: 34 },

  // ═══════════════════════════════════════════
  // OCCUPATION 32: Marketing Analyst
  // ═══════════════════════════════════════════
  { id: 242, occupation_id: 32, description: 'Design social media metrics for Marketing processes', time_allocation: 8, importance_weight: 0.74,
    cognitive_routineness: 36, language_processability: 85, sensory_independence: 88, decision_determinism: 50, data_availability: 92,
    regulatory_risk: 9, error_severity: 32, reputational_exposure: 29, reversibility_risk: 14, dependency_chain_risk: 29 },
  { id: 243, occupation_id: 32, description: 'Create marketing collateral for Marketing processes', time_allocation: 13, importance_weight: 0.83,
    cognitive_routineness: 32, language_processability: 40, sensory_independence: 81, decision_determinism: 51, data_availability: 86,
    regulatory_risk: 27, error_severity: 38, reputational_exposure: 41, reversibility_risk: 38, dependency_chain_risk: 53 },
  { id: 244, occupation_id: 32, description: 'Create SEO strategies for Marketing processes', time_allocation: 7, importance_weight: 0.80,
    cognitive_routineness: 30, language_processability: 84, sensory_independence: 43, decision_determinism: 36, data_availability: 51,
    regulatory_risk: 28, error_severity: 23, reputational_exposure: 34, reversibility_risk: 48, dependency_chain_risk: 67 },
  { id: 245, occupation_id: 32, description: 'Schedule SEO strategies for Marketing processes', time_allocation: 18, importance_weight: 0.65,
    cognitive_routineness: 37, language_processability: 69, sensory_independence: 95, decision_determinism: 28, data_availability: 80,
    regulatory_risk: 34, error_severity: 53, reputational_exposure: 13, reversibility_risk: 34, dependency_chain_risk: 49 },
  { id: 246, occupation_id: 32, description: 'Design branding assets for Marketing processes', time_allocation: 11, importance_weight: 0.88,
    cognitive_routineness: 41, language_processability: 39, sensory_independence: 82, decision_determinism: 22, data_availability: 63,
    regulatory_risk: 26, error_severity: 40, reputational_exposure: 12, reversibility_risk: 25, dependency_chain_risk: 42 },
  { id: 247, occupation_id: 32, description: 'Design advertising campaigns for Marketing processes', time_allocation: 6, importance_weight: 0.94,
    cognitive_routineness: 60, language_processability: 49, sensory_independence: 20, decision_determinism: 85, data_availability: 64,
    regulatory_risk: 35, error_severity: 69, reputational_exposure: 14, reversibility_risk: 42, dependency_chain_risk: 53 },
  { id: 248, occupation_id: 32, description: 'Create SEO strategies for Marketing processes', time_allocation: 37, importance_weight: 0.91,
    cognitive_routineness: 77, language_processability: 61, sensory_independence: 81, decision_determinism: 82, data_availability: 77,
    regulatory_risk: 22, error_severity: 62, reputational_exposure: 21, reversibility_risk: 43, dependency_chain_risk: 24 },

  // ═══════════════════════════════════════════
  // OCCUPATION 33: Marketing Manager
  // ═══════════════════════════════════════════
  { id: 249, occupation_id: 33, description: 'Create social media metrics for Marketing processes', time_allocation: 20, importance_weight: 0.82,
    cognitive_routineness: 66, language_processability: 45, sensory_independence: 83, decision_determinism: 81, data_availability: 86,
    regulatory_risk: 5, error_severity: 43, reputational_exposure: 38, reversibility_risk: 42, dependency_chain_risk: 43 },
  { id: 250, occupation_id: 33, description: 'Analyze SEO strategies for Marketing processes', time_allocation: 21, importance_weight: 0.53,
    cognitive_routineness: 77, language_processability: 47, sensory_independence: 92, decision_determinism: 90, data_availability: 54,
    regulatory_risk: 24, error_severity: 80, reputational_exposure: 27, reversibility_risk: 31, dependency_chain_risk: 41 },
  { id: 251, occupation_id: 33, description: 'Create marketing collateral for Marketing processes', time_allocation: 7, importance_weight: 0.95,
    cognitive_routineness: 65, language_processability: 80, sensory_independence: 88, decision_determinism: 83, data_availability: 69,
    regulatory_risk: 11, error_severity: 48, reputational_exposure: 31, reversibility_risk: 28, dependency_chain_risk: 33 },
  { id: 252, occupation_id: 33, description: 'Analyze branding assets for Marketing processes', time_allocation: 18, importance_weight: 0.95,
    cognitive_routineness: 74, language_processability: 32, sensory_independence: 39, decision_determinism: 62, data_availability: 58,
    regulatory_risk: 12, error_severity: 58, reputational_exposure: 13, reversibility_risk: 11, dependency_chain_risk: 62 },
  { id: 253, occupation_id: 33, description: 'Schedule SEO strategies for Marketing processes', time_allocation: 24, importance_weight: 0.60,
    cognitive_routineness: 24, language_processability: 67, sensory_independence: 88, decision_determinism: 36, data_availability: 75,
    regulatory_risk: 37, error_severity: 71, reputational_exposure: 56, reversibility_risk: 38, dependency_chain_risk: 29 },
  { id: 254, occupation_id: 33, description: 'Design marketing collateral for Marketing processes', time_allocation: 22, importance_weight: 0.80,
    cognitive_routineness: 39, language_processability: 37, sensory_independence: 85, decision_determinism: 40, data_availability: 77,
    regulatory_risk: 31, error_severity: 49, reputational_exposure: 43, reversibility_risk: 30, dependency_chain_risk: 40 },
  { id: 255, occupation_id: 33, description: 'Optimize social media metrics for Marketing processes', time_allocation: -12, importance_weight: 0.94,
    cognitive_routineness: 45, language_processability: 85, sensory_independence: 88, decision_determinism: 26, data_availability: 93,
    regulatory_risk: 10, error_severity: 58, reputational_exposure: 56, reversibility_risk: 14, dependency_chain_risk: 69 },

  // ═══════════════════════════════════════════
  // OCCUPATION 34: Graphic Designer
  // ═══════════════════════════════════════════
  { id: 256, occupation_id: 34, description: 'Analyze marketing collateral for Graphic processes', time_allocation: 9, importance_weight: 0.84,
    cognitive_routineness: 73, language_processability: 60, sensory_independence: 95, decision_determinism: 63, data_availability: 91,
    regulatory_risk: 13, error_severity: 45, reputational_exposure: 10, reversibility_risk: 35, dependency_chain_risk: 68 },
  { id: 257, occupation_id: 34, description: 'Design market research data for Graphic processes', time_allocation: 20, importance_weight: 0.61,
    cognitive_routineness: 60, language_processability: 79, sensory_independence: 86, decision_determinism: 63, data_availability: 80,
    regulatory_risk: 21, error_severity: 37, reputational_exposure: 17, reversibility_risk: 39, dependency_chain_risk: 41 },
  { id: 258, occupation_id: 34, description: 'Analyze advertising campaigns for Graphic processes', time_allocation: 5, importance_weight: 0.79,
    cognitive_routineness: 91, language_processability: 56, sensory_independence: 84, decision_determinism: 87, data_availability: 91,
    regulatory_risk: 34, error_severity: 79, reputational_exposure: 33, reversibility_risk: 40, dependency_chain_risk: 49 },
  { id: 259, occupation_id: 34, description: 'Design social media metrics for Graphic processes', time_allocation: 13, importance_weight: 0.56,
    cognitive_routineness: 42, language_processability: 90, sensory_independence: 90, decision_determinism: 34, data_availability: 84,
    regulatory_risk: 25, error_severity: 52, reputational_exposure: 45, reversibility_risk: 12, dependency_chain_risk: 58 },
  { id: 260, occupation_id: 34, description: 'Analyze SEO strategies for Graphic processes', time_allocation: 23, importance_weight: 0.61,
    cognitive_routineness: 27, language_processability: 62, sensory_independence: 95, decision_determinism: 39, data_availability: 74,
    regulatory_risk: 13, error_severity: 79, reputational_exposure: 28, reversibility_risk: 50, dependency_chain_risk: 30 },
  { id: 261, occupation_id: 34, description: 'Optimize social media metrics for Graphic processes', time_allocation: 16, importance_weight: 0.58,
    cognitive_routineness: 44, language_processability: 77, sensory_independence: 93, decision_determinism: 60, data_availability: 61,
    regulatory_risk: 28, error_severity: 49, reputational_exposure: 42, reversibility_risk: 24, dependency_chain_risk: 60 },
  { id: 262, occupation_id: 34, description: 'Optimize advertising campaigns for Graphic processes', time_allocation: 14, importance_weight: 0.83,
    cognitive_routineness: 45, language_processability: 78, sensory_independence: 87, decision_determinism: 44, data_availability: 69,
    regulatory_risk: 32, error_severity: 27, reputational_exposure: 44, reversibility_risk: 23, dependency_chain_risk: 66 },

  // ═══════════════════════════════════════════
  // OCCUPATION 35: SEO / Digital Marketing Specialist
  // ═══════════════════════════════════════════
  { id: 263, occupation_id: 35, description: 'Create SEO strategies for SEO processes', time_allocation: 23, importance_weight: 0.62,
    cognitive_routineness: 69, language_processability: 43, sensory_independence: 92, decision_determinism: 71, data_availability: 78,
    regulatory_risk: 30, error_severity: 41, reputational_exposure: 38, reversibility_risk: 23, dependency_chain_risk: 29 },
  { id: 264, occupation_id: 35, description: 'Design branding assets for SEO processes', time_allocation: 12, importance_weight: 0.66,
    cognitive_routineness: 34, language_processability: 79, sensory_independence: 95, decision_determinism: 54, data_availability: 92,
    regulatory_risk: 40, error_severity: 31, reputational_exposure: 50, reversibility_risk: 14, dependency_chain_risk: 58 },
  { id: 265, occupation_id: 35, description: 'Design social media metrics for SEO processes', time_allocation: 21, importance_weight: 0.83,
    cognitive_routineness: 72, language_processability: 52, sensory_independence: 88, decision_determinism: 87, data_availability: 92,
    regulatory_risk: 21, error_severity: 80, reputational_exposure: 34, reversibility_risk: 37, dependency_chain_risk: 41 },
  { id: 266, occupation_id: 35, description: 'Design marketing collateral for SEO processes', time_allocation: 11, importance_weight: 0.50,
    cognitive_routineness: 95, language_processability: 55, sensory_independence: 86, decision_determinism: 76, data_availability: 67,
    regulatory_risk: 7, error_severity: 63, reputational_exposure: 24, reversibility_risk: 24, dependency_chain_risk: 54 },
  { id: 267, occupation_id: 35, description: 'Monitor branding assets for SEO processes', time_allocation: 20, importance_weight: 0.71,
    cognitive_routineness: 42, language_processability: 82, sensory_independence: 96, decision_determinism: 30, data_availability: 79,
    regulatory_risk: 9, error_severity: 23, reputational_exposure: 37, reversibility_risk: 15, dependency_chain_risk: 42 },
  { id: 268, occupation_id: 35, description: 'Schedule branding assets for SEO processes', time_allocation: 8, importance_weight: 0.88,
    cognitive_routineness: 33, language_processability: 83, sensory_independence: 85, decision_determinism: 42, data_availability: 57,
    regulatory_risk: 38, error_severity: 34, reputational_exposure: 59, reversibility_risk: 50, dependency_chain_risk: 54 },
  { id: 269, occupation_id: 35, description: 'Analyze market research data for SEO processes', time_allocation: 5, importance_weight: 0.80,
    cognitive_routineness: 84, language_processability: 36, sensory_independence: 85, decision_determinism: 89, data_availability: 55,
    regulatory_risk: 31, error_severity: 31, reputational_exposure: 39, reversibility_risk: 42, dependency_chain_risk: 43 },

  // ═══════════════════════════════════════════
  // OCCUPATION 36: Social Media Manager
  // ═══════════════════════════════════════════
  { id: 270, occupation_id: 36, description: 'Design market research data for Social processes', time_allocation: 23, importance_weight: 0.91,
    cognitive_routineness: 46, language_processability: 61, sensory_independence: 96, decision_determinism: 25, data_availability: 89,
    regulatory_risk: 21, error_severity: 60, reputational_exposure: 38, reversibility_risk: 26, dependency_chain_risk: 53 },
  { id: 271, occupation_id: 36, description: 'Monitor branding assets for Social processes', time_allocation: 14, importance_weight: 0.65,
    cognitive_routineness: 24, language_processability: 78, sensory_independence: 98, decision_determinism: 46, data_availability: 95,
    regulatory_risk: 22, error_severity: 45, reputational_exposure: 18, reversibility_risk: 19, dependency_chain_risk: 57 },
  { id: 272, occupation_id: 36, description: 'Create market research data for Social processes', time_allocation: 5, importance_weight: 0.77,
    cognitive_routineness: 65, language_processability: 46, sensory_independence: 22, decision_determinism: 84, data_availability: 92,
    regulatory_risk: 33, error_severity: 49, reputational_exposure: 22, reversibility_risk: 17, dependency_chain_risk: 48 },
  { id: 273, occupation_id: 36, description: 'Monitor social media metrics for Social processes', time_allocation: 21, importance_weight: 0.94,
    cognitive_routineness: 60, language_processability: 74, sensory_independence: 92, decision_determinism: 60, data_availability: 84,
    regulatory_risk: 35, error_severity: 28, reputational_exposure: 17, reversibility_risk: 50, dependency_chain_risk: 61 },
  { id: 274, occupation_id: 36, description: 'Schedule advertising campaigns for Social processes', time_allocation: 21, importance_weight: 0.68,
    cognitive_routineness: 42, language_processability: 74, sensory_independence: 89, decision_determinism: 59, data_availability: 65,
    regulatory_risk: 31, error_severity: 43, reputational_exposure: 11, reversibility_risk: 10, dependency_chain_risk: 54 },
  { id: 275, occupation_id: 36, description: 'Create marketing collateral for Social processes', time_allocation: 11, importance_weight: 0.78,
    cognitive_routineness: 35, language_processability: 53, sensory_independence: 86, decision_determinism: 52, data_availability: 81,
    regulatory_risk: 12, error_severity: 25, reputational_exposure: 19, reversibility_risk: 50, dependency_chain_risk: 49 },
  { id: 276, occupation_id: 36, description: 'Create SEO strategies for Social processes', time_allocation: 5, importance_weight: 0.64,
    cognitive_routineness: 25, language_processability: 36, sensory_independence: 88, decision_determinism: 55, data_availability: 66,
    regulatory_risk: 22, error_severity: 54, reputational_exposure: 19, reversibility_risk: 44, dependency_chain_risk: 60 },

  // ═══════════════════════════════════════════
  // OCCUPATION 38: Compliance Officer
  // ═══════════════════════════════════════════
  { id: 277, occupation_id: 38, description: 'Research policy updates for Compliance processes', time_allocation: 19, importance_weight: 0.82,
    cognitive_routineness: 32, language_processability: 57, sensory_independence: 82, decision_determinism: 21, data_availability: 94,
    regulatory_risk: 68, error_severity: 36, reputational_exposure: 27, reversibility_risk: 36, dependency_chain_risk: 26 },
  { id: 278, occupation_id: 38, description: 'Manage vendor contracts for Compliance processes', time_allocation: 10, importance_weight: 0.94,
    cognitive_routineness: 45, language_processability: 36, sensory_independence: 92, decision_determinism: 39, data_availability: 90,
    regulatory_risk: 50, error_severity: 38, reputational_exposure: 45, reversibility_risk: 26, dependency_chain_risk: 33 },
  { id: 279, occupation_id: 38, description: 'Audit policy updates for Compliance processes', time_allocation: 10, importance_weight: 0.94,
    cognitive_routineness: 25, language_processability: 38, sensory_independence: 98, decision_determinism: 54, data_availability: 64,
    regulatory_risk: 87, error_severity: 35, reputational_exposure: 18, reversibility_risk: 47, dependency_chain_risk: 47 },
  { id: 280, occupation_id: 38, description: 'Research discovery documents for Compliance processes', time_allocation: 11, importance_weight: 0.52,
    cognitive_routineness: 88, language_processability: 69, sensory_independence: 96, decision_determinism: 69, data_availability: 69,
    regulatory_risk: 61, error_severity: 78, reputational_exposure: 45, reversibility_risk: 15, dependency_chain_risk: 23 },
  { id: 281, occupation_id: 38, description: 'Audit discovery documents for Compliance processes', time_allocation: 7, importance_weight: 0.56,
    cognitive_routineness: 79, language_processability: 32, sensory_independence: 88, decision_determinism: 95, data_availability: 60,
    regulatory_risk: 61, error_severity: 29, reputational_exposure: 30, reversibility_risk: 28, dependency_chain_risk: 54 },
  { id: 282, occupation_id: 38, description: 'Review discovery documents for Compliance processes', time_allocation: 20, importance_weight: 0.51,
    cognitive_routineness: 72, language_processability: 45, sensory_independence: 87, decision_determinism: 80, data_availability: 91,
    regulatory_risk: 56, error_severity: 37, reputational_exposure: 27, reversibility_risk: 39, dependency_chain_risk: 55 },
  { id: 283, occupation_id: 38, description: 'Research regulatory filings for Compliance processes', time_allocation: 23, importance_weight: 0.61,
    cognitive_routineness: 83, language_processability: 82, sensory_independence: 85, decision_determinism: 77, data_availability: 85,
    regulatory_risk: 87, error_severity: 55, reputational_exposure: 48, reversibility_risk: 15, dependency_chain_risk: 60 },

  // ═══════════════════════════════════════════
  // OCCUPATION 39: Legal Document Reviewer
  // ═══════════════════════════════════════════
  { id: 284, occupation_id: 39, description: 'Review discovery documents for Legal processes', time_allocation: 19, importance_weight: 0.77,
    cognitive_routineness: 29, language_processability: 50, sensory_independence: 94, decision_determinism: 58, data_availability: 84,
    regulatory_risk: 60, error_severity: 44, reputational_exposure: 22, reversibility_risk: 46, dependency_chain_risk: 40 },
  { id: 285, occupation_id: 39, description: 'Verify vendor contracts for Legal processes', time_allocation: 12, importance_weight: 0.78,
    cognitive_routineness: 37, language_processability: 40, sensory_independence: 98, decision_determinism: 35, data_availability: 72,
    regulatory_risk: 86, error_severity: 53, reputational_exposure: 38, reversibility_risk: 35, dependency_chain_risk: 30 },
  { id: 286, occupation_id: 39, description: 'Audit legal briefs for Legal processes', time_allocation: 15, importance_weight: 0.72,
    cognitive_routineness: 94, language_processability: 49, sensory_independence: 89, decision_determinism: 84, data_availability: 92,
    regulatory_risk: 54, error_severity: 42, reputational_exposure: 42, reversibility_risk: 28, dependency_chain_risk: 40 },
  { id: 287, occupation_id: 39, description: 'Manage discovery documents for Legal processes', time_allocation: 24, importance_weight: 0.57,
    cognitive_routineness: 82, language_processability: 74, sensory_independence: 91, decision_determinism: 94, data_availability: 71,
    regulatory_risk: 85, error_severity: 53, reputational_exposure: 30, reversibility_risk: 18, dependency_chain_risk: 50 },
  { id: 288, occupation_id: 39, description: 'Manage regulatory filings for Legal processes', time_allocation: 16, importance_weight: 0.75,
    cognitive_routineness: 85, language_processability: 40, sensory_independence: 85, decision_determinism: 78, data_availability: 86,
    regulatory_risk: 60, error_severity: 43, reputational_exposure: 32, reversibility_risk: 12, dependency_chain_risk: 29 },
  { id: 289, occupation_id: 39, description: 'Audit vendor contracts for Legal processes', time_allocation: 18, importance_weight: 0.94,
    cognitive_routineness: 35, language_processability: 32, sensory_independence: 98, decision_determinism: 56, data_availability: 55,
    regulatory_risk: 83, error_severity: 25, reputational_exposure: 22, reversibility_risk: 14, dependency_chain_risk: 20 },
  { id: 290, occupation_id: 39, description: 'Audit legal briefs for Legal processes', time_allocation: -4, importance_weight: 0.94,
    cognitive_routineness: 45, language_processability: 32, sensory_independence: 93, decision_determinism: 59, data_availability: 51,
    regulatory_risk: 57, error_severity: 79, reputational_exposure: 16, reversibility_risk: 49, dependency_chain_risk: 42 },

  // ═══════════════════════════════════════════
  // OCCUPATION 40: Lawyer (Corporate)
  // ═══════════════════════════════════════════
  { id: 291, occupation_id: 40, description: 'Audit discovery documents for Lawyer processes', time_allocation: 11, importance_weight: 0.69,
    cognitive_routineness: 44, language_processability: 71, sensory_independence: 98, decision_determinism: 43, data_availability: 67,
    regulatory_risk: 62, error_severity: 62, reputational_exposure: 41, reversibility_risk: 28, dependency_chain_risk: 62 },
  { id: 292, occupation_id: 40, description: 'Verify vendor contracts for Lawyer processes', time_allocation: 13, importance_weight: 0.95,
    cognitive_routineness: 70, language_processability: 55, sensory_independence: 85, decision_determinism: 66, data_availability: 53,
    regulatory_risk: 85, error_severity: 59, reputational_exposure: 53, reversibility_risk: 17, dependency_chain_risk: 49 },
  { id: 293, occupation_id: 40, description: 'Verify compliance frameworks for Lawyer processes', time_allocation: 12, importance_weight: 0.79,
    cognitive_routineness: 29, language_processability: 51, sensory_independence: 36, decision_determinism: 52, data_availability: 83,
    regulatory_risk: 83, error_severity: 37, reputational_exposure: 39, reversibility_risk: 43, dependency_chain_risk: 57 },
  { id: 294, occupation_id: 40, description: 'Audit policy updates for Lawyer processes', time_allocation: 11, importance_weight: 0.51,
    cognitive_routineness: 46, language_processability: 58, sensory_independence: 80, decision_determinism: 55, data_availability: 60,
    regulatory_risk: 86, error_severity: 43, reputational_exposure: 26, reversibility_risk: 37, dependency_chain_risk: 43 },
  { id: 295, occupation_id: 40, description: 'Manage regulatory filings for Lawyer processes', time_allocation: 25, importance_weight: 0.84,
    cognitive_routineness: 20, language_processability: 66, sensory_independence: 92, decision_determinism: 47, data_availability: 69,
    regulatory_risk: 54, error_severity: 32, reputational_exposure: 39, reversibility_risk: 33, dependency_chain_risk: 70 },
  { id: 296, occupation_id: 40, description: 'Research regulatory filings for Lawyer processes', time_allocation: 21, importance_weight: 0.79,
    cognitive_routineness: 46, language_processability: 74, sensory_independence: 97, decision_determinism: 26, data_availability: 84,
    regulatory_risk: 65, error_severity: 75, reputational_exposure: 10, reversibility_risk: 48, dependency_chain_risk: 60 },
  { id: 297, occupation_id: 40, description: 'Review vendor contracts for Lawyer processes', time_allocation: 7, importance_weight: 0.60,
    cognitive_routineness: 71, language_processability: 32, sensory_independence: 93, decision_determinism: 73, data_availability: 71,
    regulatory_risk: 74, error_severity: 74, reputational_exposure: 41, reversibility_risk: 27, dependency_chain_risk: 36 },

  // ═══════════════════════════════════════════
  // OCCUPATION 41: Risk Analyst
  // ═══════════════════════════════════════════
  { id: 298, occupation_id: 41, description: 'Manage regulatory filings for Risk processes', time_allocation: 16, importance_weight: 0.95,
    cognitive_routineness: 48, language_processability: 58, sensory_independence: 31, decision_determinism: 26, data_availability: 57,
    regulatory_risk: 89, error_severity: 39, reputational_exposure: 24, reversibility_risk: 29, dependency_chain_risk: 45 },
  { id: 299, occupation_id: 41, description: 'Audit legal briefs for Risk processes', time_allocation: 10, importance_weight: 0.82,
    cognitive_routineness: 27, language_processability: 75, sensory_independence: 85, decision_determinism: 44, data_availability: 80,
    regulatory_risk: 51, error_severity: 51, reputational_exposure: 11, reversibility_risk: 50, dependency_chain_risk: 30 },
  { id: 300, occupation_id: 41, description: 'Research legal briefs for Risk processes', time_allocation: 6, importance_weight: 0.52,
    cognitive_routineness: 65, language_processability: 88, sensory_independence: 96, decision_determinism: 67, data_availability: 55,
    regulatory_risk: 85, error_severity: 67, reputational_exposure: 47, reversibility_risk: 37, dependency_chain_risk: 51 },
  { id: 301, occupation_id: 41, description: 'Draft legal briefs for Risk processes', time_allocation: 13, importance_weight: 0.59,
    cognitive_routineness: 47, language_processability: 43, sensory_independence: 49, decision_determinism: 27, data_availability: 77,
    regulatory_risk: 58, error_severity: 71, reputational_exposure: 43, reversibility_risk: 39, dependency_chain_risk: 56 },
  { id: 302, occupation_id: 41, description: 'Verify compliance frameworks for Risk processes', time_allocation: 25, importance_weight: 0.84,
    cognitive_routineness: 23, language_processability: 37, sensory_independence: 82, decision_determinism: 42, data_availability: 95,
    regulatory_risk: 63, error_severity: 45, reputational_exposure: 28, reversibility_risk: 32, dependency_chain_risk: 45 },
  { id: 303, occupation_id: 41, description: 'Manage compliance frameworks for Risk processes', time_allocation: 15, importance_weight: 0.54,
    cognitive_routineness: 29, language_processability: 34, sensory_independence: 85, decision_determinism: 38, data_availability: 88,
    regulatory_risk: 80, error_severity: 40, reputational_exposure: 51, reversibility_risk: 15, dependency_chain_risk: 32 },
  { id: 304, occupation_id: 41, description: 'Audit compliance frameworks for Risk processes', time_allocation: 15, importance_weight: 0.54,
    cognitive_routineness: 60, language_processability: 82, sensory_independence: 98, decision_determinism: 79, data_availability: 71,
    regulatory_risk: 78, error_severity: 25, reputational_exposure: 12, reversibility_risk: 47, dependency_chain_risk: 60 },

  // ═══════════════════════════════════════════
  // OCCUPATION 42: Contract Administrator
  // ═══════════════════════════════════════════
  { id: 305, occupation_id: 42, description: 'Research legal briefs for Contract processes', time_allocation: 7, importance_weight: 0.82,
    cognitive_routineness: 36, language_processability: 70, sensory_independence: 87, decision_determinism: 60, data_availability: 57,
    regulatory_risk: 72, error_severity: 64, reputational_exposure: 21, reversibility_risk: 40, dependency_chain_risk: 50 },
  { id: 306, occupation_id: 42, description: 'Draft legal briefs for Contract processes', time_allocation: 11, importance_weight: 0.67,
    cognitive_routineness: 84, language_processability: 51, sensory_independence: 39, decision_determinism: 67, data_availability: 70,
    regulatory_risk: 57, error_severity: 30, reputational_exposure: 33, reversibility_risk: 19, dependency_chain_risk: 65 },
  { id: 307, occupation_id: 42, description: 'Audit discovery documents for Contract processes', time_allocation: 17, importance_weight: 0.81,
    cognitive_routineness: 87, language_processability: 54, sensory_independence: 96, decision_determinism: 82, data_availability: 51,
    regulatory_risk: 51, error_severity: 50, reputational_exposure: 10, reversibility_risk: 50, dependency_chain_risk: 43 },
  { id: 308, occupation_id: 42, description: 'Research vendor contracts for Contract processes', time_allocation: 11, importance_weight: 0.53,
    cognitive_routineness: 47, language_processability: 43, sensory_independence: 41, decision_determinism: 43, data_availability: 82,
    regulatory_risk: 53, error_severity: 76, reputational_exposure: 45, reversibility_risk: 36, dependency_chain_risk: 23 },
  { id: 309, occupation_id: 42, description: 'Verify vendor contracts for Contract processes', time_allocation: 15, importance_weight: 0.91,
    cognitive_routineness: 44, language_processability: 53, sensory_independence: 34, decision_determinism: 46, data_availability: 90,
    regulatory_risk: 65, error_severity: 75, reputational_exposure: 47, reversibility_risk: 23, dependency_chain_risk: 35 },
  { id: 310, occupation_id: 42, description: 'Draft compliance frameworks for Contract processes', time_allocation: 17, importance_weight: 0.79,
    cognitive_routineness: 21, language_processability: 59, sensory_independence: 88, decision_determinism: 52, data_availability: 73,
    regulatory_risk: 62, error_severity: 57, reputational_exposure: 44, reversibility_risk: 33, dependency_chain_risk: 63 },
  { id: 311, occupation_id: 42, description: 'Audit vendor contracts for Contract processes', time_allocation: 22, importance_weight: 0.85,
    cognitive_routineness: 25, language_processability: 48, sensory_independence: 84, decision_determinism: 53, data_availability: 86,
    regulatory_risk: 57, error_severity: 39, reputational_exposure: 60, reversibility_risk: 12, dependency_chain_risk: 61 },

  // ═══════════════════════════════════════════
  // OCCUPATION 43: Shipping/Receiving Clerk
  // ═══════════════════════════════════════════
  { id: 312, occupation_id: 43, description: 'Coordinate inventory levels for Shipping/Receiving processes', time_allocation: 10, importance_weight: 0.92,
    cognitive_routineness: 44, language_processability: 31, sensory_independence: 87, decision_determinism: 57, data_availability: 54,
    regulatory_risk: 10, error_severity: 38, reputational_exposure: 60, reversibility_risk: 42, dependency_chain_risk: 27 },
  { id: 313, occupation_id: 43, description: 'Track vendor negotiations for Shipping/Receiving processes', time_allocation: 25, importance_weight: 0.58,
    cognitive_routineness: 84, language_processability: 67, sensory_independence: 91, decision_determinism: 82, data_availability: 62,
    regulatory_risk: 17, error_severity: 57, reputational_exposure: 58, reversibility_risk: 10, dependency_chain_risk: 46 },
  { id: 314, occupation_id: 43, description: 'Coordinate purchase orders for Shipping/Receiving processes', time_allocation: 14, importance_weight: 0.92,
    cognitive_routineness: 22, language_processability: 39, sensory_independence: 84, decision_determinism: 34, data_availability: 64,
    regulatory_risk: 33, error_severity: 41, reputational_exposure: 37, reversibility_risk: 13, dependency_chain_risk: 38 },
  { id: 315, occupation_id: 43, description: 'Audit supply chain metrics for Shipping/Receiving processes', time_allocation: 17, importance_weight: 0.55,
    cognitive_routineness: 47, language_processability: 46, sensory_independence: 86, decision_determinism: 21, data_availability: 56,
    regulatory_risk: 38, error_severity: 65, reputational_exposure: 21, reversibility_risk: 29, dependency_chain_risk: 28 },
  { id: 316, occupation_id: 43, description: 'Optimize vendor negotiations for Shipping/Receiving processes', time_allocation: 24, importance_weight: 0.66,
    cognitive_routineness: 79, language_processability: 30, sensory_independence: 92, decision_determinism: 64, data_availability: 85,
    regulatory_risk: 26, error_severity: 74, reputational_exposure: 27, reversibility_risk: 33, dependency_chain_risk: 59 },
  { id: 317, occupation_id: 43, description: 'Track inventory levels for Shipping/Receiving processes', time_allocation: 5, importance_weight: 0.67,
    cognitive_routineness: 41, language_processability: 70, sensory_independence: 86, decision_determinism: 26, data_availability: 73,
    regulatory_risk: 22, error_severity: 76, reputational_exposure: 32, reversibility_risk: 37, dependency_chain_risk: 69 },
  { id: 318, occupation_id: 43, description: 'Optimize warehouse layouts for Shipping/Receiving processes', time_allocation: 5, importance_weight: 0.90,
    cognitive_routineness: 30, language_processability: 32, sensory_independence: 89, decision_determinism: 28, data_availability: 71,
    regulatory_risk: 32, error_severity: 33, reputational_exposure: 36, reversibility_risk: 10, dependency_chain_risk: 43 },

  // ═══════════════════════════════════════════
  // OCCUPATION 45: Procurement Clerk
  // ═══════════════════════════════════════════
  { id: 319, occupation_id: 45, description: 'Track inventory levels for Procurement processes', time_allocation: 11, importance_weight: 0.63,
    cognitive_routineness: 41, language_processability: 59, sensory_independence: 86, decision_determinism: 47, data_availability: 79,
    regulatory_risk: 21, error_severity: 59, reputational_exposure: 43, reversibility_risk: 10, dependency_chain_risk: 68 },
  { id: 320, occupation_id: 45, description: 'Track inventory levels for Procurement processes', time_allocation: 8, importance_weight: 0.50,
    cognitive_routineness: 70, language_processability: 86, sensory_independence: 96, decision_determinism: 79, data_availability: 74,
    regulatory_risk: 35, error_severity: 80, reputational_exposure: 25, reversibility_risk: 27, dependency_chain_risk: 60 },
  { id: 321, occupation_id: 45, description: 'Optimize warehouse layouts for Procurement processes', time_allocation: 7, importance_weight: 0.94,
    cognitive_routineness: 94, language_processability: 79, sensory_independence: 92, decision_determinism: 95, data_availability: 66,
    regulatory_risk: 26, error_severity: 50, reputational_exposure: 31, reversibility_risk: 47, dependency_chain_risk: 68 },
  { id: 322, occupation_id: 45, description: 'Audit vendor negotiations for Procurement processes', time_allocation: 15, importance_weight: 0.94,
    cognitive_routineness: 20, language_processability: 35, sensory_independence: 88, decision_determinism: 41, data_availability: 51,
    regulatory_risk: 25, error_severity: 77, reputational_exposure: 34, reversibility_risk: 45, dependency_chain_risk: 24 },
  { id: 323, occupation_id: 45, description: 'Track vendor negotiations for Procurement processes', time_allocation: 5, importance_weight: 0.64,
    cognitive_routineness: 72, language_processability: 36, sensory_independence: 92, decision_determinism: 80, data_availability: 64,
    regulatory_risk: 20, error_severity: 38, reputational_exposure: 16, reversibility_risk: 39, dependency_chain_risk: 66 },
  { id: 324, occupation_id: 45, description: 'Manage shipping manifests for Procurement processes', time_allocation: 20, importance_weight: 0.87,
    cognitive_routineness: 35, language_processability: 85, sensory_independence: 81, decision_determinism: 55, data_availability: 94,
    regulatory_risk: 34, error_severity: 59, reputational_exposure: 60, reversibility_risk: 26, dependency_chain_risk: 27 },
  { id: 325, occupation_id: 45, description: 'Manage shipping manifests for Procurement processes', time_allocation: 34, importance_weight: 0.65,
    cognitive_routineness: 40, language_processability: 46, sensory_independence: 89, decision_determinism: 20, data_availability: 69,
    regulatory_risk: 32, error_severity: 74, reputational_exposure: 49, reversibility_risk: 14, dependency_chain_risk: 42 },

  // ═══════════════════════════════════════════
  // OCCUPATION 46: Supply Chain Manager
  // ═══════════════════════════════════════════
  { id: 326, occupation_id: 46, description: 'Audit warehouse layouts for Supply processes', time_allocation: 23, importance_weight: 0.80,
    cognitive_routineness: 24, language_processability: 79, sensory_independence: 34, decision_determinism: 45, data_availability: 89,
    regulatory_risk: 27, error_severity: 71, reputational_exposure: 23, reversibility_risk: 24, dependency_chain_risk: 42 },
  { id: 327, occupation_id: 46, description: 'Optimize shipping manifests for Supply processes', time_allocation: 8, importance_weight: 0.81,
    cognitive_routineness: 24, language_processability: 83, sensory_independence: 96, decision_determinism: 39, data_availability: 84,
    regulatory_risk: 35, error_severity: 23, reputational_exposure: 28, reversibility_risk: 21, dependency_chain_risk: 44 },
  { id: 328, occupation_id: 46, description: 'Process inventory levels for Supply processes', time_allocation: 14, importance_weight: 0.51,
    cognitive_routineness: 20, language_processability: 46, sensory_independence: 21, decision_determinism: 49, data_availability: 68,
    regulatory_risk: 39, error_severity: 58, reputational_exposure: 30, reversibility_risk: 37, dependency_chain_risk: 58 },
  { id: 329, occupation_id: 46, description: 'Audit vendor negotiations for Supply processes', time_allocation: 24, importance_weight: 0.90,
    cognitive_routineness: 40, language_processability: 46, sensory_independence: 89, decision_determinism: 31, data_availability: 75,
    regulatory_risk: 12, error_severity: 25, reputational_exposure: 17, reversibility_risk: 29, dependency_chain_risk: 31 },
  { id: 330, occupation_id: 46, description: 'Coordinate warehouse layouts for Supply processes', time_allocation: 24, importance_weight: 0.95,
    cognitive_routineness: 77, language_processability: 32, sensory_independence: 91, decision_determinism: 81, data_availability: 60,
    regulatory_risk: 35, error_severity: 54, reputational_exposure: 13, reversibility_risk: 41, dependency_chain_risk: 50 },
  { id: 331, occupation_id: 46, description: 'Audit purchase orders for Supply processes', time_allocation: 23, importance_weight: 0.75,
    cognitive_routineness: 49, language_processability: 45, sensory_independence: 89, decision_determinism: 26, data_availability: 95,
    regulatory_risk: 40, error_severity: 21, reputational_exposure: 16, reversibility_risk: 17, dependency_chain_risk: 66 },
  { id: 332, occupation_id: 46, description: 'Audit shipping manifests for Supply processes', time_allocation: -16, importance_weight: 0.62,
    cognitive_routineness: 45, language_processability: 31, sensory_independence: 90, decision_determinism: 40, data_availability: 92,
    regulatory_risk: 20, error_severity: 49, reputational_exposure: 47, reversibility_risk: 19, dependency_chain_risk: 60 },

  // ═══════════════════════════════════════════
  // OCCUPATION 47: Inventory Control Specialist
  // ═══════════════════════════════════════════
  { id: 333, occupation_id: 47, description: 'Audit inventory levels for Inventory processes', time_allocation: 20, importance_weight: 0.55,
    cognitive_routineness: 36, language_processability: 78, sensory_independence: 90, decision_determinism: 34, data_availability: 73,
    regulatory_risk: 32, error_severity: 23, reputational_exposure: 51, reversibility_risk: 25, dependency_chain_risk: 58 },
  { id: 334, occupation_id: 47, description: 'Manage supply chain metrics for Inventory processes', time_allocation: 14, importance_weight: 0.93,
    cognitive_routineness: 86, language_processability: 84, sensory_independence: 91, decision_determinism: 71, data_availability: 92,
    regulatory_risk: 33, error_severity: 28, reputational_exposure: 28, reversibility_risk: 44, dependency_chain_risk: 60 },
  { id: 335, occupation_id: 47, description: 'Manage inventory levels for Inventory processes', time_allocation: 13, importance_weight: 0.76,
    cognitive_routineness: 61, language_processability: 65, sensory_independence: 83, decision_determinism: 86, data_availability: 66,
    regulatory_risk: 24, error_severity: 48, reputational_exposure: 49, reversibility_risk: 41, dependency_chain_risk: 41 },
  { id: 336, occupation_id: 47, description: 'Track vendor negotiations for Inventory processes', time_allocation: 16, importance_weight: 0.89,
    cognitive_routineness: 60, language_processability: 51, sensory_independence: 80, decision_determinism: 83, data_availability: 77,
    regulatory_risk: 21, error_severity: 77, reputational_exposure: 51, reversibility_risk: 29, dependency_chain_risk: 33 },
  { id: 337, occupation_id: 47, description: 'Track supply chain metrics for Inventory processes', time_allocation: 24, importance_weight: 0.84,
    cognitive_routineness: 21, language_processability: 47, sensory_independence: 81, decision_determinism: 32, data_availability: 71,
    regulatory_risk: 12, error_severity: 30, reputational_exposure: 10, reversibility_risk: 37, dependency_chain_risk: 59 },
  { id: 338, occupation_id: 47, description: 'Audit supply chain metrics for Inventory processes', time_allocation: 18, importance_weight: 0.83,
    cognitive_routineness: 28, language_processability: 79, sensory_independence: 93, decision_determinism: 45, data_availability: 75,
    regulatory_risk: 34, error_severity: 39, reputational_exposure: 45, reversibility_risk: 41, dependency_chain_risk: 29 },
  { id: 339, occupation_id: 47, description: 'Manage supply chain metrics for Inventory processes', time_allocation: -5, importance_weight: 0.72,
    cognitive_routineness: 21, language_processability: 80, sensory_independence: 90, decision_determinism: 35, data_availability: 88,
    regulatory_risk: 6, error_severity: 80, reputational_exposure: 16, reversibility_risk: 22, dependency_chain_risk: 21 },

  // ═══════════════════════════════════════════
  // OCCUPATION 48: Customs Broker
  // ═══════════════════════════════════════════
  { id: 340, occupation_id: 48, description: 'Audit shipping manifests for Customs processes', time_allocation: 23, importance_weight: 0.80,
    cognitive_routineness: 21, language_processability: 43, sensory_independence: 96, decision_determinism: 52, data_availability: 62,
    regulatory_risk: 38, error_severity: 28, reputational_exposure: 57, reversibility_risk: 35, dependency_chain_risk: 61 },
  { id: 341, occupation_id: 48, description: 'Coordinate supply chain metrics for Customs processes', time_allocation: 20, importance_weight: 0.86,
    cognitive_routineness: 62, language_processability: 41, sensory_independence: 92, decision_determinism: 78, data_availability: 86,
    regulatory_risk: 19, error_severity: 34, reputational_exposure: 54, reversibility_risk: 16, dependency_chain_risk: 70 },
  { id: 342, occupation_id: 48, description: 'Manage inventory levels for Customs processes', time_allocation: 8, importance_weight: 0.61,
    cognitive_routineness: 24, language_processability: 53, sensory_independence: 21, decision_determinism: 44, data_availability: 95,
    regulatory_risk: 24, error_severity: 46, reputational_exposure: 58, reversibility_risk: 33, dependency_chain_risk: 59 },
  { id: 343, occupation_id: 48, description: 'Track inventory levels for Customs processes', time_allocation: 25, importance_weight: 0.95,
    cognitive_routineness: 82, language_processability: 71, sensory_independence: 85, decision_determinism: 65, data_availability: 56,
    regulatory_risk: 19, error_severity: 41, reputational_exposure: 11, reversibility_risk: 25, dependency_chain_risk: 26 },
  { id: 344, occupation_id: 48, description: 'Audit purchase orders for Customs processes', time_allocation: 25, importance_weight: 0.82,
    cognitive_routineness: 28, language_processability: 68, sensory_independence: 44, decision_determinism: 40, data_availability: 74,
    regulatory_risk: 22, error_severity: 67, reputational_exposure: 34, reversibility_risk: 43, dependency_chain_risk: 49 },
  { id: 345, occupation_id: 48, description: 'Coordinate vendor negotiations for Customs processes', time_allocation: 20, importance_weight: 0.53,
    cognitive_routineness: 93, language_processability: 36, sensory_independence: 98, decision_determinism: 89, data_availability: 90,
    regulatory_risk: 5, error_severity: 39, reputational_exposure: 53, reversibility_risk: 28, dependency_chain_risk: 66 },
  { id: 346, occupation_id: 48, description: 'Track vendor negotiations for Customs processes', time_allocation: -21, importance_weight: 0.79,
    cognitive_routineness: 93, language_processability: 51, sensory_independence: 90, decision_determinism: 88, data_availability: 78,
    regulatory_risk: 30, error_severity: 34, reputational_exposure: 16, reversibility_risk: 12, dependency_chain_risk: 51 },

  // ═══════════════════════════════════════════
  // OCCUPATION 49: Warehouse Associate
  // ═══════════════════════════════════════════
  { id: 347, occupation_id: 49, description: 'Manage inventory levels for Warehouse processes', time_allocation: 22, importance_weight: 0.94,
    cognitive_routineness: 38, language_processability: 40, sensory_independence: 83, decision_determinism: 46, data_availability: 69,
    regulatory_risk: 30, error_severity: 65, reputational_exposure: 12, reversibility_risk: 35, dependency_chain_risk: 35 },
  { id: 348, occupation_id: 49, description: 'Optimize purchase orders for Warehouse processes', time_allocation: 19, importance_weight: 0.62,
    cognitive_routineness: 37, language_processability: 74, sensory_independence: 31, decision_determinism: 59, data_availability: 76,
    regulatory_risk: 39, error_severity: 33, reputational_exposure: 60, reversibility_risk: 15, dependency_chain_risk: 23 },
  { id: 349, occupation_id: 49, description: 'Manage inventory levels for Warehouse processes', time_allocation: 23, importance_weight: 0.95,
    cognitive_routineness: 36, language_processability: 84, sensory_independence: 97, decision_determinism: 49, data_availability: 95,
    regulatory_risk: 5, error_severity: 77, reputational_exposure: 35, reversibility_risk: 38, dependency_chain_risk: 37 },
  { id: 350, occupation_id: 49, description: 'Track supply chain metrics for Warehouse processes', time_allocation: 20, importance_weight: 0.62,
    cognitive_routineness: 80, language_processability: 37, sensory_independence: 84, decision_determinism: 65, data_availability: 94,
    regulatory_risk: 9, error_severity: 36, reputational_exposure: 49, reversibility_risk: 24, dependency_chain_risk: 39 },
  { id: 351, occupation_id: 49, description: 'Process inventory levels for Warehouse processes', time_allocation: 5, importance_weight: 0.76,
    cognitive_routineness: 72, language_processability: 41, sensory_independence: 97, decision_determinism: 70, data_availability: 59,
    regulatory_risk: 38, error_severity: 23, reputational_exposure: 22, reversibility_risk: 30, dependency_chain_risk: 23 },
  { id: 352, occupation_id: 49, description: 'Optimize supply chain metrics for Warehouse processes', time_allocation: 11, importance_weight: 0.69,
    cognitive_routineness: 88, language_processability: 60, sensory_independence: 89, decision_determinism: 74, data_availability: 57,
    regulatory_risk: 16, error_severity: 28, reputational_exposure: 52, reversibility_risk: 31, dependency_chain_risk: 29 },
  { id: 353, occupation_id: 49, description: 'Optimize supply chain metrics for Warehouse processes', time_allocation: 0, importance_weight: 0.93,
    cognitive_routineness: 66, language_processability: 70, sensory_independence: 84, decision_determinism: 69, data_availability: 83,
    regulatory_risk: 26, error_severity: 76, reputational_exposure: 37, reversibility_risk: 18, dependency_chain_risk: 22 },

  // ═══════════════════════════════════════════
  // OCCUPATION 50: Dispatch Coordinator
  // ═══════════════════════════════════════════
  { id: 354, occupation_id: 50, description: 'Audit warehouse layouts for Dispatch processes', time_allocation: 22, importance_weight: 0.86,
    cognitive_routineness: 36, language_processability: 54, sensory_independence: 85, decision_determinism: 36, data_availability: 90,
    regulatory_risk: 8, error_severity: 21, reputational_exposure: 40, reversibility_risk: 44, dependency_chain_risk: 51 },
  { id: 355, occupation_id: 50, description: 'Track warehouse layouts for Dispatch processes', time_allocation: 7, importance_weight: 0.81,
    cognitive_routineness: 86, language_processability: 34, sensory_independence: 87, decision_determinism: 85, data_availability: 53,
    regulatory_risk: 23, error_severity: 70, reputational_exposure: 19, reversibility_risk: 23, dependency_chain_risk: 67 },
  { id: 356, occupation_id: 50, description: 'Process inventory levels for Dispatch processes', time_allocation: 5, importance_weight: 0.82,
    cognitive_routineness: 40, language_processability: 43, sensory_independence: 25, decision_determinism: 41, data_availability: 76,
    regulatory_risk: 16, error_severity: 42, reputational_exposure: 16, reversibility_risk: 43, dependency_chain_risk: 59 },
  { id: 357, occupation_id: 50, description: 'Manage shipping manifests for Dispatch processes', time_allocation: 18, importance_weight: 0.93,
    cognitive_routineness: 20, language_processability: 84, sensory_independence: 88, decision_determinism: 30, data_availability: 94,
    regulatory_risk: 12, error_severity: 29, reputational_exposure: 20, reversibility_risk: 42, dependency_chain_risk: 61 },
  { id: 358, occupation_id: 50, description: 'Optimize shipping manifests for Dispatch processes', time_allocation: 23, importance_weight: 0.64,
    cognitive_routineness: 34, language_processability: 69, sensory_independence: 80, decision_determinism: 48, data_availability: 68,
    regulatory_risk: 29, error_severity: 52, reputational_exposure: 31, reversibility_risk: 19, dependency_chain_risk: 37 },
  { id: 359, occupation_id: 50, description: 'Audit shipping manifests for Dispatch processes', time_allocation: 17, importance_weight: 0.87,
    cognitive_routineness: 78, language_processability: 52, sensory_independence: 94, decision_determinism: 84, data_availability: 78,
    regulatory_risk: 20, error_severity: 80, reputational_exposure: 34, reversibility_risk: 15, dependency_chain_risk: 70 },
  { id: 360, occupation_id: 50, description: 'Coordinate vendor negotiations for Dispatch processes', time_allocation: 8, importance_weight: 0.67,
    cognitive_routineness: 42, language_processability: 35, sensory_independence: 84, decision_determinism: 26, data_availability: 83,
    regulatory_risk: 9, error_severity: 57, reputational_exposure: 56, reversibility_risk: 27, dependency_chain_risk: 35 },
];

/**
 * Task-to-AI-Tool matching rules.
 * Maps task capability tags to the best matching AI tools.
 */
export const TASK_TOOL_MATCHING = {
  // Occupation 1: CSR
  1: { toolId: 1, confidence: 0.88 },   // Email → ChatGPT Enterprise
  2: { toolId: 20, confidence: 0.72 },  // Phone → Intercom Fin
  3: { toolId: 8, confidence: 0.80 },   // Order processing → Zapier AI
  4: { toolId: 9, confidence: 0.85 },   // CRM updates → Salesforce Einstein
  5: null,                                // Escalation → Keep human
  6: { toolId: 13, confidence: 0.90 },  // Reports → Tableau
  7: { toolId: 20, confidence: 0.85 },  // Live chat → Intercom Fin

  // Occupation 5: Data Entry Clerk
  8: { toolId: 17, confidence: 0.92 },  // Paper→DB → ABBYY/Kofax
  9: { toolId: 7, confidence: 0.85 },   // Verification → UiPath
  10: { toolId: 17, confidence: 0.78 }, // Doc sorting → ABBYY
  11: { toolId: 7, confidence: 0.70 },  // Error correction → UiPath
  12: { toolId: 11, confidence: 0.75 }, // Filing → Notion AI
  13: { toolId: 13, confidence: 0.88 }, // Reports → Tableau

  // Occupation 7: Accountant
  14: { toolId: 24, confidence: 0.80 }, // Financial statements → Xero AI
  15: { toolId: 24, confidence: 0.88 }, // Bank reconciliation → Xero AI
  16: { toolId: 24, confidence: 0.85 }, // AP/AR → Xero AI
  17: { toolId: 1, confidence: 0.60 },  // Budget variance → ChatGPT
  18: { toolId: 25, confidence: 0.55 }, // Tax compliance → QuickBooks
  19: { toolId: 25, confidence: 0.70 }, // Tax filings → QuickBooks
  20: null,                              // Financial advice → Keep human
  21: null,                              // Audit controls → Keep human

  // Occupation 8: Bookkeeping Clerk
  22: { toolId: 24, confidence: 0.92 }, // Ledger entries → Xero AI
  23: { toolId: 24, confidence: 0.90 }, // Invoices → Xero
  24: { toolId: 24, confidence: 0.90 }, // Bank reconciliation → Xero
  25: { toolId: 18, confidence: 0.82 }, // Payroll → Workday
  26: { toolId: 24, confidence: 0.85 }, // Financial summaries → Xero  
  27: { toolId: 25, confidence: 0.75 }, // Petty cash → QuickBooks
  28: { toolId: 11, confidence: 0.70 }, // File/archive → Notion

  // Occupation 13: HR Specialist
  29: { toolId: 29, confidence: 0.82 }, // Resume screening → Eightfold
  30: { toolId: 21, confidence: 0.90 }, // Interview scheduling → Calendly
  31: null,                              // Interviews → Keep human
  32: { toolId: 1, confidence: 0.80 },  // Job descriptions → ChatGPT
  33: { toolId: 18, confidence: 0.78 }, // Onboarding → Workday
  34: null,                              // Conflict resolution → Keep human
  35: { toolId: 18, confidence: 0.88 }, // HRIS maintenance → Workday
  36: { toolId: 13, confidence: 0.85 }, // HR metrics → Tableau
  37: { toolId: 18, confidence: 0.75 }, // Benefits admin → Workday

  // Occupation 14: Administrative Assistant
  38: { toolId: 21, confidence: 0.92 }, // Calendar → Calendly
  39: { toolId: 2, confidence: 0.88 },  // Correspondence → Copilot M365
  40: { toolId: 11, confidence: 0.80 }, // Filing → Notion
  41: { toolId: 8, confidence: 0.82 },  // Travel → Zapier
  42: { toolId: 23, confidence: 0.85 }, // Expense reports → Power Automate
  43: { toolId: 12, confidence: 0.90 }, // Meeting notes → Otter.ai
  44: null,                              // Front desk → Keep human (physical)
  45: { toolId: 8, confidence: 0.78 },  // Office supplies → Zapier
  46: null,                              // Events → Keep human (physical coordination)

  // Occupation 25: Software Developer
  47: { toolId: 4, confidence: 0.65 },  // Coding → GitHub Copilot
  48: { toolId: 4, confidence: 0.78 },  // Testing → GitHub Copilot
  49: { toolId: 4, confidence: 0.55 },  // PR reviews → GitHub Copilot
  50: { toolId: 1, confidence: 0.80 },  // Documentation → ChatGPT
  51: null,                              // Architecture → Keep human
  52: { toolId: 12, confidence: 0.70 }, // Meetings → Otter.ai
  53: null,                              // Incident response → Keep human
  54: { toolId: 4, confidence: 0.60 },  // Refactoring → GitHub Copilot
  55: { toolId: 4, confidence: 0.72 },  // CI/CD → GitHub Copilot

  // Occupation 31: Content Writer
  56: { toolId: 5, confidence: 0.75 },  // Blog posts → Jasper
  57: { toolId: 5, confidence: 0.85 },  // Social media → Jasper
  58: { toolId: 5, confidence: 0.82 },  // Email campaigns → Jasper
  59: { toolId: 1, confidence: 0.78 },  // Research → ChatGPT
  60: { toolId: 6, confidence: 0.88 },  // Proofreading → Grammarly
  61: null,                              // Content strategy → Keep human
  62: { toolId: 5, confidence: 0.80 },  // Product copy → Jasper
  63: null,                              // Design collab → Keep human

  // Occupation 37: Paralegal
  64: { toolId: 27, confidence: 0.80 }, // Legal research → ContractPodAi
  65: { toolId: 1, confidence: 0.65 },  // Legal drafting → ChatGPT
  66: { toolId: 27, confidence: 0.85 }, // Discovery review → ContractPodAi
  67: { toolId: 11, confidence: 0.78 }, // Case files → Notion
  68: { toolId: 27, confidence: 0.60 }, // Court filings → ContractPodAi
  69: { toolId: 1, confidence: 0.75 },  // Deposition summary → ChatGPT
  70: { toolId: 21, confidence: 0.82 }, // Scheduling → Calendly
  71: { toolId: 27, confidence: 0.88 }, // Cite-check → ContractPodAi

  // Occupation 44: Logistics Analyst
  72: { toolId: 28, confidence: 0.78 }, // Route optimization → SAP Signavio
  73: { toolId: 13, confidence: 0.88 }, // Reports → Tableau
  74: { toolId: 28, confidence: 0.82 }, // Inventory → SAP Signavio
  75: null,                              // Negotiation → Keep human
  76: { toolId: 17, confidence: 0.75 }, // Customs docs → ABBYY
  77: null,                              // Warehouse coordination → Keep human (physical)
  78: { toolId: 28, confidence: 0.72 }, // Demand forecast → SAP Signavio
  79: null,                              // Shipping disputes → Keep human

  // Occupation 19: Medical Records
  80: { toolId: 18, confidence: 0.70 }, // Record maintenance → Workday
  81: null,                              // ROI requests → Keep human (HIPAA)
  82: { toolId: 17, confidence: 0.72 }, // Chart verification → ABBYY
  83: { toolId: 17, confidence: 0.88 }, // Scanning → ABBYY
  84: null,                              // HIPAA compliance → Keep human
  85: null,                              // Audit responses → Keep human
  86: { toolId: 13, confidence: 0.85 }, // Statistical reports → Tableau

  // Occupation 9: Financial Analyst
  87: { toolId: 2, confidence: 0.55 },  // Financial models → Copilot M365
  88: { toolId: 1, confidence: 0.65 },  // Earnings analysis → ChatGPT
  89: null,                              // Investment recs → Keep human
  90: { toolId: 8, confidence: 0.85 },  // Data gathering → Zapier
  91: { toolId: 13, confidence: 0.60 }, // Forecasting → Tableau
  92: { toolId: 1, confidence: 0.72 },  // Market monitoring → ChatGPT
  93: null,                              // Due diligence → Keep human
  94: { toolId: 13, confidence: 0.90 }, // Data viz → Tableau
  95: { toolId: 29, confidence: 0.86 },
  96: { toolId: 16, confidence: 0.82 },
  97: { toolId: 9, confidence: 0.77 },
  98: { toolId: 23, confidence: 0.92 },
  99: null,
  100: { toolId: 12, confidence: 0.83 },
  101: null,
  102: { toolId: 12, confidence: 0.86 },
  103: { toolId: 23, confidence: 0.91 },
  104: { toolId: 5, confidence: 0.88 },
  105: { toolId: 23, confidence: 0.63 },
  106: null,
  107: { toolId: 29, confidence: 0.74 },
  108: { toolId: 27, confidence: 0.81 },
  109: { toolId: 15, confidence: 0.94 },
  110: null,
  111: { toolId: 19, confidence: 0.79 },
  112: { toolId: 18, confidence: 0.65 },
  113: null,
  114: { toolId: 29, confidence: 0.64 },
  115: { toolId: 20, confidence: 0.70 },
  116: { toolId: 22, confidence: 0.84 },
  117: { toolId: 24, confidence: 0.82 },
  118: null,
  119: { toolId: 30, confidence: 0.93 },
  120: { toolId: 24, confidence: 0.95 },
  121: { toolId: 30, confidence: 0.86 },
  122: { toolId: 2, confidence: 0.69 },
  123: { toolId: 7, confidence: 0.66 },
  124: { toolId: 15, confidence: 0.71 },
  125: { toolId: 19, confidence: 0.84 },
  126: { toolId: 13, confidence: 0.86 },
  127: null,
  128: { toolId: 6, confidence: 0.78 },
  129: null,
  130: null,
  131: { toolId: 1, confidence: 0.71 },
  132: null,
  133: { toolId: 2, confidence: 0.86 },
  134: null,
  135: null,
  136: null,
  137: { toolId: 6, confidence: 0.89 },
  138: null,
  139: { toolId: 6, confidence: 0.66 },
  140: { toolId: 10, confidence: 0.79 },
  141: { toolId: 14, confidence: 0.93 },
  142: { toolId: 30, confidence: 0.64 },
  143: { toolId: 1, confidence: 0.83 },
  144: { toolId: 5, confidence: 0.93 },
  145: null,
  146: null,
  147: { toolId: 13, confidence: 0.84 },
  148: null,
  149: null,
  150: null,
  151: { toolId: 16, confidence: 0.86 },
  152: { toolId: 1, confidence: 0.76 },
  153: null,
  154: { toolId: 4, confidence: 0.62 },
  155: { toolId: 10, confidence: 0.93 },
  156: { toolId: 29, confidence: 0.90 },
  157: null,
  158: null,
  159: null,
  160: { toolId: 5, confidence: 0.95 },
  161: null,
  162: null,
  163: { toolId: 10, confidence: 0.65 },
  164: { toolId: 5, confidence: 0.64 },
  165: null,
  166: { toolId: 29, confidence: 0.77 },
  167: null,
  168: { toolId: 2, confidence: 0.80 },
  169: { toolId: 5, confidence: 0.64 },
  170: null,
  171: null,
  172: { toolId: 24, confidence: 0.91 },
  173: { toolId: 11, confidence: 0.80 },
  174: null,
  175: { toolId: 18, confidence: 0.89 },
  176: { toolId: 12, confidence: 0.82 },
  177: { toolId: 26, confidence: 0.81 },
  178: { toolId: 1, confidence: 0.70 },
  179: { toolId: 3, confidence: 0.93 },
  180: null,
  181: { toolId: 23, confidence: 0.80 },
  182: { toolId: 4, confidence: 0.63 },
  183: { toolId: 15, confidence: 0.68 },
  184: { toolId: 30, confidence: 0.86 },
  185: { toolId: 3, confidence: 0.79 },
  186: null,
  187: { toolId: 27, confidence: 0.90 },
  188: { toolId: 29, confidence: 0.92 },
  189: null,
  190: null,
  191: null,
  192: { toolId: 22, confidence: 0.63 },
  193: { toolId: 6, confidence: 0.61 },
  194: { toolId: 19, confidence: 0.76 },
  195: { toolId: 27, confidence: 0.87 },
  196: { toolId: 5, confidence: 0.91 },
  197: null,
  198: { toolId: 11, confidence: 0.95 },
  199: null,
  200: { toolId: 11, confidence: 0.89 },
  201: { toolId: 4, confidence: 0.64 },
  202: { toolId: 16, confidence: 0.84 },
  203: null,
  204: { toolId: 19, confidence: 0.61 },
  205: { toolId: 24, confidence: 0.85 },
  206: null,
  207: { toolId: 20, confidence: 0.69 },
  208: { toolId: 16, confidence: 0.85 },
  209: null,
  210: null,
  211: null,
  212: { toolId: 27, confidence: 0.89 },
  213: { toolId: 28, confidence: 0.71 },
  214: { toolId: 27, confidence: 0.80 },
  215: null,
  216: { toolId: 9, confidence: 0.93 },
  217: null,
  218: { toolId: 16, confidence: 0.69 },
  219: null,
  220: { toolId: 4, confidence: 0.81 },
  221: { toolId: 9, confidence: 0.90 },
  222: null,
  223: { toolId: 29, confidence: 0.86 },
  224: null,
  225: { toolId: 5, confidence: 0.66 },
  226: { toolId: 2, confidence: 0.81 },
  227: null,
  228: { toolId: 27, confidence: 0.85 },
  229: null,
  230: null,
  231: { toolId: 15, confidence: 0.94 },
  232: { toolId: 11, confidence: 0.82 },
  233: { toolId: 7, confidence: 0.90 },
  234: { toolId: 19, confidence: 0.94 },
  235: { toolId: 13, confidence: 0.77 },
  236: { toolId: 30, confidence: 0.90 },
  237: { toolId: 1, confidence: 0.70 },
  238: { toolId: 12, confidence: 0.72 },
  239: null,
  240: null,
  241: { toolId: 4, confidence: 0.91 },
  242: { toolId: 27, confidence: 0.62 },
  243: null,
  244: null,
  245: { toolId: 14, confidence: 0.76 },
  246: null,
  247: { toolId: 24, confidence: 0.72 },
  248: { toolId: 17, confidence: 0.64 },
  249: null,
  250: null,
  251: { toolId: 24, confidence: 0.86 },
  252: { toolId: 6, confidence: 0.93 },
  253: null,
  254: null,
  255: { toolId: 13, confidence: 0.85 },
  256: null,
  257: { toolId: 1, confidence: 0.82 },
  258: { toolId: 8, confidence: 0.83 },
  259: { toolId: 16, confidence: 0.72 },
  260: null,
  261: { toolId: 17, confidence: 0.76 },
  262: { toolId: 8, confidence: 0.72 },
  263: null,
  264: { toolId: 7, confidence: 0.68 },
  265: null,
  266: null,
  267: null,
  268: { toolId: 6, confidence: 0.70 },
  269: { toolId: 17, confidence: 0.76 },
  270: { toolId: 6, confidence: 0.69 },
  271: { toolId: 23, confidence: 0.92 },
  272: { toolId: 22, confidence: 0.91 },
  273: { toolId: 18, confidence: 0.61 },
  274: null,
  275: { toolId: 3, confidence: 0.87 },
  276: { toolId: 20, confidence: 0.90 },
  277: { toolId: 12, confidence: 0.65 },
  278: null,
  279: null,
  280: { toolId: 16, confidence: 0.93 },
  281: { toolId: 2, confidence: 0.88 },
  282: null,
  283: null,
  284: { toolId: 28, confidence: 0.66 },
  285: { toolId: 9, confidence: 0.80 },
  286: { toolId: 4, confidence: 0.83 },
  287: { toolId: 24, confidence: 0.79 },
  288: { toolId: 5, confidence: 0.83 },
  289: { toolId: 13, confidence: 0.67 },
  290: { toolId: 30, confidence: 0.62 },
  291: { toolId: 21, confidence: 0.74 },
  292: { toolId: 11, confidence: 0.89 },
  293: null,
  294: null,
  295: { toolId: 24, confidence: 0.71 },
  296: { toolId: 13, confidence: 0.63 },
  297: { toolId: 11, confidence: 0.83 },
  298: { toolId: 4, confidence: 0.73 },
  299: null,
  300: { toolId: 26, confidence: 0.64 },
  301: { toolId: 9, confidence: 0.69 },
  302: { toolId: 27, confidence: 0.89 },
  303: { toolId: 21, confidence: 0.82 },
  304: { toolId: 7, confidence: 0.78 },
  305: { toolId: 27, confidence: 0.90 },
  306: { toolId: 22, confidence: 0.87 },
  307: { toolId: 29, confidence: 0.84 },
  308: null,
  309: { toolId: 26, confidence: 0.73 },
  310: { toolId: 7, confidence: 0.61 },
  311: null,
  312: null,
  313: { toolId: 17, confidence: 0.93 },
  314: null,
  315: { toolId: 25, confidence: 0.95 },
  316: { toolId: 23, confidence: 0.77 },
  317: null,
  318: null,
  319: { toolId: 1, confidence: 0.94 },
  320: { toolId: 25, confidence: 0.95 },
  321: { toolId: 21, confidence: 0.68 },
  322: { toolId: 4, confidence: 0.68 },
  323: null,
  324: { toolId: 16, confidence: 0.78 },
  325: null,
  326: null,
  327: { toolId: 30, confidence: 0.69 },
  328: null,
  329: { toolId: 16, confidence: 0.74 },
  330: { toolId: 17, confidence: 0.84 },
  331: { toolId: 3, confidence: 0.83 },
  332: { toolId: 7, confidence: 0.75 },
  333: null,
  334: { toolId: 17, confidence: 0.91 },
  335: { toolId: 24, confidence: 0.91 },
  336: { toolId: 12, confidence: 0.66 },
  337: null,
  338: { toolId: 26, confidence: 0.81 },
  339: null,
  340: { toolId: 23, confidence: 0.78 },
  341: { toolId: 12, confidence: 0.90 },
  342: { toolId: 17, confidence: 0.70 },
  343: { toolId: 16, confidence: 0.84 },
  344: { toolId: 23, confidence: 0.85 },
  345: null,
  346: null,
  347: { toolId: 6, confidence: 0.82 },
  348: { toolId: 16, confidence: 0.66 },
  349: { toolId: 5, confidence: 0.70 },
  350: { toolId: 22, confidence: 0.73 },
  351: { toolId: 28, confidence: 0.89 },
  352: { toolId: 6, confidence: 0.62 },
  353: null,
  354: { toolId: 23, confidence: 0.70 },
  355: { toolId: 27, confidence: 0.90 },
  356: null,
  357: { toolId: 3, confidence: 0.95 },
  358: { toolId: 6, confidence: 0.91 },
  359: { toolId: 25, confidence: 0.87 },
  360: null,
};
