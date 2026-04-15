import fs from 'fs';
import path from 'path';

// Get current directory using import.meta.url
const __dirname = path.dirname(new URL(import.meta.url).pathname).replace(/^\/([A-Z]:)/, '$1');
const dataDir = path.join(__dirname, '../src/data');

const occupationsStr = fs.readFileSync(path.join(dataDir, 'occupations.js'), 'utf-8');
const occRegex = /\{ id: (\d+).*?title: '([^']+)', category: '([^']+)'/g;
let match;
const occupations = [];
while ((match = occRegex.exec(occupationsStr)) !== null) {
  occupations.push({
    id: parseInt(match[1]),
    title: match[2],
    category: match[3]
  });
}

const existingTasksFile = fs.readFileSync(path.join(dataDir, 'tasks.js'), 'utf-8');
const existingOccIds = new Set();
const existingTaskIds = new Set();
const taskRegex = /id: (\d+), occupation_id: (\d+)/g;
while ((match = taskRegex.exec(existingTasksFile)) !== null) {
  existingTaskIds.add(parseInt(match[1]));
  existingOccIds.add(parseInt(match[2]));
}

const missingOccs = occupations.filter(o => !existingOccIds.has(o.id));
console.log(`Found ${missingOccs.length} occupations needing tasks.`);

let nextTaskId = Math.max(...Array.from(existingTaskIds)) + 1;

let newTasksCode = '';
let newToolMatchesCode = '';

const categoryVerbs = {
  'BPO / Customer Service': ['Assist with', 'Coordinate', 'Manage', 'Process', 'Resolve', 'Review'],
  'Finance & Accounting': ['Calculate', 'Reconcile', 'Audit', 'Forecast', 'Analyze', 'Process'],
  'Human Resources & Administration': ['Administer', 'Coordinate', 'Facilitate', 'Review', 'Schedule', 'Manage'],
  'Healthcare Administration': ['Process', 'Verify', 'Record', 'Coordinate', 'Audit', 'Update'],
  'IT & Software': ['Configure', 'Deploy', 'Monitor', 'Troubleshoot', 'Optimize', 'Develop'],
  'Marketing & Content': ['Create', 'Design', 'Analyze', 'Optimize', 'Schedule', 'Monitor'],
  'Legal & Compliance': ['Review', 'Draft', 'Research', 'Audit', 'Verify', 'Manage'],
  'Logistics & Supply Chain': ['Track', 'Coordinate', 'Process', 'Audit', 'Manage', 'Optimize']
};

const categoryNouns = {
  'BPO / Customer Service': ['customer inquiries', 'client accounts', 'service requests', 'escalations', 'support tickets', 'daily reports'],
  'Finance & Accounting': ['financial models', 'expense reports', 'tax filings', 'balance sheets', 'variance analyses', 'invoices'],
  'Human Resources & Administration': ['employee records', 'performance reviews', 'candidate pipelines', 'benefits packages', 'training schedules', 'compliance reports'],
  'Healthcare Administration': ['patient charts', 'insurance claims', 'billing records', 'compliance audits', 'appointment schedules', 'medical histories'],
  'IT & Software': ['system infrastructure', 'software deployments', 'network configurations', 'security patches', 'bug reports', 'user access controls'],
  'Marketing & Content': ['marketing collateral', 'advertising campaigns', 'social media metrics', 'SEO strategies', 'market research data', 'branding assets'],
  'Legal & Compliance': ['discovery documents', 'vendor contracts', 'compliance frameworks', 'regulatory filings', 'legal briefs', 'policy updates'],
  'Logistics & Supply Chain': ['inventory levels', 'shipping manifests', 'vendor negotiations', 'supply chain metrics', 'purchase orders', 'warehouse layouts']
};

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

missingOccs.forEach(occ => {
  newTasksCode += `\n  // ═══════════════════════════════════════════\n`;
  newTasksCode += `  // OCCUPATION ${occ.id}: ${occ.title}\n`;
  newTasksCode += `  // ═══════════════════════════════════════════\n`;

  const verbs = categoryVerbs[occ.category] || categoryVerbs['BPO / Customer Service'];
  const nouns = categoryNouns[occ.category] || categoryNouns['BPO / Customer Service'];

  let timeAllocLeft = 100;
  for (let i = 0; i < 7; i++) {
    const verb = verbs[randomInt(0, verbs.length - 1)];
    const noun = nouns[randomInt(0, nouns.length - 1)];
    
    // Last task gets remaining time
    const timeAlloc = i === 6 ? timeAllocLeft : randomInt(5, 25);
    timeAllocLeft -= timeAlloc;
    
    const isPhysical = randomInt(0, 10) > 8; // 10% chance of being highly physical
    const isCognitive = randomInt(0, 10) > 5;
    
    const task = {
      id: nextTaskId++,
      occupation_id: occ.id,
      description: `${verb} ${noun} for ${occ.title.split(' ')[0]} processes`,
      time_allocation: timeAlloc,
      importance_weight: (randomInt(50, 95) / 100).toFixed(2),
      
      cognitive_routineness: isCognitive ? randomInt(60, 95) : randomInt(20, 50),
      language_processability: randomInt(30, 90),
      sensory_independence: isPhysical ? randomInt(20, 50) : randomInt(80, 98),
      decision_determinism: isCognitive ? randomInt(60, 95) : randomInt(20, 60),
      data_availability: randomInt(50, 95),
      
      regulatory_risk: occ.category.includes('Legal') || occ.category.includes('Health') ? randomInt(50, 90) : randomInt(5, 40),
      error_severity: randomInt(20, 80),
      reputational_exposure: randomInt(10, 60),
      reversibility_risk: randomInt(10, 50),
      dependency_chain_risk: randomInt(20, 70),
    };

    newTasksCode += `  { id: ${task.id}, occupation_id: ${task.occupation_id}, description: '${task.description}', time_allocation: ${task.time_allocation}, importance_weight: ${task.importance_weight},
    cognitive_routineness: ${task.cognitive_routineness}, language_processability: ${task.language_processability}, sensory_independence: ${task.sensory_independence}, decision_determinism: ${task.decision_determinism}, data_availability: ${task.data_availability},
    regulatory_risk: ${task.regulatory_risk}, error_severity: ${task.error_severity}, reputational_exposure: ${task.reputational_exposure}, reversibility_risk: ${task.reversibility_risk}, dependency_chain_risk: ${task.dependency_chain_risk} },\n`;
    
    // Add realistic dummy tools for some tasks
    if (randomInt(0, 10) > 3) {
      newToolMatchesCode += `  ${task.id}: { toolId: ${randomInt(1, 30)}, confidence: ${(randomInt(60, 95) / 100).toFixed(2)} },\n`;
    } else {
      newToolMatchesCode += `  ${task.id}: null,\n`;
    }
  }
});

let updatedFile = existingTasksFile.replace('];\n\n/**', newTasksCode + '];\n\n/**');
updatedFile = updatedFile.replace('};\n', newToolMatchesCode + '};\n');

fs.writeFileSync(path.join(dataDir, 'tasks.js'), updatedFile);
console.log('Successfully injected new tasks!');
