import React, { useState, useEffect } from 'react';
import { 
  Flame, Award, Shield, AlertTriangle, Play, Info, MapPin, 
  ChevronRight, Volume2, Users, Landmark, FileText, ArrowRight, BookOpen, MessageSquare,
  Share2, Send, Heart, Copy
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Subcomponents
import Navbar from './components/Navbar';
import GroundTicker from './components/GroundTicker';
import VoiceWallComponent from './components/VoiceWallComponent';
import PetitionTrackerComponent from './components/PetitionTrackerComponent';
import TimelineComponent from './components/TimelineComponent';
import ProtestHubComponent from './components/ProtestHubComponent';
import PressureToolComponent from './components/PressureToolComponent';
import ResourceCenterComponent from './components/ResourceCenterComponent';
import DataDashboardComponent from './components/DataDashboardComponent';
import InteractiveSystemicSketches from './components/InteractiveSystemicSketches';
import StudentProfileComponent from './components/StudentProfileComponent';
import NewsSectionComponent from './components/NewsSectionComponent';
import CampaignSectionComponent from './components/CampaignSectionComponent';
import StudentAuthModal from './components/StudentAuthModal';
import ScandalArchiveComponent from './components/ScandalArchiveComponent';
import LogoGeneratorComponent from './components/LogoGeneratorComponent';

const whoWeAreContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const whoWeAreItemVariants = {
  hidden: { opacity: 0, y: 35, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 15,
    },
  },
};

// State initializer
import { initLocalStorageDB, getPetitions, getVoicePosts, getTimelineEvents } from './lib/state';
import { useLanguage } from './lib/LanguageContext';


