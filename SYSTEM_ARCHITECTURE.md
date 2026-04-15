# Under The Surface (UTS) — System Architecture

**Under The Surface (UTS)** is a deterministic, offline-first, client-side web application designed to evaluate the AI readiness of various job functions. The core engine is modeled after the MIT Iceberg Index methodology, transforming qualitative estimates of AI automation into a robust, auditable 4-pillar scoring system.

## 🏗️ Architecture Overview

The system is built as a **Single Page Application (SPA)** with zero server-side dependencies. It runs entirely in the user's browser securely, enabling private, offline capability suitable for enterprise and HR use cases.

### Technology Stack
- **Build Tooling:** Vite
- **Frontend Framework:** Vanilla JavaScript (ES6 Modules)
- **Styling:** Custom Vanilla CSS (Design System approach with CSS Variables, Dark Mode first, Glassmorphism)
- **Database:** `sql.js` (SQLite compiled to WebAssembly)
- **Data Visualization:** Chart.js v4
- **Exporting:** `jsPDF` and `html2canvas`

---

## 🗂️ Codebase Structure

```
under-the-surface-UTS/
├── index.html                   # SPA Shell and application entry point
├── package.json                 # Dependencies (Vite, Chart.js, sql.js, jsPDF)
├── vite.config.js               # Vite bundler configuration (WASM support handled here)
├── scripts/
│   └── data_gen.js              # Node.js procedural generator for missing tasks/tools
└── src/
    ├── main.js                  # Application lifecycle, routing orchestration, UI views
    ├── data/
    │   ├── db.js                # SQLite WASM initialization and query layer
    │   ├── occupations.js       # Seed data: 50 categorized roles with BLS median wages
    │   ├── tasks.js             # Seed data: 360+ pre-scored tasks, matched to AI tools
    │   └── ai-tools.js          # Seed data: Real-world AI platforms with integration costs
    ├── engine/
    │   ├── technical-exposure.js       # Pillar 1 evaluation logic
    │   ├── economic-feasibility.js     # Pillar 2 evaluation logic (ROI)
    │   ├── organizational-readiness.js # Pillar 3 evaluation logic
    │   ├── implementation-risk.js      # Pillar 4 evaluation logic
    │   └── readiness-index.js          # Main coordinator: Weights pillars & assigns tiers
    ├── styles/
    │   └── design-system.css    # Centralized CSS token variables and custom component UI
    └── utils/
        ├── export.js            # PDF & CSV generation logic
        ├── formatters.js        # Data presentation formatters (currencies, percentages)
        └── router.js            # Lightweight hash-based SPA routing
```

---

## 🧠 The 4-Pillar Scoring Engine

The engine mathematically determines whether a given task should be fully automated, heavily augmented, or handled purely by a human. For any given role, every associated task goes through the following evaluation pipeline:

### 1. Technical Exposure (TE)
Evaluates if current state-of-the-art AI has the capability to perform the task based on five sub-dimensions:
- Cognitive Routineness
- Language Processability 
- Sensory Independence
- Decision Determinism
- Data Availability

### 2. Economic Feasibility (EF)
Calculates the Return on Investment (ROI) of automating the task.
- **Task Wage Value:** Computed using the employee’s configured salary multiplied by the estimated % of time spent on this specific task.
- **Automation Costs:** Calculates the software subscription cost, integration overhead (adjusted by company size), and ongoing maintenance of the best corresponding AI tool.
- **Score Result:** Standardized 0-100 score mapping payback periods and net financial return.

### 3. Organizational Readiness (OR)
A completely dynamic score derived from a user-provided 7-factor questionnaire assessing corporate maturity, covering:
- Infrastructure, Documentation, IT Operations, Change Tolerance, Leadership Buy-In, Workforce Adaptability, and Vendor Ecosystem.

### 4. Implementation Risk (IR)
Evaluates the maximum potential downside if the AI fails. Highly regulated or critical tasks severely penalize the Readiness Index. Sub-factors include:
- Regulatory Risk, Error Severity, Reputational Exposure, Reversibility, and Dependency Chains.

### Composite Readiness Index (RI)
The four pillars are aggregated linearly using user-configurable weights (Default: TE 30%, EF 30%, OR 25%, IR 15%). Notice that the IR score is inverted (`100 - IR`) in the equation so higher risk lowers the overall Readiness Index.

---

## 🧊 The Tiers (Action Classes)

Tasks are grouped into practical next steps depending on their underlying Readiness Index:

*   🟢 **Surface | Automate Now (RI ≥ 75)** : Immediate ROI with minimal frictional risk. The tech exists and the math checks out.
*   🟡 **Below Surface | Augment / Pilot (45 ≤ RI < 74)** : Human-in-the-loop candidate. High technical potential but heavily gated by risks or high software costs.
*   🔴 **Deep | Keep Human (RI < 45)** : Highly physical, unpredictable, or heavily regulated functions where AI has overwhelmingly negative ROI.

---

## 🔄 UI Flow & State Management

1.  **#landing:** The application loads with the SQLite database loaded securely into local memory. Users select their job title from an autocomplete search bar.
2.  **#configure:** Users set context parameters: Annual Salary, Currency, Company Size, and answer the 7 Org Readiness sliders. 
3.  **#dashboard:** The core of the SPA. `main.js` loops over the tasks in `db.js`, pushes them through the 4-Pillar Engines, and then renders the data visualizations using Chart.js and raw SVG rendering.
4.  **#guide:** A dedicated manual explaining the methodology to end-users without requiring external navigation.

*Note: Application state is encoded and shareable via the `window.location.hash` parameter as a secure base64 string. The tool operates without transmitting data outward.*
