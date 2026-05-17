import React, { useState } from 'react';
import { 
  FileCheck, ShieldCheck, UploadCloud, CheckCircle2, 
  XCircle, Clock, Search, ArrowRight, Activity, FileText
} from 'lucide-react';
import { 
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

// --- MOCK DATA ---
const complianceOverviewData = [
  { name: 'Passing Controls', value: 84, color: '#10b981' }, // Green
  { name: 'Failing / Breached', value: 7, color: '#ef4444' }, // Red
  { name: 'Evidence Pending', value: 12, color: '#f59e0b' }, // Amber
];

const initialControls = [
  { id: 'CC6.1', name: 'Logical Access Deprovisioning', status: 'Failing', evidence: 'Missing Workday termination proofs', jira: 'AUD-104', owner: 'IAM Team' },
  { id: 'CC6.2', name: 'User Authentication (MFA)', status: 'Passing', evidence: 'Okta API sync continuous', jira: 'AUD-105', owner: 'IAM Team' },
  { id: 'CC7.1', name: 'Vulnerability Scanning', status: 'Failing', evidence: '3 Critical SLAs breached', jira: 'AUD-112', owner: 'DevSecOps' },
  { id: 'CC8.1', name: 'Change Management Approvals', status: 'Pending', evidence: 'Awaiting PR sampling data', jira: 'AUD-118', owner: 'Platform' },
  { id: 'CC9.2', name: 'Incident Response Plans', status: 'Passing', evidence: 'SEV-1 Post-mortems attached', jira: 'AUD-120', owner: 'SRE Team' },
];

const evidenceLog = [
  { time: '10 mins ago', action: 'Auto-collected PR #4092 Approval Logs', mappedTo: 'CC8.1', status: 'Success' },
  { time: '1 hour ago', action: 'AWS IAM Policy Diff generated', mappedTo: 'CC6.3', status: 'Success' },
  { time: '2 hours ago', action: 'Vulnerability SLA Check Failed', mappedTo: 'CC7.1', status: 'Flagged' },
  { time: 'Yesterday', action: 'Uploaded Quarterly Access Review', mappedTo: 'CC6.1', status: 'Pending Review' },
];

export default function ComplianceTab() {
  const [controls, setControls] = useState(initialControls);
  const [searchTerm, setSearchTerm] = useState('');

  const handleRequestEvidence = (id) => {
    setControls(controls.map(c => 
      c.id === id ? { ...c, status: 'Pending', evidence: 'Jira sub-task created for owner' } : c
    ));
  };

  const filteredControls = controls.filter(c => 
    c.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-8">
      {/* HEADER SECTION */}
      <div className="flex justify-between items-center bg-gray-900 text-white p-6 rounded-xl shadow-lg border-b-4 border-teal-500">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <FileCheck size={32} className="text-teal-400" /> 
            Compliance & SOC2 Readiness
          </h2>
          <p className="text-gray-400 mt-2 text-sm max-w-2xl">
            Automated continuous compliance monitoring. Jira acts as the single source of truth for auditor evidence collection.
          </p>
        </div>
        <div className="bg-teal-900/40 px-5 py-3 rounded-lg border border-teal-700/50 flex flex-col items-end">
          <div className="text-xs text-teal-300 uppercase font-semibold mb-1">SOC2 Type II Status</div>
          <div className="flex items-center gap-2 font-bold text-lg text-teal-400">
            <ShieldCheck size={20} /> 81.5% Audit Ready
          </div>
        </div>
      </div>

      {/* KPI METRICS */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
            <CheckCircle2 size={16} className="text-green-600"/> Monitored Controls
          </h3>
          <div className="text-3xl font-black text-gray-800">103</div>
          <div className="text-sm text-green-600 mt-2 font-medium">Mapped to Trust Services Criteria</div>
        </div>
        
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
            <XCircle size={16} className="text-red-500"/> Failing Controls
          </h3>
          <div className="text-3xl font-black text-red-600">7</div>
          <div className="text-sm text-red-600 mt-2 font-medium">Require immediate remediation</div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
            <UploadCloud size={16} className="text-blue-500"/> Auto-Collected Evidence
          </h3>
          <div className="text-3xl font-black text-gray-800">1,240</div>
          <div className="text-sm text-gray-500 mt-2 font-medium">Artifacts attached to Jira via API</div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
            <Clock size={16} className="text-amber-500"/> Auditor Review Date
          </h3>
          <div className="text-3xl font-black text-gray-800">14 Days</div>
          <div className="text-sm text-gray-500 mt-2 font-medium">Observation period ends Nov 1st</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* PIE CHART: COMPLIANCE POSTURE */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-md font-bold text-gray-800 mb-2">SOC2 Posture Overview</h3>
          <p className="text-xs text-gray-500 mb-4">Real-time control status based on Jira task resolutions.</p>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie 
                  data={complianceOverviewData} 
                  cx="50%" cy="50%" 
                  innerRadius={65} outerRadius={85} 
                  paddingAngle={5} 
                  dataKey="value"
                >
                  {complianceOverviewData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* INTERACTIVE TABLE: CONTROL MATRIX */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 col-span-2 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                Continuous Control Matrix
              </h3>
              <p className="text-sm text-gray-500 mt-1">Trust Services Criteria mapped to specific Jira Audit Epics.</p>
            </div>
            
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search control (e.g. CC6.1)..." 
                className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <div className="overflow-x-auto border border-gray-100 rounded-lg flex-grow">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
                <tr>
                  <th className="p-3 font-semibold">TSC ID</th>
                  <th className="p-3 font-semibold">Control Description</th>
                  <th className="p-3 font-semibold">Status</th>
                  <th className="p-3 font-semibold">Evidence State</th>
                  <th className="p-3 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredControls.map((control) => (
                  <tr key={control.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-3 font-mono font-bold text-gray-800">{control.id}</td>
                    <td className="p-3 font-medium text-gray-600">
                      <div>{control.name}</div>
                      <div className="text-[10px] text-gray-400 font-mono mt-0.5">Epic: <span className="text-[var(--jira-blue)] cursor-pointer hover:underline">{control.jira}</span> • {control.owner}</div>
                    </td>
                    <td className="p-3">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1 w-max ${
                        control.status === 'Failing' ? 'bg-red-100 text-red-800' : 
                        control.status === 'Passing' ? 'bg-green-100 text-green-800' : 
                        'bg-amber-100 text-amber-800'
                      }`}>
                        {control.status === 'Failing' && <XCircle size={12}/>}
                        {control.status === 'Passing' && <CheckCircle2 size={12}/>}
                        {control.status === 'Pending' && <Clock size={12}/>}
                        {control.status}
                      </span>
                    </td>
                    <td className="p-3 text-gray-500 text-xs">{control.evidence}</td>
                    <td className="p-3 text-right">
                      {control.status === 'Failing' ? (
                        <button 
                          onClick={() => handleRequestEvidence(control.id)}
                          className="bg-gray-900 text-white px-3 py-1.5 rounded text-xs font-bold hover:bg-gray-700 transition shadow-sm"
                        >
                          Ping Owner
                        </button>
                      ) : control.status === 'Pending' ? (
                        <span className="inline-flex items-center gap-1 text-gray-500 text-[10px] font-bold uppercase tracking-wider">
                          Task Assigned
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-teal-600 text-[10px] font-bold uppercase tracking-wider">
                          <FileText size={14}/> Artifacts Ready
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* AUTOMATED EVIDENCE FEED */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-md font-bold text-gray-800 flex items-center gap-2 mb-4">
          <Activity size={18} className="text-blue-500" /> Evidence Automation Feed
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {evidenceLog.map((log, i) => (
            <div key={i} className="flex gap-3 border border-gray-100 rounded-lg p-3 bg-gray-50/50">
              <div className={`mt-0.5 ${log.status === 'Success' ? 'text-green-500' : log.status === 'Flagged' ? 'text-red-500' : 'text-amber-500'}`}>
                {log.status === 'Success' ? <CheckCircle2 size={16}/> : log.status === 'Flagged' ? <XCircle size={16}/> : <Clock size={16}/>}
              </div>
              <div className="flex-grow">
                <div className="text-sm font-bold text-gray-800">{log.action}</div>
                <div className="text-xs text-gray-500 flex justify-between items-center mt-1">
                  <span className="font-mono text-[var(--jira-blue)] flex items-center gap-1">Mapped to {log.mappedTo} <ArrowRight size={10}/></span>
                  <span>{log.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
