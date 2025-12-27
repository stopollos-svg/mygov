
import React, { useState } from 'react';

const FORMS = [
    { id: 'A-1', name: 'Letter of Offer of Appointment on Probation', type: 'Letter' },
    { id: 'A-15', name: 'Letter of Confirmation in Public Service', type: 'Letter' },
    { id: 'A-16', name: 'Letter of Termination of Probationary Appointment', type: 'Letter' },
    { id: 'PSF 3', name: 'Application for Appointment (Entry)', type: 'Form' },
    { id: 'PSF 4', name: 'Staff Performance Appraisal Form', type: 'Form' },
    { id: 'PSF 8', name: 'Personal Record Form', type: 'Form' },
    { id: 'PSF 13', name: 'Application for Leave', type: 'Form' },
    { id: 'PSF 21', name: 'Application for Pension', type: 'Form' },
];

const OfficialForms: React.FC = () => {
    const [selectedForm, setSelectedForm] = useState<string | null>(null);

    return (
        <div className="flex gap-6 h-full">
            <div className="w-1/3 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col">
                <div className="p-4 border-b border-slate-200 bg-slate-50">
                    <h2 className="font-bold text-slate-800">Standard Templates</h2>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {FORMS.map((form) => (
                        <button
                            key={form.id}
                            onClick={() => setSelectedForm(form.id)}
                            className={`w-full text-left px-4 py-3 border-b border-slate-100 transition-colors ${
                                selectedForm === form.id ? 'bg-blue-50 text-blue-800 border-l-4 border-l-blue-400' : 'hover:bg-slate-50'
                            }`}
                        >
                            <div className="flex justify-between items-center mb-1">
                                <span className="font-mono text-[10px] bg-slate-200 px-1.5 py-0.5 rounded text-slate-600">{form.id}</span>
                                <span className="text-[10px] text-slate-400 uppercase font-bold">{form.type}</span>
                            </div>
                            <span className="text-sm font-medium">{form.name}</span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col p-6">
                {!selectedForm ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-slate-400 space-y-4">
                        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-2xl">📄</div>
                        <p className="text-center max-w-xs">Select an official document template to view or generate a draft.</p>
                    </div>
                ) : (
                    <div className="h-full flex flex-col">
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h3 className="text-2xl font-bold text-slate-800">{FORMS.find(f => f.id === selectedForm)?.name}</h3>
                                <p className="text-sm text-slate-500">Official Template ID: {selectedForm}</p>
                            </div>
                            <div className="flex gap-2">
                                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700">Generate Draft</button>
                                <button className="bg-slate-100 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium border border-slate-200 hover:bg-slate-200">Print</button>
                            </div>
                        </div>

                        <div className="flex-1 bg-slate-50 border border-slate-200 rounded-lg p-8 font-serif overflow-y-auto">
                            <div className="max-w-2xl mx-auto bg-white p-12 shadow-sm min-h-[800px] border border-slate-100">
                                <div className="text-center mb-8">
                                    <div className="font-bold text-lg mb-1">THE REPUBLIC OF UGANDA</div>
                                    <div className="w-16 h-16 mx-auto mb-4 opacity-20">
                                        <svg viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 2L1 21h22L12 2zM12 6l7.53 13H4.47L12 6z"/>
                                        </svg>
                                    </div>
                                    <div className="text-sm uppercase tracking-widest text-slate-500">Ministry/Department/Local Government</div>
                                </div>

                                <div className="space-y-6 text-sm text-slate-800">
                                    <div className="flex justify-between">
                                        <div className="w-1/2 h-4 bg-slate-100"></div>
                                        <div className="w-1/3 h-4 bg-slate-100"></div>
                                    </div>
                                    <div className="w-1/4 h-4 bg-slate-100"></div>
                                    <div className="w-1/2 h-4 bg-slate-100"></div>
                                    
                                    <div className="font-bold border-b pb-1 mt-8 mb-4">RE: {FORMS.find(f => f.id === selectedForm)?.name.toUpperCase()}</div>
                                    
                                    <div className="space-y-4 leading-relaxed">
                                        <div className="h-4 bg-slate-100 w-full"></div>
                                        <div className="h-4 bg-slate-100 w-full"></div>
                                        <div className="h-4 bg-slate-100 w-5/6"></div>
                                        <div className="h-4 bg-slate-100 w-full"></div>
                                    </div>

                                    <div className="mt-12">
                                        <div className="w-1/3 h-4 bg-slate-200 mb-2"></div>
                                        <div className="font-bold">RESPONSIBLE OFFICER</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default OfficialForms;
