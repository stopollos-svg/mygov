import React, { useState } from 'react';
import { JOB_DESCRIPTIONS } from '../constants';
import { JobDescription } from '../types';

const JobDescriptions: React.FC = () => {
  const [search, setSearch] = useState('');
  const [activeCadre, setActiveCadre] = useState<'All' | 'Health' | 'Accounts' | 'Administrative'>('All');
  const [activeScale, setActiveScale] = useState<string | 'All'>('All');
  const [selectedJob, setSelectedJob] = useState<JobDescription | null>(null);

  const salaryScales = ['All', 'U1', 'U2', 'U3', 'U4', 'U5', 'U6', 'U7', 'U8'];

  const filteredJobs = JOB_DESCRIPTIONS.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(search.toLowerCase()) || 
                          job.salaryScale.toLowerCase().includes(search.toLowerCase());
    const matchesCadre = activeCadre === 'All' || job.cadre === activeCadre;
    const matchesScale = activeScale === 'All' || job.salaryScale === activeScale;
    return matchesSearch && matchesCadre && matchesScale;
  });

  const getProgressionJob = (id?: string) => {
    return JOB_DESCRIPTIONS.find(j => j.id === id);
  };

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col gap-4 shrink-0">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
              <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search job title, scale or requirements..."
                  className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>
            <div className="flex bg-slate-100 p-1 rounded-lg">
                {(['All', 'Accounts', 'Administrative', 'Health'] as const).map((c) => (
                    <button
                        key={c}
                        onClick={() => setActiveCadre(c)}
                        className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${
                            activeCadre === c 
                            ? 'bg-white text-slate-900 shadow-sm' 
                            : 'text-slate-500 hover:text-slate-700'
                        }`}
                    >
                        {c}
                    </button>
                ))}
            </div>
        </div>
        
        <div className="flex items-center gap-3 overflow-x-auto pb-1 no-scrollbar">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest shrink-0">Filter Scale:</span>
          <div className="flex gap-2">
            {salaryScales.map((scale) => (
              <button
                key={scale}
                onClick={() => setActiveScale(scale)}
                className={`px-3 py-1 rounded-full text-[10px] font-black transition-all border ${
                  activeScale === scale
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                    : 'bg-white text-slate-500 border-slate-200 hover:border-slate-400'
                }`}
              >
                {scale}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex gap-6 flex-1 overflow-hidden">
        {/* Job List */}
        <div className="w-1/2 overflow-y-auto space-y-4 pr-2">
          {filteredJobs.map((job) => (
            <button 
              key={job.id}
              onClick={() => setSelectedJob(job)}
              className={`w-full text-left bg-white rounded-xl shadow-sm border p-6 transition-all group relative overflow-hidden ${
                selectedJob?.id === job.id ? 'border-blue-500 ring-2 ring-blue-50' : 'border-slate-200 hover:border-blue-300'
              }`}
            >
              <div className={`absolute top-0 right-0 px-3 py-1 text-[8px] font-black uppercase tracking-tighter ${
                  job.cadre === 'Health' ? 'bg-red-100 text-red-600' : 
                  job.cadre === 'Accounts' ? 'bg-green-100 text-green-600' :
                  'bg-blue-100 text-blue-600'
              }`}>
                  {job.cadre}
              </div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-base font-black text-slate-800 leading-tight pr-10">{job.title}</h3>
              </div>
              <div className="flex items-center gap-3">
                <span className="bg-slate-900 text-white text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest">Scale: {job.salaryScale}</span>
                <span className="text-[10px] font-bold text-slate-400 italic">Reports to: {job.reportsTo}</span>
              </div>
            </button>
          ))}
          {filteredJobs.length === 0 && (
            <div className="flex flex-col items-center justify-center text-slate-400 py-20 bg-white rounded-xl border border-dashed border-slate-200">
              <span className="text-4xl mb-4">📋</span>
              <p className="font-bold">No matching positions found.</p>
              <button 
                onClick={() => {setSearch(''); setActiveCadre('All'); setActiveScale('All');}}
                className="mt-4 text-xs text-blue-600 font-bold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

        {/* Job Detail View */}
        <div className="flex-1 bg-white rounded-xl shadow-lg border border-slate-200 flex flex-col overflow-hidden">
          {selectedJob ? (
            <div className="h-full flex flex-col">
              <header className="p-8 bg-slate-900 text-white relative overflow-hidden shrink-0">
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] font-black text-yellow-400 uppercase tracking-widest px-2 py-0.5 border border-yellow-400/30 rounded bg-yellow-400/10">PSC Ref: Scheme v.2024</span>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2 py-0.5 border border-slate-400/30 rounded bg-slate-400/10">{selectedJob.cadre} Cadre</span>
                  </div>
                  <h2 className="text-3xl font-black tracking-tighter uppercase leading-none mb-1">{selectedJob.title}</h2>
                  <p className="text-sm font-bold text-slate-400 italic">Position Level: {selectedJob.salaryScale}</p>
                </div>
                <div className="absolute top-0 right-0 p-8 opacity-10 text-9xl font-black">
                  {selectedJob.salaryScale}
                </div>
              </header>

              <div className="flex-1 overflow-y-auto p-8 space-y-10">
                <section>
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-3">
                    <span>Purpose of Job</span>
                    <div className="h-px bg-slate-100 flex-1"></div>
                  </h4>
                  <p className="text-base font-bold text-slate-700 leading-relaxed italic border-l-4 border-yellow-400 pl-4">
                    "{selectedJob.purpose}"
                  </p>
                </section>

                <div className="grid grid-cols-2 gap-8">
                  <section>
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Key Duties</h4>
                    <ul className="space-y-3">
                      {selectedJob.keyDuties.map((duty, i) => (
                        <li key={i} className="flex gap-3 text-sm font-bold text-slate-600">
                          <span className="text-blue-500">•</span> {duty}
                        </li>
                      ))}
                    </ul>
                  </section>
                  <section>
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Person Specifications</h4>
                    <ul className="space-y-3">
                      {selectedJob.requirements.map((req, i) => (
                        <li key={i} className="flex gap-3 text-sm font-bold text-slate-600">
                          <span className="text-green-500">✓</span> {req}
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>

                {selectedJob.progression && (
                  <section className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                    <h4 className="text-xs font-black text-blue-600 uppercase tracking-widest mb-4">Career Pathway</h4>
                    <div className="flex items-center gap-6">
                      <div className="bg-white p-4 rounded-xl shadow-sm border border-blue-200">
                        <p className="text-[9px] font-black text-slate-400 uppercase">Current</p>
                        <p className="text-xs font-bold text-slate-800">{selectedJob.title}</p>
                      </div>
                      <div className="flex flex-col items-center gap-1">
                        <span className="text-blue-400 text-xl font-black">➔</span>
                        <span className="text-[9px] font-black text-blue-500 uppercase">{selectedJob.progression.yearsRequired} Years Service</span>
                      </div>
                      <div className="bg-slate-900 p-4 rounded-xl shadow-lg border-b-4 border-blue-500">
                        <p className="text-[9px] font-black text-blue-400 uppercase">Next Level</p>
                        <p className="text-xs font-bold text-white italic">{getProgressionJob(selectedJob.progression.nextLevelId)?.title || 'Senior Position'}</p>
                      </div>
                    </div>
                  </section>
                )}

                <div className="grid grid-cols-2 gap-8">
                  <section>
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-3">
                      <span>Core Competencies</span>
                      <div className="h-px bg-slate-100 flex-1"></div>
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedJob.competencies.map((comp, i) => (
                        <span key={i} className="px-3 py-1.5 bg-slate-100 border border-slate-200 rounded-lg text-xs font-black text-slate-600 uppercase tracking-tight">
                          {comp}
                        </span>
                      ))}
                    </div>
                  </section>

                  {selectedJob.keywords && selectedJob.keywords.length > 0 && (
                    <section>
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-3">
                        <span>Search Keywords</span>
                        <div className="h-px bg-slate-100 flex-1"></div>
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedJob.keywords.map((kw, i) => (
                          <span key={i} className="px-3 py-1.5 bg-blue-50 border border-blue-100 rounded-lg text-xs font-black text-blue-600 uppercase tracking-tight">
                            #{kw}
                          </span>
                        ))}
                      </div>
                    </section>
                  )}
                </div>
              </div>

              <footer className="p-4 border-t border-slate-100 bg-slate-50 flex justify-between items-center shrink-0">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest italic">Uganda Public Service - Ministry of Public Service</p>
                <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-xs font-black shadow-lg hover:bg-slate-800 transition-colors">
                  Generate Performance Indicators
                </button>
              </footer>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-400 space-y-6">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-3xl">👤</div>
              <div className="text-center max-w-xs space-y-2">
                <p className="font-black text-slate-900 uppercase text-sm">Select a Position</p>
                <p className="text-xs font-bold leading-relaxed">
                  Review the purpose, duties, specifications, and career pathways for public service roles.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobDescriptions;