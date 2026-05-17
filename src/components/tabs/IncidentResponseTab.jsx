import React, { useState } from 'react';
import { 
  Siren, Activity, Clock, PhoneCall, FileText, CheckCircle2, 
  AlertCircle, Radio, BellRing, ArrowRight
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';

// --- MOCK DATA ---
const mttrData = [
  { month: 'Jan', mttr_sev1: 4.2, mttr_sev2: 12.5, mttd: 0.8 },
  { month: 'Feb', mttr_sev1: 3.8, mttr_sev2: 11.2, mttd: 0.7 },
  { month: 'Mar', mttr_sev1: 3.1, mttr_sev2: 9.5, mttd: 0.5 },
  { month: 'Apr', mttr_sev1: 2.5, mttr_sev2: 8.0, mttd: 0.4 },
  { month: 'May', mttr_sev1: 1.8, mttr_sev2: 6.2, mttd: 0.2 },
];

const initialIncidents = [
  { id: 'INC-9042', title: 'Payment Gateway Timeout (US-East)', sev: 'SEV-1', status: 'Investigating', duration: '45m', onCall: 's.smith (Secondary)', paged: true },
  { id: 'INC-9041', title: 'Redis Cache Latency Spikes', sev: 'SEV-2', status: 'Identified', duration: '2h 15m', onCall: 'j.doe (Primary)', paged: false },
  { id: 'INC-9038', title: 'Intermittent 500s on Reporting API', sev: 'SEV-3', status: 'Open', duration: '5h 10m', onCall: 'Data Team', paged: false },
  { id: 'INC-9037', title: 'Webhook Delivery Delays', sev: 'SEV-3', status: 'Monitoring', duration: '1d 4h', onCall: 'Platform Team', paged: false },
];

const postMortems = [
  { id: 'PM-102', incident: 'INC-8992 (DB Failover)', date: 'Oct 12', author: 'j.doe', status: 'Completed', actions: '4/4 Done' },
  { id: 'PM-105', incident: 'INC-9004 (DNS Outage)', date: 'Oct 18', author: 's.smith', status: 'Reviewing', actions: '2/5 Done' },
  { id: 'PM-108', incident: 'INC-9011 (Stale Config)', date: 'Oct 22', author: 'Unassigned', status: 'Overdue', actions: '0/0 Done' },
];

export default function IncidentResponseTab() {
  const [incidents, setIncidents] = useState(initialIncidents);

  const handleAcknowledge = (id) => {
    setIncidents(incidents.map(inc => 
      inc.id === id ? { ...inc, paged: true, status: 'Acknowledged' } : inc
    ));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-8">
      {/* HEADER SECTION */}
      <div className="flex justify-between items-center bg-gray-900 text-white p-6 rounded-xl shadow-lg border-b-4 border-orange-500">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <Radio size={32} className="text-orange-400" /> 
            Incident Command (SEV 1-3)
          </h2>
          <p className="text-gray-400 mt-2 text-sm max-w-2xl">
            Real-time PagerDuty integration, MTTR analytics, and automated Post-Mortem Jira generation.
          </p>
        </div>
        <div className="bg-red-600/20 px-5 py-3 rounded-lg border border-red-500/50 flex items-center gap-4">
          <div className="relative">
            <BellRing size={24} className="text-red-400 animate-pulse" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-gray-900"></div>
          </div>
          <div>
            <div className="text-xs text-red-300 font-bold uppercase tracking-wider">War Room Active</div>
            <div className="text-sm font-mono text-white">INC-9042 (SEV-1)</div>
          </div>
        </div>
      </div>

      {/* KPI METRICS */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-red-500">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Active SEV-1</h3>
          <div className="text-3xl font-black text-gray-800">1</div>
          <div className="text-sm text-red-600 mt-2 font-medium flex items-center gap-1">
            <Activity size={16}/> Paged 45m ago
          </div>
        </div>
        
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-orange-500">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Active SEV-2 & 3</h3>
          <div className="text-3xl font-black text-gray-800">3</div>
          <div className="text-sm text-gray-500 mt-2 font-medium">Within SLA limits</div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-blue-500">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Global MTTR (SEV-1)</h3>
          <div className="text-3xl font-black text-gray-800">1.8h</div>
          <div className="text-sm text-green-600 mt-2 font-medium">Down 57% this quarter</div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-purple-500">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Post-Mortem Action Items</h3>
          <div className="text-3xl font-black text-gray-800">82%</div>
          <div className="text-sm text-gray-500 mt-2 font-medium">Completed within 14 days</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* INTERACTIVE INCIDENT FEED */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 col-span-2 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <Siren size={20} className="text-red-500" /> Active Incident Response Feed
            </h3>
            <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full font-bold border border-gray-200">
              Syncing with PagerDuty API...
            </span>
          </div>
          
          <div className="space-y-3 flex-grow">
            {incidents.map((inc) => (
              <div key={inc.id} className={`p-4 rounded-lg border transition-all ${
                inc.sev === 'SEV-1' ? 'bg-red-50/30 border-red-200' :
                inc.sev === 'SEV-2' ? 'bg-orange-50/30 border-orange-200' :
                'bg-gray-50 border-gray-200'
              }`}>
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest ${
                        inc.sev === 'SEV-1' ? 'bg-red-600 text-white' :
                        inc.sev === 'SEV-2' ? 'bg-orange-500 text-white' :
                        'bg-yellow-500 text-white'
                      }`}>
                        {inc.sev}
                      </span>
                      <span className="font-mono text-xs font-bold text-[var(--jira-blue)] cursor-pointer hover:underline">{inc.id}</span>
                      <span className="text-xs text-gray-500 flex items-center gap-1"><Clock size={12}/> {inc.duration}</span>
                    </div>
                    <h4 className="font-bold text-gray-800 text-md">{inc.title}</h4>
                  </div>
                  
                  {/* Action Button */}
                  {!inc.paged ? (
                    <button 
                      onClick={() => handleAcknowledge(inc.id)}
                      className="bg-gray-900 text-white px-3 py-1.5 rounded text-xs font-bold hover:bg-gray-700 transition flex items-center gap-2 shadow-sm"
                    >
                      <PhoneCall size={14}/> Page & Acknowledge
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-green-600 text-xs font-bold px-3 py-1.5 bg-green-50 border border-green-200 rounded">
                      <CheckCircle2 size={14}/> Acknowledged
                    </span>
                  )}
                </div>
                
                <div className="flex justify-between items-center border-t border-gray-200/50 pt-3">
                  <div className="text-xs font-medium text-gray-600 flex items-center gap-2">
                    <span className="uppercase text-[10px] tracking-wider text-gray-400">On-Call:</span> 
                    {inc.onCall}
                  </div>
                  <div className="text-xs font-medium text-gray-600 flex items-center gap-2">
                    <span className="uppercase text-[10px] tracking-wider text-gray-400">Status:</span> 
                    <span className={`font-bold ${inc.status === 'Investigating' ? 'text-red-500 animate-pulse' : 'text-gray-700'}`}>
                      {inc.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {/* MTTR CHART */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex-grow">
            <h3 className="text-md font-bold text-gray-800 mb-2">Resolution Time (Hours)</h3>
            <p className="text-xs text-gray-500 mb-4">MTTR & MTTD tracking across SEV levels.</p>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mttrData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.5} />
                  <XAxis dataKey="month" fontSize={10} stroke="#9ca3af" />
                  <YAxis fontSize={10} stroke="#9ca3af" />
                  <Tooltip contentStyle={{ fontSize: '12px', borderRadius: '8px' }} />
                  <Line type="monotone" dataKey="mttr_sev1" name="SEV-1 MTTR" stroke="#ef4444" strokeWidth={3} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="mttr_sev2" name="SEV-2 MTTR" stroke="#f97316" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="mttd" name="Time to Detect" stroke="#94a3b8" strokeDasharray="5 5" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* POST MORTEM TRACKER */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex-grow">
            <h3 className="text-md font-bold text-gray-800 flex items-center gap-2 mb-4">
              <FileText size={18} className="text-blue-500" /> SEV-1 Post-Mortems
            </h3>
            <div className="space-y-4">
              {postMortems.map((pm, i) => (
                <div key={i} className="flex justify-between items-center border-b border-gray-100 last:border-0 pb-3 last:pb-0">
                  <div>
                    <div className="text-sm font-bold text-[var(--jira-blue)] cursor-pointer hover:underline flex items-center gap-1">
                      {pm.id} <ArrowRight size={12} className="text-gray-400"/>
                    </div>
                    <div className="text-xs text-gray-600 mt-1">{pm.incident}</div>
                    <div className="text-xs text-gray-400 mt-1">Owner: {pm.author}</div>
                  </div>
                  <div className="text-right">
                    <div className={`text-xs font-bold px-2 py-1 rounded inline-block ${
                      pm.status === 'Completed' ? 'bg-green-100 text-green-700' :
                      pm.status === 'Reviewing' ? 'bg-blue-100 text-blue-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {pm.status}
                    </div>
                    <div className="text-[10px] text-gray-500 font-mono mt-1">Actions: {pm.actions}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
