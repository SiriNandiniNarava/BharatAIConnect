
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink, ShieldCheck, HelpCircle, Share2 } from 'lucide-react';
import { DUMMY_OPPORTUNITIES } from '../constants';

const OpportunityDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const opp = DUMMY_OPPORTUNITIES.find(o => o.id === id);

  if (!opp) return <div className="p-8 text-center">Opportunity not found</div>;

  return (
    <div className="space-y-6 pt-4 pb-12">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="p-2 bg-white rounded-full shadow-sm border border-slate-100">
          <ArrowLeft size={20} />
        </button>
        <button className="p-2 bg-white rounded-full shadow-sm border border-slate-100">
          <Share2 size={20} />
        </button>
      </div>

      <div className="space-y-3">
        <div className="inline-block bg-sky-100 text-sky-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
          {opp.category}
        </div>
        <h2 className="text-2xl font-bold text-slate-800 leading-tight">{opp.title}</h2>
        <p className="text-slate-500 text-sm leading-relaxed">{opp.description}</p>
      </div>

      <section className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-6">
        <div>
          <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <ShieldCheck size={18} className="text-emerald-500" />
            Eligibility Criteria
          </h3>
          <ul className="space-y-3">
            {opp.eligibility.map((item, i) => (
              <li key={i} className="flex gap-3 text-sm text-slate-600">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5 shrink-0"></div>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-6 border-t border-slate-50">
          <button 
            onClick={() => navigate('/chat')}
            className="w-full bg-slate-100 text-slate-700 py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition-all"
          >
            <HelpCircle size={18} />
            Check My Eligibility
          </button>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="font-bold text-slate-800">What to do next?</h3>
        <div className="space-y-3">
          {[
            { step: 1, text: 'Collect your Aadhaar and Bank Details' },
            { step: 2, text: 'Visit your nearest Seva Kendra or apply online' },
            { step: 3, text: 'Verify your biometric details at the center' }
          ].map(s => (
            <div key={s.step} className="flex gap-4 items-center bg-slate-50 p-4 rounded-2xl border border-slate-200/50">
              <span className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-xs font-bold text-sky-600">
                {s.step}
              </span>
              <span className="text-sm text-slate-700 font-medium">{s.text}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="pt-4 flex gap-3">
        <button className="flex-1 bg-sky-600 text-white py-4 rounded-2xl font-bold text-sm shadow-lg shadow-sky-200 flex items-center justify-center gap-2">
          Apply Now <ExternalLink size={16} />
        </button>
      </div>
    </div>
  );
};

export default OpportunityDetails;
