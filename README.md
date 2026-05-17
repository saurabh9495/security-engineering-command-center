<<<<<<< HEAD
# security-engineering-command-center
=======
# 🛡️ Security Engineering Command Center

> *"Jira tells you what your team did. Our platform tells you what's going to break — before your CISO asks."*

A 12-module Security Intelligence Platform built on **Atlassian Forge** that delivers what Jira's native tools fundamentally cannot — AI-driven predictions, cross-tool aggregation, compliance auto-mapping, and executive-ready risk storytelling — all embedded directly inside your Jira workflow.

---

## 🚀 Why This Exists

Jira is a project tracker, not an intelligence platform. It shows you what happened. It cannot predict what will happen, reason about patterns, or speak to 10 different security tools simultaneously.

This app fills that gap.

---

## 📦 12 Security Modules

| Module | What It Does |
|--------|-------------|
| 🔐 **IAM Security** | Identity & access risk posture, privilege escalation alerts |
| 🔧 **DevSecOps** | Shift-left security metrics, pipeline vulnerability tracking |
| 🐛 **Vulnerability Management** | CVE severity trends, SLA breach predictions |
| 🌐 **Threat Intelligence** | Live threat feed mapped to your Jira issues |
| ✅ **Compliance** | SOC2 / ISO 27001 / PCI-DSS auto-mapping with gap analysis |
| 🚨 **Incident Response** | MTTR tracking, incident war room coordination |
| 🏃 **Sprint Intelligence** | Security debt vs. feature velocity analytics |
| 📋 **Jira Audit** | Cross-project security audit trail and anomaly detection |
| 💰 **Cost Analysis** | Security investment ROI and risk cost modelling |
| 🗺️ **Dependency Map** | Service dependency risk visualisation |
| ⚙️ **Automation Comparison** | Manual vs. automated security task efficiency |
| 🧮 **Calculation Engine** | Custom security scoring and risk weighting |

---

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Recharts, Lucide React
- **Platform**: Atlassian Forge (Custom UI)
- **Runtime**: Node.js 22.x
- **Deployment**: Atlassian Forge Production Environment

---

## 📋 Prerequisites

- Node.js 22.x or 24.x
- Atlassian Forge CLI: `npm install -g @forge/cli`
- Atlassian account with Jira admin access

---

## ⚡ Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Build the React app
```bash
npm run build
```

### 3. Login to Forge
```bash
forge login
```

### 4. Deploy to production
```bash
forge deploy --environment production
forge install --environment production
```

### 5. Access the dashboard
```
https://YOUR-SITE.atlassian.net/jira/apps/auth-poc
```

---

## 🧪 Local Development

```bash
# Start local dev server
npm run dev

# In a separate terminal, start Forge tunnel
forge tunnel
```

---

## 📁 Project Structure

```
├── manifest.yml          # Forge app configuration
├── vite.config.js        # Vite build config (base: './' for Forge iframe)
├── src/
│   ├── App.jsx           # Main app with tab navigation
│   └── components/
│       └── tabs/
│           ├── IAMSecurityTab.jsx
│           ├── DevSecOpsTab.jsx
│           ├── VulnerabilityTab.jsx
│           ├── ThreatIntelTab.jsx
│           ├── ComplianceTab.jsx
│           ├── IncidentResponseTab.jsx
│           ├── SprintIntelligenceTab.jsx
│           ├── JiraAuditTab.jsx
│           ├── CostAnalysisTab.jsx
│           ├── DependencyMapTab.jsx
│           ├── AutomationComparisonTab.jsx
│           └── CalculationEngineTab.jsx
└── dist/                 # Production build (auto-generated)
```

---

## 🏆 Hackathon Pitch

**Beyond Jira: What Custom Forge Apps Unlock**

Jira's native tools cannot:
- 🧠 **Predict** which vulnerabilities will breach SLA (no ML/AI)
- 🌐 **Aggregate** data from GitHub, Snyk, AWS Security Hub, Splunk simultaneously
- 📋 **Auto-map** open issues to compliance frameworks (SOC2, ISO 27001)
- 🎯 **Score** developer security performance across projects
- 🤖 **Coordinate** AI-driven incident war rooms
- 📊 **Generate** one-click executive risk reports in plain English

This platform does all of the above, natively inside Jira.

---

## 👤 Author

**Saurabh Kumar** — Built for Atlassian Hackathon 2026
>>>>>>> origin/main
