import React, { useState, useEffect } from 'react';
import { 
  Radar, ShieldAlert, Terminal, Database, Crosshair, 
  Activity, WifiOff, Search, ArrowRight, ShieldCheck, Play
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

// --- MOCK DATA ---
const iocIngestionData = [
  { time: '00:00', iocs: 120 },
  { time: '04:00', iocs: 350 },
  { time: '08:00', iocs: 800 },
  { time: '12:00', iocs: 2100 },
  { time: '16:00', iocs: 4200 },
  { time: '20:00', iocs: 3800 },
];

const initialHuntingTasks = [
  { id: 'HUNT-102', target: 'ip-10-0-4-22.ec2.internal', iocType: 'Malicious IP', confidence: '98%', status: 'Investigating', jira: 'SEC-4412' },
  { id: 'HUNT-105', target: 'k8s-worker-node-03', iocType: 'File Hash (SHA256)', confidence: '85%', status: 'Investigating', jira: 'SEC-4415' },
  { id: 'HUNT-108', target: 'vpn-gateway-eu', iocType: 'Known C2 Domain', confidence: '100%', status: 'Isolated', jira: 'SEC-4420' },
  { id: 'HUNT-112', target: 'db-replica-02', iocType: 'Anomalous Auth', confidence: '72%', status: 'Investigating', jira: 'SEC-4425' },
];

const terminalFeed = [
  "[SYSTEM] Initializing Threat Intel Feed (CrowdStrike Falcon API)...",
  "[2026-05-13T00:12:04Z] [+] Ingested 1,204 new malicious file hashes.",
  "[2026-05-13T00:14:22Z] [+] Ingested 45 known Command & Control (C2) domains.",
  "[2026-05-13T00:15:00Z] [!] ALERT: High Confidence C2 Domain 'update-sys-apple.com' detected.",
  "[2026-05-13T00:15:01Z] [*] Querying Jira Asset Management (CMDB) for DNS queries to domain...",
  "[2026-05-13T00:15:05Z] [-] MATCH FOUND: Asset 'vpn-gateway-eu' queried domain 14 times.",
  "[2026-05-13T00:15:06Z] [+] Action: Auto-created Jira Hunting Task SEC-4420. Severity: CRITICAL.",
];

export default function ThreatIntelTab() {
  const [tasks, setTasks] = useState(initialHuntingTasks);
  const [logs, setLogs] = useState(terminalFeed.slice(0, 3));
  const [isScanning, setIsScanning] = useState(false);

  // Simulate terminal typing
  useEffect(() => {
    if (isScanning && logs.length < terminalFeed.length) {
      const timer = setTimeout(() => {
        setLogs(prev => [...prev, terminalFeed[prev.length]]);
      }, 1500);
      return () => clearTimeout(timer);
    } else if (logs.length === terminalFeed.length) {
      setIsScanning(false);
    }
  }, [isScanning, logs]);

  const triggerScan = () => {
    setLogs(["[SYSTEM] Manually triggering global CMDB sweep against latest threat feed..."]);
    setIsScanning(true);
  };

  const handleIsolate = (id) => {
    setTasks(tasks.map(t => 
      t.id === id ? { ...t, status: 'Isolated' } : t
    ));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-8">
      {/* HEADER SECTION */}
      <div className="flex justify-between items-center bg-zinc-900 text-white p-6 rounded-xl shadow-lg border-b-4 border-emerald-500">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <Radar size={32} className="text-emerald-400" /> 
            Threat Intelligence & Hunting
          </h2>
          <p className="text-zinc-400 mt-2 text-sm max-w-2xl">
            Automated correlation between external Threat Feeds (CrowdStrike/Mandiant) and internal Jira CMDB Assets.
          </p>
        </div>
        <div className="flex gap-3">
          <div className="bg-emerald-900/40 px-4 py-2 rounded-lg border border-emerald-700/50 flex flex-col items-center">
            <div className="text-[10px] text-emerald-300 font-bold uppercase tracking-widest mb-1 flex items-center gap-1">
              <Activity size={10} className="animate-pulse"/> Feed Status
            </div>
            <span className="text-sm font-bold text-white">Live Sync</span>
          </div>
          <button 
            onClick={triggerScan}
            disabled={isScanning}
            className={`px-4 py-2 rounded-lg border font-bold text-sm flex items-center gap-2 transition-all ${
              isScanning 
                ? 'bg-zinc-800 border-zinc-700 text-zinc-500 cursor-not-allowed' 
                : 'bg-emerald-600 border-emerald-500 text-white hover:bg-emerald-500 hover:shadow-[0_0_15px_rgba(16,185,129,0.4)]'
            }`}
          >
            {isScanning ? <Activity size={16} className="animate-spin"/> : <Play size={16}/>}
            {isScanning ? 'Sweeping CMDB...' : 'Force Global Sweep'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* TERMINAL FEED */}
        <div className="bg-zinc-950 p-5 rounded-xl shadow-lg border border-zinc-800 col-span-2 flex flex-col relative overflow-hidden font-mono text-sm h-80">
          <div className="absolute top-0 left-0 w-full h-8 bg-zinc-900 border-b border-zinc-800 flex items-center px-4 gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-zinc-500 text-xs ml-2">threat-intel-daemon.sh</span>
          </div>
          <div className="mt-8 flex-grow overflow-y-auto space-y-2 text-emerald-400 custom-scrollbar pr-2">
            {logs.map((log, i) => (
              <div key={i} className={`
                ${log.includes('ALERT') ? 'text-red-400 font-bold' : ''}
                ${log.includes('MATCH FOUND') ? 'text-yellow-400 font-bold' : ''}
                ${log.includes('Action:') ? 'text-purple-400 font-bold' : ''}
              `}>
                {log}
              </div>
            ))}
            {isScanning && <div className="text-emerald-400 animate-pulse">_</div>}
          </div>
        </div>

        {/* FEED METRICS */}
        <div className="flex flex-col gap-4">
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
              <Crosshair size={16} className="text-purple-500"/> Ingested IoCs (24h)
            </h3>
            <div className="text-3xl font-black text-gray-800">12,492</div>
            <div className="text-sm text-green-600 mt-2 font-medium flex items-center gap-1">
              <Activity size={16}/> Filtered by high confidence
            </div>
          </div>
          
          <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex-grow flex flex-col">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
              <Database size={16} className="text-blue-500"/> Ingestion Velocity
            </h3>
            <div className="h-full min-h-[120px] w-full mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={iocIngestionData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorIoc" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <YAxis hide domain={['auto', 'auto']} />
                  <Tooltip contentStyle={{ fontSize: '12px' }} />
                  <Area type="monotone" dataKey="iocs" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorIoc)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* INTERACTIVE TABLE: HUNTING TASKS */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <ShieldAlert size={20} className="text-red-500" /> Automated Threat Hunting Tasks
            </h3>
            <p className="text-sm text-gray-500 mt-1">Jira tasks auto-generated when an IoC matches an internal CMDB asset.</p>
          </div>
          
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search targets or tickets..." 
              className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent w-64"
            />
          </div>
        </div>
        
        <div className="overflow-x-auto border border-gray-100 rounded-lg flex-grow">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
              <tr>
                <th className="p-4 font-semibold">Hunting Task</th>
                <th className="p-4 font-semibold">Matched Asset (CMDB)</th>
                <th className="p-4 font-semibold">IoC Trigger</th>
                <th className="p-4 font-semibold">Match Confidence</th>
                <th className="p-4 font-semibold text-right">Network Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {tasks.map((task) => (
                <tr key={task.id} className={`hover:bg-gray-50 transition-colors ${task.status === 'Isolated' ? 'bg-orange-50/50' : ''}`}>
                  <td className="p-4">
                    <div>
                      <span className="font-bold text-gray-800">{task.id}</span>
                    </div>
                    <div className="text-xs text-gray-400 font-mono mt-1">Epic: <span className="text-[var(--jira-blue)] hover:underline cursor-pointer">{task.jira}</span></div>
                  </td>
                  <td className="p-4">
                    <span className="font-mono text-xs font-bold text-gray-700 bg-gray-100 px-2 py-1 rounded border border-gray-200">
                      {task.target}
                    </span>
                  </td>
                  <td className="p-4 text-gray-600 font-medium">{task.iocType}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                      parseInt(task.confidence) > 90 ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {task.confidence} Match
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    {task.status === 'Investigating' ? (
                      <button 
                        onClick={() => handleIsolate(task.id)}
                        className="bg-white text-orange-600 border border-orange-200 px-3 py-1.5 rounded text-xs font-bold hover:bg-orange-50 transition shadow-sm flex items-center gap-1 ml-auto"
                      >
                        <WifiOff size={14}/> Network Isolate Asset
                      </button>
                    ) : (
                      <span className="inline-flex items-center justify-end gap-1 text-orange-600 text-xs font-bold px-3 py-1.5 w-full">
                        <ShieldCheck size={14}/> Quarantined via API
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #18181b; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #3f3f46; border-radius: 4px; }
      `}} />
    </div>
  );
}
