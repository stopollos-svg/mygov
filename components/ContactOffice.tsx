
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import ActionButtons from './ActionButtons';

const ContactOffice: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<{text: string, sources: any[]} | null>(null);

  const searchContacts = async () => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Find official contact information (phone, email, website) for: ${query}. Focus on official .go.ug sources for Ugandan government ministries, departments, and agencies.`,
        config: {
          tools: [{ googleSearch: {} }],
        },
      });

      setResults({
        text: response.text || '',
        sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
      });
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const parseMarkdown = (text: string) => {
    return { __html: text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>') };
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-200 space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h3 className="text-3xl font-black text-slate-900 tracking-tighter uppercase italic">Contact Directory</h3>
            <p className="text-slate-500 font-medium text-sm mt-1">Search verified contact details across the .go.ug ecosystem.</p>
          </div>
          <div className="flex bg-slate-100 px-4 py-2 rounded-xl border border-slate-200 text-[10px] font-black text-slate-500 uppercase tracking-widest gap-2">
            <span className="text-green-500">●</span> Real-time Grounding Active
          </div>
        </div>

        <div className="flex gap-4">
          <input 
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && searchContacts()}
            placeholder="Search Ministry of Health, Gulu District, PSC, etc..."
            className="flex-1 px-6 py-4 rounded-2xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white transition-all font-bold text-slate-700"
          />
          <button 
            onClick={searchContacts}
            disabled={loading}
            className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-slate-800 transition-all disabled:opacity-50"
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>
      </div>

      {results && (
        <div className="flex-1 bg-white p-10 rounded-3xl shadow-xl border border-slate-200 overflow-y-auto animate-in zoom-in-95 duration-300">
          <div className="flex flex-col gap-8">
            <div>
              <div className="prose prose-slate max-w-none text-slate-700 leading-loose text-sm font-medium" dangerouslySetInnerHTML={parseMarkdown(results.text)} />
              <ActionButtons text={results.text} subject={`Official Contacts: ${query}`} />
            </div>
            
            {results.sources.length > 0 && (
              <div className="pt-8 border-t border-slate-100">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Official Sources Identified</h4>
                <div className="flex flex-wrap gap-3">
                  {results.sources.map((chunk, i) => chunk.web && (
                    <a 
                      key={i} 
                      href={chunk.web.uri} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-blue-50 text-blue-700 rounded-xl text-xs font-bold border border-blue-100 hover:bg-blue-100 transition-colors"
                    >
                      {chunk.web.title || 'Official Site'}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactOffice;
