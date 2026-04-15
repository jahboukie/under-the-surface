# Under The Surface (UTS) — Universal AI-Readiness Assessment Engine

## Goal

Build a deterministic web application that takes the core methodology behind MIT's Iceberg Index — decomposing occupations into granular tasks and scoring them against AI capabilities — and reframes it as a **company-level diagnostic tool**. Where MIT built a macro research instrument for policymakers, UTS operates at the micro level: a single company inputs their job functions, and the tool produces a scored, prioritized, actionable assessment of where AI implementation is feasible, economically justified, and organizationally realistic.

The critical distinction: MIT's Iceberg Index answers *"What can AI technically do?"* — UTS answers the harder question companies actually care about: **"What should *we* do about AI, and where do we start?"**

> [!IMPORTANT]
> This is a **deterministic scoring engine**, not an AI wrapper. Every output is reproducible, auditable, and formula-driven. A company can run the same inputs twice and get the same results. This makes it trustworthy for board-level presentations, budget justifications, and strategic planning — contexts where "the AI said so" is not an acceptable answer.

---

## The Intellectual Framework

### Why MIT's Model Alone Is Insufficient for Companies

MIT's Iceberg Index measures **technical exposure** — the percentage of an occupation's wage value linked to tasks that AI can technically perform today. This is valuable for policymakers and economists, but it has three gaps that make it incomplete for a company trying to make real deployment decisions:

| Gap | What MIT Measures | What Companies Need |
|:---|:---|:---|
| **Organizational Context** | "AI can write emails" (universally) | "Can *our* team, with *our* data, actually deploy an AI email system?" |
| **Implementation Friction** | Zero — assumes frictionless deployment | Integration costs, change management, training, data migration |
| **Strategic Judgment** | Wage-value math only | "Even if we *can* automate this, *should* we? Does it affect our customer experience or competitive moat?" |

UTS fills these gaps by wrapping MIT's technical exposure layer inside three additional assessment dimensions, creating a **four-pillar scoring model**.

---

## The Four-Pillar Scoring Model

Every task within a job function is evaluated across four independent pillars. Each pillar produces a score from 0–100. The pillars are then combined using configurable weights to produce a final **Readiness Index** per task and per role.

### Pillar 1: Technical Exposure (TE) — *"Can AI do this?"*
This is the MIT-derived layer. It measures whether current AI systems have the technical capability to perform the task.

**5 sub-dimensions (0–100 each):**

| Sub-Dimension | Measures | High Score = High Exposure |
|:---|:---|:---|
| **Cognitive Routineness** | How rule-based vs. novel is the reasoning? | Data entry (95), Strategic M&A analysis (15) |
| **Language Processability** | Can AI handle the communication component? | Template emails (92), Grief counseling (8) |
| **Sensory Independence** | Does the task require physical presence/dexterity? | Spreadsheet work (98), Plumbing repair (5) |
| **Decision Determinism** | How predictable are the "right" answers? | Invoice matching (90), Jury deliberation (5) |
| **Data Availability** | Does structured training data exist for this task? | Financial reporting (88), Artisan craftsmanship (10) |

```
TE = (cognitive × 0.25) + (language × 0.20) + (sensory × 0.15)
   + (decision × 0.25) + (data × 0.15)
```

### Pillar 2: Economic Feasibility (EF) — *"Does the math work?"*
Calculated dynamically based on user inputs (salary, company size, region) against a reference database of AI tool costs.

**Inputs:**
- `annual_salary` — the employee's total compensation for this role
- `time_allocation_%` — percentage of workday spent on this specific task
- `ai_tool_cost` — monthly SaaS cost of the best-fit AI tool (from our catalog)
- `integration_cost` — one-time setup (estimated from company size + task complexity)
- `ongoing_maintenance` — annual support/monitoring cost estimate

```
task_wage_value = annual_salary × (time_allocation / 100)
annual_ai_cost = (ai_tool_cost × 12) + (integration_cost / 3) + ongoing_maintenance
                                          ↑ amortized over 3 years

savings = task_wage_value - annual_ai_cost
roi_percentage = (savings / annual_ai_cost) × 100
payback_months = integration_cost / (savings / 12)

EF = normalize_to_100(roi_percentage, payback_months)
```

