import React, { useState } from 'react';
import { 
  Database, Lock, Workflow, Trash2, Archive, AlertCircle, 
  CheckCircle2, Settings, Search, RefreshCw, FileWarning, ArrowRight
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';

// --- MOCK DATA ---
const schemaSprawlData = [
  { project: 'IT Service Desk', usedFields: 12, unusedFields: 85 },
  { project: 'Core Platform', usedFields: 45, unusedFields: 12 },
  { project: 'HR Onboarding', usedFields: 8, unusedFields: 42 },
  { project: 'Mobile App', usedFields: 22, unusedFields: 5 },
];

const initialCleanupTasks = [
  { id: 'CF-1092', type: 'Custom Field', name: 'Legacy Approval Status', unusedSince: '2023-01-15', projectCount: 14, status: 'Flagged' },
  { id: 'CF-1044', type: 'Custom Field', name: 'Vendor ID (Old)', unusedSince: '2023-06-22', projectCount: 8, status: 'Flagged' },
  { id: 'WF-082', type: 'Workflow', name: 'Complex QA Process V1', unusedSince: '2024-02-10', projectCount: 2, status: 'Archived' },
  { id: 'SC-11', type: 'Screen Scheme', name: 'Default Bug Screen (Copy)', unusedSince: '2022-11-05', projectCount: 0, status: 'Flagged' },
];

const permissionRisks = [
  { project: 'INTERNAL-WIKI', issue: 'Project granted "Browse" to [Anyone]', risk: 'Critical', action: 'Revoke Public Access' },
  { project: 'FINANCE-OPS', issue: 'Overly permissive "Administer Project" role', risk: 'High', action: 'Audit Group Members' },
  { project: 'DEV-SANDBOX', issue: 'Missing issue-level security scheme', risk: 'Medium', action: 'Apply Default Scheme' },
];

export default function JiraAuditTab() {
  const [tasks, setTasks] = useState(initialCleanupTasks);
  const [searchTerm, setSearchTerm] = useState('');
  const [isScanning, setIsScanning] = useState(false);

  const handleArchive = (id) => {
    setTasks(tasks.map(t => 
      t.id === id ? { ...t, status: 'Archived' } : t
    ));
  };

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => setIsScanning(false), 2000);
  };

  const filteredTasks = tasks.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-8">
      {/* HEADER SECTION */}
      <div className="flex justify-between items-center bg-slate-900 text-white p-6 rounded-xl shadow-lg border-b-4 border-slate-500">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <Database size={32} className="text-slate-400" /> 
            Jira Meta-Data Analyzer
          </h2>
          <p className="text-slate-400 mt-2 text-sm max-w-2xl">
            Audit your Atlassian footprint. Detect schema sprawl, workflow bottlenecks, and hidden permission risks.
          </p>
        </div>
        <button 
          onClick={handleScan}
          disabled={isScanning}
          className="bg-slate-800 border border-slate-700 px-5 py-3 rounded-lg flex items-center gap-2 hover:bg-slate-700 transition"
        >
          <RefreshCw size={20} className={`text-slate-300 ${isScanning ? 'animate-spin' : ''}`} />
          {isScanning ? 'Analyzing REST API...' : 'Run Full Instance Audit'}
        </button>
      </div>

      {/* KPI METRICS */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
            <Settings size={16} className="text-blue-500"/> Total Custom Fields
          </h3>
          <div className="text-3xl font-black text-gray-800">412</div>
          <div className="text-sm text-red-600 mt-2 font-medium flex items-center gap-1">
            <AlertCircle size={14}/> 144 Unused (35%)
          </div>
        </div>
        
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
            <Workflow size={16} className="text-purple-500"/> Workflow Bottlenecks
          </h3>
          <div className="text-3xl font-black text-gray-800">8</div>
          <div className="text-sm text-gray-500 mt-2 font-medium">Workflows {'>'} 15 transitions</div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
            <Lock size={16} className="text-red-500"/> Permission Risks
          </h3>
          <div className="text-3xl font-black text-red-600">3</div>
          <div className="text-sm text-red-600 mt-2 font-medium">Projects exposed to [Anyone]</div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
            <Trash2 size={16} className="text-amber-500"/> Orphaned Screens
          </h3>
          <div className="text-3xl font-black text-gray-800">22</div>
          <div className="text-sm text-gray-500 mt-2 font-medium">Not mapped to any scheme</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* CHART: SCHEMA SPRAWL */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 col-span-2 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-lg font-bold text-gray-800">Schema Sprawl by Project</h3>
              <p className="text-sm text-gray-500">Comparing active fields vs legacy clutter slowing down instance performance.</p>
            </div>
          </div>
          <div className="h-64 flex-grow">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={schemaSprawlData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="project" stroke="#9ca3af" fontSize={12} />
                <YAxis stroke="#9ca3af" fontSize={12} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Legend />
                <Bar dataKey="usedFields" name="Actively Used Fields" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="unusedFields" name="Unused Fields (Clutter)" fill="#f43f5e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* PERMISSION RISKS WIDGET */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col">
          <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-4">
            <FileWarning size={20} className="text-red-500" /> High-Risk Permissions
          </h3>
          <div className="space-y-4 flex-grow">
            {permissionRisks.map((risk, i) => (
              <div key={i} className="border-l-4 border-red-500 bg-red-50/30 p-3 rounded-r-lg">
                <div className="flex justify-between items-start mb-1">
                  <span className="font-mono text-xs font-bold text-gray-800">{risk.project}</span>
                  <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                    risk.risk === 'Critical' ? 'bg-red-200 text-red-800' : 
                    risk.risk === 'High' ? 'bg-orange-200 text-orange-800' : 'bg-yellow-200 text-yellow-800'
                  }`}>
                    {risk.risk}
                  </span>
                </div>
                <div className="text-sm text-gray-700 font-medium mb-2">{risk.issue}</div>
                <button className="text-xs font-bold text-[var(--jira-blue)] hover:underline flex items-center gap-1">
                  {risk.action} <ArrowRight size={12}/>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* INTERACTIVE TABLE: CLEANUP ACTION CENTER */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <Archive size={20} className="text-slate-500" /> Automated Cleanup Center
            </h3>
            <p className="text-sm text-gray-500 mt-1">Safely archive unused fields, screens, and workflows via API without database manipulation.</p>
          </div>
          
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by name or type..." 
              className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent w-64"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        <div className="overflow-x-auto border border-gray-100 rounded-lg flex-grow">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
              <tr>
                <th className="p-4 font-semibold">Config Type</th>
                <th className="p-4 font-semibold">Asset Name</th>
                <th className="p-4 font-semibold">Unused Since</th>
                <th className="p-4 font-semibold">Mapped Projects</th>
                <th className="p-4 font-semibold text-right">Admin Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredTasks.map((task) => (
                <tr key={task.id} className={`hover:bg-gray-50 transition-colors ${task.status === 'Archived' ? 'bg-slate-50 opacity-75' : ''}`}>
                  <td className="p-4">
                    <span className="font-mono text-xs font-bold text-slate-700 bg-slate-100 px-2 py-1 rounded border border-slate-200 uppercase tracking-wider">
                      {task.type}
                    </span>
                  </td>
                  <td className="p-4 font-bold text-gray-800">{task.name}</td>
                  <td className="p-4 text-gray-600 flex items-center gap-2 pt-5">
                    <AlertCircle size={14} className="text-amber-500"/> {task.unusedSince}
                  </td>
                  <td className="p-4 text-gray-500">{task.projectCount} Projects</td>
                  <td className="p-4 text-right">
                    {task.status === 'Flagged' ? (
                      <button 
                        onClick={() => handleArchive(task.id)}
                        className="bg-white text-slate-700 border border-slate-300 px-3 py-1.5 rounded text-xs font-bold hover:bg-slate-100 transition shadow-sm flex items-center gap-1 ml-auto"
                      >
                        <Archive size={14}/> Archive Asset
                      </button>
                    ) : (
                      <span className="inline-flex items-center justify-end gap-1 text-slate-500 text-xs font-bold px-3 py-1.5 w-full">
                        <CheckCircle2 size={14}/> Safely Archived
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
  );
}
