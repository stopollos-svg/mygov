import React, { useState, useRef, useEffect } from 'react';
import { UserProfile, ChatMessage } from '../types';
import { geminiService } from '../services/geminiService';
import ActionButtons from './ActionButtons';

const PerformanceIndicators: React.FC<{ userProfile: UserProfile | null }> = ({ userProfile }) => {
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

  const generateKPIs = async (followUpText?: string) => {
    if (!userProfile) return;
    const textToSend = followUpText || "Generate my 5 key performance indicators based on my job description.";
    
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
      setMessages(prev => [...prev, { role: 'model', text: "Error generating indicators. Please try again.", timestamp: Date.now() }]);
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
      .map(m => `${m.role === 'user' ? 'OFFICER' : 'KPI ASSISTANT'}: ${m.text}`)
      .join('\n\n---\n\n');
  };

  return (
    <div className="h-full flex flex-col gap-6">
      {messages.length === 0 ? (
        <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-200 relative overflow-hidden flex flex-col items-center text-center">
          <div className="w-48 h-48 bg-slate-50 rounded-full flex items-center justify-center text-6xl shadow-inner border border-white mb-8">
            📈
          </div>
          <h3 className="text-3xl font-black text-slate-900 tracking-tighter uppercase italic mb-4">Interactive KPI Assistant</h3>
          <p className="text-slate-500 font-medium leading-relaxed max-w-xl mb-8">
            Identify specific, measurable outputs from the **Public Service Job Descriptions (2024)**. Start your appraisal draft and then chat to refine your indicators.
          </p>
          {!userProfile ? (
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-2xl flex items-center gap-4">
              <span className="text-2xl">⚠️</span>
              <p className="text-xs font-bold text-yellow-800">Identify yourself in the AI Guide tab first.</p>
            </div>
          ) : (
            <button 
              onClick={() => generateKPIs()}
              disabled={loading}
              className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl hover:scale-105 transition-all"
            >
              Initialize My KPIs
            </button>
          )}
          <div className="absolute top-0 right-0 p-10 opacity-5 text-[15rem] font-black leading-none pointer-events-none">KPI</div>
        </div>
      ) : (
        <div className="flex-1 bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto p-8 space-y-6">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-2xl ${m.role === 'user' ? 'bg-blue-600 text-white shadow-lg' : 'bg-slate-50 border border-slate-200 text-slate-800 shadow-sm'}`}>
                  <div 
                    className="text-sm leading-relaxed"
                    dangerouslySetInnerHTML={parseMarkdown(m.text)}
                  />
                  {m.role === 'model' && m.text !== '...' && (
                    <ActionButtons text={m.text} subject="My Public Service KPIs" />
                  )}
                </div>
              </div>
            ))}

            {!loading && messages.length > 1 && (
              <div className="mt-10 p-6 bg-blue-50/50 rounded-3xl border border-dashed border-blue-200 text-center">
                <h4 className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em] mb-3">Export Complete KPI Set</h4>
                <div className="flex justify-center">
                  <ActionButtons text={getFullLog()} subject="Public Service Performance Indicators (KPIs)" />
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
                onKeyDown={(e) => e.key === 'Enter' && generateKPIs(input)}
                placeholder="Ask to refine or add more indicators..."
                className="flex-1 border border-slate-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm font-medium"
                disabled={loading}
              />
              <button
                onClick={() => generateKPIs(input)}
                disabled={loading}
                className="bg-slate-900 text-white px-6 py-3 rounded-xl font-black uppercase text-xs tracking-widest transition-all hover:bg-slate-800 shadow-lg disabled:opacity-50"
              >
                {loading ? 'Processing...' : 'Refine'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PerformanceIndicators;