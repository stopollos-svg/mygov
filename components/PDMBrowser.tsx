import React, { useState } from 'react';
import { PDM_PILLARS } from '../constants';

const PDMBrowser: React.FC = () => {
  const [selectedPillar, setSelectedPillar] = useState(PDM_PILLARS[0]);
  const [showLatestStatus, setShowLatestStatus] = useState(false);

  const renderAssessment = () => (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500">
      <div className="bg-slate-900 p-8 rounded-2xl text-white relative overflow-hidden border-b-4 border-yellow-400">
        <div className="relative z-10">
          <span className="bg-yellow-400 text-slate-900 text-[10px] font-black px-2 py-0.5 rounded-full uppercase mb-2 inline-block">June 2024 Report</span>
          <h2 className="text-4xl font-black uppercase tracking-tight italic">Assessment Summary</h2>
          <p className="max-w-2xl text-slate-400 text-sm mt-2 leading-relaxed font-medium">
            Progress analysis based on World Bank & GoU field research.
          </p>
        </div>
        <button 
          onClick={() => setShowLatestStatus(false)}
          className="absolute top-8 right-8 bg-white/10 hover:bg-white/20 p-2 rounded-lg text-xs font-bold transition-all border border-white/10"
        >
          ← Back to Guidelines
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-black text-blue-600 uppercase mb-4 flex items-center gap-2">
            <span>🌬️</span> Tailwinds
          </h3>
          <ul className="space-y-4">
            {[
              { t: 'High-Level Leadership', d: 'Presidential & PM commitment signals implementation is a top priority.' },
              { t: 'Feedback Channels', d: 'Active media & civil society help identify malpractices early.' },
              { t: 'Economic Recovery', d: 'Post-COVID momentum in service & industrial sectors creates opportunities.' }
            ].map((item, i) => (
              <li key={i} className="space-y-1">
                <p className="font-bold text-slate-800 text-sm">{item.t}</p>
                <p className="text-xs text-slate-500 leading-relaxed">{item.d}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-black text-red-500 uppercase mb-4 flex items-center gap-2">
            <span>🌪️</span> Headwinds
          </h3>
          <ul className="space-y-4">
            {[
              { t: 'Creeping Recentralization', d: 'Allocation decisions often made at center vs local communities.' },
              { t: 'Sector Silos', d: 'Limited cross-agency experience & scarse data sharing between ministries.' },
              { t: 'Climate Volatility', d: 'Shifting rainfall patterns threaten rural productivity and loan repayment.' }
            ].map((item, i) => (
              <li key={i} className="space-y-1">
                <p className="font-bold text-slate-800 text-sm">{item.t}</p>
                <p className="text-xs text-slate-500 leading-relaxed">{item.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-yellow-50 p-6 rounded-2xl border border-yellow-100">
        <h3 className="text-sm font-black text-yellow-800 uppercase mb-3">Key Implementation Stats (Nov 2023)</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-2xl font-black text-slate-900 tracking-tighter">87%</p>
            <p className="text-[10px] font-bold text-slate-500 uppercase">PRF Disbursed</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-black text-slate-900 tracking-tighter">1.04M</p>
            <p className="text-[10px] font-bold text-slate-500 uppercase">HH reached</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-black text-slate-900 tracking-tighter">10,594</p>
            <p className="text-[10px] font-bold text-slate-500 uppercase">SACCOs</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-black text-slate-900 tracking-tighter">41%</p>
            <p className="text-[10px] font-bold text-slate-500 uppercase">PBMIS Data (2022)</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-full space-y-6 overflow-hidden">
      {!showLatestStatus ? (
        <>
          <div className="bg-yellow-400 p-6 rounded-xl shadow-md text-slate-900 relative overflow-hidden shrink-0">
            <div className="relative z-10 flex justify-between items-start">
              <div>
                <h2 className="text-3xl font-black uppercase tracking-tight italic">The Parish Development Model</h2>
                <p className="max-w-2xl text-sm font-semibold mt-2 leading-relaxed opacity-90">
                  Moving 3.5 million households out of the subsistence economy.
                  The Parish is the epi-centre for development.
                </p>
              </div>
              <button 
                onClick={() => setShowLatestStatus(true)}
                className="bg-slate-900 text-white px-4 py-2 rounded-lg text-xs font-black shadow-lg hover:scale-105 transition-all"
              >
                View 2024 Progress Report
              </button>
            </div>
            <div className="absolute -top-10 -right-10 p-4 opacity-10 text-[10rem]">🌾</div>
          </div>

          <div className="flex gap-6 flex-1 overflow-hidden">
            <div className="w-1/3 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">
              <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
                <h2 className="font-bold text-slate-800 text-xs uppercase tracking-widest">7 Pillars</h2>
                <span className="text-[10px] bg-slate-200 px-2 py-0.5 rounded-full font-bold tracking-tighter">v.2022</span>
              </div>
              <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
                {PDM_PILLARS.map((pillar) => (
                  <button
                    key={pillar.id}
                    onClick={() => setSelectedPillar(pillar)}
                    className={`w-full text-left px-4 py-5 transition-all group ${
                      selectedPillar.id === pillar.id ? 'bg-yellow-50 text-slate-900 border-l-8 border-l-yellow-400' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className={`w-8 h-8 flex items-center justify-center rounded-lg text-xs font-black transition-colors ${
                        selectedPillar.id === pillar.id ? 'bg-yellow-400 text-white' : 'bg-slate-100 text-slate-400 group-hover:bg-slate-200'
                      }`}>
                        {pillar.id}
                      </span>
                      <span className="text-sm font-extrabold leading-tight">{pillar.title}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">
              <div className="p-8 overflow-y-auto space-y-10">
                <header>
                  <div className="flex items-center gap-4 mb-2 text-slate-400 font-black uppercase tracking-widest text-[10px]">
                    <span>Pillar Profile</span>
                    <div className="h-px bg-slate-100 flex-1"></div>
                  </div>
                  <h3 className="text-3xl font-black text-slate-900 mb-4">{selectedPillar.title}</h3>
                  <p className="text-slate-600 leading-relaxed font-medium text-lg italic">{selectedPillar.description}</p>
                </header>

                {selectedPillar.id === 3 && (
                  <div className="grid grid-cols-3 gap-4 shrink-0">
                    <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl text-center">
                      <p className="text-[10px] font-black text-blue-600 uppercase mb-1">Interest Rate</p>
                      <p className="text-xl font-black text-slate-900">6% p.a.</p>
                    </div>
                    <div className="p-4 bg-yellow-50 border border-yellow-100 rounded-2xl text-center">
                      <p className="text-[10px] font-black text-yellow-600 uppercase mb-1">Max HH Loan</p>
                      <p className="text-xl font-black text-slate-900">UGX 1M</p>
                    </div>
                    <div className="p-4 bg-green-50 border border-green-100 rounded-2xl text-center">
                      <p className="text-[10px] font-black text-green-600 uppercase mb-1">Pillar Status</p>
                      <p className="text-xl font-black text-slate-900 tracking-tighter">Active</p>
                    </div>
                  </div>
                )}

                {selectedPillar.id === 1 && (
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                    <h4 className="text-xs font-black text-slate-400 uppercase mb-4 tracking-widest">18 Priority Commodities</h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {["Coffee", "Cotton", "Cocoa", "Cassava", "Tea", "Maize", "Rice", "Fish", "Dairy", "Beef", "Beans", "Avocado"].map(c => (
                        <div key={c} className="flex items-center gap-2 text-xs font-bold text-slate-700">
                          <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></span> {c}
                        </div>
                      ))}
                      <div className="text-[10px] text-slate-400 font-bold italic col-span-2 mt-2">+ Shea Nut, Cashew Nuts, Macadamia, etc.</div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <section className="bg-blue-50 p-6 rounded-2xl border border-blue-100 relative overflow-hidden">
                    <h4 className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-3">Strategic Objective</h4>
                    <p className="text-blue-900 font-bold text-lg leading-snug relative z-10">"{selectedPillar.objective}"</p>
                    <span className="absolute -bottom-4 -right-4 text-6xl opacity-10 grayscale">🎯</span>
                  </section>

                  {selectedPillar.id === 5 && (
                    <section className="bg-green-50 p-6 rounded-2xl border border-green-100 relative overflow-hidden">
                      <h4 className="text-[10px] font-black text-green-400 uppercase tracking-widest mb-3">The Mindset Shift</h4>
                      <div className="flex items-center justify-between text-xs font-black relative z-10">
                        <div className="text-center px-3 py-2 bg-white rounded shadow-sm border border-red-100 text-red-500">FIXED / SCARCITY</div>
                        <span className="text-green-500 text-xl">➡️</span>
                        <div className="text-center px-3 py-2 bg-white rounded shadow-sm border border-green-100 text-green-500">GROWTH / ABUNDANCE</div>
                      </div>
                      <span className="absolute -bottom-4 -right-4 text-6xl opacity-10 grayscale">🧠</span>
                    </section>
                  )}

                  {selectedPillar.id === 3 && (
                    <section className="bg-purple-50 p-6 rounded-2xl border border-purple-100">
                      <h4 className="text-[10px] font-black text-purple-400 uppercase tracking-widest mb-3">Lending Quotas</h4>
                      <div className="space-y-2">
                        {[
                          { l: 'Women / Youth', q: '30% Each', c: 'bg-pink-400' },
                          { l: 'PWDs / Elderly', q: '10% Each', c: 'bg-blue-400' },
                          { l: 'General / Men', q: '20%', c: 'bg-slate-400' }
                        ].map((q, i) => (
                          <div key={i} className="flex justify-between items-center text-[10px] font-black uppercase text-slate-600 bg-white/50 p-2 rounded-lg">
                            <span className="flex items-center gap-2">
                              <div className={`w-2 h-2 rounded-full ${q.c}`}></div> {q.l}
                            </span>
                            <span className="text-slate-900">{q.q}</span>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                </div>

                <section>
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-3">
                    <span>Core Implementation Activities</span>
                    <span className="h-px bg-slate-100 flex-1"></span>
                  </h4>
                  <div className="grid grid-cols-1 gap-4">
                    {selectedPillar.activities.map((act, i) => (
                      <div key={i} className="flex items-center gap-4 p-4 bg-slate-50 border border-slate-100 rounded-xl hover:bg-white hover:shadow-md transition-all group">
                        <span className="w-6 h-6 flex items-center justify-center rounded-full bg-yellow-400 text-white text-[10px] font-black group-hover:scale-110 transition-transform">✓</span>
                        <span className="text-sm text-slate-800 font-bold">{act}</span>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </div>
        </>
      ) : renderAssessment()}
    </div>
  );
};

export default PDMBrowser;