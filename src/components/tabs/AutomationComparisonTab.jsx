import React, { useState } from 'react';
import { 
  Bot, Code2, XCircle, CheckCircle2, Zap, 
  Database, Server, Cpu, AlertTriangle, ArrowRight, Layers
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';

// --- MOCK DATA ---
const limitData = [
  { platform: 'Jira Automation', maxIssues: 100, maxExecutionSec: 60 },
  { platform: 'Forge App (Async)', maxIssues: 10000, maxExecutionSec: 900 },
];

const featureMatrix = [
  { feature: 'Lookup Issues via JQL', auto: 'Yes (Max 100)', forge: 'Yes (Paginated, Unlimited)' },
  { feature: 'Complex Math (Algebra, Logs)', auto: 'No (Basic Arithmetic only)', forge: 'Yes (Full JS Math Library)' },
  { feature: 'External REST API Calls', auto: 'Yes (Basic Webhooks)', forge: 'Yes (Authenticated fetch, SDKs)' },
  { feature: 'Custom UI Rendering', auto: 'No', forge: 'Yes (React + UIKit)' },
  { feature: 'Database Storage', auto: 'No (Issue Properties only)', forge: 'Yes (Forge Storage API)' },
  { feature: 'Machine Learning Models', auto: 'No', forge: 'Yes (via external API integration)' },
];

export default function AutomationComparisonTab() {
  const [activeView, setActiveView] = useState('comparison'); // 'comparison', 'automation', 'forge'

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-8">
      {/* HEADER SECTION */}
      <div className="flex justify-between items-center bg-sky-900 text-white p-6 rounded-xl shadow-lg border-b-4 border-sky-400">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <Layers size={32} className="text-sky-300" /> 
            Architecture: App vs. Automation
          </h2>
          <p className="text-sky-100 mt-2 text-sm max-w-2xl">
            A technical breakdown of why Enterprise Security requires the compute power of a custom Atlassian Forge Application.
          </p>
        </div>
        <div className="flex bg-sky-800 rounded-lg p-1 border border-sky-700 shadow-inner">
          <button 
            onClick={() => setActiveView('comparison')}
            className={`px-4 py-2 rounded-md text-sm font-bold transition ${activeView === 'comparison' ? 'bg-white text-sky-900 shadow' : 'text-sky-200 hover:text-white'}`}
          >
            Matrix
          </button>
          <button 
            onClick={() => setActiveView('automation')}
            className={`px-4 py-2 rounded-md text-sm font-bold transition flex items-center gap-2 ${activeView === 'automation' ? 'bg-red-500 text-white shadow' : 'text-sky-200 hover:text-white'}`}
          >
            <Bot size={16}/> The Problem
          </button>
          <button 
            onClick={() => setActiveView('forge')}
            className={`px-4 py-2 rounded-md text-sm font-bold transition flex items-center gap-2 ${activeView === 'forge' ? 'bg-blue-500 text-white shadow' : 'text-sky-200 hover:text-white'}`}
          >
            <Code2 size={16}/> The Solution
          </button>
        </div>
      </div>

      {/* CONDITIONAL VIEWS */}
      
      {/* VIEW 1: MATRIX & CHARTS */}
      {activeView === 'comparison' && (
        <div className="grid grid-cols-3 gap-6 animate-in fade-in">
          {/* FEATURE MATRIX TABLE */}
          <div className="col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Zap size={20} className="text-amber-500" /> Capability Matrix
            </h3>
            <div className="overflow-x-auto rounded-lg border border-gray-100">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
                  <tr>
                    <th className="p-4 font-semibold">Technical Requirement</th>
                    <th className="p-4 font-semibold border-l border-gray-200 bg-red-50/50 text-red-800">Native Jira Automation</th>
                    <th className="p-4 font-semibold border-l border-gray-200 bg-blue-50/50 text-[var(--jira-blue)]">Custom Forge App</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {featureMatrix.map((row, i) => (
                    <tr key={i} className="hover:bg-gray-50 transition-colors">
                      <td className="p-4 font-bold text-gray-700">{row.feature}</td>
                      <td className="p-4 border-l border-gray-100">
                        <span className={`flex items-center gap-2 ${row.auto.startsWith('No') ? 'text-red-500 font-bold' : 'text-amber-600'}`}>
                          {row.auto.startsWith('No') ? <XCircle size={16}/> : <AlertTriangle size={16}/>}
                          {row.auto}
                        </span>
                      </td>
                      <td className="p-4 border-l border-gray-100 bg-blue-50/20">
                        <span className="flex items-center gap-2 text-green-600 font-bold">
                          <CheckCircle2 size={16}/>
                          {row.forge}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* HARD LIMITS CHART */}
          <div className="col-span-1 bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col">
            <h3 className="text-lg font-bold text-gray-800 mb-2 flex items-center gap-2">
              <Database size={20} className="text-slate-500" /> Hard Processing Limits
            </h3>
            <p className="text-xs text-gray-500 mb-6">Why automation fails at enterprise scale.</p>
            
            <div className="flex-grow flex flex-col justify-end">
              <div className="h-48 w-full mb-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={limitData} margin={{ top: 20, right: 0, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
                    <XAxis dataKey="platform" axisLine={false} tickLine={false} fontSize={12} fontWeight="bold" />
                    <Tooltip cursor={{ fill: '#f3f4f6' }} />
                    <Bar dataKey="maxIssues" name="Max Processable Issues per run" radius={[4, 4, 0, 0]}>
                      {limitData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 0 ? '#ef4444' : '#3b82f6'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-red-50 border border-red-100 p-3 rounded-lg text-xs text-red-800 font-medium">
                <strong className="block mb-1">The "100 Issue" Barrier:</strong>
                Jira Automation limits the "Lookup Issues" action to exactly 100 results. You cannot mathematically score a backlog of 5,000 vulnerabilities using native automation.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: THE PROBLEM (AUTOMATION) */}
      {activeView === 'automation' && (
        <div className="bg-red-50 p-8 rounded-xl border border-red-200 shadow-sm animate-in fade-in flex gap-8">
          <div className="w-1/3">
            <div className="bg-red-100 text-red-800 p-3 rounded-lg inline-flex items-center gap-2 font-bold mb-4">
              <Bot size={24}/> Standard Automation Rule
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-4">The "No-Code" Wall</h3>
            <p className="text-gray-700 mb-6">
              Jira Automation is fantastic for simple triggers (e.g., "If ticket closes, send Slack message"). 
              However, it was never designed for complex data aggregation, multi-variable calculus, or cross-project analytics.
            </p>
            <ul className="space-y-4 text-sm font-medium text-red-900">
              <li className="flex items-start gap-2"><XCircle size={20} className="shrink-0 mt-0.5 text-red-500"/> Fails when scanning large backlogs (100 limit).</li>
              <li className="flex items-start gap-2"><XCircle size={20} className="shrink-0 mt-0.5 text-red-500"/> Cannot securely store external API keys for threat feeds.</li>
              <li className="flex items-start gap-2"><XCircle size={20} className="shrink-0 mt-0.5 text-red-500"/> "Smart Values" syntax becomes unreadable for complex math.</li>
            </ul>
          </div>
          
          <div className="w-2/3 bg-white p-6 rounded-xl border border-red-100 shadow-inner">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Visualizing the Rule</h4>
            <div className="space-y-3 font-mono text-sm">
              <div className="bg-gray-100 p-3 border-l-4 border-blue-500 rounded flex items-center gap-3">
                <div className="bg-blue-500 text-white px-2 py-1 rounded text-xs">WHEN</div>
                Scheduled Trigger: Every 24 hours
              </div>
              <div className="flex justify-center text-gray-300"><ArrowRight className="rotate-90" size={16}/></div>
              
              <div className="bg-gray-100 p-3 border-l-4 border-yellow-500 rounded flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-yellow-500 text-white px-2 py-1 rounded text-xs">THEN</div>
                  Lookup Issues: "project = SEC AND status = Open"
                </div>
                <span className="text-xs font-bold text-red-500 bg-red-100 px-2 py-1 rounded">TRUNCATED AT 100</span>
              </div>
              <div className="flex justify-center text-gray-300"><ArrowRight className="rotate-90" size={16}/></div>
              
              <div className="bg-gray-100 p-3 border-l-4 border-red-500 rounded">
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-red-500 text-white px-2 py-1 rounded text-xs">AND</div>
                  Edit Issue: Set "Impact Score"
                </div>
                <div className="text-red-600 bg-red-50 p-2 text-xs border border-red-200 mt-2">
                  {"ERROR: Cannot multiply {{issue.priority}} by {{issue.links.size}}. Smart values do not support advanced algebraic operations."}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: THE SOLUTION (FORGE) */}
      {activeView === 'forge' && (
        <div className="bg-blue-50 p-8 rounded-xl border border-blue-200 shadow-sm animate-in fade-in flex gap-8">
          <div className="w-1/3">
            <div className="bg-blue-600 text-white p-3 rounded-lg inline-flex items-center gap-2 font-bold mb-4 shadow-md">
              <Code2 size={24}/> Atlassian Forge Node.js
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-4">Unlimited Compute</h3>
            <p className="text-gray-700 mb-6">
              By building a Forge app, we escape the constraints of No-Code. We get access to a full Node.js backend executing securely on Atlassian's AWS infrastructure.
            </p>
            <ul className="space-y-4 text-sm font-medium text-blue-900">
              <li className="flex items-start gap-2"><CheckCircle2 size={20} className="shrink-0 mt-0.5 text-green-500"/> Fetches 10,000+ issues via API pagination.</li>
              <li className="flex items-start gap-2"><CheckCircle2 size={20} className="shrink-0 mt-0.5 text-green-500"/> Full JavaScript math engine for scoring algorithms.</li>
              <li className="flex items-start gap-2"><CheckCircle2 size={20} className="shrink-0 mt-0.5 text-green-500"/> Native React UIKit for rendering custom dashboards.</li>
            </ul>
          </div>
          
          <div className="w-2/3 bg-[#1e1e1e] p-6 rounded-xl border border-gray-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-8 bg-[#2d2d2d] flex items-center px-4 gap-2 border-b border-gray-700">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
              <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
              <span className="text-gray-400 text-xs ml-2 font-mono">resolver.js</span>
            </div>
            
            <pre className="mt-6 text-sm font-mono leading-relaxed overflow-x-auto text-gray-300">
              <span className="text-[#569cd6]">import</span> {'{'} api {'}'} <span className="text-[#569cd6]">from</span> <span className="text-[#ce9178]">"@forge/api"</span>;<br/><br/>
              <span className="text-[#569cd6]">export const</span> <span className="text-[#dcdcaa]">calculateRiskScores</span> = <span className="text-[#569cd6]">async</span> () =&#62; {'{'}<br/>
              &nbsp;&nbsp;<span className="text-[#6a9955]">// 1. Unlimited Paginated API Fetch</span><br/>
              &nbsp;&nbsp;<span className="text-[#569cd6]">let</span> allIssues = <span className="text-[#569cd6]">await</span> <span className="text-[#dcdcaa]">fetchAllIssuesPaginated</span>(<span className="text-[#ce9178]">'project = SEC'</span>);<br/><br/>
              &nbsp;&nbsp;<span className="text-[#6a9955]">// 2. Complex Node.js Math Array Mapping</span><br/>
              &nbsp;&nbsp;<span className="text-[#569cd6]">const</span> updates = allIssues.<span className="text-[#dcdcaa]">map</span>(issue =&#62; {'{'}<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#569cd6]">const</span> basePriority = issue.fields.priority.id;<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#569cd6]">const</span> linkedCount = issue.fields.issuelinks.length;<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#6a9955]">// Algebra impossible in standard Automation</span><br/>
              &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#569cd6]">const</span> riskScore = (basePriority * <span className="text-[#b5cea8]">10</span>) + <span className="text-[#4ec9b0]">Math</span>.<span className="text-[#dcdcaa]">log</span>(linkedCount || <span className="text-[#b5cea8]">1</span>);<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#569cd6]">return</span> {'{'} id: issue.id, score: riskScore {'}'};<br/>
              &nbsp;&nbsp;{'}'});<br/><br/>
              &nbsp;&nbsp;<span className="text-[#6a9955]">// 3. Bulk Update via API</span><br/>
              &nbsp;&nbsp;<span className="text-[#569cd6]">await</span> <span className="text-[#dcdcaa]">bulkUpdateCustomFields</span>(updates);<br/>
              &nbsp;&nbsp;<span className="text-[#569cd6]">return</span> {'{'} success: <span className="text-[#569cd6]">true</span>, updated: updates.length {'}'};<br/>
              {'}'};
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
