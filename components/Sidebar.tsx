import React from 'react';

interface SidebarProps {
  activeTab: 'guide' | 'kpi' | 'roadmap' | 'contacts';
  setActiveTab: (tab: 'guide' | 'kpi' | 'roadmap' | 'contacts') => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'guide', label: 'Guide', fullLabel: 'AI Guide', icon: '🤖' },
    { id: 'kpi', label: 'KPI', fullLabel: 'KPIs', icon: '📈' },
    { id: 'roadmap', label: 'Path', fullLabel: 'Roadmap', icon: '🗺️' },
    { id: 'contacts', label: 'Office', fullLabel: 'Contacts', icon: '📞' },
  ];

  return (
    <>
      {/* DESKTOP SIDEBAR: Vertical, fixed left */}
      <div className="hidden lg:flex w-72 bg-slate-900 h-screen flex-col text-slate-300 fixed left-0 top-0 shadow-2xl z-50 transition-transform">
        <div className="p-8">
          <h1 className="text-3xl font-black text-white flex items-center gap-2 tracking-tighter italic">
            <span className="text-yellow-400">aSK</span>GOV
          </h1>
          <p className="text-[10px] text-slate-500 mt-2 uppercase tracking-[0.2em] font-black leading-tight">
            Uganda Civil Servant<br/>Support System
          </p>
        </div>
        
        <nav className="flex-1 mt-6 px-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full text-left px-5 py-4 flex items-center gap-4 transition-all rounded-xl ${
                activeTab === item.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20 scale-[1.02]' 
                  : 'hover:bg-slate-800 hover:text-white text-slate-400'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-bold text-sm tracking-tight">{item.fullLabel}</span>
            </button>
          ))}
        </nav>

        <div className="p-8 border-t border-white/5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">System Online</span>
          </div>
          <div className="text-[9px] text-slate-600 font-bold uppercase leading-relaxed">
            Authorized for use by public officers under the Standing Orders 2021.
          </div>
        </div>
      </div>

      {/* MOBILE NAVIGATION: Horizontal, fixed bottom */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-white/10 z-50 safe-area-pb">
        <nav className="flex justify-around items-center h-20 px-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`flex flex-col items-center justify-center flex-1 py-2 transition-all gap-1 ${
                activeTab === item.id 
                  ? 'text-yellow-400 scale-110' 
                  : 'text-slate-500'
              }`}
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="text-[10px] font-black uppercase tracking-tighter leading-none">
                {item.label}
              </span>
              {activeTab === item.id && (
                <div className="w-1 h-1 bg-yellow-400 rounded-full mt-0.5"></div>
              )}
            </button>
          ))}
        </nav>
      </div>
    </>
  );
};

export default Sidebar;