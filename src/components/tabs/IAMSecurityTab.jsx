import React, { useState } from 'react';
import { 
  Fingerprint, TrendingUp, UserX, ShieldOff, Search, Filter, 
  CheckCircle2, Clock, AlertTriangle, ShieldAlert 
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';

// --- MOCK DATA ---
const mfaAdoptionData = [
  { week: 'Wk 1', adoption: 70, target: 80 },
  { week: 'Wk 2', adoption: 82, target: 85 },
  { week: 'Wk 3', adoption: 90, target: 90 },
  { week: 'Wk 4', adoption: 98.2, target: 95 },
];

const roleDistribution = [
  { name: 'Standard Users', value: 850, color: '#3b82f6' },
  { name: 'Developers', value: 320, color: '#10b981' },
  { name: 'External Vendors', value: 110, color: '#f59e0b' },
  { name: 'System Admins', value: 18, color: '#ef4444' },
];

const initialOrphanedAccounts = [
  { id: 1, email: 'j.doe@company.com', lastLogin: '45 days ago', status: 'Active', jiraIssue: 'SEC-901', risk: 'High' },
  { id: 2, email: 's.smith@company.com', lastLogin: '62 days ago', status: 'Active', jiraIssue: 'SEC-902', risk: 'High' },
  { id: 3, email: 'vendor-admin@external.com', lastLogin: '12 days ago', status: 'Active', jiraIssue: 'SEC-905', risk: 'Critical' },
  { id: 4, email: 't.test@company.com', lastLogin: '80 days ago', status: 'Suspended', jiraIssue: 'SEC-880', risk: 'Low' },
  { id: 5, email: 'api-service-old@company.com', lastLogin: '15 days ago', status: 'Active', jiraIssue: 'SEC-912', risk: 'Medium' },
];

const privilegeLogs = [
  { time: '10:42 AM', user: 'a.wilson@company.com', action: 'Requested AWS Prod Access', autoApproved: false },
  { time: '09:15 AM', user: 'SYSTEM', action: 'Revoked 45 stale tokens', autoApproved: true },
  { time: 'Yesterday', user: 'c.davis@company.com', action: 'Added to [Domain Admins]', autoApproved: false },
];

export default function IAMSecurityTab() {
  const [searchTerm, setSearchTerm] = useState('');
  const [accounts, setAccounts] = useState(initialOrphanedAccounts);

  const handleSuspend = (id) => {
    setAccounts(accounts.map(acc => 
      acc.id === id ? { ...acc, status: 'Suspended' } : acc
    ));
  };

  const filteredAccounts = accounts.filter(acc => 
    acc.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-8">
      {/* HEADER SECTION */}
      <div className="flex justify-between items-center bg-blue-900 text-white p-6 rounded-xl shadow-lg">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <Fingerprint size={32} className="text-blue-300" /> 
            Auth POC: Identity Command Center
          </h2>
          <p className="text-blue-200 mt-2 text-sm max-w-2xl">
            Real-time synchronization between Auth POC Directories, HR Workday integrations, and Jira Security workflows.
          </p>
        </div>
        <div className="bg-blue-800/50 px-5 py-3 rounded-lg border border-blue-700 backdrop-blur-sm">
          <div className="text-xs text-blue-300 uppercase font-semibold mb-1">Sync Status</div>
          <div className="flex items-center gap-2 font-mono text-sm">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            Connected to Directory API
          </div>
        </div>
      </div>

      {/* KPI METRICS */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 text-green-50 opacity-50 group-hover:scale-110 transition-transform"><CheckCircle2 size={100}/></div>
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Global MFA Enforced</h3>
          <div className="text-4xl font-black text-gray-800">98.2%</div>
          <div className="text-sm text-green-600 mt-2 flex items-center gap-1 font-medium"><TrendingUp size={16}/> Exceeds 95% Target</div>
        </div>
        
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 text-red-50 opacity-50 group-hover:scale-110 transition-transform"><UserX size={100}/></div>
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Orphaned Identities</h3>
          <div className="text-4xl font-black text-red-600">3</div>
          <div className="text-sm text-red-600 mt-2 font-medium">Critical Priority Jira Tickets Auto-Created</div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 text-amber-50 opacity-50 group-hover:scale-110 transition-transform"><ShieldAlert size={100}/></div>
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Over-Privileged Admins</h3>
          <div className="text-4xl font-black text-amber-500">12</div>
          <div className="text-sm text-gray-500 mt-2 font-medium">Flagged for quarterly access review</div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 text-gray-50 opacity-50 group-hover:scale-110 transition-transform"><ShieldOff size={100}/></div>
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Blocked Logins (24h)</h3>
          <div className="text-4xl font-black text-gray-800">4,192</div>
          <div className="text-sm text-gray-500 mt-2 font-medium">Brute-force attempts mitigated</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* CHART: MFA ADOPTION */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 col-span-2">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-800">MFA Rollout Trajectory vs Target</h3>
              <p className="text-sm text-gray-500">Tracking adoption based on Jira policy implementation epics.</p>
            </div>
            <div className="bg-blue-50 px-3 py-1 rounded text-blue-700 text-xs font-bold">Q2 OKR</div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mfaAdoptionData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAdoption" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="week" stroke="#9ca3af" fontSize={12} />
                <YAxis domain={[0, 100]} stroke="#9ca3af" fontSize={12} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Legend />
                <Area type="monotone" dataKey="target" name="Target %" stroke="#94a3b8" strokeDasharray="5 5" fill="none" />
                <Area type="monotone" dataKey="adoption" name="Actual Adoption %" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorAdoption)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* CHART: ROLE DISTRIBUTION */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-800 mb-2">Directory Role Distribution</h3>
          <p className="text-sm text-gray-500 mb-4">Current snapshot of synced users.</p>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={roleDistribution} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {roleDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {roleDistribution.map((role) => (
              <div key={role.name} className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: role.color }}></div>
                  <span className="text-gray-700">{role.name}</span>
                </div>
                <span className="font-bold">{role.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* INTERACTIVE TABLE: ORPHANED ACCOUNTS */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 col-span-2 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                Action Center: Orphaned Identities
              </h3>
              <p className="text-sm text-gray-500 mt-1">Users active in Auth Directory but terminated in Workday HR.</p>
            </div>
            
            {/* Search/Filter Bar */}
            <div className="flex gap-2">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search emails..." 
                  className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-600 transition">
                <Filter size={18} />
              </button>
            </div>
          </div>
          
          <div className="overflow-x-auto border border-gray-100 rounded-lg">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
                <tr>
                  <th className="p-4 font-semibold">Account Identity</th>
                  <th className="p-4 font-semibold">Risk Level</th>
                  <th className="p-4 font-semibold">Last Login</th>
                  <th className="p-4 font-semibold">Jira Task</th>
                  <th className="p-4 font-semibold text-right">Directory Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredAccounts.map((acc) => (
                  <tr key={acc.id} className={`hover:bg-gray-50 transition-colors ${acc.status === 'Suspended' ? 'bg-gray-50 opacity-75' : ''}`}>
                    <td className="p-4 font-mono text-gray-800 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
                        {acc.email.charAt(0).toUpperCase()}
                      </div>
                      {acc.email}
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        acc.risk === 'Critical' ? 'bg-red-100 text-red-800' : 
                        acc.risk === 'High' ? 'bg-orange-100 text-orange-800' : 
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {acc.risk}
                      </span>
                    </td>
                    <td className="p-4 text-gray-500 flex items-center gap-1">
                      <Clock size={14} /> {acc.lastLogin}
                    </td>
                    <td className="p-4">
                      <span className="inline-flex items-center gap-1 bg-[#deebff] text-[#0747a6] font-semibold rounded px-2 py-1 text-xs cursor-pointer hover:bg-blue-200 transition">
                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3"><path d="M11.53 14.54a1.5 1.5 0 0 1-2.12 0l-4.24-4.24a1.5 1.5 0 0 1 2.12-2.12l3.18 3.18 3.18-3.18a1.5 1.5 0 0 1 2.12 2.12l-4.24 4.24z"/></svg>
                        {acc.jiraIssue}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      {acc.status === 'Active' ? (
                        <button 
                          onClick={() => handleSuspend(acc.id)}
                          className="bg-red-50 text-red-600 border border-red-200 px-3 py-1.5 rounded text-xs font-bold hover:bg-red-600 hover:text-white transition-colors"
                        >
                          Suspend Access
                        </button>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-gray-500 text-xs font-bold px-3 py-1.5">
                          <CheckCircle2 size={14} className="text-green-500"/> Suspended
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* REAL-TIME AUDIT LOG */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <AlertTriangle size={18} className="text-amber-500" /> Privilege Escalation Log
            </h3>
          </div>
          <div className="space-y-4">
            {privilegeLogs.map((log, i) => (
              <div key={i} className="flex gap-4 border-l-2 border-gray-200 pl-4 py-1">
                <div className="text-xs text-gray-400 font-mono whitespace-nowrap pt-0.5">{log.time}</div>
                <div>
                  <div className="text-sm font-semibold text-gray-800">{log.action}</div>
                  <div className="text-xs text-gray-500 font-mono mt-1">User: {log.user}</div>
                  {log.autoApproved ? (
                    <div className="text-xs text-green-600 font-semibold mt-1 flex items-center gap-1">
                      <CheckCircle2 size={12}/> Auto-Approved via Jira Policy
                    </div>
                  ) : (
                    <div className="text-xs text-amber-600 font-semibold mt-1 flex items-center gap-1">
                      <Clock size={12}/> Pending Jira Approval
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 border border-gray-200 rounded-lg text-sm font-semibold text-gray-600 hover:bg-gray-50 transition">
            View Full Audit Log
          </button>
        </div>
      </div>
    </div>
  );
}
