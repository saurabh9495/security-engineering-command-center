import React, { useState } from 'react';
import { 
  DollarSign, TrendingUp, PieChart as PieChartIcon, Briefcase, 
  AlertOctagon, DownloadCloud, FileSpreadsheet, Lock, CheckCircle2,
  ArrowRight, RefreshCw
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';

// --- MOCK DATA ---
const burnRateData = [
  { sprint: 'Sprint 38', devCost: 45000, secCost: 12000, infraCost: 8500 },
  { sprint: 'Sprint 39', devCost: 48000, secCost: 15000, infraCost: 9000 },
  { sprint: 'Sprint 40', devCost: 52000, secCost: 11000, infraCost: 12000 },
  { sprint: 'Sprint 41', devCost: 55000, secCost: 18000, infraCost: 15000 },
  { sprint: 'Sprint 42 (Current)', devCost: 22000, secCost: 8000, infraCost: 6000 },
];

const capexOpexData = [
  { name: 'CapEx (R&D / New Features)', value: 65, color: '#3b82f6' }, // Blue
  { name: 'OpEx (Maintenance / Bugs)', value: 35, color: '#f59e0b' }, // Amber
];

const initialEpics = [
  { id: 'CORE-900', summary: 'Microservices Migration Phase 1', budget: 150000, spent: 142000, status: 'At Risk', type: 'CapEx' },
  { id: 'SEC-220', summary: 'Annual Penetration Testing Remediation', budget: 40000, spent: 45500, status: 'Over Budget', type: 'OpEx' },
  { id: 'APP-105', summary: 'iOS App Redesign', budget: 85000, spent: 30000, status: 'On Track', type: 'CapEx' },
];

export default function CostAnalysisTab() {
  const [epics, setEpics] = useState(initialEpics);
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => setIsExporting(false), 2000);
  };

  const handleFreeze = (id) => {
    setEpics(epics.map(e => 
      e.id === id ? { ...e, status: 'Frozen' } : e
    ));
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-8">
      {/* HEADER SECTION */}
      <div className="flex justify-between items-center bg-emerald-900 text-white p-6 rounded-xl shadow-lg border-b-4 border-emerald-500">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <DollarSign size={32} className="text-emerald-400" /> 
            Financial Resource Analytics
          </h2>
          <p className="text-emerald-100 mt-2 text-sm max-w-2xl">
            Translating Jira Worklogs into real-time financial metrics, CapEx capitalization tracking, and Budget Burn rates.
          </p>
        </div>
        <button 
          onClick={handleExport}
          disabled={isExporting}
          className="bg-emerald-800 border border-emerald-700 px-5 py-3 rounded-lg flex items-center gap-2 hover:bg-emerald-700 transition font-bold"
        >
          {isExporting ? <RefreshCw size={20} className="animate-spin text-emerald-300" /> : <FileSpreadsheet size={20} className="text-emerald-300" />}
          {isExporting ? 'Generating CSV...' : 'Export to ERP/Finance'}
        </button>
      </div>

      {/* KPI METRICS */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
            <TrendingUp size={16} className="text-blue-500"/> Q3 Burn Rate
          </h3>
          <div className="text-3xl font-black text-gray-800">$412K</div>
          <div className="text-sm text-red-600 mt-2 font-medium">12% over forecasted budget</div>
        </div>
        
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center border-l-4 border-l-blue-500">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
            <Briefcase size={16} className="text-blue-500"/> Capitalized R&D (CapEx)
          </h3>
          <div className="text-3xl font-black text-gray-800">$265K</div>
          <div className="text-sm text-gray-500 mt-2 font-medium">Derived from "Feature" issue types</div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center border-l-4 border-l-amber-500">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
            <AlertOctagon size={16} className="text-amber-500"/> OpEx Waste
          </h3>
          <div className="text-3xl font-black text-gray-800">$147K</div>
          <div className="text-sm text-gray-500 mt-2 font-medium">Derived from "Bug" and "Debt" types</div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
            <PieChartIcon size={16} className="text-purple-500"/> Missing Worklogs
          </h3>
          <div className="text-3xl font-black text-red-600">420h</div>
          <div className="text-sm text-gray-500 mt-2 font-medium">Unlogged hours this month</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* CHART: SPRINT BURN RATE */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 col-span-2 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-lg font-bold text-gray-800">Sprint Financial Burn by Department</h3>
              <p className="text-sm text-gray-500">Calculated via (User Hourly Rate) × (Jira Logged Hours).</p>
            </div>
          </div>
          <div className="h-64 flex-grow">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={burnRateData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="sprint" stroke="#9ca3af" fontSize={12} />
                <YAxis stroke="#9ca3af" fontSize={12} tickFormatter={(val) => `$${val/1000}k`} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  formatter={(value) => formatCurrency(value)}
                />
                <Legend />
                <Bar dataKey="devCost" name="Engineering Core" stackId="a" fill="#3b82f6" />
                <Bar dataKey="secCost" name="Security & Compliance" stackId="a" fill="#10b981" />
                <Bar dataKey="infraCost" name="DevOps & Cloud" stackId="a" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* CHART: CAPEX VS OPEX */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col">
          <h3 className="text-lg font-bold text-gray-800 mb-2 text-center">Tax Capitalization Ratio</h3>
          <p className="text-xs text-gray-500 text-center mb-4">CapEx vs OpEx distribution.</p>
          <div className="h-48 w-full flex-grow flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie 
                  data={capexOpexData} 
                  cx="50%" cy="50%" 
                  innerRadius={60} outerRadius={80} 
                  paddingAngle={5} 
                  dataKey="value"
                >
                  {capexOpexData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* INTERACTIVE TABLE: BUDGET WATCHLIST */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <AlertOctagon size={20} className="text-red-500" /> Epic Budget Watchlist
            </h3>
            <p className="text-sm text-gray-500 mt-1">High-level epics nearing or exceeding their allotted financial constraints.</p>
          </div>
        </div>
        
        <div className="overflow-x-auto border border-gray-100 rounded-lg flex-grow">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
              <tr>
                <th className="p-4 font-semibold">Epic Key</th>
                <th className="p-4 font-semibold">Financial classification</th>
                <th className="p-4 font-semibold">Budget Limit</th>
                <th className="p-4 font-semibold">Actual Spend</th>
                <th className="p-4 font-semibold">Variance</th>
                <th className="p-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {epics.map((epic) => {
                const percentSpent = (epic.spent / epic.budget) * 100;
                const isOver = percentSpent >= 100;
                const isWarning = percentSpent >= 90 && !isOver;

                return (
                  <tr key={epic.id} className={`hover:bg-gray-50 transition-colors ${epic.status === 'Frozen' ? 'bg-gray-100 opacity-60' : ''}`}>
                    <td className="p-4">
                      <div className="font-bold text-[var(--jira-blue)]">{epic.id}</div>
                      <div className="text-xs text-gray-800 font-medium mt-1">{epic.summary}</div>
                    </td>
                    <td className="p-4">
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded border ${
                        epic.type === 'CapEx' ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}>
                        {epic.type}
                      </span>
                    </td>
                    <td className="p-4 text-gray-600 font-mono">{formatCurrency(epic.budget)}</td>
                    <td className="p-4">
                      <div className="flex flex-col gap-1">
                        <span className={`font-mono font-bold ${isOver ? 'text-red-600' : 'text-gray-800'}`}>
                          {formatCurrency(epic.spent)}
                        </span>
                        <div className="w-24 bg-gray-200 rounded-full h-1.5">
                          <div className={`h-1.5 rounded-full ${isOver ? 'bg-red-500' : isWarning ? 'bg-orange-500' : 'bg-green-500'}`} style={{ width: `${Math.min(percentSpent, 100)}%` }}></div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`font-mono font-bold ${isOver ? 'text-red-600' : 'text-green-600'}`}>
                        {isOver ? '+' : '-'}{formatCurrency(Math.abs(epic.budget - epic.spent))}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      {epic.status === 'Frozen' ? (
                        <span className="inline-flex items-center justify-end gap-1 text-gray-500 text-xs font-bold px-3 py-1.5 w-full">
                          <Lock size={14}/> Budget Frozen
                        </span>
                      ) : (isOver || isWarning) ? (
                        <button 
                          onClick={() => handleFreeze(epic.id)}
                          className="bg-white text-red-600 border border-red-200 px-3 py-1.5 rounded text-xs font-bold hover:bg-red-50 transition shadow-sm flex items-center gap-1 ml-auto"
                        >
                          <Lock size={14}/> Freeze Logging
                        </button>
                      ) : (
                        <span className="inline-flex items-center justify-end gap-1 text-green-600 text-xs font-bold px-3 py-1.5 w-full">
                          <CheckCircle2 size={14}/> Healthy
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
