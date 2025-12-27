import React, { useState, useRef, useEffect } from 'react';
import { UserProfile, ChatMessage } from '../types';
import { geminiService } from '../services/geminiService';
import ActionButtons from './ActionButtons';

const PromotionRoadmap: React.FC<{ userProfile: UserProfile | null }> = ({ userProfile }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const calculateRoadmap = async (followUpText?: string) => {
    if (!userProfile) return;
    const textToSend = followUpText || "Show me my promotion roadmap from my current rank.";
    
    const userMsg: ChatMessage = { role: 'user', text: textToSend, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      let currentResponse = '';
      const botMsg: ChatMessage = { role: 'model', text: '...', timestamp: Date.now() };
      setMessages(prev => [...prev, botMsg]);

      await geminiService.streamChat([...messages, userMsg], (chunk) => {
        currentResponse += chunk;
        setMessages(prev => {
          const updated = [...prev];
          updated[updated.length - 1].text = currentResponse;
          return updated;
        });
      }, userProfile);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'model', text: "Error calculating roadmap.", timestamp: Date.now() }]);
    } finally {
      setLoading(false);
      setInput('');
    }
  };

  const parseMarkdown = (text: string) => {
    let html = text
      .replace(/^### (.*$)/gim, '<h3 class="text-lg font-black mt-4 mb-2">$1</h3>')
      .replace(/^## (.*$)/gim, '<h2 class="text-xl font-black mt-6 mb-3">$1</h2>')
      .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-black mt-8 mb-4">$1</h1>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/^\* (.*$)/gim, '<li class="ml-4 list-disc">$1</li>')
      .replace(/^\- (.*$)/gim, '<li class="ml-4 list-disc">$1</li>')
      .replace(/\n/g, '<br />');
    
    return { __html: html };
  };

  const getFullLog = () => {
    return messages
      .filter(m => m.text !== '...')
      .map(m => `${m.role === 'user' ? 'OFFICER' : 'ROADMAP PLANNER'}: ${m.text}`)
      .join('\n\n---\n\n');
  };

  return (
    <div className="h-full flex flex-col gap-6">
      {messages.length === 0 ? (
        <div className="bg-slate-900 p-10 rounded-3xl shadow-2xl relative overflow-hidden text-white flex flex-col items-center text-center">
          <div className="w-48 h-48 bg-white/5 rounded-3xl rotate-12 flex items-center justify-center text-7xl shadow-2xl border border-white/10 backdrop-blur-sm mb-8">
            🗺️
          </div>
          <h3 className="text-3xl font-black tracking-tighter uppercase italic text-yellow-400 mb-4">Interactive Career Roadmap</h3>
          <p className="text-slate-400 font-medium leading-relaxed max-w-xl mb-8">
            Visualize your journey through the ranks. We track years in rank, mandatory professional exams, and leadership milestones as per the **Schemes of Service**.
          </p>
          {!userProfile ? (
            <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-4">
              <span className="text-2xl">🔒</span>
              <p className="text-xs font-bold text-slate-400">Identity verification required in AI Guide tab.</p>
            </div>
          ) : (
            <button 
              onClick={() => calculateRoadmap()}
              disabled={loading}
              className="bg-white text-slate-900 px-8 py-4 rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl hover:scale-105 transition-all"
            >
              Generate My Pathway
            </button>
          )}
          <div className="absolute -bottom-20 -left-20 p-10 opacity-5 text-[20rem] font-black leading-none pointer-events-none text-white">MAP</div>
        </div>
      ) : (
        <div className="flex-1 bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto p-8 space-y-6">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-2xl ${m.role === 'user' ? 'bg-slate-800 text-white shadow-lg' : 'bg-slate-50 border border-slate-200 text-slate-800 shadow-sm'}`}>
                  <div 
                    className="text-sm leading-relaxed"
                    dangerouslySetInnerHTML={parseMarkdown(m.text)}
                  />
                  {m.role === 'model' && m.text !== '...' && (
                    <ActionButtons text={m.text} subject="My Career Progression Plan" />
                  )}
                </div>
              </div>
            ))}

            {!loading && messages.length > 1 && (
              <div className="mt-10 p-6 bg-slate-900 rounded-3xl border border-white/10 text-center">
                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3">Share Complete Career Roadmap</h4>
                <div className="flex justify-center">
                   <ActionButtons text={getFullLog()} subject="Official Public Service Career Roadmap" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t border-slate-200 bg-white">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && calculateRoadmap(input)}
                placeholder="Ask about specific ranks or qualifications..."
                className="flex-1 border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm font-medium"
                disabled={loading}
              />
              <button
                onClick={() => calculateRoadmap(input)}
                disabled={loading}
                className="bg-yellow-400 text-slate-900 px-6 py-3 rounded-xl font-black uppercase text-xs tracking-widest transition-all hover:bg-yellow-500 shadow-lg disabled:opacity-50"
              >
                {loading ? 'Consulting...' : 'Inquire'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PromotionRoadmap;