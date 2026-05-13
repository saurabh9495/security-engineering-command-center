import React, { useState } from 'react';
import { 
  Activity, TrendingUp, AlertOctagon, Users, Target, 
  CalendarDays, BatteryWarning, ArrowRight, ShieldAlert,
  Flame
} from 'lucide-react';
import { 
  ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Bar
} from 'recharts';

// --- MOCK DATA ---
const sprintScopeData = [
  { day: 'Day 1', initial: 100, added: 0, completed: 5, expectedBurn: 10 },
  { day: 'Day 3', initial: 100, added: 15, completed: 20, expectedBurn: 30 },
  { day: 'Day 5', initial: 100, added: 25, completed: 35, expectedBurn: 50 },
  { day: 'Day 7', initial: 100, added: 35, completed: 55, expectedBurn: 70 },
  { day: 'Day 10', initial: 100, added: 40, completed: 70, expectedBurn: 90 },
  { day: 'Day 12', initial: 100, added: 40, completed: 82, expectedBurn: 100 },
];

const teamWorkload = [
  { dev: 'Sarah J.', role: 'SecEng', assignedPts: 45, capacity: 30, status: 'Overloaded', tickets: 12 },
  { dev: 'Mike T.', role: 'DevOps', assignedPts: 28, capacity: 35, status: 'Optimal', tickets: 5 },
  { dev: 'Alex R.', role: 'Backend', assignedPts: 15, capacity: 35, status: 'Underutilized', tickets: 3 },
  { dev: 'Emma W.', role: 'SecEng', assignedPts: 42, capacity: 30, status: 'Overloaded', tickets: 9 },
];

const initialSpillover = [
  { id: 'SEC-3092', summary: 'Implement OAuth 2.0 Rotation', sprints: 4, points: 13, owner: 'Sarah J.' },
  { id: 'SEC-3105', summary: 'Audit all S3 Bucket Policies', sprints: 3, points: 8, owner: 'Alex R.' },
  { id: 'INF-882', summary: 'Upgrade Kubernetes Cluster', sprints: 3, points: 21, owner: 'Mike T.' },
];

export default function SprintIntelligenceTab() {
  const [spillovers, setSpillovers] = useState(initialSpillover);
  const [sprintState, setSprintState] = useState('At Risk'); // 'At Risk', 'Rebalanced'

  const handleRebalance = () => {
    setSprintState('Rebalanced');
    // Simulate removing spillovers or reassigning
    setSpillovers(spillovers.filter(s => s.points < 10));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-8">
      {/* HEADER SECTION */}
      <div className="flex justify-between items-center bg-fuchsia-900 text-white p-6 rounded-xl shadow-lg border-b-4 border-fuchsia-500">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <Activity size={32} className="text-fuchsia-400" /> 
            Sprint Intelligence & Predictability
          </h2>
          <p className="text-fuchsia-200 mt-2 text-sm max-w-2xl">
            Detect scope creep, developer burnout, and chronic spillover using advanced statistical models on Jira Sprint data.
          </p>
        </div>
        <div className={`px-5 py-3 rounded-lg border flex flex-col items-end transition-colors ${
          sprintState === 'At Risk' ? 'bg-red-900/40 border-red-500/50' : 'bg-green-900/40 border-green-500/50'
        }`}>
          <div className={`text-xs uppercase font-semibold mb-1 ${sprintState === 'At Risk' ? 'text-red-300' : 'text-green-300'}`}>
            Sprint 42 Forecast
          </div>
          <div className={`flex items-center gap-2 font-bold text-lg ${sprintState === 'At Risk' ? 'text-red-400 animate-pulse' : 'text-green-400'}`}>
            {sprintState === 'At Risk' ? <AlertOctagon size={20} /> : <Target size={20} />} 
            {sprintState === 'At Risk' ? 'High Risk of Missing Goal' : 'On Track'}
          </div>
        </div>
      </div>

      {/* KPI METRICS */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
            <TrendingUp size={16} className="text-orange-500"/> Scope Creep
          </h3>
          <div className="text-3xl font-black text-gray-800">+40%</div>
          <div className="text-sm text-red-600 mt-2 font-medium flex items-center gap-1">
            40 Story Points added mid-sprint
          </div>
        </div>
        
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
            <BatteryWarning size={16} className="text-red-500"/> Burnout Risk
          </h3>
          <div className="text-3xl font-black text-gray-800">2 Devs</div>
          <div className="text-sm text-red-600 mt-2 font-medium">Assigned {'>'} 120% Capacity</div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
            <CalendarDays size={16} className="text-purple-500"/> Chronic Spillover
          </h3>
          <div className="text-3xl font-black text-gray-800">3 Epics</div>
          <div className="text-sm text-gray-500 mt-2 font-medium">Rolling over for 3+ sprints</div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
            <Target size={16} className="text-blue-500"/> Completion Forecast
          </h3>
          <div className="text-3xl font-black text-blue-600">68%</div>
          <div className="text-sm text-gray-500 mt-2 font-medium">Based on historical velocity</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* CHART: SCOPE TRAJECTORY */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 col-span-2 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-lg font-bold text-gray-800">Advanced Scope Trajectory</h3>
              <p className="text-sm text-gray-500">Visualizing how scope creep outpaces development velocity.</p>
            </div>
          </div>
          <div className="h-72 flex-grow">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={sprintScopeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAdded" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="day" stroke="#9ca3af" fontSize={12} />
                <YAxis stroke="#9ca3af" fontSize={12} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Legend />
                
                <Line type="stepAfter" dataKey="initial" name="Initial Scope Commitment" stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                <Area type="monotone" dataKey="added" name="Scope Creep (Added pts)" fill="url(#colorAdded)" stroke="#f97316" strokeWidth={2} />
                <Bar dataKey="completed" name="Actual Completed" fill="#10b981" barSize={20} radius={[4, 4, 0, 0]} />
                <Line type="monotone" dataKey="expectedBurn" name="Ideal Burn" stroke="#3b82f6" strokeWidth={3} dot={false} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* WORKLOAD ANALYZER */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col">
          <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-2">
            <Users size={20} className="text-fuchsia-500" /> Workload Analyzer
          </h3>
          <p className="text-xs text-gray-500 mb-6">Assigned points vs Historical capacity</p>
          
          <div className="space-y-5 flex-grow">
            {teamWorkload.map((dev, i) => {
              const overloadPercent = Math.round((dev.assignedPts / dev.capacity) * 100);
              const isOver = overloadPercent > 100;
              
              return (
                <div key={i} className="relative">
                  <div className="flex justify-between items-end mb-1">
                    <div>
                      <span className="font-bold text-gray-800">{dev.dev}</span>
                      <span className="text-[10px] text-gray-500 ml-2">{dev.role} ({dev.tickets} tickets)</span>
                    </div>
                    <span className={`text-xs font-black ${isOver ? 'text-red-600' : 'text-green-600'}`}>
                      {overloadPercent}%
                    </span>
                  </div>
                  
                  <div className="w-full bg-gray-100 rounded-full h-2.5 relative">
                    {/* Capacity Marker */}
                    <div className="absolute top-0 bottom-0 border-l-2 border-black z-10" style={{ left: '100%' }}></div>
                    
                    {/* Assigned Bar */}
                    <div className={`h-2.5 rounded-full ${isOver ? 'bg-red-500' : 'bg-green-500'}`} style={{ width: `${Math.min(overloadPercent, 100)}%` }}></div>
                  </div>
                  
                  {isOver && (
                    <div className="text-[10px] text-red-500 font-bold mt-1 flex items-center gap-1">
                      <Flame size={10} /> +{dev.assignedPts - dev.capacity} pts over capacity
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* INTERACTIVE TABLE: CHRONIC SPILLOVER */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <ShieldAlert size={20} className="text-orange-500" /> Chronic Spillover Watchlist
            </h3>
            <p className="text-sm text-gray-500 mt-1">High-effort security tasks that keep rolling over into the next sprint.</p>
          </div>
          
          {sprintState === 'At Risk' ? (
            <button 
              onClick={handleRebalance}
              className="bg-fuchsia-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-fuchsia-500 transition shadow-sm flex items-center gap-2"
            >
              <Activity size={16}/> Suggest Re-balance
            </button>
          ) : (
            <span className="inline-flex items-center gap-2 text-green-600 font-bold px-4 py-2 bg-green-50 rounded-lg border border-green-200">
              <CheckCircle2 size={18}/> Sprint Rebalanced
            </span>
          )}
        </div>
        
        <div className="overflow-x-auto border border-gray-100 rounded-lg flex-grow">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
              <tr>
                <th className="p-4 font-semibold">Issue Key</th>
                <th className="p-4 font-semibold">Summary</th>
                <th className="p-4 font-semibold">Owner</th>
                <th className="p-4 font-semibold">Points</th>
                <th className="p-4 font-semibold">Sprints Rolled</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {spillovers.map((spill) => (
                <tr key={spill.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-bold text-[var(--jira-blue)]">{spill.id}</td>
                  <td className="p-4 font-medium text-gray-800">{spill.summary}</td>
                  <td className="p-4 text-gray-600">{spill.owner}</td>
                  <td className="p-4">
                    <span className="bg-gray-100 text-gray-800 font-bold px-2 py-1 rounded text-xs">
                      {spill.points}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-1">
                      {[...Array(spill.sprints)].map((_, i) => (
                        <div key={i} className="w-2 h-4 bg-orange-400 rounded-sm"></div>
                      ))}
                      <span className="ml-2 text-xs font-bold text-orange-600">{spill.sprints} Sprints</span>
                    </div>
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
