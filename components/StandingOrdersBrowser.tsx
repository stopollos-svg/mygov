
import React, { useState } from 'react';
import { STANDING_ORDERS } from '../constants';

const StandingOrdersBrowser: React.FC = () => {
  const [selectedSection, setSelectedSection] = useState(STANDING_ORDERS[0]);

  return (
    <div className="flex gap-6 h-full">
      <div className="w-1/3 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
        <div className="p-4 border-b border-slate-200 bg-slate-50">
          <h2 className="font-bold text-slate-800">Table of Contents</h2>
        </div>
        <div className="flex-1 overflow-y-auto">
          {STANDING_ORDERS.map((section) => (
            <button
              key={section.id}
              onClick={() => setSelectedSection(section)}
              className={`w-full text-left px-4 py-3 border-b border-slate-100 transition-colors ${
                selectedSection.id === section.id ? 'bg-yellow-50 text-yellow-800 border-l-4 border-l-yellow-400' : 'hover:bg-slate-50'
              }`}
            >
              <div className="flex gap-3 items-center">
                <span className="font-mono text-xs bg-slate-200 px-2 py-0.5 rounded text-slate-600">{section.id}</span>
                <span className="text-sm font-medium">{section.title}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col">
        <div className="p-6 border-b border-slate-200 flex items-center justify-between bg-slate-50">
            <div>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Section {selectedSection.id}</span>
                <h2 className="text-2xl font-bold text-slate-800">{selectedSection.title}</h2>
            </div>
            <button className="bg-slate-200 p-2 rounded hover:bg-slate-300 transition-colors">
                📥 Download PDF
            </button>
        </div>
        <div className="p-8 overflow-y-auto space-y-6">
          <div className="prose prose-slate max-w-none">
            <h3 className="text-lg font-bold text-slate-700 border-b pb-2 mb-4">Subsections Summary</h3>
            <ul className="grid grid-cols-2 gap-4">
              {selectedSection.subsections.map((sub, i) => (
                <li key={i} className="flex items-start gap-2 text-slate-600">
                  <span className="text-yellow-500 mt-1">•</span>
                  <span className="text-sm">{sub}</span>
                </li>
              ))}
            </ul>

            <div className="mt-12 bg-blue-50 p-6 rounded-xl border border-blue-100">
                <p className="text-blue-800 font-medium mb-2 flex items-center gap-2">
                    💡 Smart Insights
                </p>
                <p className="text-sm text-blue-700 leading-relaxed">
                    This section governs the {selectedSection.title.toLowerCase()} of public officers in Uganda. 
                    Commonly referenced rules in this section include {selectedSection.subsections.slice(0, 3).join(', ')}. 
                    Use the AI Advisor tab to ask specific policy questions about this section.
                </p>
            </div>

            <div className="mt-8">
                <h3 className="text-lg font-bold text-slate-700 mb-4">Detailed Regulations</h3>
                <div className="space-y-4 opacity-75">
                    <div className="h-4 bg-slate-100 rounded w-full"></div>
                    <div className="h-4 bg-slate-100 rounded w-5/6"></div>
                    <div className="h-4 bg-slate-100 rounded w-4/6"></div>
                    <div className="h-4 bg-slate-100 rounded w-full"></div>
                    <div className="h-4 bg-slate-100 rounded w-3/4"></div>
                    <p className="text-slate-400 italic text-sm text-center py-4 border-2 border-dashed border-slate-100 rounded">
                        Full text for this section is processed via AI. Ask specific questions in the Advisor tab for exact regulation text.
                    </p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StandingOrdersBrowser;
