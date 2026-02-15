
import React, { useState } from 'react';
import { User, MapPin, Briefcase, Calendar, Save, CheckCircle2 } from 'lucide-react';
import { UserProfile, Language } from '../types';

interface Props {
  profile: UserProfile | null;
  setProfile: (p: UserProfile) => void;
}

const ProfileSettings: React.FC<Props> = ({ profile, setProfile }) => {
  const [formData, setFormData] = useState<UserProfile>(profile || {
    name: '',
    age: 0,
    state: 'Maharashtra',
    occupation: 'Farmer',
    language: Language.ENGLISH
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    localStorage.setItem('bharat_profile', JSON.stringify(formData));
    setProfile(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const indianStates = [
    'Andhra Pradesh', 'Bihar', 'Gujarat', 'Haryana', 'Karnataka', 
    'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Punjab', 'Rajasthan', 
    'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal'
  ];

  return (
    <div className="space-y-8 pt-4">
      <section className="text-center space-y-2">
        <div className="w-24 h-24 bg-sky-100 rounded-full mx-auto flex items-center justify-center text-sky-600 mb-2 border-4 border-white shadow-md relative">
          <User size={48} />
          <button className="absolute bottom-0 right-0 w-8 h-8 bg-sky-600 text-white rounded-full flex items-center justify-center border-2 border-white">
            <Calendar size={14} />
          </button>
        </div>
        <h2 className="text-2xl font-bold text-slate-800">Your Profile</h2>
        <p className="text-sm text-slate-500">Helping us find the right schemes for you.</p>
      </section>

      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-5">
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold uppercase text-slate-400 ml-1">Full Name</label>
          <div className="relative">
            <User size={18} className="absolute left-4 top-3.5 text-slate-400" />
            <input 
              type="text" 
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
              placeholder="e.g. Ramesh Kumar"
              className="w-full bg-slate-50 rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase text-slate-400 ml-1">Age</label>
            <div className="relative">
              <Calendar size={18} className="absolute left-4 top-3.5 text-slate-400" />
              <input 
                type="number" 
                value={formData.age || ''}
                onChange={e => setFormData({...formData, age: parseInt(e.target.value)})}
                placeholder="Age"
                className="w-full bg-slate-50 rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase text-slate-400 ml-1">Occupation</label>
            <div className="relative">
              <Briefcase size={18} className="absolute left-4 top-3.5 text-slate-400" />
              <select 
                value={formData.occupation}
                onChange={e => setFormData({...formData, occupation: e.target.value})}
                className="w-full bg-slate-50 rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:ring-2 focus:ring-sky-500 outline-none appearance-none"
              >
                <option>Farmer</option>
                <option>Worker</option>
                <option>Student</option>
                <option>Senior</option>
                <option>Business</option>
              </select>
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold uppercase text-slate-400 ml-1">State</label>
          <div className="relative">
            <MapPin size={18} className="absolute left-4 top-3.5 text-slate-400" />
            <select 
              value={formData.state}
              onChange={e => setFormData({...formData, state: e.target.value})}
              className="w-full bg-slate-50 rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:ring-2 focus:ring-sky-500 outline-none appearance-none"
            >
              {indianStates.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>

        <button 
          onClick={handleSave}
          className="w-full bg-sky-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-sky-200 active:scale-95 transition-all mt-4"
        >
          {saved ? <CheckCircle2 size={20} /> : <Save size={20} />}
          {saved ? 'Profile Saved!' : 'Save Information'}
        </button>
      </div>

      <div className="bg-emerald-50 p-4 rounded-3xl border border-emerald-100 flex items-center gap-3">
        <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
          <CheckCircle2 size={20} />
        </div>
        <p className="text-xs text-emerald-800 leading-tight">
          Your information is stored locally and used only to find relevant government services for you.
        </p>
      </div>
    </div>
  );
};

export default ProfileSettings;
