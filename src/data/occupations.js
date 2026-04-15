/**
 * Seed data: 50 occupations across 8 industry verticals.
 * Derived from O*NET occupational taxonomy with BLS median wage data.
 */
export const OCCUPATIONS = [
  // ── BPO / Customer Service ──
  { id: 1, onet_code: '43-4051.00', title: 'Customer Service Representative', category: 'BPO / Customer Service', median_wage_usd: 37780, description: 'Interact with customers to handle complaints, process orders, and provide information about products and services.' },
  { id: 2, onet_code: '43-3011.00', title: 'Bill and Account Collector', category: 'BPO / Customer Service', median_wage_usd: 38100, description: 'Locate and notify customers of delinquent accounts by mail, telephone, or personal visit to solicit payment.' },
  { id: 3, onet_code: '43-4171.00', title: 'Receptionist / Front Desk', category: 'BPO / Customer Service', median_wage_usd: 33800, description: 'Answer inquiries and provide information to the general public or customers. Route visitors and calls.' },
  { id: 4, onet_code: '41-3091.00', title: 'Sales Representative (Inside)', category: 'BPO / Customer Service', median_wage_usd: 60340, description: 'Sell goods and services via phone, email, and online channels without face-to-face customer interaction.' },
  { id: 5, onet_code: '43-9011.00', title: 'Data Entry Clerk', category: 'BPO / Customer Service', median_wage_usd: 35600, description: 'Operate data entry devices to compile, verify, and input data into databases.' },
  { id: 6, onet_code: '43-2011.00', title: 'Switchboard Operator', category: 'BPO / Customer Service', median_wage_usd: 32200, description: 'Operate telephone switchboard to route incoming calls and provide information to callers.' },

  // ── Finance & Accounting ──
  { id: 7, onet_code: '13-2011.00', title: 'Accountant', category: 'Finance & Accounting', median_wage_usd: 79880, description: 'Examine, analyze, and interpret accounting records to prepare financial statements and ensure compliance.' },
  { id: 8, onet_code: '43-3031.00', title: 'Bookkeeping Clerk', category: 'Finance & Accounting', median_wage_usd: 45860, description: 'Compute, classify, and record numerical data to keep financial records complete.' },
  { id: 9, onet_code: '13-2051.00', title: 'Financial Analyst', category: 'Finance & Accounting', median_wage_usd: 96220, description: 'Conduct quantitative analyses of information involving investment programs or financial data of companies.' },
  { id: 10, onet_code: '13-2082.00', title: 'Tax Preparer', category: 'Finance & Accounting', median_wage_usd: 46290, description: 'Prepare tax returns for individuals or small businesses, ensuring compliance with tax regulations.' },
  { id: 11, onet_code: '43-3051.00', title: 'Payroll Clerk', category: 'Finance & Accounting', median_wage_usd: 49600, description: 'Compile and record employee time and payroll data, compute wages, and process payroll.' },
  { id: 12, onet_code: '13-2041.00', title: 'Credit Analyst', category: 'Finance & Accounting', median_wage_usd: 82400, description: 'Analyze credit data and financial statements to determine the degree of risk in lending or extending credit.' },

  // ── Human Resources & Administration ──
  { id: 13, onet_code: '13-1071.00', title: 'HR Specialist', category: 'Human Resources & Administration', median_wage_usd: 67650, description: 'Recruit, screen, interview, and hire employees. Handle employee relations, compensation, and training.' },
  { id: 14, onet_code: '43-6014.00', title: 'Administrative Assistant', category: 'Human Resources & Administration', median_wage_usd: 44080, description: 'Provide administrative support including scheduling, correspondence, and document preparation.' },
  { id: 15, onet_code: '13-1151.00', title: 'Training Coordinator', category: 'Human Resources & Administration', median_wage_usd: 64340, description: 'Coordinate and develop training programs for employees. Evaluate training effectiveness.' },
  { id: 16, onet_code: '43-1011.00', title: 'Office Manager', category: 'Human Resources & Administration', median_wage_usd: 60580, description: 'Plan, direct, and coordinate office administrative activities to ensure organizational effectiveness.' },
  { id: 17, onet_code: '13-1161.00', title: 'Compensation Analyst', category: 'Human Resources & Administration', median_wage_usd: 72530, description: 'Analyze salary data, evaluate job positions, and develop compensation structures.' },
  { id: 18, onet_code: '11-3121.00', title: 'HR Manager', category: 'Human Resources & Administration', median_wage_usd: 136350, description: 'Plan, direct, and coordinate HR activities including recruitment, compensation, benefits, and compliance.' },

  // ── Healthcare Administration ──
  { id: 19, onet_code: '29-2071.00', title: 'Medical Records Specialist', category: 'Healthcare Administration', median_wage_usd: 47180, description: 'Compile, process, and maintain medical records in manner consistent with regulatory requirements.' },
  { id: 20, onet_code: '43-6013.00', title: 'Medical Secretary', category: 'Healthcare Administration', median_wage_usd: 39740, description: 'Perform secretarial duties using knowledge of medical terminology and procedures.' },
  { id: 21, onet_code: '29-2072.00', title: 'Medical Coding Specialist', category: 'Healthcare Administration', median_wage_usd: 48780, description: 'Assign clinical codes to patient records for billing, insurance claims, and data analysis.' },
  { id: 22, onet_code: '11-9111.00', title: 'Healthcare Administrator', category: 'Healthcare Administration', median_wage_usd: 110680, description: 'Plan, direct, and coordinate medical and health services in hospitals, clinics, or managed care organizations.' },
  { id: 23, onet_code: '43-4199.00', title: 'Insurance Claims Processor', category: 'Healthcare Administration', median_wage_usd: 44320, description: 'Review insurance claims for completeness, verify coverage, and process payments or denials.' },
  { id: 24, onet_code: '31-9092.00', title: 'Medical Transcriptionist', category: 'Healthcare Administration', median_wage_usd: 36100, description: 'Transcribe medical reports recorded by physicians and other healthcare practitioners.' },

  // ── IT & Software Development ──
  { id: 25, onet_code: '15-1252.00', title: 'Software Developer', category: 'IT & Software', median_wage_usd: 132270, description: 'Develop, create, and modify software applications or specialized programs.' },
  { id: 26, onet_code: '15-1232.00', title: 'IT Support Specialist', category: 'IT & Software', median_wage_usd: 59660, description: 'Provide technical assistance and support for computer systems, hardware, and software.' },
  { id: 27, onet_code: '15-1244.00', title: 'Network Administrator', category: 'IT & Software', median_wage_usd: 95360, description: 'Install, configure, and maintain local area networks, wide area networks, and internet systems.' },
  { id: 28, onet_code: '15-1253.00', title: 'QA / Software Tester', category: 'IT & Software', median_wage_usd: 99620, description: 'Execute test plans, analyze results, and report defects to ensure software quality.' },
  { id: 29, onet_code: '15-1299.08', title: 'DevOps Engineer', category: 'IT & Software', median_wage_usd: 125420, description: 'Build and maintain CI/CD pipelines, automate infrastructure provisioning, and manage production systems.' },
  { id: 30, onet_code: '15-1211.00', title: 'Database Administrator', category: 'IT & Software', median_wage_usd: 101000, description: 'Administer, test, and implement databases. Plan, coordinate, and implement security measures.' },

  // ── Marketing & Content ──
  { id: 31, onet_code: '27-3031.00', title: 'Content Writer / Copywriter', category: 'Marketing & Content', median_wage_usd: 73690, description: 'Write advertising copy, blog posts, social media content, and marketing materials.' },
  { id: 32, onet_code: '13-1161.01', title: 'Marketing Analyst', category: 'Marketing & Content', median_wage_usd: 74680, description: 'Research market conditions to determine potential sales and evaluate marketing campaigns.' },
  { id: 33, onet_code: '11-2021.00', title: 'Marketing Manager', category: 'Marketing & Content', median_wage_usd: 157620, description: 'Plan, direct, and coordinate marketing policies and programs. Identify demand for products and services.' },
  { id: 34, onet_code: '27-1024.00', title: 'Graphic Designer', category: 'Marketing & Content', median_wage_usd: 57990, description: 'Design visual content for websites, advertisements, brochures, and social media.' },
  { id: 35, onet_code: '15-1255.00', title: 'SEO / Digital Marketing Specialist', category: 'Marketing & Content', median_wage_usd: 68350, description: 'Develop and implement search engine optimization strategies and digital marketing campaigns.' },
  { id: 36, onet_code: '27-3043.00', title: 'Social Media Manager', category: 'Marketing & Content', median_wage_usd: 62400, description: 'Manage social media accounts, create content, engage audiences, and track analytics.' },

  // ── Legal & Compliance ──
  { id: 37, onet_code: '23-2011.00', title: 'Paralegal / Legal Assistant', category: 'Legal & Compliance', median_wage_usd: 59200, description: 'Assist lawyers by investigating facts, preparing legal documents, and researching legal precedents.' },
  { id: 38, onet_code: '13-1041.00', title: 'Compliance Officer', category: 'Legal & Compliance', median_wage_usd: 75620, description: 'Examine, evaluate, and investigate eligibility for conformity with laws and regulations.' },
  { id: 39, onet_code: '23-2093.00', title: 'Legal Document Reviewer', category: 'Legal & Compliance', median_wage_usd: 55800, description: 'Review and analyze legal documents, contracts, and discovery materials for relevance and privilege.' },
  { id: 40, onet_code: '23-1011.00', title: 'Lawyer (Corporate)', category: 'Legal & Compliance', median_wage_usd: 145760, description: 'Advise and represent clients in legal proceedings, draft contracts, and ensure regulatory compliance.' },
  { id: 41, onet_code: '13-1041.06', title: 'Risk Analyst', category: 'Legal & Compliance', median_wage_usd: 84840, description: 'Identify and analyze areas of potential risk to the assets, earning capacity, or success of organizations.' },
  { id: 42, onet_code: '43-4199.01', title: 'Contract Administrator', category: 'Legal & Compliance', median_wage_usd: 58200, description: 'Prepare, examine, and manage contracts and related documentation.' },

  // ── Logistics & Supply Chain ──
  { id: 43, onet_code: '43-5071.00', title: 'Shipping/Receiving Clerk', category: 'Logistics & Supply Chain', median_wage_usd: 37120, description: 'Verify and maintain records of incoming and outgoing shipments. Prepare items for shipment.' },
  { id: 44, onet_code: '13-1081.00', title: 'Logistics Analyst', category: 'Logistics & Supply Chain', median_wage_usd: 79290, description: 'Analyze and coordinate the logistical functions of a firm, including supply chain optimization.' },
  { id: 45, onet_code: '43-5061.00', title: 'Procurement Clerk', category: 'Logistics & Supply Chain', median_wage_usd: 47040, description: 'Compile requests for materials, prepare purchase orders, and track order status.' },
  { id: 46, onet_code: '11-3071.00', title: 'Supply Chain Manager', category: 'Logistics & Supply Chain', median_wage_usd: 98560, description: 'Direct and coordinate production, purchasing, warehousing, distribution, and financial planning.' },
  { id: 47, onet_code: '43-5011.00', title: 'Inventory Control Specialist', category: 'Logistics & Supply Chain', median_wage_usd: 39280, description: 'Maintain records of items in inventory, monitor stock levels, and coordinate reorders.' },
  { id: 48, onet_code: '13-1199.01', title: 'Customs Broker', category: 'Logistics & Supply Chain', median_wage_usd: 56800, description: 'Prepare customs documentation, classify goods, and ensure compliance with import/export regulations.' },
  { id: 49, onet_code: '53-7062.00', title: 'Warehouse Associate', category: 'Logistics & Supply Chain', median_wage_usd: 36740, description: 'Receive, store, and distribute materials within a warehouse facility.' },
  { id: 50, onet_code: '43-3061.00', title: 'Dispatch Coordinator', category: 'Logistics & Supply Chain', median_wage_usd: 44920, description: 'Schedule and dispatch workers, vehicles, and equipment to appropriate locations.' },
];
