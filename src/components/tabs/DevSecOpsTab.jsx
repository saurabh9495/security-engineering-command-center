import React, { useState } from 'react';
import { 
  ShieldCheck, Box, GitPullRequest, Github, Terminal, CheckCircle2, 
  AlertCircle, Play, Search, Server, ArrowRight
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar
} from 'recharts';

// --- MOCK DATA ---
const prData = [
  { date: 'Mon', reviews: 12, approvals: 8, securityBlocks: 1 },
  { date: 'Tue', reviews: 19, approvals: 15, securityBlocks: 0 },
  { date: 'Wed', reviews: 15, approvals: 10, securityBlocks: 3 },
  { date: 'Thu', reviews: 22, approvals: 18, securityBlocks: 0 },
  { date: 'Fri', reviews: 30, approvals: 25, securityBlocks: 2 },
];

const teamMigrationData = [
  { team: 'Auth API', completed: 100, pending: 0 },
  { team: 'Billing', completed: 85, pending: 15 },
  { team: 'Frontend Core', completed: 60, pending: 40 },
  { team: 'Analytics', completed: 20, pending: 80 },
];

const initialDependabotAlerts = [
  { id: 1, pkg: 'lodash', version: '< 4.17.21', repo: 'auth-service', severity: 'Critical', status: 'Open', jira: 'SEC-1042' },
  { id: 2, pkg: 'axios', version: '< 1.6.0', repo: 'billing-api', severity: 'High', status: 'Open', jira: 'SEC-1045' },
  { id: 3, pkg: 'express', version: '< 4.19.2', repo: 'analytics-worker', severity: 'Medium', status: 'Open', jira: 'SEC-1088' },
  { id: 4, pkg: 'react', version: '< 18.0.0', repo: 'legacy-dashboard', severity: 'Low', status: 'Fix PR Opened', jira: 'SEC-992' },
];

const prBlocks = [
  { id: 'PR-4092', repo: 'auth-service', dev: 'j.doe', reason: 'SonarQube Quality Gate Failed: 3 Critical Vulnerabilities', time: '2 hours ago' },
  { id: 'PR-4105', repo: 'frontend-core', dev: 's.smith', reason: 'Snyk Code Analysis: Hardcoded Secret Detected', time: '5 hours ago' },
  { id: 'PR-4088', repo: 'billing-api', dev: 'm.jones', reason: 'Missing mandatory Security Reviewer approval', time: '1 day ago' },
];

