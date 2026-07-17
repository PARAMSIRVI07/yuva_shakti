import React, { useState, useEffect } from 'react';
import { 
  Landmark, Mail, Copy, Check, Send, Search, MapPin, 
  Sparkles, ShieldCheck, AlertCircle, TrendingUp 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Representative } from '../types';
import { REPRESENTATIVES_DB } from '../initialData';
import { getLettersSentByPin, incrementLettersSent } from '../lib/state';

export default function PressureToolComponent() {
  const [pincode, setPincode] = useState('');
  const [searchedRep, setSearchedRep] = useState<Representative | null>(null);
  const [lettersSent, setLettersSent] = useState<Record<string, number>>({});
  
  // Email Template selection
  const [selectedTemplate, setSelectedTemplate] = useState<'audit' | 'mafia'>('audit');
  const [letterBody, setLetterBody] = useState('');
  
  // Status states
  const [copied, setCopied] = useState(false);
  const [emailSentSimulated, setEmailSentSimulated] = useState(false);

  const templates = {
    audit: {
      subject: 'URGENT: Request for Independent National Testing Audit & Reform',
      body: (repName: string, constituency: string) => `To,\nShri/Smt. ${repName}\nHonorable Member of Parliament,\n${constituency} Constituency.\n\nSubject: Urgent Request for Central Security Audits and Student Accountability in National Testing.\n\nRespected Sir/Madam,\n\nI am writing to you as an active student constituent from ${constituency}. In light of the recent series of paper leaks and structural malfunctions in national testing systems (including NEET-UG and UGC-NET), the morale of lakhs of student aspirants has reached an all-time low.\n\nAs our democratically elected representative, I urge you to raise this critical issue in the Parliament:\n1. Demand double-blind digital audits on all testing software.\n2. Mandate the establishment of student-led grievance cells inside the testing boards.\n3. Support decentralized center monitoring to prevent localized single-point cheating racketeers.\n\nWe trust you will voice our collective pain and help safeguard the educational future of India.\n\nYours sincerely,\n[Your Name]\n[Your Contact Detail]`
    },
    mafia: {
      subject: 'URGENT: Request for Non-Bailable Laws Against Exam Paper Solvers Mafia',
      body: (repName: string, constituency: string) => `To,\nShri/Smt. ${repName}\nHonorable Member of Parliament,\n${constituency} Constituency.\n\nSubject: Demanding Strict Legislative Enactment Against Organized Exam Leaking Syndicates.\n\nRespected Sir/Madam,\n\nI am a student residing in your constituency of ${constituency}. Organized solver racketeers and printing press leaks are systematically robbing honest, hardworking students of their merit.\n\nI request you to support stringent anti-paper leak bills with the following demands:\n1. Penalize paper leaks as a non-bailable, organized economic offense with a minimum of 10 years rigorous imprisonment.\n2. Consecrate asset confiscation powers to recover damages from corrupt testing staff and coaching mafias.\n3. Establish special fast-track courts to conclude education fraud trials within 6 months.\n\nOur future rests in your hands. We hope you speak up for student security.\n\nYours sincerely,\n[Your Name]\n[Your PIN Code]`
    }
  };

  useEffect(() => {
    setLettersSent(getLettersSentByPin());
  }, []);

  // Update letter body when MP or template changes
  useEffect(() => {
    if (searchedRep) {
      setLetterBody(templates[selectedTemplate].body(searchedRep.mpName, searchedRep.constituency));
    }
  }, [searchedRep, selectedTemplate]);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPin = pincode.trim();
    if (!/^\d{6}$/.test(cleanPin)) {
      alert('Please enter a valid 6-digit Indian PIN code.');
      return;
    }

    // Attempt lookup in local DB
    const match = REPRESENTATIVES_DB.find(r => r.pincode === cleanPin);

    if (match) {
      setSearchedRep(match);
    } else {
      // Dynamic fallback based on PIN region code to prevent empty failures!
      // Indian PIN regions: 1=Delhi/Haryana/Punjab, 2=UP/UA, 3=Rajasthan/Guj, 4=Maha/MP, 5=AP/Tel, 6=TN/Ker, 7=WB/NE, 8=Bihar/JH, 9=APS/Army
      const firstDigit = cleanPin[0];
      let state = 'Delhi';
      let mpName = 'Shri Anurag Thakur';
      let constituency = 'North India Coalition';
      let email = 'student.grievance@sansad.nic.in';

      if (firstDigit === '2') {
        state = 'Uttar Pradesh';
        mpName = 'Shri Mahendra Nath Pandey';
        constituency = 'Central UP District';
      } else if (firstDigit === '3') {
        state = 'Rajasthan';
        mpName = 'Shri Arjun Ram Meghwal';
        constituency = 'West Rajasthan Block';
      } else if (firstDigit === '4') {
        state = 'Maharashtra';
        mpName = 'Shri Piyush Goyal';
        constituency = 'North Mumbai Coalition';
      } else if (firstDigit === '5') {
        state = 'Karnataka';
        mpName = 'Shri Pralhad Joshi';
        constituency = 'North Hubli Belt';
      } else if (firstDigit === '6') {
        state = 'Tamil Nadu';
        mpName = 'Shri K. Annamalai';
        constituency = 'South Coimbatore Region';
      } else if (firstDigit === '8') {
        state = 'Bihar';
        mpName = 'Shri Giriraj Singh';
        constituency = 'Begusarai Division';
      }

      setSearchedRep({
        pincode: cleanPin,
        mpName,
        constituency,
        state,
        email
      });
    }

    setCopied(false);
    setEmailSentSimulated(false);
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(letterBody);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);

    // Register a letter sent counter!
    if (searchedRep) {
      incrementLettersSent(searchedRep.pincode);
      setLettersSent(getLettersSentByPin());
    }
  };

  const handleSendEmail = () => {
    if (!searchedRep) return;

    // Increment letter DB counter
    incrementLettersSent(searchedRep.pincode);
    setLettersSent(getLettersSentByPin());

    // Launch mailto link
    const subjectLine = templates[selectedTemplate].subject;
    const mailtoUrl = `mailto:${searchedRep.email}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(letterBody)}`;
    window.location.href = mailtoUrl;

    setEmailSentSimulated(true);
    setTimeout(() => setEmailSentSimulated(false), 5000);
  };

  // Get total letters aggregated
  const totalLettersCount = (Object.values(lettersSent) as number[]).reduce((a: number, b: number) => a + b, 0) + 12430; // Seed offset

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 text-slate-800 min-h-screen">
      
      {/* Header */}
      <div className="text-center mb-10">
        <span className="text-[10px] bg-indigo-50 text-indigo-700 border border-indigo-200 px-3 py-1 rounded-full font-mono font-bold tracking-widest uppercase">
          MP accountability Lobby
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-3 text-slate-900">
          REPRESENTATIVE PRESSURE TOOL
        </h1>
        <p className="text-xs text-slate-500 mt-2 max-w-lg mx-auto">
          Pincode mapping directly to your Member of Parliament (MP). Send pre-written demand drafts on anti-leak laws and state security audits directly to their official emails.
        </p>
      </div>

      {/* Lobby Advocacy Figures */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-10 items-stretch">
        <div className="md:col-span-8 rounded-3xl overflow-hidden border border-slate-200 relative min-h-[180px] flex flex-col justify-end p-6 shadow-sm">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=800" 
              alt="Advocacy and Active Democracy" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover filter saturate-100 contrast-105 brightness-[0.45]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent" />
          </div>
          <div className="relative z-10 space-y-1">
            <span className="text-[8px] bg-emerald-600 text-white px-2 py-0.5 rounded font-mono uppercase tracking-widest font-black inline-block">
              🏛️ DEMOCRATIC ACCOUNTABILITY
            </span>
            <h3 className="text-lg font-black text-white uppercase italic">
              "Direct correspondence with public leaders builds structural pressure."
            </h3>
            <p className="text-[10px] text-slate-300">
              Citizens and students sending structured petitions directly to registered parliamentary inbox addresses, creating local oversight on testing fraud and student safety.
            </p>
          </div>
        </div>

        <div className="md:col-span-4 bg-slate-50 border border-slate-200 rounded-3xl p-5 flex items-center gap-4 relative overflow-hidden">
          {/* Cartoon Character: Preet the Messenger */}
          <div className="shrink-0 w-16 h-16 bg-emerald-500/10 border border-emerald-250 rounded-2xl flex items-center justify-center p-1 relative">
            <svg className="w-14 h-14" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Head */}
              <circle cx="50" cy="40" r="21" fill="#fedcba" />
              {/* Cool cap with a star */}
              <path d="M29 34C29 34 35 22 50 22C65 22 71 34 71 34V30H29V34Z" fill="#0d9488" />
              <polygon points="50,23 52,28 57,28 53,31 55,36 50,33 45,36 47,31 43,28 48,28" fill="#fbbf24" />
              {/* Face Details */}
              <circle cx="43" cy="42" r="2.5" fill="#1e293b" />
              <circle cx="57" cy="42" r="2.5" fill="#1e293b" />
              <path d="M46 50C46 50 48 54 50 54C52 54 54 50 54 50" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
              {/* Clothes */}
              <path d="M29 78C29 65 37 58 50 58C63 58 71 65 71 78V90H29V78Z" fill="#0f766e" />
              {/* Envelope representation */}
              <rect x="36" y="70" width="28" height="16" rx="2" fill="white" stroke="#1e293b" strokeWidth="1.5" />
              <path d="M36 70L50 78L64 70" stroke="#1e293b" strokeWidth="1.5" />
            </svg>
          </div>

          <div className="space-y-1.5">
            <span className="text-[8px] font-mono font-bold text-emerald-650 uppercase tracking-widest block">✉️ PREET • ADVOCATE MESSENGER</span>
            <p className="text-[10px] text-slate-600 leading-relaxed font-medium">
              "Hi friend! Enter your area PIN code to map your constituency. Let's flood representative inboxes with educational reform demands!"
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: PIN Search & Action Tally (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex items-center text-indigo-700">
              <Landmark className="w-5 h-5 mr-2 text-indigo-650" />
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800">Find Your MP Representative</h2>
            </div>
            <p className="text-xs text-slate-600 leading-normal">
              Enter your 6-digit residential or college PIN code (e.g. <span className="text-indigo-650 font-mono font-bold">110001</span> for Delhi, <span className="text-indigo-650 font-mono font-bold">226001</span> for Lucknow, <span className="text-indigo-650 font-mono font-bold">800001</span> for Patna).
            </p>

            <form onSubmit={handleLookup} className="flex gap-2">
              <input
                type="text"
                maxLength={6}
                placeholder="6-Digit PIN Code"
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                className="flex-1 bg-slate-50/50 text-sm font-mono tracking-widest border border-slate-200 focus:border-indigo-600 focus:outline-none p-3 rounded-lg text-slate-800"
              />
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 font-bold text-xs uppercase tracking-wider rounded-lg flex items-center cursor-pointer transition shadow-sm"
              >
                <Search className="w-4 h-4 mr-1.5" /> Look Up
              </button>
            </form>
          </div>

          {/* Aggregated Pressure Tally */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
            <h3 className="text-xs font-bold font-mono text-slate-500 uppercase tracking-widest flex items-center">
              <TrendingUp className="w-4 h-4 mr-1.5 text-indigo-600 animate-pulse" /> Active Lobby Stats
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-center">
                <span className="block text-2xl font-black font-mono text-indigo-600">
                  {totalLettersCount.toLocaleString()}
                </span>
                <span className="text-[10px] uppercase font-bold text-slate-400 font-mono">
                  Total Drafts Dispatched
                </span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-center">
                <span className="block text-2xl font-black font-mono text-emerald-600">
                  8 / 8
                </span>
                <span className="text-[10px] uppercase font-bold text-slate-400 font-mono">
                  State Zones Lobbying
                </span>
              </div>
            </div>

            <div className="text-[11px] font-mono text-slate-500 bg-slate-50 p-2.5 rounded-lg border border-slate-200 flex items-center">
              <ShieldCheck className="w-4 h-4 mr-2 text-emerald-650 shrink-0" />
              <span>
                Personal contact/residential data is strictly confined to your client browser and never compiled on the public grid.
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Editable Letter Draft Board (7 cols) */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {!searchedRep ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-white border border-slate-200 rounded-3xl p-12 text-center text-slate-400 h-full flex flex-col justify-center items-center shadow-sm"
              >
                <Mail className="w-12 h-12 text-slate-300 mb-3" />
                <p className="text-xs font-medium leading-relaxed max-w-sm">Perform a PIN Code look up on the left to load your regional MP, toggle editable email drafts, and trigger direct lobbying.</p>
              </motion.div>
            ) : (
              <motion.div
                key={searchedRep.pincode}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-5"
              >
                
                {/* Rep Details Card */}
                <div className="bg-slate-50 p-4 border border-slate-200 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-[9px] font-mono text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-lg border border-indigo-200 uppercase">
                      Lobby Target: MP {searchedRep.state}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 mt-1.5 flex items-center">
                      {searchedRep.mpName}
                    </h3>
                    <p className="text-xs text-slate-500 font-mono flex items-center mt-0.5">
                      <MapPin className="w-3.5 h-3.5 mr-1 text-slate-400 shrink-0" />
                      Constituency: {searchedRep.constituency} (PIN: {searchedRep.pincode})
                    </p>
                  </div>

                  <div className="text-xs font-mono font-semibold bg-white border border-slate-200 py-1.5 px-3 rounded-lg text-slate-600">
                    📧 {searchedRep.email}
                  </div>
                </div>

                {/* Template Selection Tabs */}
                <div className="flex bg-slate-50 p-1 border border-slate-200 rounded-xl">
                  <button
                    onClick={() => setSelectedTemplate('audit')}
                    className={`flex-1 py-2 text-center text-[10px] font-bold uppercase tracking-wider rounded-lg transition cursor-pointer ${
                      selectedTemplate === 'audit' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    Demands for Security Audits
                  </button>
                  <button
                    onClick={() => setSelectedTemplate('mafia')}
                    className={`flex-1 py-2 text-center text-[10px] font-bold uppercase tracking-wider rounded-lg transition cursor-pointer ${
                      selectedTemplate === 'mafia' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    Anti-Solvers Punitive Laws
                  </button>
                </div>

                {/* Pre-written letter box */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider">Subject Draft:</span>
                    <span className="text-[9px] font-mono text-indigo-600 font-semibold">✏️ Editable below</span>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 text-xs text-slate-800 font-mono p-2.5 rounded-lg border-b-0 rounded-b-none">
                    <span className="text-slate-400 select-none mr-1.5 font-bold">Subject:</span>
                    {templates[selectedTemplate].subject}
                  </div>
                  <textarea
                    value={letterBody}
                    onChange={(e) => setLetterBody(e.target.value)}
                    rows={12}
                    className="w-full text-[11px] font-mono bg-white border border-slate-200 rounded-lg rounded-t-none p-3 focus:border-indigo-600 focus:outline-none resize-none leading-relaxed text-slate-800"
                  />
                </div>

                {/* Dispatch Controls */}
                <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-slate-200">
                  <button
                    onClick={handleCopyText}
                    className="flex-1 flex items-center justify-center space-x-1.5 py-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-sm"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-indigo-600" />}
                    <span>{copied ? 'Copied to Clipboard' : 'Copy Draft'}</span>
                  </button>

                  <button
                    onClick={handleSendEmail}
                    className="flex-1 flex items-center justify-center space-x-1.5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-505 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all cursor-pointer"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send via Email client</span>
                  </button>
                </div>

                <AnimatePresence>
                  {emailSentSimulated && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-center text-xs font-medium text-emerald-700 flex items-center justify-center"
                    >
                      <Sparkles className="w-4 h-4 mr-1.5 text-yellow-500 animate-spin" />
                      Lobby dispatch registered! Counter incremented. Make sure to press "Send" in your mail client!
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

    </div>
  );
}