**Feasibility brackets:**
| ROI % | Payback | EF Score | Verdict |
|:---|:---|:---|:---|
| > 200% | < 6 months | 80–100 | Strong economic case |
| 50–200% | 6–18 months | 50–79 | Moderate — worth piloting |
| 0–50% | 18–36 months | 20–49 | Marginal — context-dependent |
| Negative | > 36 months | 0–19 | Not economically justified |

### Pillar 3: Organizational Readiness (OR) — *"Can your company actually do this?"*
This is the pillar most AI assessment tools completely ignore. It's gathered via a short **questionnaire** the user completes once per analysis (applies to all tasks in that job function).

**7 readiness factors (each scored 0–100 via guided questions):**

| Factor | Question Essence |
|:---|:---|
| **Data Infrastructure** | "Is the data this task uses digitized, structured, and accessible via APIs?" |
| **Process Documentation** | "Are the steps for this task written down in SOPs or runbooks?" |
| **IT Maturity** | "Does your org have dedicated IT staff or managed services?" |
| **Change Tolerance** | "Has your org successfully adopted new software tools in the last 2 years?" |
| **Leadership Buy-In** | "Does executive leadership actively champion AI/automation initiatives?" |
| **Workforce Adaptability** | "Are employees in this function generally tech-comfortable?" |
| **Vendor Ecosystem** | "Are you already paying for SaaS tools (Slack, Salesforce, etc.) that have AI features?" |

```
OR = weighted_average(data_infra × 0.20, process_doc × 0.15, it_maturity × 0.15,
                      change_tolerance × 0.15, leadership × 0.15,
                      workforce × 0.10, vendor × 0.10)
```

### Pillar 4: Implementation Risk (IR) — *"What could go wrong?"*
Measures the downside risk of automating a specific task. Higher risk = lower recommendation to automate, even if technically feasible.

**5 risk factors (0–100 each, pre-scored per task):**

| Risk Factor | What It Captures |
|:---|:---|
| **Regulatory/Compliance** | GDPR, HIPAA, SOX, industry-specific rules governing AI use |
| **Error Severity** | Consequence of AI making a mistake (typo in memo vs. wrong medical dose) |
| **Reputational Exposure** | Is the task customer-facing? Would AI errors be publicly visible? |
| **Reversibility** | Can an AI mistake be easily undone, or is it a one-way door? |
| **Dependency Chain** | How many downstream processes break if this task produces bad output? |

```
IR = (regulatory × 0.25) + (error_severity × 0.25) + (reputational × 0.20)
   + (reversibility × 0.15) + (dependency × 0.15)

// IR is an INVERSE score: high IR = high risk = LESS suitable for automation
```

### Composite: The Readiness Index (RI)

```
RI = (TE × W_te) + (EF × W_ef) + (OR × W_or) + ((100 - IR) × W_ir)
                                                    ↑ inverted: low risk = high readiness

Default weights:
  W_te = 0.30  (Technical Exposure)
  W_ef = 0.30  (Economic Feasibility)
  W_or = 0.25  (Organizational Readiness)
  W_ir = 0.15  (Implementation Risk, inverted)
```

**Users can adjust these weights** via sliders on the dashboard to reflect their priorities (e.g., a risk-averse healthcare company might set W_ir = 0.30).

### The Iceberg Classification

Each task's Readiness Index maps to a tier in the iceberg:

| RI Range | Iceberg Tier | Label | Meaning |
|:---|:---|:---|:---|
| 75–100 | 🟢 **Surface** | "Automate Now" | High confidence — deploy immediately |
| 45–74 | 🟡 **Below Surface** | "Augment / Pilot" | Viable but needs planning, human-in-the-loop |
| 0–44 | 🔴 **Deep** | "Keep Human" | Not ready — technical, economic, or risk barriers |

---

## Proposed Changes

### Tech Stack

| Layer | Technology | Rationale |
|:---|:---|:---|
| **Build** | Vite | Fast HMR, zero-config JS bundling |
| **Frontend** | Vanilla HTML/CSS/JS (ES modules) | No framework overhead, total control for premium UI |
| **Data Engine** | sql.js (SQLite compiled to WASM) | Deterministic queries, zero server, offline capability |
| **Charting** | Chart.js v4 | Lightweight, composable, great animation support |
| **Styling** | Vanilla CSS custom properties | Full control: glassmorphism, gradients, micro-animations |
| **Typography** | Inter (UI) + JetBrains Mono (data) via Google Fonts | Modern, premium readability |
| **Export** | html2canvas + jsPDF | Client-side PDF report generation |

> [!NOTE]
> **Why no server?** The entire scoring engine is deterministic math. There's no AI inference, no database that needs multi-user concurrency, no secrets to protect. Running everything client-side means zero infrastructure cost, instant deployment (GitHub Pages, Netlify, Vercel), and full offline capability. This is a deliberate architectural choice, not a limitation.

---

### Project Structure

```
under-the-surface-UTS/
├── index.html                         # SPA shell, font imports, meta tags
├── package.json                       # vite, sql.js, chart.js, jspdf
├── vite.config.js                     # Static asset handling for WASM
│
├── src/
│   ├── main.js                        # Boot sequence, router, app init
│   │
│   ├── styles/
│   │   ├── design-system.css          # Tokens: colors, spacing, typography, shadows
│   │   ├── components.css             # Reusable component styles
│   │   ├── layouts.css                # Page layouts, grid systems
│   │   └── animations.css             # Keyframes, transitions, micro-interactions
│   │
│   ├── engine/                        # ← THE CORE — pure functions, zero side effects
│   │   ├── technical-exposure.js      # Pillar 1: 5-dimension TE scoring
│   │   ├── economic-feasibility.js    # Pillar 2: ROI/payback calculations
│   │   ├── organizational-readiness.js # Pillar 3: questionnaire → score
│   │   ├── implementation-risk.js     # Pillar 4: risk factor aggregation
│   │   ├── readiness-index.js         # Composite RI calculation + iceberg classification
│   │   └── report-generator.js        # Full report assembly from all pillars
│   │
│   ├── data/
│   │   ├── db.js                      # sql.js init, schema creation, query helpers
│   │   ├── schema.sql                 # DDL statements
│   │   ├── occupations.js             # 50 occupation seed records
│   │   ├── tasks.js                   # ~750 pre-scored tasks
│   │   ├── ai-tools.js               # AI tool catalog with pricing
│   │   └── questionnaire-templates.js # Organizational readiness question bank
│   │
│   ├── views/                         # Page-level components (SPA views)
│   │   ├── landing.js                 # Hero + job search
│   │   ├── configure.js               # Salary, org readiness questionnaire
│   │   ├── dashboard.js               # Main results: iceberg + charts + table
│   │   └── report.js                  # Export-ready report view
│   │
│   ├── components/                    # Reusable UI pieces
│   │   ├── navbar.js                  # Top nav with breadcrumb state
│   │   ├── search-input.js            # Autocomplete job title search
│   │   ├── score-gauge.js             # Circular gauge component (reusable)
│   │   ├── iceberg-viz.js             # Interactive SVG iceberg
│   │   ├── task-table.js              # Sortable/filterable task breakdown
│   │   ├── pillar-cards.js            # 4-pillar score summary cards
│   │   ├── weight-sliders.js          # Adjustable pillar weight controls
│   │   ├── chart-panels.js            # Chart.js wrapper components
│   │   ├── readiness-questionnaire.js # Guided org readiness form
│   │   └── currency-selector.js       # Multi-currency with live conversion
│   │
│   └── utils/
│       ├── currency.js                # ISO 4217 currency data + conversion
│       ├── formatters.js              # Number, percentage, currency formatters
│       ├── router.js                  # Simple hash-based SPA router
│       └── export.js                  # PDF/CSV generation utilities
│
├── public/
│   ├── sql-wasm.wasm                  # sql.js WASM binary
│   └── og-image.png                   # Social sharing preview image
│
└── tests/
    ├── scoring.test.js                # Unit tests for all 4 pillar calculations
    └── feasibility.test.js            # Economic calculation edge cases
```

