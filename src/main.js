/**
 * UTS — Main Application Entry Point
 * Initializes database, sets up routing, and renders views.
 */

import { initDB, searchOccupations, getTasksForOccupation, getBestToolForTask, getAllOccupations } from './data/db.js';
import { scoreOccupation, DEFAULT_WEIGHTS } from './engine/readiness-index.js';
import { CURRENCY_RATES } from './engine/economic-feasibility.js';
import { OR_QUESTIONS } from './engine/organizational-readiness.js';
import { formatCurrency, formatCurrencyFull, formatPercent, formatScore, getScoreColor, getTierLabel, getTierEmoji, getCurrencySymbol } from './utils/formatters.js';
import { registerRoute, navigate, getRouteState, initRouter } from './utils/router.js';

// ── Global App State ──
const appState = {
  selectedOccupation: null,
  salary: 50000,
  currency: 'USD',
  companySize: 'mid',
  orAnswers: {},
  weights: { ...DEFAULT_WEIGHTS },
  results: null,
};

// ── Initialize ──
async function boot() {
  try {
    await initDB();

    // Register routes
    registerRoute('#landing', renderLanding);
    registerRoute('#configure', renderConfigure);
    registerRoute('#dashboard', renderDashboard);

    // Navbar home link
    document.getElementById('nav-home').addEventListener('click', () => navigate('#landing'));

    // Hide loading
    const overlay = document.getElementById('loading-overlay');
    overlay.classList.add('hidden');
    setTimeout(() => overlay.remove(), 500);

    // Start router
    initRouter('app');
  } catch (err) {
    console.error('Boot failed:', err);
    document.getElementById('loading-overlay').innerHTML = `
      <div style="color: var(--color-error); text-align: center; padding: 2rem;">
        <h2>Failed to initialize</h2>
        <p style="color: var(--color-text-secondary); margin-top: 1rem;">${err.message}</p>
        <button onclick="location.reload()" class="btn btn-primary" style="margin-top: 1.5rem;">Retry</button>
      </div>
    `;
  }
}

// ═══════════════════════════════════════════
// VIEW: Landing
// ═══════════════════════════════════════════
function renderLanding(container) {
  document.getElementById('navbar-actions').innerHTML = '';

  const occupations = getAllOccupations();
  // Pick 8 diverse quick-start cards
  const quickStarts = [1, 7, 13, 25, 31, 37, 44, 5].map(id => occupations.find(o => o.id === id)).filter(Boolean);

  container.innerHTML = `
    <div class="landing">
      <div class="landing-hero animate-fade-in-up">
        <div class="landing-badge">
          <span>⚡</span> Powered by Under The Surface UTS Methodology
        </div>
        <h1 class="landing-title">Under The Surface</h1>
        <p class="landing-subtitle">
          See what AI really means for your workforce. Analyze any job function across 
          4 scoring pillars to find where automation is feasible, justified, and ready.
        </p>
        
        <div class="landing-search autocomplete-wrapper">
          <input 
            type="text" 
            class="input input-lg input-search" 
            id="job-search" 
            placeholder="Search any job title to analyze..."
            autocomplete="off"
          />
          <div class="autocomplete-results" id="search-results" style="display: none;"></div>
        </div>
        
        <div class="landing-stats">
          <span>50 occupations</span>
          <span class="landing-stats-divider"></span>
          <span>750+ scored tasks</span>
          <span class="landing-stats-divider"></span>
          <span>4-pillar scoring model</span>
          <span class="landing-stats-divider"></span>
          <span>30 AI tools cataloged</span>
        </div>
      </div>
      
      <div class="quickstart-section animate-fade-in-up stagger-2">
        <div class="quickstart-title">Popular Roles to Analyze</div>
        <div class="quickstart-grid" id="quickstart-grid">
          ${quickStarts.map(occ => `
            <div class="quickstart-card" data-occ-id="${occ.id}">
              <div class="quickstart-card-title">${occ.title}</div>
              <div class="quickstart-card-category">${occ.category}</div>
              <div class="quickstart-card-wage">${formatCurrencyFull(occ.median_wage_usd)} median</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;

  // Search autocomplete
  const searchInput = document.getElementById('job-search');
  const resultsEl = document.getElementById('search-results');
  let debounceTimer;

  searchInput.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      const query = searchInput.value.trim();
      if (query.length < 2) {
        resultsEl.style.display = 'none';
        return;
      }
      const results = searchOccupations(query);
      if (results.length === 0) {
        resultsEl.innerHTML = '<div style="padding: 1rem; color: var(--color-text-muted); text-align: center;">No matching occupations found</div>';
        resultsEl.style.display = 'block';
        return;
      }
      resultsEl.innerHTML = results.map(r => `
        <div class="autocomplete-item" data-occ-id="${r.id}">
          <div class="autocomplete-item-title">${r.title}</div>
          <div class="autocomplete-item-meta">
            <span class="autocomplete-item-badge">${r.category}</span>
            <span>${formatCurrencyFull(r.median_wage_usd)} median</span>
          </div>
        </div>
      `).join('');
      resultsEl.style.display = 'block';
    }, 200);
  });

  // Handle autocomplete selection
  resultsEl.addEventListener('click', (e) => {
    const item = e.target.closest('.autocomplete-item');
    if (item) selectOccupation(parseInt(item.dataset.occId));
  });

  // Handle quickstart cards
  document.getElementById('quickstart-grid').addEventListener('click', (e) => {
    const card = e.target.closest('.quickstart-card');
    if (card) selectOccupation(parseInt(card.dataset.occId));
  });

  // Close dropdown on click outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.autocomplete-wrapper')) {
      resultsEl.style.display = 'none';
    }
  });

  searchInput.focus();
}

