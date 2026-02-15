
import React, { useState, useRef } from 'react';
import { Camera, Upload, Loader2, CheckCircle2, AlertCircle, FileText, ArrowRight } from 'lucide-react';
import { analyzeDocument } from '../services/geminiService';
import { Language } from '../types';

const DocumentAssistant: React.FC<{ lang: Language }> = ({ lang }) => {
  const [image, setImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        processImage(reader.result as string, file.type);
      };
      reader.readAsDataURL(file);
    }
  };

  const processImage = async (base64: string, mimeType: string) => {
    setIsProcessing(true);
    setResult(null);
    try {
      const cleanBase64 = base64.split(',')[1];
      const analysis = await analyzeDocument(cleanBase64, mimeType, lang);
      setResult(analysis || "Could not analyze the document.");
    } catch (err) {
      console.error(err);
      setResult("Sorry, I encountered an error. Please try a clearer photo.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6 pt-4">
      <section className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-slate-800">Document Helper</h2>
        <p className="text-sm text-slate-500">Take a photo of any document and I'll explain it to you in simple language.</p>
      </section>

      {!image ? (
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-slate-200 rounded-3xl p-12 bg-white flex flex-col items-center justify-center gap-4 cursor-pointer hover:border-sky-300 hover:bg-sky-50 transition-all active:scale-95"
        >
          <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center text-sky-600">
            <Camera size={32} />
          </div>
          <div className="text-center">
            <span className="font-bold text-slate-700 block">Capture Document</span>
            <span className="text-xs text-slate-400">Click to open camera or gallery</span>
          </div>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileSelect} 
            accept="image/*" 
            className="hidden" 
          />
        </div>
      ) : (
        <div className="space-y-6">
          <div className="relative group">
            <img src={image} alt="Upload" className="w-full h-64 object-cover rounded-3xl shadow-lg border-2 border-white" />
            <button 
              onClick={() => { setImage(null); setResult(null); }}
              className="absolute top-4 right-4 bg-red-500 text-white p-2 rounded-full shadow-lg"
            >
              <ArrowRight size={20} className="rotate-180" />
            </button>
            {isProcessing && (
              <div className="absolute inset-0 bg-sky-900/40 backdrop-blur-sm rounded-3xl flex flex-col items-center justify-center text-white gap-3">
                <Loader2 size={40} className="animate-spin" />
                <span className="font-bold animate-pulse">Reading Document...</span>
              </div>
            )}
          </div>

          {result && (
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-sky-600">
                <CheckCircle2 size={20} />
                <h3 className="font-bold">Summary & Insights</h3>
              </div>
              <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                {result}
              </div>
              <div className="pt-4 border-t border-slate-50 flex gap-2">
                <button className="flex-1 bg-sky-100 text-sky-700 py-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-2">
                  <FileText size={16} /> Save to Profile
                </button>
                <button className="flex-1 bg-emerald-100 text-emerald-700 py-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-2">
                  <CheckCircle2 size={16} /> Set Reminders
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Suggested Documents */}
      <section className="space-y-3">
        <h3 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Example Documents</h3>
        <div className="grid grid-cols-2 gap-3">
          {['Ration Card', 'Pension Letter', 'Utility Bill', 'Aadhaar Notice'].map(doc => (
            <div key={doc} className="p-3 bg-slate-100 rounded-xl text-xs text-slate-600 flex items-center gap-2">
              <FileText size={14} className="text-slate-400" />
              {doc}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default DocumentAssistant;