export default function App() {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState<string>('home');
  const [totalSignatures, setTotalSignatures] = useState(136342); // Combined base sigs
  const [totalVoices, setTotalVoices] = useState(1284);
  const [latestNewsAlert, setLatestNewsAlert] = useState<any>(null);
  const [yuvashaktiCounter, setYuvashaktiCounter] = useState(248530);
  const [campaignCopied, setCampaignCopied] = useState(false);

  // Dynamic counter for #yuvashakti
  useEffect(() => {
    const interval = setInterval(() => {
      setYuvashaktiCounter(prev => prev + Math.floor(Math.random() * 3) + 1);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyHashtag = () => {
    navigator.clipboard.writeText("#yuvashakti #EducationAccountability #YuvaShakti\nJoin the movement to transparent systems: " + window.location.origin).then(() => {
      setCampaignCopied(true);
      setTimeout(() => setCampaignCopied(false), 2000);
    }).catch(err => {
      console.error('Failed to copy campaign hashtag:', err);
    });
  };

  // Global action-guard auth state
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMessage, setAuthModalMessage] = useState('');
  const [authCallback, setAuthCallback] = useState<(() => void) | null>(null);

  const checkAuthAndRun = (actionMessage: string, callback: () => void) => {
    const loggedIn = localStorage.getItem('yuvaswar_is_logged_in') === 'true';
    if (loggedIn) {
      callback();
    } else {
      setAuthModalMessage(actionMessage);
      setAuthCallback(() => callback);
      setIsAuthModalOpen(true);
    }
  };

  // Initialize DB on boot
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get('tab');
    if (tabParam) {
      setActiveTab(tabParam);
    }
  }, []);

  useEffect(() => {
    initLocalStorageDB();

    // Dynamically query sigs and posts to calculate accurate stats!
    const pets = getPetitions();
    const voices = getVoicePosts();
    const evts = getTimelineEvents();

    const sumSigs = pets.reduce((sum, p) => sum + p.currentSignatures, 0);
    if (sumSigs > 0) setTotalSignatures(sumSigs);

    if (voices.length > 0) {
      setTotalVoices(voices.length + 1280); // Base offset + user added
    }

    if (evts.length > 0) {
      // Get the latest event
      setLatestNewsAlert(evts[evts.length - 1]);
    }
  }, [activeTab]);

  const renderActivePanel = () => {
    switch (activeTab) {
      case 'home':
        return renderHomepage();
      case 'campaigns':
        return <CampaignSectionComponent checkAuthAndRun={checkAuthAndRun} />;
      case 'news':
        return <NewsSectionComponent />;
      case 'scandals':
        return <ScandalArchiveComponent />;
      case 'voice-wall':
        return <VoiceWallComponent checkAuthAndRun={checkAuthAndRun} />;
      case 'petitions':
        return <PetitionTrackerComponent checkAuthAndRun={checkAuthAndRun} />;
      case 'timeline':
        return <TimelineComponent />;
      case 'protests':
        return <ProtestHubComponent />;
      case 'pressure':
        return <PressureToolComponent />;
      case 'resources':
        return <ResourceCenterComponent />;
      case 'dashboard':
        return <DataDashboardComponent />;
      case 'profile':
        return <StudentProfileComponent />;
      default:
        return renderHomepage();
    }
  };

  const renderHomepage = () => (
    <div className="max-w-6xl mx-auto px-4 py-8 text-slate-800 space-y-16">
      
      {/* Dynamic Grid: Hero Introduction & Live Counters */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-4">
        
        {/* Modern Minimalist Intro Column */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6 bg-slate-50/50 p-8 rounded-3xl border border-slate-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-3 bg-[#ec4899]/10 text-[#ec4899] font-mono text-[9px] font-bold tracking-widest uppercase rounded-bl-2xl">
            {t("verified civic desk")}
          </div>
          <div className="space-y-4">
            <span className="text-[10px] bg-black text-white px-3 py-1 rounded-md font-mono uppercase tracking-widest font-bold">
              {t("indian youth coalition")}
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-[1.0] uppercase tracking-tighter text-slate-900 font-display">
              {language === 'hi' ? (
                <>प्रणालीगत सुधारों और <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ec4899] via-purple-600 to-indigo-600">अधिकारों की मांग।</span></>
              ) : (
                <>demanding systemic <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ec4899] via-purple-600 to-indigo-600">reforms & rights.</span></>
              )}
            </h1>
            <p className="text-xs text-slate-500 leading-relaxed font-sans max-w-md">
              {t("The premier independent student platform to report daily struggles, map representative accountability, coordinate non-violent assembly, and champion educational transparency.")}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 pt-4">
            <button
              onClick={() => setActiveTab('petitions')}
              className="w-full sm:w-auto px-6 py-3 bg-black hover:bg-slate-900 text-white font-bold text-[10px] uppercase tracking-widest transition-all rounded-xl cursor-pointer"
            >
              {t("sign youth demands")}
            </button>
            <button
              onClick={() => setActiveTab('voice-wall')}
              className="w-full sm:w-auto px-6 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 font-bold text-[10px] uppercase tracking-widest transition-all rounded-xl cursor-pointer"
            >
              {t("add your report")}
            </button>
          </div>
        </div>

        {/* Live Counters - Cleaned up to use high-contrast modern card boxes with vivid hovering glow effects */}
        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          <motion.div 
            whileHover={{ scale: 1.03, boxShadow: '0 10px 30px -15px rgba(236,72,153,0.3)' }}
            className="bg-white p-6 border border-slate-100 rounded-3xl flex flex-col justify-between shadow-sm transition-colors duration-300 hover:border-pink-300"
          >
            <span className="text-4xl font-black text-black font-display tracking-tight">15</span>
            <div className="text-[9px] uppercase font-bold text-slate-400 tracking-widest font-mono mt-2">{t("days active")}</div>
          </motion.div>
          
          <motion.div 
            whileHover={{ scale: 1.03, boxShadow: '0 10px 30px -15px rgba(139,92,246,0.3)' }}
            className="bg-white p-6 border border-slate-100 rounded-3xl flex flex-col justify-between shadow-sm transition-colors duration-300 hover:border-purple-300"
          >
            <span className="text-4xl font-black text-black font-display tracking-tight">{totalSignatures.toLocaleString()}</span>
            <div className="text-[9px] uppercase font-bold text-slate-400 tracking-widest font-mono mt-2">{t("voter signatures")}</div>
          </motion.div>
          
          <motion.div 
            whileHover={{ scale: 1.03, boxShadow: '0 10px 30px -15px rgba(236,72,153,0.3)' }}
            className="bg-white p-6 border border-slate-100 rounded-3xl flex flex-col justify-between shadow-sm transition-colors duration-300 hover:border-pink-300"
          >
            <span className="text-4xl font-black text-[#ec4899] font-display tracking-tight">24</span>
            <div className="text-[9px] uppercase font-bold text-slate-400 tracking-widest font-mono mt-2">{t("states unified")}</div>
          </motion.div>
          
          <motion.div 
            whileHover={{ scale: 1.03, boxShadow: '0 10px 30px -15px rgba(6,182,212,0.3)' }}
            className="bg-white p-6 border border-slate-100 rounded-3xl flex flex-col justify-between shadow-sm transition-colors duration-300 hover:border-cyan-300"
          >
            <span className="text-4xl font-black text-black font-display tracking-tight">{totalVoices.toLocaleString()}</span>
            <div className="text-[9px] uppercase font-bold text-slate-400 tracking-widest font-mono mt-2">{t("ground records")}</div>
          </motion.div>
        </div>

      </div>

      {/* Visual Hub: Youth Unity & Cartoon Advocate */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        {/* Card 1: Real Image representation of Youth Unity */}
        <div className="md:col-span-7 rounded-3xl overflow-hidden border border-slate-200 relative group min-h-[280px] flex flex-col justify-end p-6 shadow-sm">
          {/* Background Photo representing Student Power */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800" 
              alt="Youth Unity and Power" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover filter saturate-110 contrast-105 brightness-[0.45] transition-transform duration-500 group-hover:scale-105"
            />
            {/* Soft pink/violet ambient wash */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-slate-900/60 to-transparent opacity-90" />
          </div>

          <div className="relative z-10 space-y-2">
            <span className="text-[9px] bg-[#ec4899] text-white px-3 py-1 rounded-md font-mono uppercase tracking-widest font-black inline-block">
              {t("✊ Student Solidarity Line")}
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white uppercase italic leading-tight">
              {t("\"We are the builders of tomorrow. Our transparency is non-negotiable.\"")}
            </h3>
            <p className="text-[11px] text-slate-300 max-w-md">
              {t("A snapshot of thousands of young aspirants, students, and citizens demanding exam integrity, systemic reform, and accountability across Delhi, Patna, Jaipur, and beyond.")}
            </p>
          </div>
        </div>

        {/* Card 2: Cartoonish Guide Advocate */}
        <div className="md:col-span-5 bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-3xl p-6 border border-slate-800 shadow-xl flex flex-col justify-between relative overflow-hidden min-h-[280px]">
          {/* Subtle background glow */}
          <div className="absolute -right-16 -top-16 w-36 h-36 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex gap-4 items-start relative z-10">
            {/* High-fidelity Vector Cartoon Student Character */}
            <div className="shrink-0 w-20 h-20 bg-emerald-500/20 border border-emerald-500/30 rounded-2xl flex items-center justify-center p-1 relative">
              <svg className="w-16 h-16" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Face & Head */}
                <circle cx="50" cy="40" r="22" fill="#ffdbac" />
                {/* Hair */}
                <path d="M28 40C28 25 35 15 50 15C65 15 72 25 72 40C72 40 68 32 50 32C32 32 28 40 28 40Z" fill="#1e293b" />
                {/* Eyes */}
                <circle cx="42" cy="38" r="2.5" fill="#0f172a" />
                <circle cx="58" cy="38" r="2.5" fill="#0f172a" />
                {/* Cute Glasses */}
                <circle cx="42" cy="38" r="6" stroke="#ec4899" strokeWidth="2" />
                <circle cx="58" cy="38" r="6" stroke="#ec4899" strokeWidth="2" />
                <line x1="48" y1="38" x2="52" y2="38" stroke="#ec4899" strokeWidth="2" />
                {/* Smiling Mouth */}
                <path d="M45 48C45 48 47 52 50 52C53 52 55 48 55 48" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
                {/* Blush cheeks */}
                <circle cx="36" cy="44" r="2" fill="#f43f5e" opacity="0.5" />
                <circle cx="64" cy="44" r="2" fill="#f43f5e" opacity="0.5" />
                {/* Hoodie / Outfit */}
                <path d="M25 80C25 65 35 58 50 58C65 58 75 65 75 80V90H25V80Z" fill="#0d9488" />
                {/* Loudspeaker */}
                <path d="M68 55L82 45V70L68 60V55Z" fill="#f43f5e" />
                <rect x="64" y="55" width="5" height="6" rx="1" fill="#475569" />
              </svg>
              {/* Action pulse */}
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
            </div>

            {/* Speech bubble or dialogue */}
            <div className="space-y-1">
              <span className="text-[8px] font-mono font-bold text-emerald-400 uppercase tracking-widest block">
                {t("🗣️ ROHAN • STUDENT CIVIC GUIDE")}
              </span>
              <div className="bg-slate-800 border border-slate-700 p-3 rounded-xl rounded-tl-none relative">
                <p className="text-[10px] text-slate-200 leading-relaxed font-semibold italic">
                  {t("\"Sathiyo! Let's raise our voices in unity. Create your unique Student Profile, sign our 5 key petitions, and cast your votes in the youth consensus polls!\"")}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-[10px]">
            <span className="text-slate-400 font-mono">{t("Status: ⚡ ACTIVE ENGAGEMENT")}</span>
            <button 
              onClick={() => setActiveTab('profile')}
              className="px-3.5 py-1.5 bg-emerald-650 hover:bg-emerald-700 text-white font-bold uppercase rounded-lg transition text-[9px] tracking-wider cursor-pointer"
            >
              {t("Get Civic ID Card ➔")}
            </button>
          </div>
        </div>
      </div>

      {/* WHO WE ARE Header exactly like in the user's screenshot */}
      <div className="flex flex-col items-center justify-center pt-4">
        <h2 className="text-xs uppercase font-outfit font-black tracking-[0.25em] text-black">{t("who we are?")}</h2>
        <div className="w-6 h-[3px] bg-[#ec4899] mt-2 rounded-full" />
      </div>

      {/* Numbered Columns exactly modeled after "01" and "02" in the user's screenshot */}
      <motion.div 
        variants={whoWeAreContainerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8"
      >
        
        {/* Block 01 */}
        <motion.div 
          variants={whoWeAreItemVariants}
          className="space-y-4 flex flex-col justify-between h-full group bg-white/20 hover:bg-slate-50/50 p-4 rounded-2xl transition-all duration-300 border border-transparent hover:border-slate-100"
        >
          <div className="space-y-3">
            <div className="relative">
              {/* Massive structured display number */}
              <div className="text-6xl md:text-7xl font-outfit font-black text-black leading-none select-none">
                01
              </div>
              {/* Fine diagonal slash line underline */}
              <div className="w-16 h-[1.5px] bg-slate-300 transform -rotate-[15deg] origin-left mt-2 transition-transform duration-300 group-hover:scale-x-125 animate-pulse" />
            </div>
            
            <h3 className="font-outfit font-extrabold text-sm text-black lowercase leading-snug pt-2">
              {t("independent student voice wall")}
            </h3>
            <p className="text-slate-400 text-xs leading-relaxed font-sans font-light">
              {t("unfiltered, verified testimonials of youth dealing with systemic paper leaks, local hostel landlord exploitation, and rent cartels.")}
            </p>
          </div>
          <button 
            onClick={() => setActiveTab('voice-wall')}
            className="w-20 py-2.5 bg-[#b3b3b3] hover:bg-black text-white text-[9px] font-bold uppercase tracking-widest transition-colors duration-300 rounded-lg cursor-pointer mt-4 shadow-sm"
          >
            {t("more")}
          </button>
        </motion.div>

        {/* Block 02 */}
        <motion.div 
          variants={whoWeAreItemVariants}
          className="space-y-4 flex flex-col justify-between h-full group bg-white/20 hover:bg-slate-50/50 p-4 rounded-2xl transition-all duration-300 border border-transparent hover:border-slate-100"
        >
          <div className="space-y-3">
            <div className="relative">
              <div className="text-6xl md:text-7xl font-outfit font-black text-black leading-none select-none">
                02
              </div>
              <div className="w-16 h-[1.5px] bg-slate-300 transform -rotate-[15deg] origin-left mt-2 transition-transform duration-300 group-hover:scale-x-125 animate-pulse" />
            </div>
            
            <h3 className="font-outfit font-extrabold text-sm text-black lowercase leading-snug pt-2">
              {t("unified national petitions")}
            </h3>
            <p className="text-slate-400 text-xs leading-relaxed font-sans font-light">
              {t("structured digital demands challenging exam corruption and demanding fair student accommodation regulations.")}
            </p>
          </div>
          <button 
            onClick={() => setActiveTab('petitions')}
            className="w-20 py-2.5 bg-[#b3b3b3] hover:bg-black text-white text-[9px] font-bold uppercase tracking-widest transition-colors duration-300 rounded-lg cursor-pointer mt-4 shadow-sm"
          >
            {t("more")}
          </button>
        </motion.div>

        {/* Block 03 */}
        <motion.div 
          variants={whoWeAreItemVariants}
          className="space-y-4 flex flex-col justify-between h-full group bg-white/20 hover:bg-slate-50/50 p-4 rounded-2xl transition-all duration-300 border border-transparent hover:border-slate-100"
        >
          <div className="space-y-3">
            <div className="relative">
              <div className="text-6xl md:text-7xl font-outfit font-black text-black leading-none select-none">
                03
              </div>
              <div className="w-16 h-[1.5px] bg-slate-300 transform -rotate-[15deg] origin-left mt-2 transition-transform duration-300 group-hover:scale-x-125 animate-pulse" />
            </div>
            
            <h3 className="font-outfit font-extrabold text-sm text-black lowercase leading-snug pt-2">
              {t("pressure representative lobby")}
            </h3>
            <p className="text-slate-400 text-xs leading-relaxed font-sans font-light">
              {t("enter your PIN code to match your regional Member of Parliament and dispatch legal RTI templates directly.")}
            </p>
          </div>
          <button 
            onClick={() => setActiveTab('pressure')}
            className="w-20 py-2.5 bg-[#b3b3b3] hover:bg-black text-white text-[9px] font-bold uppercase tracking-widest transition-colors duration-300 rounded-lg cursor-pointer mt-4 shadow-sm"
          >
            {t("more")}
          </button>
        </motion.div>

        {/* Block 04 */}
        <motion.div 
          variants={whoWeAreItemVariants}
          className="space-y-4 flex flex-col justify-between h-full group bg-white/20 hover:bg-slate-50/50 p-4 rounded-2xl transition-all duration-300 border border-transparent hover:border-slate-100"
        >
          <div className="space-y-3">
            <div className="relative">
              <div className="text-6xl md:text-7xl font-outfit font-black text-black leading-none select-none">
                04
              </div>
              <div className="w-16 h-[1.5px] bg-slate-300 transform -rotate-[15deg] origin-left mt-2 transition-transform duration-300 group-hover:scale-x-125 animate-pulse" />
            </div>
            
            <h3 className="font-outfit font-extrabold text-sm text-black lowercase leading-snug pt-2">
              {t("unemployment & data hub")}
            </h3>
            <p className="text-slate-400 text-xs leading-relaxed font-sans font-light">
              {t("real-time polling metrics on student mental health and charted datasets outlining exam paper leaks.")}
            </p>
          </div>
          <button 
            onClick={() => setActiveTab('dashboard')}
            className="w-20 py-2.5 bg-[#b3b3b3] hover:bg-black text-white text-[9px] font-bold uppercase tracking-widest transition-colors duration-300 rounded-lg cursor-pointer mt-4 shadow-sm"
          >
            {t("more")}
          </button>
        </motion.div>

        {/* Block 05 */}
        <motion.div 
          variants={whoWeAreItemVariants}
          className="space-y-4 flex flex-col justify-between h-full group bg-pink-500/5 hover:bg-pink-500/10 p-4 rounded-2xl transition-all duration-300 border border-pink-500/10 hover:border-pink-500/25"
        >
          <div className="space-y-3">
            <div className="relative">
              <div className="text-6xl md:text-7xl font-outfit font-black text-[#ec4899] leading-none select-none">
                05
              </div>
              <div className="w-16 h-[1.5px] bg-pink-300 transform -rotate-[15deg] origin-left mt-2 transition-transform duration-300 group-hover:scale-x-125 animate-pulse" />
            </div>
            
            <h3 className="font-outfit font-extrabold text-sm text-black lowercase leading-snug pt-2">
              {t("live youth news room")}
            </h3>
            <p className="text-slate-400 text-xs leading-relaxed font-sans font-light">
              {t("breaking dispatches, expert anti-leak panels, on-ground videos and daily motivational reformer quotes.")}
            </p>
          </div>
          <button 
            onClick={() => setActiveTab('news')}
            className="w-20 py-2.5 bg-[#ec4899] hover:bg-black text-white text-[9px] font-bold uppercase tracking-widest transition-colors duration-300 rounded-lg cursor-pointer mt-4 shadow-sm"
          >
            {t("more")}
          </button>
        </motion.div>

      </motion.div>

      {/* Interactive Patriotic Emblem and Systemic Bottleneck Figures */}
      <InteractiveSystemicSketches />

      {/* Dual Column Layout: Simulated Live Stream vs Snapshot */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Interactive Simulated Live stream (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              <h2 className="text-xs font-bold font-mono uppercase tracking-widest text-slate-500">
                Ground Feed Monitor (Jantar Mantar)
              </h2>
            </div>
            <span className="text-[9px] bg-slate-50 border border-slate-200 text-slate-500 px-2.5 py-0.5 rounded-lg font-mono uppercase font-bold">
              Feed ID: CH-01
            </span>
          </div>

          {/* Video stream box simulation */}
          <div className="relative aspect-video bg-slate-950 rounded-2xl overflow-hidden border border-slate-100 flex flex-col justify-between p-4 group cursor-pointer" onClick={() => setActiveTab('protests')}>
            
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-955/15 to-transparent pointer-events-none z-10" />
            <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-indigo-500/15 animate-scanline pointer-events-none" />

            <div className="flex justify-between items-start z-10">
              <span className="text-[10px] font-mono text-red-500 bg-white/95 border border-red-500/25 px-2.5 py-0.5 rounded-lg font-bold flex items-center">
                🔴 LIVE BROADCAST
              </span>
              <span className="text-[9px] font-mono text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded-lg">
                IST (UTC +5:30)
              </span>
            </div>

            <div className="absolute inset-0 flex items-center justify-center opacity-85 group-hover:opacity-105 transition-opacity">
              <div className="text-center p-6 space-y-2">
                <Flame className="w-12 h-12 text-[#ec4899] animate-pulse mx-auto" />
                <span className="block text-sm font-bold text-white tracking-widest uppercase italic">Peaceful Student Assembly</span>
                <span className="block text-[11px] font-mono text-slate-300">Jantar Mantar Protest Ground, New Delhi</span>
              </div>
            </div>

            <div className="flex justify-between items-end z-10">
              <div className="text-[10px] font-mono text-slate-200 bg-slate-950/80 px-2.5 py-1 rounded-lg">
                📍 DU, JNU, BHU student wings assembled
              </div>
              <button className="p-3 bg-black hover:bg-slate-900 rounded-full text-white transition cursor-pointer">
                <Play className="w-4 h-4 fill-white text-white" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs bg-slate-50 p-3 rounded-xl border border-slate-100">
            <span className="text-slate-500 font-bold font-mono text-[10px] uppercase tracking-wider">Digital supporters backing this site live:</span>
            <span className="font-bold font-mono text-[#ec4899]">14,530 students</span>
          </div>
        </div>

        {/* Right Column: Latest news snapshot & Quick Info Guides (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          
          {latestNewsAlert && (
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-3.5 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono text-red-600 bg-red-50/80 border border-red-100 px-2.5 py-0.5 rounded-lg uppercase font-bold">
                    Latest Incident Log
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">
                    {latestNewsAlert.date}
                  </span>
                </div>

                <h3 className="font-extrabold text-base text-slate-900 mt-3 leading-snug uppercase italic">
                  {latestNewsAlert.title}
                </h3>
                <p className="text-slate-600 text-xs leading-relaxed font-sans mt-2">
                  {latestNewsAlert.description}
                </p>
              </div>

              <button
                onClick={() => setActiveTab('timeline')}
                className="text-xs font-bold text-black hover:text-slate-600 flex items-center justify-end uppercase tracking-widest pt-2.5 border-t border-slate-100 cursor-pointer"
              >
                Inspect Timeline <ChevronRight className="w-4 h-4 ml-0.5" />
              </button>
            </div>
          )}

          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-3">
            <h3 className="text-xs font-bold font-mono text-slate-500 uppercase tracking-widest flex items-center">
              <Shield className="w-4 h-4 mr-1.5 text-emerald-650" /> Platform Security Rules
            </h3>
            <ul className="space-y-1.5 text-[11px] font-medium text-slate-650 leading-relaxed font-sans">
              <li className="flex items-start">
                <span className="text-emerald-650 mr-2 font-bold">✓</span> Sourced Claims: No unsourced allegations allowed. All posts remain subject to guidelines.
              </li>
              <li className="flex items-start">
                <span className="text-emerald-650 mr-2 font-bold">✓</span> Complete Anonymity Toggle: Encrypted browser identity mapping for safe reports.
              </li>
              <li className="flex items-start">
                <span className="text-emerald-650 mr-2 font-bold">✓</span> Zero Commercial Fees: 100% student coordinated without sponsorships.
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Dedicated #yuvashakti Awareness Campaign Section */}
      <div id="yuvashakti-campaign-section" className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-[2rem] p-8 md:p-10 border border-slate-800 shadow-2xl relative overflow-hidden">
        {/* Subtle background abstract shapes */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-pink-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left info column: Slogan, Explanation, Counter */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gradient-to-r from-pink-500/20 to-indigo-500/20 border border-pink-500/30 text-pink-300">
              <span className="w-2 h-2 rounded-full bg-pink-500 animate-ping" />
              <span className="text-[10px] font-mono font-black tracking-widest uppercase">National Student Awareness Movement</span>
            </div>
            
            <div className="space-y-3">
              <h2 className="text-3xl sm:text-4xl font-extrabold font-display uppercase tracking-tight leading-none">
                CAMPAIGN <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-500 to-indigo-400">#YUVASHAKTI</span>
              </h2>
              <p className="text-sm font-light text-slate-300 leading-relaxed max-w-xl font-sans">
                The <span className="font-semibold text-white">#yuvashakti</span> initiative is a nationwide independent movement organized to foster <strong>education accountability</strong>, demand standard paper leak audits, establish transparent testing criteria, and promote crucial mental health safety systems for young aspirants across India.
              </p>
            </div>

            {/* Micro Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
              <div className="bg-slate-800/40 border border-slate-800/80 p-4 rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400">
                  <Heart className="w-5 h-5 fill-pink-500/15" />
                </div>
                <div>
                  <span className="block text-[9px] font-mono uppercase tracking-wider text-slate-400">Mission Target</span>
                  <span className="block text-xs font-bold text-white uppercase">1M Digital Advocates</span>
                </div>
              </div>
              <div className="bg-slate-800/40 border border-slate-800/80 p-4 rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[9px] font-mono uppercase tracking-wider text-slate-400">Regional Outreach</span>
                  <span className="block text-xs font-bold text-white uppercase">All Indian States & UTs</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Interactive dynamic counter + Direct share console */}
          <div className="lg:col-span-5 bg-slate-950/40 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between space-y-6 relative">
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-slate-800/60">
                <span className="text-[9px] font-mono uppercase tracking-widest text-slate-400">Live Campaign Impact</span>
                <span className="px-2 py-0.5 rounded-full text-[8px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 animate-pulse">
                  ● ON-GOING
                </span>
              </div>
              
              {/* Dynamic counter */}
              <div className="space-y-1">
                <span className="text-3xl sm:text-4xl font-mono font-black text-white tracking-tight flex items-center gap-1.5 justify-center sm:justify-start">
                  <span className="text-pink-500">#</span>
                  <span>{yuvashaktiCounter.toLocaleString()}</span>
                </span>
                <span className="block text-[9.5px] font-mono uppercase text-slate-400 tracking-wider text-center sm:text-left">
                  Active digital mentions & solidarity reports
                </span>
              </div>
            </div>

            {/* Direct sharing tools with CTA */}
            <div className="space-y-3 pt-2">
              <p className="text-[10px] text-slate-300 font-mono text-center sm:text-left">
                ⚡ Empower the movement. Dispatch #yuvashakti instantly to your social feed:
              </p>
              
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={handleCopyHashtag}
                  className="px-3 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-mono font-bold text-[10px] uppercase tracking-wider rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer border border-slate-700 shadow-sm"
                >
                  {campaignCopied ? (
                    <>
                      <span className="text-emerald-400">✔</span>
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-300" />
                      <span>Copy Tags</span>
                    </>
                  )}
                </button>
                
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("I am backing the #yuvashakti movement for educational accountability and exam integrity in India! Support the student demands here: " + window.location.origin)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2.5 bg-slate-900 hover:bg-black text-white font-mono font-bold text-[10px] uppercase tracking-wider rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer border border-slate-700 shadow-sm"
                >
                  <Share2 className="w-3.5 h-3.5 text-sky-400" />
                  <span>Post on X</span>
                </a>
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent("Join the #yuvashakti movement for transparent education systems and student rights in India: " + window.location.origin)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2.5 bg-emerald-650/10 hover:bg-emerald-600/20 text-emerald-400 font-mono font-bold text-[10px] uppercase tracking-wider rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer border border-emerald-500/20 text-center"
                >
                  <Send className="w-3.5 h-3.5 text-emerald-400" />
                  <span>WhatsApp</span>
                </a>
                
                <a
                  href={`https://t.me/share/url?url=${encodeURIComponent(window.location.origin)}&text=${encodeURIComponent("Join the #yuvashakti movement for educational transparency!")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2.5 bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 font-mono font-bold text-[10px] uppercase tracking-wider rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer border border-indigo-500/20 text-center"
                >
                  <Send className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Telegram</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Official Campaign Avatar & Profile Logo Generator */}
      <LogoGeneratorComponent />

      {/* 4. Massive Low-Poly "PERFECT REFORMS" Jagged Landscape Banner exactly like in the user's screenshot */}
      <div className="relative w-full rounded-[2.5rem] overflow-hidden min-h-[400px] flex flex-col justify-end p-8 md:p-16 text-white shadow-lg bg-slate-950">
        
        {/* Colorful connected low-poly triangulation shapes at the bottom */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <svg className="absolute bottom-0 w-full h-[120%] object-cover opacity-90" preserveAspectRatio="none" viewBox="0 0 1000 500">
            {/* Shaded low-poly facets exactly resembling the screenshot */}
            {/* Teal/Green mountain side (left) */}
            <polygon points="0,500 0,320 120,310 180,500" fill="#0d9488" />
            <polygon points="0,320 80,240 120,310" fill="#14b8a6" />
            <polygon points="80,240 150,210 220,300 120,310" fill="#2dd4bf" />
            <polygon points="120,310 220,300 280,500 180,500" fill="#0f766e" />
            <polygon points="150,210 240,180 320,280 220,300" fill="#5eead4" />

            {/* Lime/Yellow transition (left-center) */}
            <polygon points="220,300 320,280 360,500 280,500" fill="#10b981" />
            <polygon points="240,180 340,195 400,310 320,280" fill="#34d399" />
            <polygon points="340,195 450,220 480,360 400,310" fill="#a7f3d0" />
            <polygon points="320,280 400,310 460,500 360,500" fill="#059669" />
            
            {/* Orange/Yellow peak (center) */}
            <polygon points="450,220 560,200 620,350 480,360" fill="#fbbf24" />
            <polygon points="480,360 620,350 680,500 460,500" fill="#f59e0b" />
            <polygon points="560,200 680,215 720,360 620,350" fill="#f97316" />
            
            {/* Red/Magenta/Purple peaks (right) */}
            <polygon points="680,215 800,180 840,320 720,360" fill="#ef4444" />
            <polygon points="720,360 840,320 860,500 680,500" fill="#dc2626" />
            <polygon points="800,180 920,205 950,340 840,320" fill="#ec4899" />
            <polygon points="840,320 950,340 1000,500 860,500" fill="#db2777" />
            <polygon points="920,205 1000,220 1000,500 950,340" fill="#8b5cf6" />
            <polygon points="800,180 880,110 920,205" fill="#a855f7" />
          </svg>
          
          {/* Ambient gradient overlay to match the image precisely */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/20" />
        </div>

        {/* Content over low-poly background exactly like in the image */}
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-2 text-left">
            <h2 className="text-4xl md:text-6xl font-outfit font-black tracking-widest text-white uppercase leading-none">
              perfect
            </h2>
            <p className="text-xl md:text-3xl font-outfit font-light tracking-[0.2em] text-white/90 uppercase">
              solutions
            </p>
          </div>

          <button 
            onClick={() => setActiveTab('petitions')}
            className="w-16 h-16 rounded-full bg-white text-black hover:scale-110 active:scale-95 transition-all shadow-xl flex items-center justify-center group cursor-pointer self-start md:self-auto"
          >
            <ChevronRight className="w-7 h-7 text-black group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-[#FAFAFC] min-h-screen text-slate-800 font-sans selection:bg-indigo-500 selection:text-white relative overflow-x-hidden">
      {/* Background Watermark decoration */}
      <div className="absolute top-24 right-[-80px] text-[18rem] font-black opacity-[0.015] pointer-events-none select-none italic tracking-tighter z-0 text-slate-900">
        YOUTH
      </div>

      {/* Navbar header */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Real-time Ticker */}
      <GroundTicker />

      {/* Primary content area */}
      <main className="pb-16 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
          >
            {renderActivePanel()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Persistent Elegant Support Bar with high-contrast clean look */}
      <div className="sticky bottom-0 z-40 bg-white/95 backdrop-blur-md text-slate-800 p-4 flex flex-col md:flex-row items-center justify-between border-t border-slate-200 shadow-xl">
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-center">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping"></span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Mental Health Support Helplines</span>
          </div>
          <div className="flex gap-4 text-xs font-bold uppercase tracking-wider text-slate-700">
            <span>iCall Desk: 9152987821</span>
            <span className="opacity-30 font-bold text-slate-400">|</span>
            <span>Tele-MANAS: 14416 (24/7 Toll-Free)</span>
          </div>
        </div>
        <div className="flex items-center gap-6 mt-3 md:mt-0">
          <div className="text-[10px] font-bold opacity-70 uppercase tracking-widest italic text-indigo-650">#SpeakUpIndia</div>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-10 h-10 border border-slate-200 bg-white hover:bg-indigo-600 hover:border-indigo-600 hover:text-white transition flex items-center justify-center font-bold rounded-xl cursor-pointer shadow-sm text-slate-700"
          >
            ↑
          </button>
        </div>
      </div>

      {/* Community Guidelines Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 py-12 text-xs text-slate-500 relative z-10">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center font-bold text-white text-base italic mr-2.5">
                Y
              </div>
              <span className="font-bold text-base tracking-widest uppercase text-slate-900">YUVA SHAKTI</span>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed max-w-sm font-sans">
              We believe in non-violent, constructive civic activism. This platform is organized to empower students, and does not foster hate, target individuals, or distribute unverified claims.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-bold uppercase font-mono tracking-wider text-slate-600 flex items-center">
              <Shield className="w-4 h-4 mr-1.5 text-indigo-600" /> Community Code of Conduct
            </h4>
            <ul className="space-y-1.5 text-[11px] list-disc list-inside font-sans text-slate-500">
              <li>Keep testimonials respectful, focusing on systemic bottlenecks.</li>
              <li>Provide exact verifiable dates and document references.</li>
              <li>Always seek local police permission prior to physical assembly.</li>
              <li>For direct mental health emergencies, dial <span className="text-red-600 font-bold">14416</span> (24/7 Toll-Free).</li>
            </ul>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 text-center border-t border-slate-200 mt-8 pt-6 text-[10px] font-mono tracking-wide text-slate-400">
          © 2026 Yuva Shakti Coalition. Built for transparent, independent education systems. All rights reserved.
        </div>
      </footer>

      {/* Action-Guarded Student Authentication/Registration Modal */}
      <StudentAuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onAuthSuccess={(user) => {
          setIsAuthModalOpen(false);
          if (authCallback) {
            authCallback();
            setAuthCallback(null);
          }
        }}
        message={authModalMessage}
      />
    </div>
  );
}