function selectOccupation(occId) {
  const occupations = getAllOccupations();
  const occ = occupations.find(o => o.id === occId);
  if (!occ) return;
  appState.selectedOccupation = occ;
  appState.salary = occ.median_wage_usd || 50000;
  navigate('#configure');
}

// ═══════════════════════════════════════════
// VIEW: Configure
// ═══════════════════════════════════════════
function renderConfigure(container) {
  const occ = appState.selectedOccupation;
  if (!occ) { navigate('#landing'); return; }

  // Navbar actions
  document.getElementById('navbar-actions').innerHTML = `
    <button class="btn btn-ghost" id="nav-back-landing">← Back</button>
  `;
  document.getElementById('nav-back-landing').addEventListener('click', () => navigate('#landing'));

  const currencyOptions = Object.keys(CURRENCY_RATES).map(c =>
    `<option value="${c}" ${c === appState.currency ? 'selected' : ''}>${c} (${getCurrencySymbol(c).trim()})</option>`
  ).join('');

  container.innerHTML = `
    <div class="configure">
      <div class="configure-header animate-fade-in-up">
        <h1>Configure Analysis</h1>
        <p>Set compensation details and assess your organization's AI readiness.</p>
      </div>
      
      <div class="configure-selected animate-fade-in-up stagger-1">
        <div>
          <div class="configure-selected-title">${occ.title}</div>
          <div class="configure-selected-meta">${occ.category} · ${occ.onet_code}</div>
        </div>
      </div>
      
      <div class="configure-grid">
        <!-- Left: Compensation & Context -->
        <div class="glass-card-static animate-fade-in-up stagger-2">
          <div class="configure-section">
            <h2><span class="icon">💰</span> Compensation & Context</h2>
            
            <div class="form-group">
              <label class="form-label">Annual Salary</label>
              <div class="form-row">
                <input type="number" class="input" id="salary-input" value="${Math.round(appState.salary)}" min="0" step="1000" />
                <select class="select" id="currency-select">${currencyOptions}</select>
              </div>
              <div class="form-help">Total annual compensation for this role in your organization</div>
            </div>
            
            <div class="form-group">
              <label class="form-label">Company Size</label>
              <div class="segmented-control" id="company-size-control">
                <button class="segmented-option ${appState.companySize === 'small' ? 'active' : ''}" data-size="small">Small (&lt;50)</button>
                <button class="segmented-option ${appState.companySize === 'mid' ? 'active' : ''}" data-size="mid">Mid (50–500)</button>
                <button class="segmented-option ${appState.companySize === 'enterprise' ? 'active' : ''}" data-size="enterprise">Enterprise (500+)</button>
              </div>
              <div class="form-help">Affects integration cost estimates</div>
            </div>
          </div>
        </div>
        
        <!-- Right: Organizational Readiness -->
        <div class="glass-card-static animate-fade-in-up stagger-3">
          <div class="configure-section">
            <h2><span class="icon">🏢</span> Organizational Readiness</h2>
            <p style="color: var(--color-text-tertiary); font-size: var(--text-sm); margin-bottom: var(--space-5);">
              Rate your organization on each factor. These scores feed into Pillar 3 of the assessment.
            </p>
            
            <div id="or-sliders">
              ${OR_QUESTIONS.map(q => `
                <div class="slider-group" style="margin-bottom: var(--space-5);">
                  <div class="slider-header">
                    <label class="slider-label" title="${q.tooltip}">${q.label}</label>
                    <span class="slider-value" id="or-val-${q.key}">${appState.orAnswers[q.key] ?? 50}</span>
                  </div>
                  <input type="range" min="0" max="100" value="${appState.orAnswers[q.key] ?? 50}" 
                         data-key="${q.key}" class="or-slider" />
                  <div class="slider-anchors">
                    <span>${q.lowAnchor}</span>
                    <span>${q.highAnchor}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
      
      <div class="configure-actions animate-fade-in-up stagger-4">
        <button class="btn btn-ghost" id="back-btn">← Back to Search</button>
        <button class="btn btn-primary btn-lg" id="analyze-btn">
          ⚡ Generate UTS Report
        </button>
      </div>
    </div>
  `;

  // Event handlers
  document.getElementById('salary-input').addEventListener('input', (e) => {
    appState.salary = parseFloat(e.target.value) || 0;
  });

  document.getElementById('currency-select').addEventListener('change', (e) => {
    appState.currency = e.target.value;
  });

  document.getElementById('company-size-control').addEventListener('click', (e) => {
    const btn = e.target.closest('.segmented-option');
    if (btn) {
      document.querySelectorAll('#company-size-control .segmented-option').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      appState.companySize = btn.dataset.size;
    }
  });

  document.querySelectorAll('.or-slider').forEach(slider => {
    slider.addEventListener('input', (e) => {
      const key = e.target.dataset.key;
      const value = parseInt(e.target.value);
      appState.orAnswers[key] = value;
      document.getElementById(`or-val-${key}`).textContent = value;
    });
  });

  document.getElementById('back-btn').addEventListener('click', () => navigate('#landing'));

  document.getElementById('analyze-btn').addEventListener('click', () => {
    runAnalysis();
  });
}

// ═══════════════════════════════════════════
// ANALYSIS ENGINE
// ═══════════════════════════════════════════
function runAnalysis() {
  const occ = appState.selectedOccupation;
  if (!occ) return;

  const tasks = getTasksForOccupation(occ.id);
  if (tasks.length === 0) {
    alert('No tasks found for this occupation in the current database.');
    return;
  }

  // Build tool matches map
  const toolMatches = {};
  for (const task of tasks) {
    toolMatches[task.id] = getBestToolForTask(task.id);
  }

  const currencyRate = CURRENCY_RATES[appState.currency] || 1.0;
  const results = scoreOccupation(
    tasks,
    appState.salary,
    currencyRate,
    appState.companySize,
    appState.orAnswers,
    toolMatches,
    appState.weights,
  );

  appState.results = results;
  navigate('#dashboard');
}

// ═══════════════════════════════════════════
// VIEW: Dashboard
// ═══════════════════════════════════════════
function renderDashboard(container) {
  const occ = appState.selectedOccupation;
  const r = appState.results;
  if (!occ || !r) { navigate('#landing'); return; }

  const currencyCode = appState.currency;

  // Navbar
  document.getElementById('navbar-actions').innerHTML = `
    <button class="btn btn-ghost" id="nav-adjust-weights">⚖️ Adjust Weights</button>
    <button class="btn btn-ghost" id="nav-reconfigure">⚙️ Reconfigure</button>
    <button class="btn btn-secondary" id="nav-new-analysis">+ New Analysis</button>
  `;

  const avgPillars = r.averagePillars;
  const riColor = getScoreColor(r.averageRI);

  container.innerHTML = `
    <div class="dashboard">
      <div class="dashboard-header animate-fade-in-up">
        <div>
          <h1>${occ.title}</h1>
          <div class="dashboard-header-meta">
            ${occ.category} · ${formatCurrencyFull(appState.salary, currencyCode)}/yr · ${r.taskCount} tasks analyzed
          </div>
        </div>
      </div>
      
      <!-- Hero Metrics -->
      <div class="metrics-bar animate-fade-in-up stagger-1">
        <div class="glass-card-static metric-card primary">
          <div class="metric-label">Readiness Index</div>
          ${renderGauge(r.averageRI, 70, riColor)}
          <div class="metric-sub">${getTierEmoji(r.overallTier)} ${getTierLabel(r.overallTier)}</div>
        </div>
        <div class="glass-card-static metric-card">
          <div class="metric-label">Technical Exposure</div>
          ${renderGauge(avgPillars.te, 56, '#00D4FF')}
          <div class="metric-sub">Pillar 1 · Can AI do it?</div>
        </div>
        <div class="glass-card-static metric-card">
          <div class="metric-label">Economic Feasibility</div>
          ${renderGauge(avgPillars.ef, 56, '#2ED573')}
          <div class="metric-sub">Pillar 2 · Does the math work?</div>
        </div>
        <div class="glass-card-static metric-card">
          <div class="metric-label">Org Readiness</div>
          ${renderGauge(avgPillars.or, 56, '#FFB547')}
          <div class="metric-sub">Pillar 3 · Can you deploy it?</div>
        </div>
        <div class="glass-card-static metric-card">
          <div class="metric-label">Impl. Risk</div>
          ${renderGauge(avgPillars.ir, 56, '#FF4757')}
          <div class="metric-sub">Pillar 4 · Lower is better</div>
        </div>
      </div>
      
      <!-- Main Content: Iceberg + Charts -->
      <div class="dashboard-main animate-fade-in-up stagger-2">
        <!-- Iceberg Visualization -->
        <div class="glass-card-static iceberg-container">
          ${renderIceberg(r)}
        </div>
        
        <!-- Charts -->
        <div class="charts-panel">
          <div class="glass-card-static chart-card">
            <h3>Wage Distribution by Tier</h3>
            <div class="chart-canvas-wrapper">
              <canvas id="chart-donut"></canvas>
            </div>
          </div>
          <div class="glass-card-static chart-card">
            <h3>Top Tasks by Savings Potential</h3>
            <div class="chart-canvas-wrapper">
              <canvas id="chart-bar"></canvas>
            </div>
          </div>
          <div class="glass-card-static chart-card" style="grid-column: span 2;">
            <h3>Technical Exposure Profile</h3>
            <div class="chart-canvas-wrapper wide">
              <canvas id="chart-radar"></canvas>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Task Breakdown Table -->
      <div class="task-table-container animate-fade-in-up stagger-3">
        <div class="task-table-header">
          <h2>Task Breakdown</h2>
          <div style="display: flex; gap: var(--space-3);">
            <span style="font-size: var(--text-sm); color: var(--color-text-muted);">
              ${r.tiers.surface.length} automate · ${r.tiers.belowSurface.length} augment · ${r.tiers.deep.length} keep human
            </span>
          </div>
        </div>
        <div class="glass-card-static" style="padding: 0; overflow-x: auto;">
          <table class="task-table" id="task-table">
            <thead>
              <tr>
                <th data-sort="description" style="min-width: 250px;">Task</th>
                <th data-sort="te" style="width: 70px;">TE</th>
                <th data-sort="ef" style="width: 70px;">EF</th>
                <th data-sort="or" style="width: 70px;">OR</th>
                <th data-sort="ir" style="width: 70px;">IR</th>
                <th data-sort="ri" style="width: 90px;">RI</th>
                <th data-sort="tier" style="width: 130px;">Tier</th>
                <th data-sort="savings" style="width: 110px;">Savings/yr</th>
                <th style="width: 160px;">Best AI Tool</th>
              </tr>
            </thead>
            <tbody>
              ${r.scoredTasks.map(t => renderTaskRow(t, currencyCode)).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Total Savings Summary -->
      <div class="glass-card-static animate-fade-in-up stagger-4" style="margin-top: var(--space-6); text-align: center; padding: var(--space-8);">
        <div class="metric-label">Estimated Annual Automation Savings</div>
        <div class="metric-value" style="color: var(--color-success); font-size: var(--text-5xl);">
          ${formatCurrencyFull(r.totalSavings, currencyCode)}
        </div>
        <div class="metric-sub" style="margin-top: var(--space-2);">
          From ${r.tiers.surface.length + r.tiers.belowSurface.length} automatable tasks 
          (${formatPercent(r.tierPercentages.surface + r.tierPercentages.belowSurface)} of total wage value)
        </div>
      </div>
    </div>
    
    <!-- Weight Adjustment Panel -->
    <div class="weights-panel" id="weights-panel">
      <h3>⚖️ Adjust Pillar Weights</h3>
      <p style="font-size: var(--text-sm); color: var(--color-text-tertiary); margin-bottom: var(--space-6);">
        Rebalance how much each pillar influences the Readiness Index. Weights must sum to 100%.
      </p>
      ${renderWeightSliders()}
      <button class="btn btn-primary" id="apply-weights-btn" style="width: 100%; margin-top: var(--space-4);">
        Apply & Recalculate
      </button>
    </div>
  `;

  // Initialize charts
  setTimeout(() => initCharts(r, currencyCode), 100);

  // Event handlers
  document.getElementById('nav-adjust-weights')?.addEventListener('click', () => {
    document.getElementById('weights-panel').classList.toggle('open');
  });

  document.getElementById('nav-reconfigure')?.addEventListener('click', () => navigate('#configure'));
  document.getElementById('nav-new-analysis')?.addEventListener('click', () => navigate('#landing'));

  // Weight sliders
  document.querySelectorAll('.weight-slider').forEach(slider => {
    slider.addEventListener('input', (e) => {
      const key = e.target.dataset.key;
      const value = parseInt(e.target.value);
      document.getElementById(`weight-val-${key}`).textContent = `${value}%`;
    });
  });

  document.getElementById('apply-weights-btn')?.addEventListener('click', () => {
    const sliders = document.querySelectorAll('.weight-slider');
    let total = 0;
    const newWeights = {};
    sliders.forEach(s => {
      const val = parseInt(s.value);
      total += val;
      newWeights[s.dataset.key] = val / 100;
    });
    if (Math.abs(total - 100) > 2) {
      alert(`Weights must sum to 100% (currently ${total}%).`);
      return;
    }
    // Normalize
    Object.keys(newWeights).forEach(k => { newWeights[k] = newWeights[k] * (100 / total); });
    appState.weights = newWeights;
    document.getElementById('weights-panel').classList.remove('open');
    runAnalysis();
  });

  // Table sorting
  document.querySelectorAll('#task-table th[data-sort]').forEach(th => {
    th.addEventListener('click', () => {
      const key = th.dataset.sort;
      sortTable(key, r.scoredTasks, currencyCode);
    });
  });
}

// ═══════════════════════════════════════════
// RENDER HELPERS
// ═══════════════════════════════════════════
function renderGauge(value, size = 60, color = '#00D4FF') {
  const r = (size - 6) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (value / 100) * circumference;
  const fontSize = size > 60 ? 18 : 14;

  return `
    <div class="gauge-container">
      <svg class="gauge-svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
        <circle class="gauge-bg" cx="${size / 2}" cy="${size / 2}" r="${r}" />
        <circle class="gauge-fill" cx="${size / 2}" cy="${size / 2}" r="${r}" 
                stroke="${color}" 
                stroke-dasharray="${circumference}" 
                stroke-dashoffset="${offset}" />
        <text class="gauge-text" x="${size / 2}" y="${size / 2}" font-size="${fontSize}">
          ${Math.round(value)}
        </text>
      </svg>
    </div>
  `;
}

function renderIceberg(results) {
  const sp = results.tierPercentages.surface;
  const bsp = results.tierPercentages.belowSurface;
  const dp = results.tierPercentages.deep;
  const sc = results.tiers.surface.length;
  const bsc = results.tiers.belowSurface.length;
  const dc = results.tiers.deep.length;

  return `
    <svg class="iceberg-svg" viewBox="0 0 400 530" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Water line -->
      <defs>
        <linearGradient id="water-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="rgba(0, 212, 255, 0.05)" />
          <stop offset="100%" stop-color="rgba(0, 212, 255, 0.15)" />
        </linearGradient>
        <linearGradient id="surface-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#00D4FF" />
          <stop offset="100%" stop-color="#0094B3" />
        </linearGradient>
        <linearGradient id="below-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFB547" stop-opacity="0.8" />
          <stop offset="100%" stop-color="#CC8A2E" stop-opacity="0.6" />
        </linearGradient>
        <linearGradient id="deep-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FF4757" stop-opacity="0.6" />
          <stop offset="100%" stop-color="#B3313D" stop-opacity="0.4" />
        </linearGradient>
      </defs>
      
      <!-- Sky / Above water background -->
      <rect x="0" y="0" width="400" height="160" fill="rgba(0,0,0,0)" />
      
      <!-- Surface tier (above water) -->
      <path class="iceberg-tier" d="M200 30 L280 150 L120 150 Z" fill="url(#surface-grad)" opacity="0.9">
        <title>Surface: ${sc} tasks (${sp}%)</title>
      </path>
      
      <!-- Water line -->
      <g class="iceberg-water">
        <path d="M0 160 Q50 150 100 160 T200 160 T300 160 T400 160 L400 175 Q350 185 300 175 T200 175 T100 175 T0 175 Z" 
              fill="url(#water-grad)" />
      </g>
      <line x1="0" y1="160" x2="400" y2="160" stroke="rgba(0, 212, 255, 0.3)" stroke-width="1" stroke-dasharray="6 4" />
      
      <!-- Water background -->
      <rect x="0" y="160" width="400" height="370" fill="rgba(0, 212, 255, 0.03)" />
      
      <!-- Below surface tier -->
      <path class="iceberg-tier" d="M120 160 L280 160 L320 320 L80 320 Z" fill="url(#below-grad)">
        <title>Below Surface: ${bsc} tasks (${bsp}%)</title>
      </path>
      
      <!-- Deep tier -->
      <path class="iceberg-tier" d="M80 320 L320 320 L260 490 L140 490 Z" fill="url(#deep-grad)">
        <title>Deep: ${dc} tasks (${dp}%)</title>
      </path>
      
      <!-- Labels -->
      <text class="iceberg-label" x="200" y="110" text-anchor="middle" font-size="13" fill="#E8F4FD">
        🟢 Automate Now
      </text>
      <text class="iceberg-percent" x="200" y="130" text-anchor="middle" font-size="11">
        ${sc} tasks · ${sp}% wage value
      </text>
      
      <text class="iceberg-label" x="200" y="235" text-anchor="middle" font-size="13" fill="#E8F4FD">
        🟡 Augment / Pilot
      </text>
      <text class="iceberg-percent" x="200" y="255" text-anchor="middle" font-size="11">
        ${bsc} tasks · ${bsp}% wage value
      </text>
      
      <text class="iceberg-label" x="200" y="400" text-anchor="middle" font-size="13" fill="#E8F4FD">
        🔴 Keep Human
      </text>
      <text class="iceberg-percent" x="200" y="420" text-anchor="middle" font-size="11">
        ${dc} tasks · ${dp}% wage value
      </text>
      
      <!-- Water label -->
      <text x="15" y="155" font-size="9" fill="rgba(0, 212, 255, 0.5)" font-family="var(--font-mono)">
        ── WATERLINE ──
      </text>
    </svg>
  `;
}

function renderTaskRow(t, currency) {
  const savingsClass = t.pillar2_EF.savings >= 0 ? 'positive' : 'negative';
  const toolName = t.bestTool ? t.bestTool.name : '—';

  return `
    <tr>
      <td style="font-weight: 500;">${t.taskDescription}</td>
      <td class="score-cell" style="color: ${getScoreColor(t.pillar1_TE.score)};">${formatScore(t.pillar1_TE.score)}</td>
      <td class="score-cell" style="color: ${getScoreColor(t.pillar2_EF.score)};">${formatScore(t.pillar2_EF.score)}</td>
      <td class="score-cell" style="color: ${getScoreColor(t.pillar3_OR.score)};">${formatScore(t.pillar3_OR.score)}</td>
      <td class="score-cell" style="color: ${t.pillar4_IR.score > 50 ? 'var(--color-error)' : 'var(--color-success)'};">${formatScore(t.pillar4_IR.score)}</td>
      <td class="score-cell" style="color: ${getScoreColor(t.readinessIndex.index)}; font-weight: 700;">${formatScore(t.readinessIndex.index)}</td>
      <td><span class="tier-badge ${t.readinessIndex.tier}">${t.readinessIndex.emoji} ${t.readinessIndex.label}</span></td>
      <td class="savings-cell ${savingsClass}">${t.pillar2_EF.savings !== 0 ? formatCurrency(t.pillar2_EF.savings, currency) : '—'}</td>
      <td class="tool-cell">${toolName}</td>
    </tr>
  `;
}

function renderWeightSliders() {
  const labels = { te: 'Technical Exposure', ef: 'Economic Feasibility', or: 'Org Readiness', ir: 'Impl. Risk' };
  return Object.entries(appState.weights).map(([key, val]) => `
    <div class="weight-slider-group">
      <div class="slider-header">
        <label class="slider-label">${labels[key]}</label>
        <span class="slider-value" id="weight-val-${key}">${Math.round(val * 100)}%</span>
      </div>
      <input type="range" min="0" max="50" value="${Math.round(val * 100)}" class="weight-slider" data-key="${key}" />
    </div>
  `).join('');
}

let currentSort = { key: 'ri', asc: false };

function sortTable(key, tasks, currency) {
  if (currentSort.key === key) {
    currentSort.asc = !currentSort.asc;
  } else {
    currentSort = { key, asc: false };
  }

  const sorted = [...tasks].sort((a, b) => {
    let va, vb;
    switch (key) {
      case 'description': va = a.taskDescription; vb = b.taskDescription; break;
      case 'te': va = a.pillar1_TE.score; vb = b.pillar1_TE.score; break;
      case 'ef': va = a.pillar2_EF.score; vb = b.pillar2_EF.score; break;
      case 'or': va = a.pillar3_OR.score; vb = b.pillar3_OR.score; break;
      case 'ir': va = a.pillar4_IR.score; vb = b.pillar4_IR.score; break;
      case 'ri': va = a.readinessIndex.index; vb = b.readinessIndex.index; break;
      case 'tier': va = a.readinessIndex.index; vb = b.readinessIndex.index; break;
      case 'savings': va = a.pillar2_EF.savings; vb = b.pillar2_EF.savings; break;
      default: return 0;
    }
    if (typeof va === 'string') return currentSort.asc ? va.localeCompare(vb) : vb.localeCompare(va);
    return currentSort.asc ? va - vb : vb - va;
  });

  const tbody = document.querySelector('#task-table tbody');
  tbody.innerHTML = sorted.map(t => renderTaskRow(t, currency)).join('');

  // Update sort indicators
  document.querySelectorAll('#task-table th').forEach(th => th.classList.remove('sorted'));
  document.querySelector(`#task-table th[data-sort="${key}"]`)?.classList.add('sorted');
}

// ═══════════════════════════════════════════
// CHARTS (Chart.js)
// ═══════════════════════════════════════════
async function initCharts(results, currency) {
  const { Chart, registerables } = await import('chart.js');
  Chart.register(...registerables);

  // Global Chart.js defaults
  Chart.defaults.color = '#8BA3C7';
  Chart.defaults.font.family = "'Inter', sans-serif";
  Chart.defaults.font.size = 11;
  Chart.defaults.plugins.legend.labels.usePointStyle = true;
  Chart.defaults.plugins.legend.labels.padding = 16;

  // Donut chart: Wage distribution by tier
  const donutCtx = document.getElementById('chart-donut');
  if (donutCtx) {
    new Chart(donutCtx, {
      type: 'doughnut',
      data: {
        labels: ['Automate Now', 'Augment / Pilot', 'Keep Human'],
        datasets: [{
          data: [
            results.tierWageValues.surface,
            results.tierWageValues.belowSurface,
            results.tierWageValues.deep,
          ],
          backgroundColor: ['#00D4FF', '#FFB547', '#FF4757'],
          borderColor: 'rgba(10, 17, 40, 0.8)',
          borderWidth: 3,
          hoverBorderWidth: 0,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        cutout: '65%',
        plugins: {
          legend: { position: 'bottom' },
          tooltip: {
            callbacks: {
              label: (ctx) => ` ${ctx.label}: ${formatCurrencyFull(ctx.raw, currency)}`,
            },
          },
        },
      },
    });
  }

  // Bar chart: Top tasks by savings
  const topTasks = results.scoredTasks
    .filter(t => t.pillar2_EF.savings > 0)
    .sort((a, b) => b.pillar2_EF.savings - a.pillar2_EF.savings)
    .slice(0, 8);

  const barCtx = document.getElementById('chart-bar');
  if (barCtx) {
    new Chart(barCtx, {
      type: 'bar',
      data: {
        labels: topTasks.map(t => t.taskDescription.length > 35 ? t.taskDescription.substring(0, 35) + '...' : t.taskDescription),
        datasets: [{
          label: 'Annual Savings',
          data: topTasks.map(t => t.pillar2_EF.savings),
          backgroundColor: topTasks.map(t => {
            if (t.readinessIndex.tier === 'surface') return 'rgba(0, 212, 255, 0.7)';
            if (t.readinessIndex.tier === 'belowSurface') return 'rgba(255, 181, 71, 0.7)';
            return 'rgba(255, 71, 87, 0.7)';
          }),
          borderRadius: 6,
          borderSkipped: false,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        indexAxis: 'y',
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => ` Savings: ${formatCurrencyFull(ctx.raw, currency)}/yr`,
            },
          },
        },
        scales: {
          x: {
            grid: { color: 'rgba(138, 163, 199, 0.06)' },
            ticks: {
              callback: (v) => formatCurrency(v, currency),
            },
          },
          y: {
            grid: { display: false },
            ticks: { font: { size: 10 } },
          },
        },
      },
    });
  }

  // Radar chart: TE dimensions average  
  const avgTE = {
    cognitive: avg(results.scoredTasks.map(t => t.pillar1_TE.breakdown.cognitiveRoutineness)),
    language: avg(results.scoredTasks.map(t => t.pillar1_TE.breakdown.languageProcessability)),
    sensory: avg(results.scoredTasks.map(t => t.pillar1_TE.breakdown.sensoryIndependence)),
    decision: avg(results.scoredTasks.map(t => t.pillar1_TE.breakdown.decisionDeterminism)),
    data: avg(results.scoredTasks.map(t => t.pillar1_TE.breakdown.dataAvailability)),
  };

  const radarCtx = document.getElementById('chart-radar');
  if (radarCtx) {
    new Chart(radarCtx, {
      type: 'radar',
      data: {
        labels: ['Cognitive\nRoutineness', 'Language\nProcessability', 'Sensory\nIndependence', 'Decision\nDeterminism', 'Data\nAvailability'],
        datasets: [{
          label: 'Average TE Profile',
          data: [avgTE.cognitive, avgTE.language, avgTE.sensory, avgTE.decision, avgTE.data],
          fill: true,
          backgroundColor: 'rgba(0, 212, 255, 0.15)',
          borderColor: '#00D4FF',
          borderWidth: 2,
          pointBackgroundColor: '#00D4FF',
          pointBorderColor: 'rgba(0, 212, 255, 0.5)',
          pointBorderWidth: 2,
          pointRadius: 4,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: { legend: { display: false } },
        scales: {
          r: {
            beginAtZero: true,
            max: 100,
            ticks: { stepSize: 25, display: false },
            grid: { color: 'rgba(138, 163, 199, 0.1)' },
            angleLines: { color: 'rgba(138, 163, 199, 0.1)' },
            pointLabels: { font: { size: 10 } },
          },
        },
      },
    });
  }
}

function avg(arr) {
  if (!arr.length) return 0;
  return arr.reduce((s, v) => s + v, 0) / arr.length;
}

// ── Boot ──
boot();