export default function DevSecOpsTab() {
  const [alerts, setAlerts] = useState(initialDependabotAlerts);
  const [searchTerm, setSearchTerm] = useState('');

  const handleTriggerFix = (id) => {
    setAlerts(alerts.map(alert => 
      alert.id === id ? { ...alert, status: 'Fix PR Opened' } : alert
    ));
  };

  const filteredAlerts = alerts.filter(alert => 
    alert.pkg.toLowerCase().includes(searchTerm.toLowerCase()) || 
    alert.repo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-8">
      {/* HEADER SECTION */}
      <div className="flex justify-between items-center bg-gray-900 text-white p-6 rounded-xl shadow-lg border-b-4 border-purple-500">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <Terminal size={32} className="text-purple-400" /> 
            DevSecOps & CI/CD Hub
          </h2>
          <p className="text-gray-400 mt-2 text-sm max-w-2xl">
            Unifying GitHub PRs, Dependabot alerts, and infrastructure migrations directly into Jira tracking.
          </p>
        </div>
        <div className="flex gap-4">
          <div className="bg-gray-800 px-4 py-2 rounded-lg border border-gray-700 flex flex-col items-center">
            <Github size={20} className="text-gray-300 mb-1"/>
            <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest">Connected</span>
          </div>
          <div className="bg-gray-800 px-4 py-2 rounded-lg border border-gray-700 flex flex-col items-center">
            <Server size={20} className="text-gray-300 mb-1"/>
            <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest">Jenkins Sync</span>
          </div>
        </div>
      </div>

      {/* KPI METRICS */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
            <ShieldCheck size={16} className="text-green-600"/> Active Package Alerts
          </h3>
          <div className="text-3xl font-black text-gray-800">24</div>
          <div className="text-sm text-gray-500 mt-2 font-medium">100% mapped to Jira Epics</div>
        </div>
        
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
            <Box size={16} className="text-blue-500"/> Node 20 Migration
          </h3>
          <div className="w-full bg-gray-200 rounded-full h-2.5 mb-2 mt-2">
            <div className="bg-blue-600 h-2.5 rounded-full transition-all duration-1000" style={{ width: '65%' }}></div>
          </div>
          <div className="flex justify-between text-xs font-bold text-gray-600">
            <span>65% Global</span>
            <span>14/22 Repos</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
            <GitPullRequest size={16} className="text-purple-500"/> PR Security Blocks
          </h3>
          <div className="text-3xl font-black text-red-600">6</div>
          <div className="text-sm text-red-600 mt-2 font-medium">Merged blocked this week</div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
            <AlertCircle size={16} className="text-amber-500"/> SonarQube Gates
          </h3>
          <div className="text-3xl font-black text-gray-800">92%</div>
          <div className="text-sm text-gray-500 mt-2 font-medium">Pass rate across all CI pipelines</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* INTERACTIVE TABLE: DEPENDABOT */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 col-span-2 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                Dependabot Remediation Center
              </h3>
              <p className="text-sm text-gray-500 mt-1">Vulnerable packages extracted from GitHub and linked to active Jira security tasks.</p>
            </div>
            
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search package or repo..." 
                className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <div className="overflow-x-auto border border-gray-100 rounded-lg flex-grow">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
                <tr>
                  <th className="p-4 font-semibold">Package (Version)</th>
                  <th className="p-4 font-semibold">Repository</th>
                  <th className="p-4 font-semibold">Severity</th>
                  <th className="p-4 font-semibold">Linked Ticket</th>
                  <th className="p-4 font-semibold text-right">GitHub Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredAlerts.map((alert) => (
                  <tr key={alert.id} className={`hover:bg-gray-50 transition-colors ${alert.status === 'Fix PR Opened' ? 'bg-green-50/30' : ''}`}>
                    <td className="p-4">
                      <div className="font-mono font-bold text-gray-800">{alert.pkg}</div>
                      <div className="text-xs text-gray-500 font-mono mt-1">{alert.version}</div>
                    </td>
                    <td className="p-4 font-medium text-gray-600 flex items-center gap-2 pt-6">
                      <Github size={14}/> {alert.repo}
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${
                        alert.severity === 'Critical' ? 'bg-red-100 text-red-800 border border-red-200' : 
                        alert.severity === 'High' ? 'bg-orange-100 text-orange-800 border border-orange-200' : 
                        alert.severity === 'Medium' ? 'bg-yellow-100 text-yellow-800 border border-yellow-200' :
                        'bg-gray-100 text-gray-800 border border-gray-200'
                      }`}>
                        {alert.severity}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="inline-flex items-center gap-1 text-[var(--jira-blue)] font-semibold cursor-pointer hover:underline">
                        {alert.jira}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      {alert.status === 'Open' ? (
                        <button 
                          onClick={() => handleTriggerFix(alert.id)}
                          className="bg-gray-800 text-white px-3 py-1.5 rounded text-xs font-bold hover:bg-gray-700 transition flex items-center gap-1 ml-auto"
                        >
                          <Play size={12}/> Trigger Auto-Fix PR
                        </button>
                      ) : (
                        <span className="inline-flex items-center justify-end gap-1 text-green-600 text-xs font-bold px-3 py-1.5 w-full">
                          <CheckCircle2 size={14}/> Fix PR Opened
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {/* MIGRATION CHART */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex-grow">
            <h3 className="text-md font-bold text-gray-800 mb-2">Migration Velocity by Team</h3>
            <p className="text-xs text-gray-500 mb-4">Node 20 upgrade tracking via Jira tags.</p>
            <div className="h-40">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={teamMigrationData} layout="vertical" margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" hide />
                  <YAxis dataKey="team" type="category" axisLine={false} tickLine={false} fontSize={10} width={80} />
                  <Tooltip cursor={{fill: 'transparent'}}/>
                  <Bar dataKey="completed" stackId="a" fill="#3b82f6" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="pending" stackId="a" fill="#e5e7eb" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* REAL-TIME BLOCKS LOG */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex-grow">
            <h3 className="text-md font-bold text-gray-800 flex items-center gap-2 mb-4">
              <GitPullRequest size={18} className="text-red-500" /> Recent Security Blocks
            </h3>
            <div className="space-y-4">
              {prBlocks.map((block, i) => (
                <div key={i} className="flex gap-3 border-l-2 border-red-400 pl-3 py-1">
                  <div>
                    <div className="text-sm font-bold text-gray-800 flex items-center gap-2">
                      {block.id} <ArrowRight size={12} className="text-gray-400"/> {block.repo}
                    </div>
                    <div className="text-xs text-red-600 font-medium mt-1">{block.reason}</div>
                    <div className="text-xs text-gray-400 mt-1 flex justify-between items-center w-full min-w-[200px]">
                      <span>By: <span className="font-mono">{block.dev}</span></span>
                      <span>{block.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* AREA CHART */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Pull Request Velocity vs Security Overheads</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={prData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorReviews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorApprovals" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
              <XAxis dataKey="date" stroke="#9ca3af" fontSize={12} />
              <YAxis stroke="#9ca3af" fontSize={12} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Legend />
              <Area type="monotone" dataKey="reviews" name="Total PR Reviews" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#colorReviews)" />
              <Area type="monotone" dataKey="approvals" name="Merged Successfully" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorApprovals)" />
              <Area type="monotone" dataKey="securityBlocks" name="Blocked by Security Gates" stroke="#ef4444" strokeWidth={2} fillOpacity={0.8} fill="#fca5a5" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
