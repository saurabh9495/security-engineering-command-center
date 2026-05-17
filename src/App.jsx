import React, { useState } from 'react';
import { 
  ShieldAlert, Activity, Calculator, LayoutDashboard, AlertTriangle, TrendingUp, Users, Network, DollarSign, Bot,
  GitPullRequest, Box, Database, Lock, ShieldCheck, Fingerprint, Siren, FileCheck, Radar
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';

import IAMSecurityTab from './components/tabs/IAMSecurityTab';
import DevSecOpsTab from './components/tabs/DevSecOpsTab';
import VulnerabilityTab from './components/tabs/VulnerabilityTab';
import IncidentResponseTab from './components/tabs/IncidentResponseTab';
import ComplianceTab from './components/tabs/ComplianceTab';
import ThreatIntelTab from './components/tabs/ThreatIntelTab';
import JiraAuditTab from './components/tabs/JiraAuditTab';
import CalculationEngineTab from './components/tabs/CalculationEngineTab';
import AutomationComparisonTab from './components/tabs/AutomationComparisonTab';
import SprintIntelligenceTab from './components/tabs/SprintIntelligenceTab';
import DependencyMapTab from './components/tabs/DependencyMapTab';
import CostAnalysisTab from './components/tabs/CostAnalysisTab';

// --- MOCK DATA ---
const vulnerabilityData = [
  { severity: 'Critical', count: 12, resolved: 3 },
  { severity: 'High', count: 28, resolved: 15 },
  { severity: 'Medium', count: 45, resolved: 30 },
  { severity: 'Low', count: 15, resolved: 12 },
];

const sprintScopeData = [
  { day: 'Day 1', initial: 100, added: 0, completed: 5 },
  { day: 'Day 3', initial: 100, added: 15, completed: 25 },
  { day: 'Day 5', initial: 100, added: 25, completed: 40 },
  { day: 'Day 7', initial: 100, added: 25, completed: 60 },
  { day: 'Day 10', initial: 100, added: 30, completed: 85 },
];

const calculationData = [
  { id: 'SEC-104', summary: 'SQL Injection in Login', priority: 'High', links: 5, age: 14, impactScore: 95 },
  { id: 'SEC-112', summary: 'XSS in User Profile', priority: 'High', links: 2, age: 7, impactScore: 82 },
  { id: 'APP-99', summary: 'Payment Gateway Timeout', priority: 'Highest', links: 12, age: 2, impactScore: 80 },
  { id: 'APP-23', summary: 'Broken Image on Homepage', priority: 'Low', links: 1, age: 30, impactScore: 45 },
];

const costData = [
  { name: 'Engineering', value: 45000, color: '#0052cc' },
  { name: 'Design', value: 12000, color: '#00b8d9' },
  { name: 'QA', value: 8500, color: '#36b37e' },
  { name: 'DevOps', value: 15000, color: '#6554c0' },
];

const prData = [
  { date: 'Mon', reviews: 12, approvals: 8, securityBlocks: 1 },
  { date: 'Tue', reviews: 19, approvals: 15, securityBlocks: 0 },
  { date: 'Wed', reviews: 15, approvals: 10, securityBlocks: 3 },
  { date: 'Thu', reviews: 22, approvals: 18, securityBlocks: 0 },
  { date: 'Fri', reviews: 30, approvals: 25, securityBlocks: 2 },
];

const mttrData = [
  { month: 'Jan', mttr: 4.2 },
  { month: 'Feb', mttr: 3.8 },
  { month: 'Mar', mttr: 3.1 },
  { month: 'Apr', mttr: 2.5 },
  { month: 'May', mttr: 1.8 },
];

const complianceData = [
  { name: 'Compliant', value: 85, color: '#10b981' },
  { name: 'Non-Compliant', value: 15, color: '#ef4444' },
];

const mfaAdoptionData = [
  { week: 'Week 1', adoption: 70 },
  { week: 'Week 2', adoption: 82 },
  { week: 'Week 3', adoption: 90 },
  { week: 'Week 4', adoption: 98.2 },
];

const orphanedAccounts = [
  { email: 'j.doe@company.com', lastLogin: '45 days ago', jiraIssue: 'SEC-901' },
  { email: 's.smith@company.com', lastLogin: '62 days ago', jiraIssue: 'SEC-902' },
  { email: 'vendor-admin@external.com', lastLogin: '12 days ago', jiraIssue: 'SEC-905' },
];

// --- TAB BUTTON COMPONENT ---
function TabButton({ active, icon: Icon, label, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-3 py-3 border-b-2 font-medium text-xs whitespace-nowrap transition-colors ${
        active 
          ? 'border-[var(--jira-blue)] text-[var(--jira-blue)]' 
          : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50'
      }`}
    >
      <Icon size={14} />
      {label}
    </button>
  );
}

// --- TAB COMPONENTS ---

function App() {
  const [activeTab, setActiveTab] = useState('iam');

  const tabs = [
    { id: 'iam', label: 'IAM Security', icon: Fingerprint, component: IAMSecurityTab },
    { id: 'devsecops', label: 'DevSecOps', icon: ShieldCheck, component: DevSecOpsTab },
    { id: 'vulnerability', label: 'Vulnerabilities', icon: ShieldAlert, component: VulnerabilityTab },
    { id: 'incident', label: 'Incident Command', icon: Siren, component: IncidentResponseTab },
    { id: 'compliance', label: 'Compliance & SOC2', icon: FileCheck, component: ComplianceTab },
    { id: 'threat', label: 'Threat Intel', icon: Radar, component: ThreatIntelTab },
    { id: 'audit', label: 'Jira Meta-Data', icon: Database, component: JiraAuditTab },
    { id: 'calculations', label: 'Math Engine', icon: Calculator, component: CalculationEngineTab },
    { id: 'automation', label: 'App vs Auto', icon: Bot, component: AutomationComparisonTab },
    { id: 'dependencies', label: 'Dependencies', icon: Network, component: DependencyMapTab },
    { id: 'sprint', label: 'Sprint Health', icon: Activity, component: SprintIntelligenceTab },
    { id: 'cost', label: 'Costs', icon: DollarSign, component: CostAnalysisTab },
  ];

  const ActiveComponent = tabs.find(t => t.id === activeTab)?.component || IAMSecurityTab;

  return (
    <div className="min-h-screen p-4 bg-[#f4f5f7]">
      <div className="max-w-7xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-[var(--jira-text)] flex items-center gap-3">
            <LayoutDashboard className="text-[var(--jira-blue)]" size={32} />
            Auth POC Security Engineering <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded font-normal ml-2">Jira Extension PoC</span>
          </h1>
          <p className="text-gray-500 mt-2">Centralized Security Operations, Identity Management, and Data Aggregation</p>
        </header>

        <div className="bg-white rounded-t-lg border-b border-gray-200 px-2 flex overflow-x-auto custom-scrollbar">
          {tabs.map(tab => (
            <TabButton 
              key={tab.id}
              active={activeTab === tab.id} 
              onClick={() => setActiveTab(tab.id)} 
              icon={tab.icon} 
              label={tab.label} 
            />
          ))}
        </div>

        <main className="p-6 bg-white rounded-b-lg min-h-[500px] shadow-sm overflow-hidden">
          <ActiveComponent />
        </main>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { height: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #f1f1f1; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #c1c7d0; border-radius: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #a5adba; }
      `}} />
    </div>
  );
}

export default App;
