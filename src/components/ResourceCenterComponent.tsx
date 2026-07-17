import React, { useState } from 'react';
import { 
  BookOpen, Compass, FileText, Landmark, ShieldAlert, Phone, HelpCircle, 
  ChevronRight, ChevronLeft, Sparkles, RefreshCw, AlertTriangle, Scale 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SUPPORT_RESOURCES } from '../initialData';
import { useLanguage } from '../lib/LanguageContext';

export default function ResourceCenterComponent() {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState<'rights' | 'rti' | 'legal'>('rights');
  
  // Swipeable "Know Your Rights" Card State
  const [currentCardIndex, setCurrentCardIndex] = useState(0);

  const rightsCards = [
    {
      id: 'rc-1',
      title: t('Article 19: Right to Assemble Peacefully'),
      description: t('Under Article 19(1)(b) of the Indian Constitution, all citizens have the fundamental right to assemble peaceably and without arms.'),
      tip: t('💡 Important: Gatherings are protected in designated public protest grounds (e.g. Jantar Mantar, Azad Maidan) with prior local written administrative sanction.')
    },
    {
      id: 'rc-2',
      title: t('RTI Act 2005: Right to Your Answer Sheets'),
      description: t('The Hon\'ble Supreme Court (Aditya Bandopadhyay Case) ruled that an answer book evaluated by an examination board is "information" accessible under the RTI Act.'),
      tip: t('💡 Important: You can legally request evaluated answer book copies or OMR sheets for a nominal filing fee of ₹10.')
    },
    {
      id: 'rc-3',
      title: t('Student Detention & Legal Arrest Rules'),
      description: t('As per Section 46(4) of the CrPC, a female student cannot be arrested or detained after sunset (6 PM) and before sunrise (6 AM) except in highly exceptional conditions, and only by a female police officer.'),
      tip: t('💡 Important: If detained, you have the constitutional right to consult and be defended by a legal practitioner of your choice immediately.')
    },
    {
      id: 'rc-4',
      title: t('Coaching Center Consumer Safeguards'),
      description: t('Under Consumer Protection guidelines, a coaching center must not issue false/misleading advertisements (e.g., claiming 100% ranks they didn\'t teach). You have a right to refunds if services are deficient.'),
      tip: t('💡 Important: Draft guidelines mandate centers must have verified psychiatric counselor desks to safeguard mental health.')
    }
  ];

  const rtiSteps = [
    { step: 1, title: t('Draft Your Query Precisely'), text: t('State exactly what you need. Avoid asking opinions, ask for records. E.g., "Provide a certified copy of evaluated answer book for Roll No 12431...".') },
    { step: 2, title: t('Locate the Public Information Officer (PIO)'), text: t('Address your petition to the Central/State Public Information Officer (CPIO) of the concerned body (e.g. NTA, CBSE, or state PSC board).') },
    { step: 3, title: t('Pay the ₹10 Statutory Fee'), text: t('Attach an Rs 10 Indian Postal Order (IPO) or pay online via the central rtionline.gov.in portal using UPI/Card.') },
    { step: 4, title: t('Await Reply within 30 Days'), text: t('By law, the public authority must furnish the records within 30 days. If they refuse or remain silent, you can file an Appeal within 45 days.') }
  ];

  const handleNextCard = () => {
    setCurrentCardIndex(prev => (prev + 1) % rightsCards.length);
  };

  const handlePrevCard = () => {
    setCurrentCardIndex(prev => (prev - 1 + rightsCards.length) % rightsCards.length);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 text-slate-800 min-h-screen">
      
      {/* Header */}
      <div className="text-center mb-10">
        <span className="text-[10px] bg-indigo-50 text-indigo-700 border border-indigo-200 px-4 py-1.5 rounded-xl font-mono font-bold tracking-widest uppercase">
          {t("Empowerment Directory")}
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight uppercase italic mt-4 text-slate-900">
          {t("RIGHTS & COALITIONS")}
        </h1>
        <p className="text-xs text-slate-500 mt-2 max-w-md mx-auto leading-relaxed">
          {t("Legal literacy is our strongest shield. Review swipable story-style rights cards, read step-by-step RTI logs, and access emergency helplines.")}
        </p>
      </div>

      {/* Rights Hub Visual Figures */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-10 items-stretch">
        <div className="md:col-span-8 rounded-3xl overflow-hidden border border-slate-200 relative min-h-[180px] flex flex-col justify-end p-6 shadow-sm">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1505664194779-8bebcb95c553?auto=format&fit=crop&q=80&w=800" 
              alt="Constitutional Legal Rights and Student Education" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover filter saturate-100 contrast-105 brightness-[0.45]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent" />
          </div>
          <div className="relative z-10 space-y-1">
            <span className="text-[8px] bg-[#ec4899] text-white px-2 py-0.5 rounded font-mono uppercase tracking-widest font-black inline-block">
              {t("CIVIC KNOWLEDGE IS POWER")}
            </span>
            <h3 className="text-lg font-black text-white uppercase italic">
              {t("\"An informed citizen is the foundation of structural reform.\"")}
            </h3>
            <p className="text-[10px] text-slate-300">
              {t("Unlock direct training on Article 19 assembly protections, the RTI query pipeline, supreme court verdicts on evaluated booklets, and consumer fair-trial safeguards.")}
            </p>
          </div>
        </div>

        <div className="md:col-span-4 bg-slate-50 border border-slate-200 rounded-3xl p-5 flex items-center gap-4 relative overflow-hidden">
          {/* Cartoon Character: Meera the Advisor */}
          <div className="shrink-0 w-16 h-16 bg-[#ec4899]/10 border border-pink-200 rounded-2xl flex items-center justify-center p-1 relative">
            <svg className="w-14 h-14" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Head */}
              <circle cx="50" cy="40" r="21" fill="#fedcba" />
              {/* High hair with bun */}
              <path d="M50 12C36 12 31 22 31 38C31 38 35 28 50 28C65 28 69 38 69 38C69 22 64 12 50 12Z" fill="#1e1b4b" />
              <circle cx="50" cy="12" r="8" fill="#1e1b4b" />
              {/* Face Details */}
              <circle cx="43" cy="41" r="2.5" fill="#1e293b" />
              <circle cx="57" cy="41" r="2.5" fill="#1e293b" />
              <path d="M46 49C46 49 48 52 50 52C52 52 54 49 54 49" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
              {/* Glasses */}
              <circle cx="43" cy="41" r="5" stroke="#ef4444" strokeWidth="1.5" />
              <circle cx="57" cy="41" r="5" stroke="#ef4444" strokeWidth="1.5" />
              {/* Clothes */}
              <path d="M29 78C29 65 37 58 50 58C63 58 71 65 71 78V90H29V78Z" fill="#be185d" />
              {/* Constitution Book represent */}
              <rect x="62" y="58" width="14" height="20" rx="1.5" fill="#1e1b4b" stroke="#ffffff" strokeWidth="1" />
              <text x="65" y="72" fill="#ffffff" fontSize="9" fontWeight="bold">⚖️</text>
            </svg>
          </div>

          <div className="space-y-1.5">
            <span className="text-[8px] font-mono font-bold text-pink-650 uppercase tracking-widest block">
              {t("MEERA • CONSTITUTIONAL ADVISOR")}
            </span>
            <p className="text-[10px] text-slate-600 leading-relaxed font-medium">
              {t("\"Namaste! Empower your legal literacy. Do you know that an answer script copy can be legally demanded under RTI for just ten rupees? Swip left to read the law!\"")}
            </p>
          </div>
        </div>
      </div>

      {/* Resource Tabs */}
      <div className="flex bg-slate-50 p-1 border border-slate-200 rounded-xl mb-8">
        <button
          onClick={() => setActiveTab('rights')}
          className={`flex-1 py-3 text-center text-[10px] font-bold uppercase tracking-widest rounded-lg transition cursor-pointer ${
            activeTab === 'rights' ? 'bg-indigo-600 text-white font-bold shadow-sm' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          {t("Know Your Rights")}
        </button>
        <button
          onClick={() => setActiveTab('rti')}
          className={`flex-1 py-3 text-center text-[10px] font-bold uppercase tracking-widest rounded-lg transition cursor-pointer ${
            activeTab === 'rti' ? 'bg-indigo-600 text-white font-bold shadow-sm' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          {t("RTI Application Steps")}
        </button>
        <button
          onClick={() => setActiveTab('legal')}
          className={`flex-1 py-3 text-center text-[10px] font-bold uppercase tracking-widest rounded-lg transition cursor-pointer ${
            activeTab === 'legal' ? 'bg-indigo-600 text-white font-bold shadow-sm' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          {t("Support Directory")}
        </button>
      </div>

      {/* Tab Panels */}
      <div className="space-y-6">
        
        {/* Panel 1: Swipeable Rights Cards */}
        {activeTab === 'rights' && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-[10px] font-bold font-mono uppercase tracking-widest text-indigo-700">
                {t("Instagram-Story Explainer Cards")}
              </h2>
              <p className="text-[10px] text-slate-500 mt-1 uppercase font-bold tracking-wider">
                {t("Click the arrows or swipe to navigate student protections under Indian statutes.")}
              </p>
            </div>

            {/* Explainer Card Container */}
            <div className="flex justify-center items-center gap-4">
              <button 
                onClick={handlePrevCard}
                className="p-2.5 rounded-lg bg-white border border-slate-200 text-indigo-600 hover:bg-indigo-600 hover:text-white transition cursor-pointer shadow-sm"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="relative max-w-sm w-full min-h-[340px] bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between overflow-hidden">
                <div className="absolute -top-12 -right-12 h-36 w-36 bg-indigo-500/5 rounded-full blur-2xl" />
                
                {/* Visual Header */}
                <div className="flex justify-between items-center border-b border-slate-150 pb-3">
                  <div className="flex items-center space-x-2">
                    <Scale className="w-4 h-4 text-indigo-650" />
                    <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest font-black">
                      {t("Student Shield")}
                    </span>
                  </div>
                  <span className="text-[9px] font-mono font-black text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 rounded-lg">
                    {language === 'hi' ? `कार्ड ${currentCardIndex + 1} / ${rightsCards.length}` : `Card ${currentCardIndex + 1} of ${rightsCards.length}`}
                  </span>
                </div>

                {/* Card Content */}
                <div className="py-4 space-y-3">
                  <h3 className="font-bold text-base md:text-lg text-slate-900 leading-tight uppercase italic tracking-wide">
                    {rightsCards[currentCardIndex].title}
                  </h3>
                  <p className="text-xs text-slate-650 leading-relaxed font-sans">
                    {rightsCards[currentCardIndex].description}
                  </p>
                </div>

                {/* Tip box */}
                <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-3 text-[10px] font-bold text-indigo-700 leading-relaxed italic">
                  {rightsCards[currentCardIndex].tip}
                </div>
              </div>

              <button 
                onClick={handleNextCard}
                className="p-2.5 rounded-lg bg-white border border-slate-200 text-indigo-600 hover:bg-indigo-600 hover:text-white transition cursor-pointer shadow-sm"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* Panel 2: RTI Filing Blueprint */}
        {activeTab === 'rti' && (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex items-center space-x-2 text-indigo-700 border-b border-slate-150 pb-3">
              <FileText className="w-5 h-5" />
              <h2 className="text-xs font-bold font-mono uppercase tracking-widest text-slate-800">
                {t("Right to Information Blueprint")}
              </h2>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed font-sans">
              {t("Don't accept opacity in marking models. Use the law of the land to query test answers, exam prints, and scoring audits.")}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {rtiSteps.map((step) => (
                <div key={step.step} className="bg-slate-50 p-4 border border-slate-200 rounded-xl space-y-2">
                  <div className="flex items-center space-x-2 text-xs font-mono font-bold">
                    <span className="h-5 w-5 bg-indigo-600 text-white font-bold rounded-lg flex items-center justify-center text-[9px] tracking-widest">
                      {step.step}
                    </span>
                    <span className="text-slate-850 uppercase tracking-wide pl-1">{step.title}</span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed font-sans pl-7">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-[10px] font-bold text-amber-800 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5 animate-bounce" />
              <div>
                <span className="font-extrabold block mb-0.5 uppercase tracking-widest">
                  {t("RTI Portal Warning:")}
                </span>
                {t("Never provide sensitive personal credentials like bank passwords or secondary IDs on the form. A nominal ₹10 card payment or a physical Indian Postal Order is all that is legally required.")}
              </div>
            </div>
          </div>
        )}

        {/* Panel 3: Legal Handbook */}
        {activeTab === 'legal' && (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
            <div className="flex items-center space-x-2 text-indigo-700 border-b border-slate-150 pb-3">
              <Scale className="w-5 h-5" />
              <h2 className="text-xs font-bold font-mono uppercase tracking-widest text-slate-800">
                {t("Legal Handbook & Helplines")}
              </h2>
            </div>

            <div className="space-y-4">
              <div className="border-l-2 border-indigo-500 pl-4 space-y-1">
                <h3 className="text-xs font-bold text-slate-900 uppercase italic tracking-wide">
                  {t("Peaceful Rallies & Sanctions")}
                </h3>
                <p className="text-xs text-slate-650 leading-relaxed font-sans">
                  {t("Always seek written permission from the Local District Magistrate or Assistant Commissioner of Police in identified assembly points (like Jantar Mantar, New Delhi, or Azad Maidan, Mumbai) to prevent unlawful assembly citations. Keep placards factual and peaceful.")}
                </p>
              </div>

              <div className="border-l-2 border-indigo-500 pl-4 space-y-1">
                <h3 className="text-xs font-bold text-slate-900 uppercase italic tracking-wide">
                  {t("Detention Rights & Advocates")}
                </h3>
                <p className="text-xs text-slate-650 leading-relaxed font-sans">
                  {t("If detained peaceably, you must not be subjected to physical harassment. You have the right to request the detaining center to immediately notify your parents or guardians and register counsel representation within 2 hours.")}
                </p>
              </div>

              <div className="bg-slate-50 p-4 border border-slate-200 rounded-xl space-y-2">
                <span className="text-[9px] font-mono font-black text-slate-400 uppercase tracking-widest block">
                  {t("Emergency Direct Contacts:")}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-mono font-semibold">
                  <div className="bg-white border border-slate-200 rounded-lg p-2.5 text-slate-700 shadow-sm">
                    {language === 'hi' ? '📞 कानूनी सहायता सेल: ' : '📞 Legal Aid Cell: '}
                    <span className="text-indigo-600 font-bold">1800-425-4554</span>
                  </div>
                  <div className="bg-white border border-slate-200 rounded-lg p-2.5 text-slate-700 shadow-sm">
                    {language === 'hi' ? '📞 अधिकार आयोग: ' : '📞 Rights Commission: '}
                    <span className="text-indigo-600 font-bold">14433</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
