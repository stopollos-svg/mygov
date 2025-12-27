import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ChatInterface from './components/ChatInterface';
import PerformanceIndicators from './components/PerformanceIndicators';
import PromotionRoadmap from './components/PromotionRoadmap';
import ContactOffice from './components/ContactOffice';
import { UserProfile } from './types';
import { JOB_DESCRIPTIONS } from './constants';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'guide' | 'kpi' | 'roadmap' | 'contacts'>('guide');
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loginInput, setLoginInput] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const query = loginInput.trim().toLowerCase();
    if (!query) return;

    const matchedJob = JOB_DESCRIPTIONS.find(j => 
      j.title.toLowerCase() === query ||
      j.keywords?.some(k => k === query || query.includes(k)) ||
      j.title.toLowerCase().includes(query)
    );

    if (matchedJob) {
      setUserProfile({
        jobTitle: matchedJob.title,
        salaryScale: matchedJob.salaryScale,
        cadre: matchedJob.cadre,
        supervisor: matchedJob.reportsTo
      });
    } else {
      setUserProfile({
        jobTitle: loginInput.toUpperCase(),
        salaryScale: 'GENERAL',
        cadre: 'General',
        supervisor: 'Relevant Authority'
      });
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'guide':
        return <ChatInterface userProfile={userProfile} setUserProfile={setUserProfile} />;
      case 'kpi':
        return <PerformanceIndicators userProfile={userProfile} />;
      case 'roadmap':
        return <PromotionRoadmap userProfile={userProfile} />;
      case 'contacts':
        return <ContactOffice />;
      default:
        return <ChatInterface userProfile={userProfile} setUserProfile={setUserProfile} />;
    }
  };

  const getHeaderTitle = () => {
    switch (activeTab) {
      case 'guide': return 'AI Guide';
      case 'kpi': return 'KPI Generator';
      case 'roadmap': return 'Roadmap';
      case 'contacts': return 'Directory';
      default: return 'U-Gov Advisor';
    }
  };

  if (!userProfile) {
    return (
      <div className="flex flex-col items-center justify-center h-screen w-full bg-white px-6 font-sans">
        <div className="w-full max-w-md space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="text-center space-y-4">
            <h1 className="text-5xl font-black text-slate-900 tracking-tighter italic">
              <span className="text-blue-600">aSK</span>GOV
            </h1>
            <div className="h-1 w-12 bg-blue-600 mx-auto rounded-full"></div>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
              Uganda Public Service Portal
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 text-center block">
                Official Job Title
              </label>
              <input 
                type="text" 
                autoFocus
                value={loginInput}
                onChange={(e) => setLoginInput(e.target.value)}
                placeholder="e.g. IT Officer, Nurse, Driver..."
                className="w-full bg-slate-50 border-b-2 border-slate-200 focus:border-blue-600 py-4 text-center text-xl font-bold text-slate-800 focus:outline-none transition-all placeholder:text-slate-200"
              />
            </div>

            <button 
              type="submit"
              className="w-full py-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-blue-600 transition-colors"
            >
              Press Enter to Begin ➔
            </button>
          </form>

          <div className="text-center pt-10">
            <p className="text-[9px] text-slate-300 font-bold uppercase leading-relaxed max-w-[200px] mx-auto italic">
              Accesses Standing Orders 2021 & Schemes of Service automatically.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full bg-[#f8fafc] overflow-hidden font-sans selection:bg-blue-100 selection:text-blue-900">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 flex flex-col h-full lg:ml-72 relative overflow-hidden pb-20 lg:pb-0">
        <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 h-16 lg:h-20 flex items-center justify-between px-4 lg:px-10 z-20 shrink-0">
          <div className="flex items-center gap-3 lg:gap-6">
            <div className="lg:hidden">
               <h1 className="text-xl font-black text-slate-900 flex items-center gap-1 tracking-tighter italic">
                <span className="text-blue-600">aSK</span>GOV
              </h1>
            </div>
            <div className="hidden lg:block w-1 h-8 bg-blue-600 rounded-full"></div>
            <h2 className="text-sm lg:text-xl font-black text-slate-900 uppercase tracking-tighter italic truncate">
              {getHeaderTitle()}
            </h2>
          </div>
          
          <div className="flex items-center gap-3 lg:gap-6">
            <div className="flex flex-col text-right">
              <span className="text-[10px] lg:text-sm font-black text-slate-900 truncate max-w-[100px] lg:max-w-none">
                {userProfile.jobTitle}
              </span>
              <div className="flex items-center justify-end gap-1 lg:gap-2">
                <span className="w-1 lg:w-1.5 h-1 lg:h-1.5 rounded-full bg-blue-500"></span>
                <span className="text-[8px] lg:text-[10px] text-blue-600 font-black uppercase tracking-widest">
                  Scale {userProfile.salaryScale}
                </span>
              </div>
            </div>
            <button 
              onClick={() => setUserProfile(null)}
              className="w-8 h-8 lg:w-12 lg:h-12 bg-slate-100 rounded-lg lg:rounded-2xl border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden transition-transform hover:scale-105"
            >
              <img src="https://flagcdn.com/w160/ug.png" className="w-full h-full object-cover" alt="Uganda Flag" />
            </button>
          </div>
        </header>

        <section className="flex-1 p-4 lg:p-10 overflow-hidden relative">
          <div className="max-w-7xl mx-auto h-full">
            {renderContent()}
          </div>
        </section>

        <div className="hidden sm:flex bg-white border-t border-slate-100 px-10 py-2 lg:py-3 justify-between items-center text-[8px] lg:text-[10px] font-black text-slate-400 uppercase tracking-widest shrink-0">
          <div className="flex gap-6">
            <span className="hidden md:inline">Server: UG-MAIN-01</span>
            <span>Latency: 24ms</span>
          </div>
          <div className="flex gap-4 items-center">
            <span className="text-blue-500 italic">Secure</span>
            <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
            <span>© 2024 AskGov UG</span>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;