---

### Database Schema

```sql
-- ═══════════════════════════════════════════════════
-- REFERENCE DATA (pre-loaded, read-only at runtime)
-- ═══════════════════════════════════════════════════

CREATE TABLE occupations (
    id              INTEGER PRIMARY KEY,
    onet_code       TEXT UNIQUE NOT NULL,        -- "43-4051.00"
    title           TEXT NOT NULL,                -- "Customer Service Representative"
    category        TEXT NOT NULL,                -- "Office and Administrative Support"
    median_wage_usd REAL,                         -- BLS data
    description     TEXT                          -- Brief role summary
);

CREATE TABLE tasks (
    id                INTEGER PRIMARY KEY,
    occupation_id     INTEGER NOT NULL REFERENCES occupations(id),
    description       TEXT NOT NULL,              -- "Respond to customer inquiries via email"
    importance_weight REAL DEFAULT 0.5,           -- 0.0–1.0, how critical to the role
    time_allocation   REAL DEFAULT 5.0,           -- % of workday
    -- Pillar 1: Technical Exposure sub-dimensions (0–100)
    cognitive_routineness  INTEGER DEFAULT 50,
    language_processability INTEGER DEFAULT 50,
    sensory_independence   INTEGER DEFAULT 80,    -- desk work defaults high
    decision_determinism   INTEGER DEFAULT 50,
    data_availability      INTEGER DEFAULT 50,
    -- Pillar 4: Implementation Risk sub-dimensions (0–100)
    regulatory_risk        INTEGER DEFAULT 10,
    error_severity         INTEGER DEFAULT 30,
    reputational_exposure  INTEGER DEFAULT 20,
    reversibility_risk     INTEGER DEFAULT 20,    -- high = hard to undo
    dependency_chain_risk  INTEGER DEFAULT 20
);

CREATE TABLE ai_tools (
    id                  INTEGER PRIMARY KEY,
    name                TEXT NOT NULL,             -- "ChatGPT Enterprise"
    vendor              TEXT,                      -- "OpenAI"
    category            TEXT,                      -- "Language Processing"
    monthly_cost_usd    REAL,                      -- Per-seat
    integration_hours   REAL DEFAULT 16,           -- Typical setup time
    maintenance_annual  REAL DEFAULT 500,          -- Annual support cost
    capability_tags     TEXT,                       -- JSON: ["email","summarization","translation"]
    url                 TEXT                        -- Product page
);

CREATE TABLE task_tool_matches (
    task_id          INTEGER NOT NULL REFERENCES tasks(id),
    tool_id          INTEGER NOT NULL REFERENCES ai_tools(id),
    match_confidence REAL DEFAULT 0.8,             -- 0.0–1.0
    PRIMARY KEY (task_id, tool_id)
);

-- ═══════════════════════════════════════════════════
-- USER SESSION DATA (persisted in browser localStorage)
-- ═══════════════════════════════════════════════════

CREATE TABLE analyses (
    id              INTEGER PRIMARY KEY,
    created_at      TEXT DEFAULT (datetime('now')),
    company_name    TEXT,
    job_title       TEXT NOT NULL,
    occupation_id   INTEGER REFERENCES occupations(id),
    annual_salary   REAL NOT NULL,
    currency        TEXT DEFAULT 'USD',
    company_size    TEXT DEFAULT 'mid',            -- 'small','mid','enterprise'
    -- Organizational Readiness scores (from questionnaire)
    or_data_infra        INTEGER DEFAULT 50,
    or_process_doc       INTEGER DEFAULT 50,
    or_it_maturity       INTEGER DEFAULT 50,
    or_change_tolerance  INTEGER DEFAULT 50,
    or_leadership        INTEGER DEFAULT 50,
    or_workforce         INTEGER DEFAULT 50,
    or_vendor_ecosystem  INTEGER DEFAULT 50,
    -- Pillar weight overrides
    weight_te       REAL DEFAULT 0.30,
    weight_ef       REAL DEFAULT 0.30,
    weight_or       REAL DEFAULT 0.25,
    weight_ir       REAL DEFAULT 0.15,
    -- Computed results
    results_json    TEXT                            -- Full serialized output
);
```

---

### UI/UX Design — 4 Core Views

**Design Language**: Dark-mode-first, deep navy (`#060B18`) base, with electric cyan (`#00D4FF`) as the primary accent and warm amber (`#FFB547`) for warnings/attention. Glassmorphism card surfaces with subtle backdrop blur. Smooth 300ms transitions on all interactive elements. Data-dense but never cluttered — every pixel earns its place.

---

#### View 1: Landing — "What role do you want to analyze?"

- Full-viewport hero with a subtle animated particle field (representing data points flowing)
- Product title "UNDER THE SURFACE" in large Inter Black with a gradient text fill (cyan → white)
- Tagline: *"See what AI really means for your workforce"*
- Prominent search input with glassmorphism styling: `🔍 Search any job title...`
  - Autocomplete backed by SQLite full-text query against `occupations.title`
  - Shows O*NET category badges in dropdown results
- Below search: grid of 8–10 "Quick Start" cards for popular roles, each with:
  - Role icon
  - Title
  - Category tag
  - A tiny spark-line showing the role's average TE score (visual hook)
- Footer stats bar: "50 occupations · 750+ tasks · 4-pillar scoring model"

---

#### View 2: Configure — "Tell us about your context"

Split into two sections:

**Left Panel — Compensation & Context:**
- Annual salary input with currency selector (dropdown: USD, EUR, GBP, CAD, AUD, JPY + 20 more)
- Company size: segmented control (Small < 50 / Mid 50–500 / Enterprise 500+)
- Industry context: dropdown (affects default risk weights)
- Region: dropdown (affects wage benchmarking, not the scoring math itself)

**Right Panel — Organizational Readiness Assessment:**
- 7 guided questions, each presented as a slider (0–100) with anchor labels:
  - e.g., *"Data Infrastructure"* — slider from "Mostly paper/spreadsheets" (0) to "Fully digitized with APIs" (100)
- Each slider has a tooltip explaining what the score means
- A live-updating composite OR score gauge in the corner
- "I'm not sure" defaults available (sets to 50, clearly marked as estimate)

**Bottom CTA**: Large "Generate Iceberg Report →" button with ripple animation

---

#### View 3: The Iceberg Dashboard — Main Output

This is the crown jewel. Three horizontal zones:

**Zone A — Hero Metrics Bar (top)**
Four glassmorphism cards in a row, each showing a pillar score with an animated circular gauge:
- 🔵 Technical Exposure: **72**/100
- 🟢 Economic Feasibility: **64**/100
- 🟠 Organizational Readiness: **55**/100
- 🔴 Implementation Risk: **28**/100 *(lower is better)*

Plus a large centered **Readiness Index: 67** with a color ring (green/amber/red based on score).

**Zone B — The Iceberg Visualization (center-left) + Charts (center-right)**

*Left: Interactive SVG Iceberg*
- A dramatically styled iceberg shape split into 3 tiers by an animated waterline
- **Surface tier** (above water): glows cyan, shows count of "Automate Now" tasks
- **Below-surface tier** (just under water): translucent blue, "Augment / Pilot" tasks
- **Deep tier** (bottom): dark, "Keep Human" tasks
- Hovering over any tier expands it and shows the task names within
- Percentage labels on each tier showing share of total wage value
- Total annual savings figure displayed above the iceberg

*Right: Chart.js Panels*
- **Donut chart**: Wage value distribution across 3 tiers (cyan/amber/red)
- **Horizontal bar chart**: Top 10 tasks by ROI, with savings in dollars
- **Radar chart**: 5-dimension Technical Exposure spider web for the overall role
- **Stacked bar**: All 4 pillar scores side-by-side for quick comparison

**Zone C — Task Breakdown Table (bottom)**
Full-width sortable table with columns:
| Task | TE | EF | OR | IR | RI | Tier | Savings/yr | Best AI Tool |
Sortable by any column. Color-coded row backgrounds (subtle green/amber/red tint).
Click any row to expand a detail panel showing:
- All sub-dimension scores with mini bar charts
- The specific AI tool recommendation with pricing
- A "Why this score?" explanation generated from the dimension values

**Floating Action**: "Adjust Weights" panel (slide-out) with 4 sliders to re-weight the pillars. Dashboard recalculates in real-time.

---

#### View 4: Report Export

- Print-optimized layout (white background, high contrast)
- Company name, date, analyst name fields
- Executive Summary section auto-generated from scores
- Full iceberg visual (static SVG for print)
- Task table
- Recommendations list (ordered by RI descending)
- Export buttons: PDF, CSV, Copy Link (URL-encoded state for sharing)

---

### Component Specifications

#### [NEW] [index.html](file:///d:/My-Projects/under-the-surface-UTS/index.html)
SPA shell with Google Fonts (Inter, JetBrains Mono), meta tags for SEO/OG, root `<div id="app">` mount.

#### [NEW] [src/engine/technical-exposure.js](file:///d:/My-Projects/under-the-surface-UTS/src/engine/technical-exposure.js)
Pure function: `calculateTE(task) → { score, breakdown }`. Weighted average of 5 sub-dimensions. Returns composite 0–100 and individual dimension scores.

#### [NEW] [src/engine/economic-feasibility.js](file:///d:/My-Projects/under-the-surface-UTS/src/engine/economic-feasibility.js)
Pure function: `calculateEF(task, salary, currency, companySize, bestTool) → { score, savings, roi, paybackMonths }`. Handles currency conversion, company-size cost adjustments, payback period amortization.

#### [NEW] [src/engine/organizational-readiness.js](file:///d:/My-Projects/under-the-surface-UTS/src/engine/organizational-readiness.js)
Pure function: `calculateOR(questionnaireAnswers) → { score, factors }`. Weighted average of 7 readiness factors from user questionnaire.

#### [NEW] [src/engine/implementation-risk.js](file:///d:/My-Projects/under-the-surface-UTS/src/engine/implementation-risk.js)
Pure function: `calculateIR(task) → { score, factors }`. Weighted average of 5 risk sub-dimensions. Score is inverted when feeding into Readiness Index (high risk = low readiness contribution).

#### [NEW] [src/engine/readiness-index.js](file:///d:/My-Projects/under-the-surface-UTS/src/engine/readiness-index.js)
Orchestrator: `calculateRI(te, ef, or, ir, weights) → { index, tier, label }`. Produces the final composite score and iceberg tier classification.

#### [NEW] [src/engine/report-generator.js](file:///d:/My-Projects/under-the-surface-UTS/src/engine/report-generator.js)
Assembles all per-task scores into the role-level Iceberg Report: tier distributions, total savings, prioritized recommendations, executive summary text.

#### [NEW] [src/components/iceberg-viz.js](file:///d:/My-Projects/under-the-surface-UTS/src/components/iceberg-viz.js)
SVG-based interactive iceberg with three layers, animated waterline, hover drill-down, and responsive layout. Uses CSS custom properties for color theming.

#### [NEW] [src/components/readiness-questionnaire.js](file:///d:/My-Projects/under-the-surface-UTS/src/components/readiness-questionnaire.js)
7-question guided form with sliders, anchor labels, tooltips, and a live-updating composite gauge. Validates that users meaningfully engage (warns if all answers are default 50).

#### [NEW] [src/components/weight-sliders.js](file:///d:/My-Projects/under-the-surface-UTS/src/components/weight-sliders.js)
4 linked sliders (TE, EF, OR, IR) that always sum to 1.0. Adjusting one automatically redistributes the others. Dashboard recalculates live on change.

#### [NEW] [src/data/tasks.js](file:///d:/My-Projects/under-the-surface-UTS/src/data/tasks.js)
~750 pre-scored task records across 50 occupations. Each task includes all 10 dimension scores (5 TE + 5 IR) plus time allocations and importance weights.

#### [NEW] [src/data/ai-tools.js](file:///d:/My-Projects/under-the-surface-UTS/src/data/ai-tools.js)
Catalog of ~40 mainstream AI tools (ChatGPT Enterprise, Copilot, Jasper, Synthesia, UiPath, Zapier AI, etc.) with real-world pricing and capability tags.

---

