# 🧊 Under The Surface (UTS)

**Under The Surface (UTS)** is a deterministic, offline-first web application engineered to evaluate the AI-readiness for specific job functions across an organization. Modeled after rigorous economic-viability heuristics (inspired by MIT's Iceberg Index methodology), UTS translates qualitative estimates of automation into a robust, auditable 4-pillar scoring system.

![UTS Dashboard](https://raw.githubusercontent.com/jahboukie/under-the-surface/main/walkthrough-dashboard-top.png) <!-- Update image path as needed if hosted elsewhere later -->

## 🚀 Features

- **Zero-Server Architecture**: Runs completely in the browser via WebAssembly (`sql.js`), enabling absolute data privacy—ideal for sensitive HR and enterprise usage.
- **4-Pillar Scoring Engine**: Tasks are evaluated systematically across Technical Exposure, Economic Feasibility, Organizational Readiness, and Implementation Risk.
- **Actionable Iceberg Tiers**: Tasks are automatically classified into three distinct categories:
  - 🟢 **Surface**: Automate Now (High ROI, Low Risk)
  - 🟡 **Below Surface**: Augment / Pilot (Human-in-the-loop candidate)
  - 🔴 **Deep**: Keep Human (High Risk or Unfeasible)
- **Extensive Seed Data**: Includes 50 distinct categorized roles mapped to O*NET codes with BLS median wage data, alongside 360+ intelligently scored tasks and 30 curated AI tools.
- **Export & Share**: Print high-fidelity UX reports to PDF, export data to CSV, or securely share the encoded application state with team members via URL.

## 🛠️ Technology Stack

- **Framework**: Vanilla JavaScript (ES6 Modules)
- **Tooling**: Vite
- **Database**: SQLite compiled to WebAssembly (`sql.js`)
- **Visualizations**: Chart.js v4 & Raw SVG manipulation
- **UI/UX**: Custom CSS (Glassmorphism, Dark-Mode-First)
- **Export**: `jsPDF` & `html2canvas`

## 🏁 Getting Started

### Prerequisites

Ensure you have Node.js (v16 or higher) installed on your system.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/jahboukie/under-the-surface.git
   cd under-the-surface
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000` (or the port specified by Vite) to use the application.

## 📊 How It Works

1. **Select a Role**: Use the intelligent autocomplete search to find a specific job function.
2. **Contextual Configuration**: Input context such as the annualized salary limit, base currency, company size, and specific organizational tolerances.
3. **Analyze**: The scoring engine loops through tasks associated with the role and performs multi-dimensional mathematics.
4. **Report**: An interactive dashboard renders the findings, showcasing cumulative savings, risk radars, and the task stratification tier matrix.

For deeply technical insights into the mathematical scoring engine and routing, please see the [System Architecture Guide](SYSTEM_ARCHITECTURE.md).

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details. 
*(If a license is not explicitly defined yet, please define organizational distribution policies before deployment).*
