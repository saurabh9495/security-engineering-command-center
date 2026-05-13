import React, { useState } from 'react';
import { 
  Network, Link2, AlertCircle, ShieldAlert, Share2, 
  Send, ArrowRight, ArrowDown, Activity, Clock
} from 'lucide-react';

// --- MOCK DATA ---
const blockerChains = [
  {
    target: { id: 'APP-102', title: 'Launch Single Sign-On (SSO)', team: 'Frontend' },
    status: 'Blocked',
    blockers: [
      { id: 'SEC-409', title: 'Approve Okta integration scope', team: 'Security', status: 'In Review' },
      { id: 'INF-221', title: 'Provision production Redis cache', team: 'Platform', status: 'To Do' }
    ]
  },
  {
    target: { id: 'BILL-44', title: 'Stripe API Migration', team: 'Billing' },
    status: 'Blocked',
    blockers: [
      { id: 'SEC-412', title: 'PCI Compliance Sign-off', team: 'Compliance', status: 'Blocked' }
    ]
  }
];

const criticalDependencies = [
  { id: 'SEC-412', summary: 'PCI Compliance Sign-off', project: 'Compliance', blockingCount: 4, age: '14 Days', status: 'Flagged' },
  { id: 'INF-221', summary: 'Provision production Redis cache', project: 'Platform', blockingCount: 3, age: '5 Days', status: 'Flagged' },
  { id: 'CORE-90', summary: 'Deprecate v1 Authentication API', project: 'Core Backend', blockingCount: 2, age: '30 Days', status: 'Escalated' },
];

export default function DependencyMapTab() {
  const [dependencies, setDependencies] = useState(criticalDependencies);

  const handlePing = (id) => {
    setDependencies(dependencies.map(d => 
      d.id === id ? { ...d, status: 'Pinged Owner' } : d
    ));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-8">
      {/* HEADER SECTION */}
      <div className="flex justify-between items-center bg-cyan-900 text-white p-6 rounded-xl shadow-lg border-b-4 border-cyan-400">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <Network size={32} className="text-cyan-400" /> 
            Cross-Project Dependency Mapping
          </h2>
          <p className="text-cyan-100 mt-2 text-sm max-w-2xl">
            Visualize "Blocks" / "Is Blocked By" issue links across different Jira projects to identify organizational bottlenecks.
          </p>
        </div>
        <div className="bg-cyan-800/50 px-5 py-3 rounded-lg border border-cyan-700 flex flex-col items-end">
          <div className="text-xs text-cyan-300 uppercase font-semibold mb-1">Network Analysis</div>
          <div className="flex items-center gap-2 font-bold text-lg text-cyan-400">
            <Share2 size={20} /> 142 Active Link Graphs
          </div>
        </div>
      </div>

      {/* KPI METRICS */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
            <Link2 size={16} className="text-blue-500"/> Total Issue Links
          </h3>
          <div className="text-3xl font-black text-gray-800">4,205</div>
          <div className="text-sm text-gray-500 mt-2 font-medium">Mapped across 12 projects</div>
        </div>
        
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center border-l-4 border-l-red-500">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
            <ShieldAlert size={16} className="text-red-500"/> Critical Blockers
          </h3>
          <div className="text-3xl font-black text-gray-800">12</div>
          <div className="text-sm text-red-600 mt-2 font-medium flex items-center gap-1">
            Blocking {'>'} 2 downstream issues
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
            <Activity size={16} className="text-amber-500"/> Circular Dependencies
          </h3>
          <div className="text-3xl font-black text-gray-800">2</div>
          <div className="text-sm text-amber-600 mt-2 font-medium">Detected & flagged for review</div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
            <Clock size={16} className="text-green-500"/> Avg Block Resolution
          </h3>
          <div className="text-3xl font-black text-gray-800">4.2d</div>
          <div className="text-sm text-green-600 mt-2 font-medium">Down from 6.5d last month</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* VISUAL BLOCKER CHAINS */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
            <Network size={20} className="text-cyan-500" /> Active Blocker Chains
          </h3>
          
          <div className="space-y-8">
            {blockerChains.map((chain, i) => (
              <div key={i} className="relative">
                {/* Target Issue */}
                <div className="bg-gray-50 border border-gray-200 p-4 rounded-lg flex justify-between items-center z-10 relative shadow-sm">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-[var(--jira-blue)]">{chain.target.id}</span>
                      <span className="text-xs bg-red-100 text-red-800 px-2 py-0.5 rounded font-bold">{chain.status}</span>
                    </div>
                    <div className="font-medium text-gray-800 text-sm">{chain.target.title}</div>
                  </div>
                  <div className="text-xs font-mono text-gray-500 bg-white px-2 py-1 border rounded">{chain.target.team} Team</div>
                </div>

                {/* Connecting Lines & Blockers */}
                <div className="pl-6 pt-4 space-y-4 border-l-2 border-dashed border-red-300 ml-6 relative">
                  {chain.blockers.map((blocker, j) => (
                    <div key={j} className="relative flex items-center gap-4">
                      <div className="absolute -left-[25px] w-6 border-b-2 border-dashed border-red-300"></div>
                      <ArrowRight size={16} className="text-red-400 absolute -left-1 bg-white" />
                      
                      <div className={`flex-grow p-3 rounded-lg border flex justify-between items-center shadow-sm ${
                        blocker.status === 'Blocked' ? 'bg-red-50 border-red-200' : 'bg-white border-gray-200'
                      }`}>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold text-[var(--jira-blue)] text-xs">{blocker.id}</span>
                            <span className="text-[10px] text-gray-500 uppercase tracking-wider">{blocker.status}</span>
                          </div>
                          <div className="font-medium text-gray-700 text-sm">{blocker.title}</div>
                        </div>
                        <div className="text-xs font-mono text-gray-500 bg-gray-50 px-2 py-1 border rounded">{blocker.team} Team</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* INTERACTIVE TABLE: BOTTLENECKS */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <AlertCircle size={20} className="text-red-500" /> Organizational Bottlenecks
              </h3>
              <p className="text-sm text-gray-500 mt-1">Issues blocking multiple downstream teams.</p>
            </div>
          </div>
          
          <div className="overflow-x-auto border border-gray-100 rounded-lg flex-grow">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
                <tr>
                  <th className="p-4 font-semibold">Blocker Ticket</th>
                  <th className="p-4 font-semibold text-center">Downstream Blocks</th>
                  <th className="p-4 font-semibold">Age</th>
                  <th className="p-4 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {dependencies.map((dep) => (
                  <tr key={dep.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4">
                      <div className="font-bold text-[var(--jira-blue)]">{dep.id}</div>
                      <div className="text-xs text-gray-800 font-medium mt-1 truncate w-48">{dep.summary}</div>
                      <div className="text-[10px] text-gray-400 font-mono mt-1">Project: {dep.project}</div>
                    </td>
                    <td className="p-4 text-center">
                      <span className="bg-red-100 text-red-800 font-black px-3 py-1.5 rounded-full text-sm inline-flex items-center gap-1 border border-red-200">
                        {dep.blockingCount} <Link2 size={12}/>
                      </span>
                    </td>
                    <td className="p-4 text-gray-600 font-mono">{dep.age}</td>
                    <td className="p-4 text-right">
                      {dep.status === 'Flagged' || dep.status === 'Escalated' ? (
                        <button 
                          onClick={() => handlePing(dep.id)}
                          className="bg-white text-cyan-700 border border-cyan-200 px-3 py-1.5 rounded text-xs font-bold hover:bg-cyan-50 transition shadow-sm flex items-center gap-1 ml-auto"
                        >
                          <Send size={14}/> Ping Owner
                        </button>
                      ) : (
                        <span className="inline-flex items-center justify-end gap-1 text-cyan-600 text-xs font-bold px-3 py-1.5 w-full">
                          <CheckCircle2 size={14}/> Notified
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="mt-6 bg-cyan-50 p-4 rounded-lg border border-cyan-100 text-sm text-cyan-900 flex gap-3">
            <Share2 size={24} className="text-cyan-500 shrink-0"/>
            <div>
              <strong>Graph API Potential:</strong> Forge Apps can query the Jira issue links API to build massive D3.js or Cytoscape.js interactive network graphs. This basic view proves the concept of exposing that relationship data.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