## Open Questions

> [!IMPORTANT]
> **Pillar Weight Defaults**: I've proposed TE=0.30, EF=0.30, OR=0.25, IR=0.15 as defaults. This gives equal weight to "can AI do it?" and "does the math work?" while making org readiness a significant factor and risk a lighter (but still present) consideration. Do these defaults feel right, or should any pillar dominate?

> [!IMPORTANT]
> **Seed Data Priority**: 50 occupations × ~15 tasks each = ~750 tasks to pre-score. I'll prioritize these industry verticals for the initial dataset:
> 1. Business Process Outsourcing (BPO) / Customer Service
> 2. Finance & Accounting
> 3. Human Resources & Administration
> 4. Healthcare Administration (not clinical)
> 5. IT & Software Development
> 6. Marketing & Content
> 7. Legal & Compliance
> 8. Logistics & Supply Chain
>
> Any verticals you want added or deprioritized?

> [!NOTE]
> **Product Name**: "Under The Surface" with the tagline *"See what AI really means for your workforce."* The UTS abbreviation also plays on the concept of looking beneath superficial AI hype to find the real signal. Good to go?

---

## Verification Plan

### Automated Tests
- **Scoring determinism**: Same inputs → identical outputs across 1,000 runs
- **Boundary conditions**: Scores for all-0 and all-100 dimensions produce valid 0–100 composites
- **Economic math**: Known salary + tool cost inputs produce expected ROI, payback, savings
- **Weight normalization**: Adjusting sliders always sums to 1.0, no NaN or infinity edge cases
- **Currency conversion**: Verify conversions for USD, EUR, GBP, JPY produce sane economic feasibility scores

### Manual Verification
1. **End-to-end walkthrough**: Input "Customer Service Representative" at $40,000 USD, mid-size company, moderate org readiness → verify the iceberg breakdown is intuitively correct (email/chat tasks surface as "Automate Now", relationship management stays "Keep Human")
2. **Weight sensitivity**: Drag risk weight to maximum → verify high-risk tasks (medical, legal) drop from "Augment" to "Keep Human"
3. **Visual polish**: All animations smooth at 60fps, glassmorphism renders correctly in Chrome/Firefox/Edge, mobile responsive
4. **Export**: PDF report is print-clean, CSV is importable into Excel, URL sharing reconstructs the full analysis
5. **Browser recording**: Record a complete user flow walkthrough as a demo video

---

## Phased Build Plan

### Phase 1: Scoring Engine + Data Foundation
- [ ] Initialize Vite project with dependencies
- [ ] Build all 4 pillar scoring functions as pure, testable modules
- [ ] Build Readiness Index composite calculator
- [ ] Create SQLite schema + db.js initialization
- [ ] Seed 10 occupations (~150 tasks) with hand-scored dimensions
- [ ] Seed AI tools catalog (~15 tools with real pricing)
- [ ] Console-level verification: run scoring against seed data, validate outputs

### Phase 2: UI Shell + Landing + Configuration
- [ ] Design system CSS (tokens, dark palette, glassmorphism, animations)
- [ ] SPA router (hash-based, 4 routes)
- [ ] Landing page with animated hero + job search autocomplete
- [ ] Configuration view: salary input, currency, company size, org readiness questionnaire
- [ ] Wire configuration → scoring engine

### Phase 3: Iceberg Dashboard
- [ ] Hero metrics bar with animated circular gauges
- [ ] Interactive SVG iceberg visualization
- [ ] Chart.js panels (donut, bar, radar, stacked)
- [ ] Sortable task breakdown table with expandable detail rows
- [ ] Pillar weight adjustment sliders with live recalculation
- [ ] Report generator with executive summary logic

### Phase 4: Polish, Export, Data Expansion
- [ ] PDF export via html2canvas + jsPDF
- [ ] CSV export
- [ ] Shareable URL state encoding
- [ ] Expand to 50 occupations (~750 tasks)
- [ ] Expand AI tools catalog to ~40 tools
- [ ] Performance optimization (lazy loading, virtual scrolling for large tables)
- [ ] Cross-browser testing + mobile responsive polish
- [ ] Final demo recording
