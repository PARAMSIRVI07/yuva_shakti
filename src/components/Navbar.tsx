import React, { useState, useEffect } from 'react';
import { Menu, X, Radio, Award, AlertCircle, Volume2, Landmark, User, Newspaper, CheckCircle2, Flame, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../lib/LanguageContext';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const { language, setLanguage, t } = useLanguage();

  // Sync login status periodically or on interaction
  useEffect(() => {
    const syncLogin = () => {
      const loggedIn = localStorage.getItem('yuvaswar_is_logged_in') === 'true';
      const userJson = localStorage.getItem('yuvaswar_logged_in_user');
      setIsLoggedIn(loggedIn);
      if (loggedIn && userJson) {
        try {
          const userObj = JSON.parse(userJson);
          setUserName(userObj.name || '');
        } catch (e) {
          setUserName('');
        }
      } else {
        setUserName('');
      }
    };

    syncLogin();
    const interval = setInterval(syncLogin, 1000);
    return () => clearInterval(interval);
  }, []);

  const menuItems = [
    { id: 'home', label: 'about us / home', labelHi: 'होम / हमारे बारे में', icon: Radio },
    { id: 'campaigns', label: 'campaigns 🔥', labelHi: 'अभियान 🔥', icon: Flame },
    { id: 'news', label: 'youth news', labelHi: 'युवा समाचार', icon: Newspaper },
    { id: 'scandals', label: 'scandals index 🚨', labelHi: 'घोटाला इंडेक्स 🚨', icon: AlertCircle },
    { id: 'voice-wall', label: 'voice wall', labelHi: 'आवाज वॉल', icon: Volume2 },
    { id: 'petitions', label: 'petitions', labelHi: 'याचिकाएं', icon: Award },
    { id: 'timeline', label: 'timeline', labelHi: 'समयरेखा', icon: AlertCircle },
    { id: 'protests', label: 'protests', labelHi: 'विरोध प्रदर्शन', icon: Landmark },
    { id: 'pressure', label: 'pressure mp', labelHi: 'प्रतिनिधि दबाव', icon: Landmark },
    { id: 'dashboard', label: 'data hub', labelHi: 'डेटा हब', icon: Landmark },
    { id: 'resources', label: 'rights & rti', labelHi: 'अधिकार और आरटीआई', icon: AlertCircle },
    { id: 'profile', label: 'student profile', labelHi: 'छात्र प्रोफाइल', icon: User },
  ];

  const getTranslatedLabel = (item: typeof menuItems[0]) => {
    return language === 'hi' ? item.labelHi : item.label;
  };

  return (
    <header className="w-full bg-white pt-8 pb-4 px-4 border-b border-slate-100 flex flex-col items-center select-none relative z-50">
      
      {/* Language Switcher absolute top right */}
      <div className="absolute top-4 right-4 flex items-center gap-1.5 z-50 bg-slate-50 border border-slate-250 rounded-xl p-1 shadow-xs">
        <Globe className="w-3.5 h-3.5 text-slate-500 animate-pulse" />
        <button
          onClick={() => setLanguage('en')}
          className={`px-2 py-0.5 text-[9px] font-mono font-bold uppercase rounded-md transition-all ${
            language === 'en' 
              ? 'bg-black text-white shadow-xs' 
              : 'text-slate-500 hover:text-black hover:bg-slate-200/50'
          }`}
        >
          EN
        </button>
        <button
          onClick={() => setLanguage('hi')}
          className={`px-2 py-0.5 text-[9px] font-sans font-bold uppercase rounded-md transition-all ${
            language === 'hi' 
              ? 'bg-[#ec4899] text-white shadow-xs' 
              : 'text-slate-500 hover:text-black hover:bg-slate-200/50'
          }`}
        >
          हिन्दी
        </button>
      </div>

      {/* 1. Low-Poly Colorful Leaping Stag Icon */}
      <div className="flex justify-center mb-1">
        <svg viewBox="0 0 200 135" width="140" height="95" className="filter drop-shadow-sm hover:scale-105 transition-transform duration-500 cursor-pointer" onClick={() => setActiveTab('home')}>
          {/* Antlers - Neon Pink / Purple / Indigo facets */}
          <polygon points="100,32 90,16 96,13" fill="#ec4899" />
          <polygon points="100,32 96,13 103,20" fill="#f43f5e" />
          <polygon points="103,20 108,10 113,13" fill="#db2777" />
          <polygon points="103,20 113,13 108,24" fill="#d946ef" />
          
          <polygon points="110,34 122,20 127,24" fill="#a855f7" />
          <polygon points="110,34 127,24 118,30" fill="#8b5cf6" />
          <polygon points="118,30 132,17 136,22" fill="#6366f1" />
          <polygon points="118,30 136,22 126,34" fill="#4f46e5" />

          {/* Ears */}
          <polygon points="98,33 91,28 99,35" fill="#f472b6" />
          <polygon points="111,35 119,30 112,37" fill="#c084fc" />

          {/* Head & Snout - Golden / Orange / Amber facets */}
          <polygon points="100,32 110,34 115,44" fill="#f59e0b" />
          <polygon points="100,32 115,44 98,40" fill="#fbbf24" />
          <polygon points="98,40 92,44 100,47" fill="#ef4444" />
          <polygon points="92,44 86,47 91,49" fill="#b91c1c" />
          <polygon points="98,40 100,47 106,45" fill="#f97316" />

          {/* Neck - Lime / Emerald / Teal facets */}
          <polygon points="100,32 115,44 125,57" fill="#10b981" />
          <polygon points="100,32 125,57 105,54" fill="#059669" />
          <polygon points="105,54 125,57 112,70" fill="#06b6d4" />
          <polygon points="105,54 112,70 102,64" fill="#0d9488" />
          <polygon points="102,64 112,70 98,72" fill="#14b8a6" />

          {/* Body Front - Sky Blue / Indigo facets */}
          <polygon points="112,70 125,57 145,67" fill="#3b82f6" />
          <polygon points="112,70 145,67 135,82" fill="#6366f1" />
          <polygon points="112,70 135,82 118,80" fill="#8b5cf6" />
          <polygon points="98,72 112,70 118,80" fill="#4f46e5" />

          {/* Body Rear - Magenta / Rose / Crimson facets */}
          <polygon points="135,82 145,67 170,74" fill="#ec4899" />
          <polygon points="135,82 170,74 165,90" fill="#db2777" />
          <polygon points="135,82 165,90 148,94" fill="#e11d48" />
          <polygon points="145,67 158,69 170,74" fill="#f43f5e" />

          {/* Front Leg Leaping forward - Emerald & Orange */}
          <polygon points="112,70 118,80 102,90" fill="#fbbf24" />
          <polygon points="102,90 95,97 88,94" fill="#f59e0b" />
          <polygon points="102,90 88,94 92,85" fill="#f97316" />
          <polygon points="112,70 102,90 92,80" fill="#34d399" />

          {/* Back Leg Leaping backward - Violet & Fuchsia */}
          <polygon points="165,90 148,94 175,117" fill="#a855f7" />
          <polygon points="175,117 185,127 188,122" fill="#6366f1" />
          <polygon points="165,90 175,117 182,105" fill="#c084fc" />
        </svg>
      </div>

      {/* 2. Text Branding with precise letter spacing */}
      <div className="text-center">
        <div className="flex justify-center items-center font-display font-black text-2xl uppercase tracking-tighter text-slate-900">
          <span className="transform -translate-y-1 hover:translate-y-1 transition-transform duration-200 text-[#ec4899]">y</span>
          <span className="transform translate-y-1 hover:-translate-y-1 transition-transform duration-200">u</span>
          <span className="transform -translate-y-1 hover:translate-y-1 transition-transform duration-200">v</span>
          <span className="transform translate-y-1 hover:-translate-y-1 transition-transform duration-200">a</span>
          <span className="mx-2 w-1.5 h-6 bg-black transform rotate-12 inline-block"></span>
          <span className="transform -translate-y-1 hover:translate-y-1 transition-transform duration-200">s</span>
          <span className="transform translate-y-1 hover:-translate-y-1 transition-transform duration-200 text-[#6366f1]">h</span>
          <span className="transform -translate-y-1 hover:translate-y-1 transition-transform duration-200">a</span>
          <span className="transform translate-y-1 hover:-translate-y-1 transition-transform duration-200">k</span>
          <span className="transform -translate-y-1 hover:translate-y-1 transition-transform duration-200">t</span>
          <span className="transform -translate-y-1 text-black relative">
            i
            <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#ec4899]"></span>
          </span>
        </div>
        <p className="text-[9px] text-slate-400 font-mono tracking-[0.3em] uppercase font-bold mt-3">
          {language === 'hi' ? 'युवा अखंडता गठबंधन • भारत' : 'youth integrity coalition • india'}
        </p>
        
        {/* Verification Status Pill */}
        <div className="mt-3 flex items-center justify-center">
          {isLoggedIn ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold font-mono tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              🇮🇳 {language === 'hi' ? 'सत्यापित छात्र' : 'Verified Student'}: {userName}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-bold font-mono tracking-wider text-amber-700 bg-amber-50 border border-amber-200 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              ⚪ {language === 'hi' ? 'अतिथि मोड (सक्रिय कदम उठाने के लिए साइन अप आवश्यक है)' : 'Guest Mode (Sign up required to take active steps)'}
            </span>
          )}
        </div>
      </div>

      {/* 3. Horizontal Lowercase Widely-Spaced Menu Row with Pink Active Accent */}
      <div className="w-full max-w-4xl border-t border-slate-100 pt-6 flex flex-col items-center">
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center justify-center space-x-8 lg:space-x-12">
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <div key={item.id} className="relative flex flex-col items-center group">
                
                {/* Pink indicator dash exactly like in the user's provided design */}
                <span className={`w-3.5 h-[3px] bg-[#ec4899] mb-1.5 transition-all duration-300 rounded-full ${
                  isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-50 group-hover:opacity-40 group-hover:scale-75'
                }`} />

                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`text-[11px] font-outfit font-bold lowercase tracking-[0.18em] transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'text-black font-extrabold'
                      : 'text-slate-450 hover:text-black'
                  }`}
                >
                  {getTranslatedLabel(item)}
                </button>
              </div>
            );
          })}
        </div>

        {/* Mobile Header Layout */}
        <div className="md:hidden w-full flex items-center justify-between px-2">
          <span className="text-[10px] font-mono tracking-widest text-slate-500 lowercase">
            {language === 'hi' ? 'मेनू' : 'menu'} / {activeTab.replace('-', ' ')}
          </span>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-1.5 rounded-lg text-slate-600 hover:text-black hover:bg-slate-50"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden w-full border-t border-slate-100 bg-white mt-4"
          >
            <div className="py-3 px-2 space-y-1">
              {menuItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsOpen(false);
                    }}
                    className={`w-full text-left py-2 px-4 text-xs font-outfit font-bold lowercase tracking-widest flex items-center justify-between ${
                      isActive
                        ? 'text-[#ec4899] bg-slate-50/50 rounded-lg'
                        : 'text-slate-650 hover:text-black hover:bg-slate-50/30'
                    }`}
                  >
                    <span>{getTranslatedLabel(item)}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#ec4899]" />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
