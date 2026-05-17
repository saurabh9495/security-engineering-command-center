import React, { useState } from 'react';
import { 
  Calculator, FunctionSquare, Variable, Code2, 
  RefreshCw, Sliders, Play, CheckCircle2, Sigma, ArrowRight
} from 'lucide-react';
import { 
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ZAxis
} from 'recharts';

// --- INITIAL MOCK DATA ---
const initialIssues = [
  { id: 'SEC-104', summary: 'SQL Injection in Login', basePriority: 4, links: 5, ageDays: 14, cvss: 9.2 },
  { id: 'SEC-112', summary: 'XSS in User Profile', basePriority: 3, links: 2, ageDays: 7, cvss: 6.5 },
  { id: 'APP-99', summary: 'Payment Gateway Timeout', basePriority: 5, links: 12, ageDays: 2, cvss: 0 },
  { id: 'APP-23', summary: 'Broken Image on Homepage', basePriority: 1, links: 1, ageDays: 30, cvss: 0 },
  { id: 'INF-402', summary: 'Outdated Nginx Server', basePriority: 2, links: 8, ageDays: 45, cvss: 7.8 },
];

export default function CalculationEngineTab() {
  const [weights, setWeights] = useState({
    priority: 10,
    links: 2.5,
    age: 0.5,
    cvss: 5
  });
  
  const [issues, setIssues] = useState(initialIssues.map(issue => ({
    ...issue,
    impactScore: calculateScore(issue, { priority: 10, links: 2.5, age: 0.5, cvss: 5 })
  })));
  
  const [isCalculating, setIsCalculating] = useState(false);

  // Helper to calculate score based on weights
  function calculateScore(issue, w) {
    const score = (issue.basePriority * w.priority) + 
                  (issue.links * w.links) + 
                  (issue.ageDays * w.age) + 
                  (issue.cvss * w.cvss);
    return Math.round(score * 10) / 10;
  }

  const handleRecalculate = () => {
    setIsCalculating(true);
    setTimeout(() => {
      setIssues(issues.map(issue => ({
        ...issue,
        impactScore: calculateScore(issue, weights)
      })));
      setIsCalculating(false);
    }, 800); // Fake delay for calculation
  };

  const handleWeightChange = (key, value) => {
    setWeights(prev => ({ ...prev, [key]: parseFloat(value) || 0 }));
  };

  // Format data for Scatter Chart (Age vs Impact Score)
  const chartData = issues.map(issue => ({
    x: issue.ageDays,
    y: issue.impactScore,
    z: issue.cvss * 10 + 20, // bubble size based on CVSS
    name: issue.id
  }));

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-8">
      {/* HEADER SECTION */}
      <div className="flex justify-between items-center bg-indigo-900 text-white p-6 rounded-xl shadow-lg border-b-4 border-indigo-500">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <Calculator size={32} className="text-indigo-400" /> 
            Custom Math & Scoring Engine
          </h2>
          <p className="text-indigo-200 mt-2 text-sm max-w-2xl">
            Execute complex, multi-variable algebraic equations across thousands of Jira issues to determine dynamic risk scores.
          </p>
        </div>
        <div className="bg-indigo-800/50 px-5 py-3 rounded-lg border border-indigo-700 flex flex-col items-end">
          <div className="text-xs text-indigo-300 uppercase font-semibold mb-1">Compute Environment</div>
          <div className="flex items-center gap-2 font-bold text-lg text-indigo-400">
            <FunctionSquare size={20} /> Node.js (V8 Engine)
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* INTERACTIVE FORMULA BUILDER */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 col-span-1 flex flex-col">
          <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-6">
            <Sliders size={20} className="text-indigo-500" /> Formula Weights
          </h3>
          
          <div className="space-y-5 flex-grow">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-bold text-gray-700 flex items-center gap-1"><Variable size={14}/> Base Priority (1-5)</span>
                <span className="font-mono bg-indigo-50 text-indigo-700 px-2 rounded">x {weights.priority}</span>
              </div>
              <input type="range" min="0" max="20" step="1" value={weights.priority} onChange={(e) => handleWeightChange('priority', e.target.value)} className="w-full accent-indigo-600" />
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-bold text-gray-700 flex items-center gap-1"><Variable size={14}/> Linked Issues</span>
                <span className="font-mono bg-indigo-50 text-indigo-700 px-2 rounded">x {weights.links}</span>
              </div>
              <input type="range" min="0" max="10" step="0.5" value={weights.links} onChange={(e) => handleWeightChange('links', e.target.value)} className="w-full accent-indigo-600" />
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-bold text-gray-700 flex items-center gap-1"><Variable size={14}/> Age (Days Open)</span>
                <span className="font-mono bg-indigo-50 text-indigo-700 px-2 rounded">x {weights.age}</span>
              </div>
              <input type="range" min="0" max="5" step="0.1" value={weights.age} onChange={(e) => handleWeightChange('age', e.target.value)} className="w-full accent-indigo-600" />
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-bold text-gray-700 flex items-center gap-1"><Variable size={14}/> CVSS Score (0-10)</span>
                <span className="font-mono bg-indigo-50 text-indigo-700 px-2 rounded">x {weights.cvss}</span>
              </div>
              <input type="range" min="0" max="20" step="1" value={weights.cvss} onChange={(e) => handleWeightChange('cvss', e.target.value)} className="w-full accent-indigo-600" />
            </div>
          </div>

          <div className="mt-6 bg-gray-50 p-3 rounded-lg border border-gray-200 font-mono text-xs text-gray-600">
            <div className="font-bold text-gray-800 mb-1 flex items-center gap-1"><Sigma size={14}/> Final Equation:</div>
            <div>Impact = (Pri * {weights.priority}) + (Links * {weights.links}) + (Age * {weights.age}) + (CVSS * {weights.cvss})</div>
          </div>
        </div>

        {/* RESULTS TABLE & CHART */}
        <div className="col-span-2 flex flex-col gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-lg font-bold text-gray-800">Dynamic Impact Scoring</h3>
                <p className="text-sm text-gray-500">Recalculate custom fields across all matching issues.</p>
              </div>
              <button 
                onClick={handleRecalculate}
                disabled={isCalculating}
                className={`px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-all ${
                  isCalculating 
                    ? 'bg-indigo-100 text-indigo-400 cursor-not-allowed' 
                    : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-md'
                }`}
              >
                <RefreshCw size={16} className={isCalculating ? 'animate-spin' : ''}/>
                {isCalculating ? 'Computing...' : 'Recalculate All'}
              </button>
            </div>
            
            <div className="overflow-x-auto border border-gray-100 rounded-lg">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
                  <tr>
                    <th className="p-3 font-semibold">Issue</th>
                    <th className="p-3 font-semibold">Pri</th>
                    <th className="p-3 font-semibold">Links</th>
                    <th className="p-3 font-semibold">Age</th>
                    <th className="p-3 font-semibold">CVSS</th>
                    <th className="p-3 font-semibold text-right text-indigo-700">Calculated Impact</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {issues.sort((a, b) => b.impactScore - a.impactScore).map((issue) => (
                    <tr key={issue.id} className={`transition-colors ${isCalculating ? 'opacity-50' : 'opacity-100'}`}>
                      <td className="p-3">
                        <div className="font-bold text-[var(--jira-blue)]">{issue.id}</div>
                        <div className="text-xs text-gray-500 truncate w-40">{issue.summary}</div>
                      </td>
                      <td className="p-3 text-gray-600 font-mono">{issue.basePriority}</td>
                      <td className="p-3 text-gray-600 font-mono">{issue.links}</td>
                      <td className="p-3 text-gray-600 font-mono">{issue.ageDays}d</td>
                      <td className="p-3 text-gray-600 font-mono">{issue.cvss || '-'}</td>
                      <td className="p-3 text-right">
                        <span className={`inline-block px-3 py-1 rounded font-black text-lg ${
                          issue.impactScore > 80 ? 'bg-red-100 text-red-700' :
                          issue.impactScore > 40 ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'
                        }`}>
                          {issue.impactScore}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex-grow">
            <h3 className="text-md font-bold text-gray-800 mb-2">Impact Distribution (Age vs Score)</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ top: 10, right: 10, bottom: 0, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.5} />
                  <XAxis type="number" dataKey="x" name="Age (Days)" unit="d" />
                  <YAxis type="number" dataKey="y" name="Impact Score" />
                  <ZAxis type="number" dataKey="z" range={[50, 400]} />
                  <Tooltip cursor={{ strokeDasharray: '3 3' }} formatter={(value, name) => [value, name]} />
                  <Scatter data={chartData} fill="#6366f1" opacity={0.8} />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* WHY FORGE WIDGET */}
      <div className="bg-slate-900 rounded-xl p-6 shadow-lg border border-slate-700">
        <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
          <Code2 size={20} className="text-indigo-400" /> Why standard Jira Automation fails here
        </h3>
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-slate-800 p-4 rounded-lg border border-slate-600">
            <div className="text-red-400 font-bold text-sm mb-2 flex items-center gap-2">❌ Native Automation Rules</div>
            <ul className="text-slate-300 text-sm space-y-2">
              <li>• Cannot perform complex multiplication/division in variables.</li>
              <li>• "Lookup Issues" action is strictly limited to 100 results max.</li>
              <li>• Mathematical formulas require complex, brittle smart-value syntax.</li>
            </ul>
          </div>
          <div className="bg-indigo-950 p-4 rounded-lg border border-indigo-700">
            <div className="text-green-400 font-bold text-sm mb-2 flex items-center gap-2"><CheckCircle2 size={16}/> Forge Node.js Resolver</div>
            <div className="font-mono text-xs text-indigo-300 bg-black/40 p-3 rounded">
              <span className="text-purple-400">const</span> issues = <span className="text-purple-400">await</span> api.asApp().requestJira(<span className="text-green-300">'/search?jql=...'</span>);<br/>
              issues.forEach(issue =&#62; {'{'}<br/>
              &nbsp;&nbsp;<span className="text-purple-400">const</span> score = (issue.priority * 10) + Math.log(issue.links);<br/>
              &nbsp;&nbsp;<span className="text-purple-400">await</span> updateCustomField(issue.id, score);<br/>
              {'}'});
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
