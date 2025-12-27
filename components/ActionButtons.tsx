
import React, { useState } from 'react';

interface ActionButtonsProps {
  text: string;
  subject?: string;
}

const ActionButtons: React.FC<ActionButtonsProps> = ({ text, subject = "aSKGOV Public Service Guidance" }) => {
  const [copied, setCopied] = useState(false);

  const cleanText = (raw: string) => {
    return raw.replace(/\*\*/g, '').replace(/\*/g, '').replace(/###/g, '').replace(/##/g, '');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cleanText(text));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(cleanText(text))}`;
    window.open(url, '_blank');
  };

  const handleEmail = () => {
    const url = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(cleanText(text))}`;
    window.location.href = url;
  };

  return (
    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100">
      <button 
        onClick={handleCopy}
        className={`text-[9px] font-black uppercase tracking-tighter px-2 py-1 rounded transition-all flex items-center gap-1 ${
          copied ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
        }`}
      >
        {copied ? '✅ Copied' : '📋 Copy'}
      </button>
      <button 
        onClick={handleWhatsApp}
        className="text-[9px] font-black uppercase tracking-tighter px-2 py-1 rounded bg-green-50 text-green-600 hover:bg-green-100 transition-all flex items-center gap-1"
      >
        💬 WhatsApp
      </button>
      <button 
        onClick={handleEmail}
        className="text-[9px] font-black uppercase tracking-tighter px-2 py-1 rounded bg-blue-50 text-blue-600 hover:bg-blue-100 transition-all flex items-center gap-1"
      >
        ✉️ Email
      </button>
    </div>
  );
};

export default ActionButtons;
