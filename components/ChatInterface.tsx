import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, UserProfile } from '../types';
import { geminiService } from '../services/geminiService';
import ActionButtons from './ActionButtons';

const ChatInterface: React.FC<{ userProfile: UserProfile | null, setUserProfile: (p: UserProfile | null) => void }> = ({ userProfile, setUserProfile }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: `Greeting, Officer. Identification confirmed as **${userProfile?.jobTitle}**. I provide guidance based on the **Uganda Public Service Standing Orders 2021**. How can I assist you today?`, timestamp: Date.now() }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const parseMarkdown = (text: string) => {
    let html = text
      .replace(/^### (.*$)/gim, '<h3 class="text-lg font-black mt-4 mb-2 text-slate-900">$1</h3>')
      .replace(/^## (.*$)/gim, '<h2 class="text-xl font-black mt-6 mb-3 text-slate-900">$1</h2>')
      .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-black mt-8 mb-4 text-slate-900">$1</h1>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/^\* (.*$)/gim, '<li class="ml-4 list-disc">$1</li>')
      .replace(/^\- (.*$)/gim, '<li class="ml-4 list-disc">$1</li>')
      .replace(/\n/g, '<br />');
    
    return { __html: html };
  };

  const handleSend = async (overrideInput?: string) => {
    const textToSend = overrideInput || input;
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', text: textToSend, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const newMessages = [...messages, userMsg];
      let currentResponse = '';
      
      setMessages(prev => [...prev, { role: 'model', text: '...', timestamp: Date.now() }]);

      await geminiService.streamChat(newMessages, (chunk) => {
        currentResponse += chunk;
        setMessages(prev => {
          const updated = [...prev];
          updated[updated.length - 1].text = currentResponse;
          return updated;
        });
      }, userProfile);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: 'I encountered an error. Please check your connection and try again.', timestamp: Date.now() }]);
    } finally {
      setIsLoading(false);
    }
  };

  const getFullLog = () => {
    return messages
      .filter(m => m.text !== '...')
      .map(m => `${m.role === 'user' ? 'OFFICER' : 'ADVISOR'}: ${m.text}`)
      .join('\n\n---\n\n');
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl lg:rounded-xl shadow-sm border border-slate-200 overflow-hidden relative">
      <div className="bg-slate-50 p-3 lg:p-4 border-b border-slate-200 flex justify-between items-center shrink-0">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-black text-slate-800 uppercase tracking-tighter italic text-xs lg:text-base">AI Policy Advisor</h2>
            {userProfile && userProfile.salaryScale !== 'PENDING' && (
              <span className="text-[8px] lg:text-[9px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-black uppercase tracking-tighter">Scale: {userProfile.salaryScale}</span>
            )}
          </div>
        </div>
        <button 
          onClick={() => setUserProfile(null)}
          className="text-[9px] lg:text-[10px] font-black text-slate-500 hover:text-slate-800 flex items-center gap-1 bg-slate-200 px-2 lg:px-3 py-1 lg:py-1.5 rounded-lg transition-colors"
        >
          Reset Session
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-4 lg:space-y-6">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[90%] lg:max-w-[85%] p-3 lg:p-4 rounded-2xl shadow-sm ${
              m.role === 'user' 
                ? 'bg-blue-600 text-white rounded-tr-none' 
                : 'bg-white text-slate-800 rounded-tl-none border border-slate-200'
            }`}>
              <div 
                className="markdown-content text-xs lg:text-sm leading-relaxed"
                dangerouslySetInnerHTML={parseMarkdown(m.text)}
              />
              {m.role === 'model' && m.text !== '...' && (
                <ActionButtons text={m.text} />
              )}
            </div>
          </div>
        ))}
        {isLoading && messages[messages.length-1].text === '...' && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-200 p-3 lg:p-4 rounded-2xl rounded-tl-none animate-pulse">
              <div className="flex gap-1">
                <div className="w-1 h-1 lg:w-1.5 lg:h-1.5 bg-slate-300 rounded-full animate-bounce"></div>
                <div className="w-1 h-1 lg:w-1.5 lg:h-1.5 bg-slate-300 rounded-full animate-bounce delay-75"></div>
                <div className="w-1 h-1 lg:w-1.5 lg:h-1.5 bg-slate-300 rounded-full animate-bounce delay-150"></div>
              </div>
            </div>
          </div>
        )}

        {messages.length > 2 && !isLoading && (
          <div className="mt-8 p-4 bg-slate-50 rounded-2xl border border-dashed border-slate-200 text-center">
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Share Full Conversation Log</h4>
            <div className="flex justify-center">
               <ActionButtons text={getFullLog()} subject="Public Service Advisory Session Log" />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="p-3 lg:p-4 border-t border-slate-200 bg-white">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Query regulations..."
            className="flex-1 border border-slate-300 rounded-xl px-4 py-2 lg:py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-xs lg:text-sm font-medium"
            disabled={isLoading}
          />
          <button
            onClick={() => handleSend()}
            className={`bg-slate-900 text-white px-4 lg:px-6 py-2 lg:py-3 rounded-xl font-black uppercase text-[10px] lg:text-xs tracking-widest transition-all hover:bg-slate-800 shadow-lg disabled:opacity-50`}
            disabled={isLoading}
          >
            {isLoading ? '...' : 'Send'}
          </button>
        </div>
        <div className="mt-2 lg:mt-3 flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {[
              'Annual Leave', 
              'Allowances',
              'Section F'
            ].map(suggestion => (
                <button 
                    key={suggestion}
                    onClick={() => handleSend(suggestion)}
                    className="text-[8px] lg:text-[9px] font-black uppercase tracking-tighter bg-slate-100 text-slate-500 border border-slate-200 rounded-full px-2 lg:px-3 py-1 lg:py-1.5 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all whitespace-nowrap"
                    disabled={isLoading}
                >
                    {suggestion}
                </button>
            ))}
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;