import React, { useState } from 'react';
import { CONSTITUTION_CHAPTERS, CONSTITUTION_AMENDMENTS_2005 } from '../constants';

const ConstitutionBrowser: React.FC = () => {
  const [viewMode, setViewMode] = useState<'foundation' | 'amendments'>('foundation');
  const [selectedChapter, setSelectedChapter] = useState(CONSTITUTION_CHAPTERS[0]);
  const [selectedAmendment, setSelectedAmendment] = useState(CONSTITUTION_AMENDMENTS_2005[0]);

  return (
    <div className="flex flex-col h-full space-y-4">
      {/* Mode Toggle */}
      <div className="flex bg-slate-100 p-1 rounded-xl w-fit shrink-0">
        <button 
          onClick={() => setViewMode('foundation')}
          className={`px-6 py-2 rounded-lg text-xs font-black transition-all ${viewMode === 'foundation' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
        >
          1995 FOUNDATION
        </button>
        <button 
          onClick={() => setViewMode('amendments')}
          className={`px-6 py-2 rounded-lg text-xs font-black transition-all ${viewMode === 'amendments' ? 'bg-slate-900 text-yellow-400 shadow-lg' : 'text-slate-500 hover:text-slate-700'}`}
        >
          2005 AMENDMENTS
        </button>
      </div>

      <div className="flex gap-6 h-full overflow-hidden">
        {/* Navigation Panel */}
        <div className="w-1/3 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-slate-200 bg-slate-50">
            <h2 className="font-bold text-slate-800 text-sm">
              {viewMode === 'foundation' ? 'Arrangement of Chapters' : 'Key Constitutional Shifts'}
            </h2>
          </div>
          <div className="flex-1 overflow-y-auto">
            {viewMode === 'foundation' ? (
              CONSTITUTION_CHAPTERS.map((chapter) => (
                <button
                  key={chapter.id}
                  onClick={() => setSelectedChapter(chapter)}
                  className={`w-full text-left px-4 py-3 border-b border-slate-100 transition-colors ${
                    selectedChapter.id === chapter.id ? 'bg-blue-50 text-blue-800 border-l-4 border-l-blue-500' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex gap-3 items-center">
                    <span className="font-mono text-[10px] bg-slate-200 px-2 py-0.5 rounded text-slate-600">CH {chapter.id}</span>
                    <span className="text-xs font-semibold">{chapter.title}</span>
                  </div>
                </button>
              ))
            ) : (
              CONSTITUTION_AMENDMENTS_2005.map((amend) => (
                <button
                  key={amend.id}
                  onClick={() => setSelectedAmendment(amend)}
                  className={`w-full text-left px-4 py-4 border-b border-slate-100 transition-colors ${
                    selectedAmendment.id === amend.id ? 'bg-yellow-50 text-slate-900 border-l-4 border-l-yellow-400' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Article {amend.id}</span>
                    <span className="text-sm font-bold">{amend.title}</span>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Content Panel */}
        <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">
          {viewMode === 'foundation' ? (
            <>
              <div className="p-6 border-b border-slate-200 flex items-center justify-between bg-slate-50">
                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Chapter {selectedChapter.id}</span>
                  <h2 className="text-xl font-bold text-slate-800">{selectedChapter.title}</h2>
                </div>
                <button className="text-xs bg-slate-200 px-3 py-1.5 rounded hover:bg-slate-300 transition-colors font-medium">
                  View Schedules
                </button>
              </div>
              <div className="p-8 overflow-y-auto space-y-6 bg-white">
                <div className="prose prose-slate max-w-none">
                  <div className="flex items-center gap-2 mb-6">
                    <span className="h-px bg-slate-200 flex-1"></span>
                    <span className="text-xs font-bold text-slate-400 uppercase">Articles and Provisions</span>
                    <span className="h-px bg-slate-200 flex-1"></span>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    {selectedChapter.articles.map((article, i) => (
                      <div key={i} className="p-4 rounded-lg border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-md transition-all group">
                        <div className="flex items-start gap-3">
                          <span className="text-blue-500 font-bold text-sm">§</span>
                          <p className="text-sm font-medium text-slate-700 group-hover:text-blue-600 transition-colors">{article}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="p-12 overflow-y-auto flex flex-col h-full bg-slate-50">
                <div className="max-w-xl mx-auto space-y-10">
                    <header className="text-center space-y-2">
                        <span className="inline-block bg-yellow-400 text-slate-900 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter">New Governance Framework</span>
                        <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic">{selectedAmendment.title}</h2>
                    </header>

                    <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-5 text-8xl font-black text-slate-900">
                            {selectedAmendment.id}
                        </div>
                        <div className="relative z-10 space-y-6">
                            <div className="space-y-1">
                                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Amendment Act 2005 Provision</h4>
                                <p className="text-2xl font-bold text-slate-800 leading-tight">"{selectedAmendment.summary}"</p>
                            </div>
                            
                            <div className="pt-6 border-t border-slate-100 space-y-4">
                                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Public Service Impact</h4>
                                <ul className="space-y-3">
                                    {[
                                        "Redefines reporting lines and hierarchy.",
                                        "Centralizes key administrative appointments.",
                                        "Updates the code of conduct for public officers."
                                    ].map((item, i) => (
                                        <li key={i} className="flex gap-3 text-sm font-bold text-slate-600 italic">
                                            <span className="text-yellow-500">⚡</span> {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 bg-slate-900 text-white rounded-2xl flex items-center gap-6 shadow-2xl">
                        <div className="text-4xl">⚖️</div>
                        <div className="space-y-1">
                            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Legal Status</p>
                            <p className="text-sm font-bold">This amendment is fully gazetted and enforced as part of the Supreme Law of Uganda.</p>
                        </div>
                    </div>
                </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConstitutionBrowser;