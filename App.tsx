
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { 
  Home, 
  MessageSquare, 
  FileText, 
  User, 
  ChevronRight, 
  Mic, 
  Menu, 
  Bell, 
  PlusCircle, 
  Search,
  Globe,
  Camera,
  X
} from 'lucide-react';
import { Language, UserProfile, Opportunity } from './types';
import Dashboard from './views/Dashboard';
import ChatInterface from './views/ChatInterface';
import DocumentAssistant from './views/DocumentAssistant';
import ProfileSettings from './views/ProfileSettings';
import OpportunityDetails from './views/OpportunityDetails';

// --- Shared Components ---

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: MessageSquare, label: 'Talk', path: '/chat' },
    { icon: FileText, label: 'Docs', path: '/docs' },
    { icon: User, label: 'Me', path: '/profile' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-3 flex justify-between items-center safe-area-bottom shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-50">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <button
            key={item.label}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center gap-1 tap-highlight-transparent transition-all ${
              isActive ? 'text-sky-600 scale-110' : 'text-slate-400'
            }`}
          >
            <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-[10px] font-medium uppercase tracking-wider">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

const Header = ({ lang, setLang }: { lang: Language, setLang: (l: Language) => void }) => {
  const [showLangs, setShowLangs] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-slate-100 px-4 py-3 flex justify-between items-center z-50">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-sky-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">B</div>
        <h1 className="font-bold text-lg tracking-tight">BharatAI</h1>
      </div>
      <div className="flex items-center gap-3">
        <button 
          onClick={() => setShowLangs(!showLangs)}
          className="flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-full text-xs font-semibold"
        >
          <Globe size={14} />
          {lang}
        </button>
        <button className="relative">
          <Bell size={20} className="text-slate-600" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
      </div>

      {showLangs && (
        <div className="absolute top-16 right-4 bg-white border border-slate-100 shadow-xl rounded-2xl p-2 w-40 flex flex-col gap-1 z-[60]">
          {Object.values(Language).map((l) => (
            <button
              key={l}
              onClick={() => { setLang(l); setShowLangs(false); }}
              className={`text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                lang === l ? 'bg-sky-50 text-sky-600 font-bold' : 'hover:bg-slate-50'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};

const App = () => {
  const [lang, setLang] = useState<Language>(Language.ENGLISH);
  const [profile, setProfile] = useState<UserProfile | null>(null);

  // Initialize profile with mock if needed for hackathon
  useEffect(() => {
    const saved = localStorage.getItem('bharat_profile');
    if (saved) setProfile(JSON.parse(saved));
  }, []);

  return (
    <Router>
      <div className="min-h-screen pt-16 pb-24 max-w-md mx-auto relative bg-slate-50 shadow-2xl">
        <Header lang={lang} setLang={setLang} />
        
        <main className="px-4">
          <Routes>
            <Route path="/" element={<Dashboard lang={lang} profile={profile} />} />
            <Route path="/chat" element={<ChatInterface lang={lang} />} />
            <Route path="/docs" element={<DocumentAssistant lang={lang} />} />
            <Route path="/profile" element={<ProfileSettings profile={profile} setProfile={setProfile} />} />
            <Route path="/opportunity/:id" element={<OpportunityDetails />} />
          </Routes>
        </main>

        <BottomNav />
      </div>
    </Router>
  );
};

export default App;
