
import React from 'react';
import { useNavigate } from 'react-router-dom';
// Fix: Added ChevronRight to icons imported from lucide-react
import { Sparkles, ArrowRight, Zap, Target, ChevronRight } from 'lucide-react';
import { DUMMY_OPPORTUNITIES } from '../constants';
import { Language, UserProfile } from '../types';

const Dashboard: React.FC<{ lang: Language, profile: UserProfile | null }> = ({ lang, profile }) => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 pt-4">
      {/* Personalized Greeting */}
      <section className="bg-gradient-to-br from-sky-600 to-sky-700 rounded-3xl p-6 text-white shadow-lg shadow-sky-200">
        <h2 className="text-2xl font-bold mb-1">Namaste, {profile?.name || 'Citizen'}!</h2>
        <p className="text-sky-100 text-sm mb-4">You have 3 new opportunities matching your profile in {profile?.state || 'your region'}.</p>
        <button 
          onClick={() => navigate('/chat')}
          className="bg-white/20 hover:bg-white/30 backdrop-blur-md px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all"
        >
          <Sparkles size={16} />
          Check Eligibility
        </button>
      </section>

      {/* Quick Actions */}
      <section className="grid grid-cols-2 gap-3">
        <button 
          onClick={() => navigate('/docs')}
          className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-2 items-start tap-highlight-transparent active:scale-95 transition-transform"
        >
          <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-600">
            <Zap size={20} />
          </div>
          <span className="font-bold text-sm">Scan Document</span>
          <span className="text-[10px] text-slate-500">Explain Ration Card, Aadhaar...</span>
        </button>
        <button 
          onClick={() => navigate('/chat')}
          className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-2 items-start tap-highlight-transparent active:scale-95 transition-transform"
        >
          <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
            <Target size={20} />
          </div>
          <span className="font-bold text-sm">Find Jobs</span>
          <span className="text-[10px] text-slate-500">Nearby opportunities...</span>
        </button>
      </section>

      {/* Feed */}
      <section className="space-y-4 pb-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-slate-800">Top Schemes for You</h3>
          <button className="text-sky-600 text-xs font-semibold">View All</button>
        </div>
        
        {DUMMY_OPPORTUNITIES.map((opp) => (
          <div 
            key={opp.id} 
            onClick={() => navigate(`/opportunity/${opp.id}`)}
            className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex gap-4 items-center tap-highlight-transparent active:bg-slate-50 cursor-pointer transition-colors"
          >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-bold shrink-0 ${
              opp.category === 'Scheme' ? 'bg-sky-50 text-sky-600' : 
              opp.category === 'Scholarship' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
            }`}>
              {opp.category[0]}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">{opp.category}</span>
                <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                <span className="text-[10px] font-bold text-emerald-600">Recommended</span>
              </div>
              <h4 className="font-bold text-sm text-slate-900 leading-tight">{opp.title}</h4>
              <p className="text-xs text-slate-500 line-clamp-1">{opp.description}</p>
            </div>
            <ChevronRight size={18} className="text-slate-300" />
          </div>
        ))}
      </section>

      {/* Digital Literacy Tip */}
      <section className="bg-amber-50 border border-amber-100 rounded-3xl p-5">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-amber-200 rounded-xl text-amber-700">
            <Sparkles size={20} />
          </div>
          <div>
            <h4 className="font-bold text-sm text-amber-900">BharatAI Safety Tip</h4>
            <p className="text-xs text-amber-800/80 mt-1 leading-relaxed">
              Never share your UPI PIN or OTP with anyone, even if they claim to be from the bank. Safe banking is happy banking!
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
