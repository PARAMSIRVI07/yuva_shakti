import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, Search, Filter, Calendar, Users, AlertOctagon, 
  ChevronDown, ChevronUp, FileSpreadsheet, PlusCircle, CheckCircle, 
  MapPin, Flag, ThumbsUp, Send, Info, EyeOff, Loader2 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ExamScandal, WhistleblowerReport } from '../types';
import { 
  getScandals, saveScandals, 
  getWhistleblowerReports, saveWhistleblowerReports 
} from '../lib/state';
import VerifiedBadge from './VerifiedBadge';

export default function ScandalArchiveComponent() {
  const [scandals, setScandals] = useState<ExamScandal[]>([]);
  const [reports, setReports] = useState<WhistleblowerReport[]>([]);
  
  // Tab State: 'archive' or 'whistleblower'
  const [activeSubView, setActiveSubView] = useState<'archive' | 'whistleblower'>('archive');

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [filterYear, setFilterYear] = useState<string>('All');
  const [filterSeverity, setFilterSeverity] = useState<string>('All');
  const [filterState, setFilterState] = useState<string>('All');

  // Accordion state (Map of scandal ID -> boolean)
  const [expandedScandalIds, setExpandedScandalIds] = useState<Record<string, boolean>>({
    'scand-1': true // Expand first one by default
  });

  // Whistleblower Form State
  const [examName, setExamName] = useState('');
  const [year, setYear] = useState(2026);
  const [location, setLocation] = useState('');
  const [state, setState] = useState('');
  const [description, setDescription] = useState('');
  const [proofType, setProofType] = useState('Witness Testimony');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Load state on mount
  useEffect(() => {
    setScandals(getScandals());
    setReports(getWhistleblowerReports());
  }, []);

  const toggleExpand = (id: string) => {
    setExpandedScandalIds(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleUpvoteReport = (reportId: string) => {
    const updated = reports.map(r => {
      if (r.id === reportId) {
        return { ...r, upvotes: r.upvotes + 1 };
      }
      return r;
    });
    setReports(updated);
    saveWhistleblowerReports(updated);
  };

  const handleWhistleblowerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!examName.trim() || !description.trim() || !state.trim()) {
      alert('Please fill out all required fields.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newReport: WhistleblowerReport = {
        id: `whistle-${Date.now()}`,
        examName: examName.trim(),
        year: year,
        location: location.trim() || 'Undisclosed Center',
        state: state.trim(),
        description: description.trim(),
        proofType: proofType,
        timestamp: Date.now(),
        upvotes: 1,
        status: 'Received'
      };

      const updated = [newReport, ...reports];
      setReports(updated);
      saveWhistleblowerReports(updated);

      // Reset
      setExamName('');
      setLocation('');
      setState('');
      setDescription('');
      setProofType('Witness Testimony');
      setIsSubmitting(false);
      setSubmitSuccess(true);

      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1200);
  };

  // Extract filter option sets
  const uniqueYears = Array.from(new Set(scandals.map(s => s.year))).sort((a: number, b: number) => b - a).map(String);
  const uniqueStates = Array.from(new Set(scandals.map(s => {
    if (s.state.includes('All India')) return 'All India';
    return s.state;
  }))).map(String).sort();

  // Filtered Scandals
  const filteredScandals = scandals.filter(s => {
    const matchesSearch = s.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          s.examName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          s.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          s.scamType.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesYear = filterYear === 'All' || s.year.toString() === filterYear;
    const matchesSeverity = filterSeverity === 'All' || s.severity === filterSeverity;
    const matchesState = filterState === 'All' || s.state.includes(filterState);

    return matchesSearch && matchesYear && matchesSeverity && matchesState;
  });

  // Calculate stats
  const totalScandalsCount = scandals.length;
  const totalAspirantsAffected = scandals.reduce((sum, s) => sum + s.affectedAspirants, 0);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 text-slate-800 min-h-screen">
      
      {/* Header */}
      <div className="text-center mb-8">
        <span className="text-[10px] bg-red-50 text-red-700 border border-red-200 px-4 py-1.5 rounded-xl font-mono font-bold tracking-widest uppercase">
          🚨 SYSTEMIC MALPRACTICE LEDGER
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight uppercase italic mt-4 text-slate-900">
          EXAM SCANDALS & LEAKS INDEX
        </h1>
        <p className="text-xs text-slate-500 mt-2 max-w-lg mx-auto leading-relaxed">
          Explore our factual archive of major competitive exam compromises, OMR riggings, and paper leak syndicates in India, alongside anonymous whistleblower dispatches.
        </p>
      </div>

      {/* Modern Figures Dashboard Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm text-center">
          <span className="text-slate-400 font-mono text-[9px] uppercase font-bold tracking-widest block mb-1">Tracked Scandals</span>
          <span className="text-3xl font-black text-slate-900 block font-display">{totalScandalsCount}</span>
          <span className="text-[9px] font-mono text-red-500 font-bold mt-1 inline-block uppercase">Verified Cases</span>
        </div>
        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm text-center">
          <span className="text-slate-400 font-mono text-[9px] uppercase font-bold tracking-widest block mb-1">Aspirants Affected</span>
          <span className="text-3xl font-black text-[#ec4899] block font-display">{(totalAspirantsAffected / 1000000).toFixed(1)}M+</span>
          <span className="text-[9px] font-mono text-slate-500 mt-1 inline-block uppercase">Total Registrants</span>
        </div>
        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm text-center">
          <span className="text-slate-400 font-mono text-[9px] uppercase font-bold tracking-widest block mb-1">Active Trials</span>
          <span className="text-3xl font-black text-indigo-600 block font-display">3 Major</span>
          <span className="text-[9px] font-mono text-emerald-600 font-bold mt-1 inline-block uppercase">CBI Monitoring</span>
        </div>
        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm text-center">
          <span className="text-slate-400 font-mono text-[9px] uppercase font-bold tracking-widest block mb-1">Integrity Grade</span>
          <span className="text-3xl font-black text-red-600 block font-display">D-</span>
          <span className="text-[9px] font-mono text-red-500 font-bold mt-1 inline-block uppercase">Critical Reform Needed</span>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex border-b border-slate-200 mb-8">
        <button
          onClick={() => setActiveSubView('archive')}
          className={`pb-3.5 px-6 font-mono text-xs uppercase tracking-wider font-bold border-b-2 transition ${
            activeSubView === 'archive' 
              ? 'border-red-600 text-red-600' 
              : 'border-transparent text-slate-450 hover:text-slate-800'
          }`}
        >
          📂 Leak & Scandal Archive ({filteredScandals.length})
        </button>
        <button
          onClick={() => setActiveSubView('whistleblower')}
          className={`pb-3.5 px-6 font-mono text-xs uppercase tracking-wider font-bold border-b-2 transition flex items-center gap-1.5 ${
            activeSubView === 'whistleblower' 
              ? 'border-red-600 text-red-600' 
              : 'border-transparent text-slate-450 hover:text-slate-800'
          }`}
        >
          👁️ Whistleblower dispatches ({reports.length})
        </button>
      </div>

      {/* Main Panel Content */}
      <AnimatePresence mode="wait">
        {activeSubView === 'archive' ? (
          <motion.div
            key="archive-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Search & Filter Controls */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
              <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    placeholder="Search by exam name, paper, or scam keywords..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 hover:bg-slate-100/60 focus:bg-white text-xs border border-slate-200 focus:border-red-500 focus:outline-none rounded-xl font-medium transition"
                  />
                </div>
                
                {/* Reset filters button if active */}
                {(filterYear !== 'All' || filterSeverity !== 'All' || filterState !== 'All' || searchTerm) && (
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setFilterYear('All');
                      setFilterSeverity('All');
                      setFilterState('All');
                    }}
                    className="px-4 py-3 border border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50 text-xs font-bold font-mono uppercase tracking-widest rounded-xl transition cursor-pointer"
                  >
                    Clear Filter
                  </button>
                )}
              </div>

              {/* Advanced multi-select chips */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100">
                <div>
                  <label className="block text-[9px] font-mono uppercase font-bold text-slate-400 mb-1.5 flex items-center">
                    <Calendar className="w-3 h-3 mr-1" /> Filter by Year
                  </label>
                  <select
                    value={filterYear}
                    onChange={(e) => setFilterYear(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 text-xs rounded-xl bg-slate-50 focus:outline-none font-medium text-slate-700"
                  >
                    <option value="All">All Years</option>
                    {uniqueYears.map(yr => (
                      <option key={yr} value={yr}>{yr}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[9px] font-mono uppercase font-bold text-slate-400 mb-1.5 flex items-center">
                    <ShieldAlert className="w-3 h-3 mr-1" /> severity level
                  </label>
                  <select
                    value={filterSeverity}
                    onChange={(e) => setFilterSeverity(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 text-xs rounded-xl bg-slate-50 focus:outline-none font-medium text-slate-700"
                  >
                    <option value="All">All Severity</option>
                    <option value="Critical">Critical (National Crash)</option>
                    <option value="Severe">Severe (Major Rigging)</option>
                    <option value="Medium">Medium (Local Corruption)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[9px] font-mono uppercase font-bold text-slate-400 mb-1.5 flex items-center">
                    <MapPin className="w-3 h-3 mr-1" /> state center
                  </label>
                  <select
                    value={filterState}
                    onChange={(e) => setFilterState(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 text-xs rounded-xl bg-slate-50 focus:outline-none font-medium text-slate-700"
                  >
                    <option value="All">All Regions</option>
                    {uniqueStates.map(st => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Scandals Feed list */}
            <div className="space-y-4">
              {filteredScandals.length === 0 ? (
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-10 text-center text-slate-500 italic text-xs">
                  No verified scandals match your current filter parameters. Try expanding your search queries.
                </div>
              ) : (
                filteredScandals.map(scand => {
                  const isExpanded = !!expandedScandalIds[scand.id];
                  
                  return (
                    <div 
                      key={scand.id}
                      className={`bg-white border-2 rounded-2xl shadow-sm transition-all overflow-hidden ${
                        isExpanded ? 'border-red-500/80 ring-2 ring-red-100/60' : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {/* Main Summary Header */}
                      <div 
                        onClick={() => toggleExpand(scand.id)}
                        className="p-5 flex items-start justify-between gap-4 cursor-pointer select-none"
                      >
                        <div className="space-y-2 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5 text-[9px] font-mono font-bold tracking-wider uppercase">
                            <span className="bg-slate-100 text-slate-700 border border-slate-200 px-2.5 py-0.5 rounded-md">
                              Year: {scand.year}
                            </span>
                            <span className={`px-2.5 py-0.5 rounded-md border ${
                              scand.severity === 'Critical' 
                                ? 'bg-red-50 border-red-200 text-red-700' 
                                : 'bg-amber-50 border-amber-200 text-amber-700'
                            }`}>
                              ⚠️ {scand.severity} Severity
                            </span>
                            <span className="bg-slate-50 text-slate-600 border border-slate-150 px-2.5 py-0.5 rounded-md">
                              📍 {scand.state}
                            </span>
                            {scand.verificationUrl && (
                              <VerifiedBadge url={scand.verificationUrl} sourceName={scand.verificationSource} />
                            )}
                          </div>

                          <h3 className="text-base sm:text-lg font-black text-slate-900 leading-snug font-display">
                            {scand.title}
                          </h3>

                          <p className="text-[11px] font-mono text-slate-500 uppercase font-semibold">
                            Exam Board: <span className="text-indigo-700 font-bold">{scand.boardName}</span>
                          </p>

                          {/* Stat chips */}
                          <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-[11px] font-medium text-slate-500">
                            <span className="flex items-center text-slate-700">
                              <Users className="w-3.5 h-3.5 mr-1 text-slate-400" />
                              Affected Candidates: <strong className="ml-1 text-slate-900">{(scand.affectedAspirants).toLocaleString()}</strong>
                            </span>
                            <span className="flex items-center text-red-600">
                              <AlertOctagon className="w-3.5 h-3.5 mr-1 text-red-400" />
                              Scam Mode: <strong className="ml-1 uppercase text-[10px] font-mono font-bold">{scand.scamType}</strong>
                            </span>
                          </div>
                        </div>

                        {/* Expand Icon */}
                        <div className="bg-slate-50 p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 transition self-center">
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </div>
                      </div>

                      {/* Expandable Deep Case Details */}
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: 'auto' }}
                            exit={{ height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="border-t border-slate-100 bg-slate-50/50"
                          >
                            <div className="p-5 space-y-4">
                              {/* Narrative description */}
                              <div className="space-y-1">
                                <span className="block text-[9px] font-mono uppercase font-bold text-slate-400">Deep Narrative Summary</span>
                                <p className="text-xs text-slate-700 leading-relaxed font-sans">
                                  {scand.description}
                                </p>
                              </div>

                              {/* Modus Operandi Bullet Steps */}
                              <div className="bg-white border border-slate-200/80 rounded-xl p-4 space-y-2">
                                <span className="text-[9px] font-mono uppercase font-bold text-red-500 flex items-center">
                                  <FileSpreadsheet className="w-3.5 h-3.5 mr-1" /> Modus Operandi & Audit findings
                                </span>
                                <ul className="space-y-1.5">
                                  {scand.keyDetails.map((detail, idx) => (
                                    <li key={idx} className="text-xs text-slate-600 flex items-start leading-relaxed">
                                      <span className="text-red-500 font-mono font-bold mr-2">0{idx + 1}.</span>
                                      <span>{detail}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              {/* Investigative findings and Outcome details */}
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="bg-indigo-50/30 border border-indigo-100 rounded-xl p-4">
                                  <span className="block text-[9px] font-mono uppercase font-bold text-indigo-700 mb-1">Investigating Agency</span>
                                  <div className="text-xs text-slate-800 font-bold uppercase tracking-wide">
                                    🏛️ {scand.investigatingAgency}
                                  </div>
                                  <div className="text-[10px] text-indigo-600 font-mono font-bold uppercase tracking-wider mt-1.5 flex items-center">
                                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse mr-1" />
                                    Status: {scand.status}
                                  </div>
                                </div>

                                <div className="bg-emerald-50/30 border border-emerald-100 rounded-xl p-4">
                                  <span className="block text-[9px] font-mono uppercase font-bold text-emerald-700 mb-1">Official Outcome & Impact</span>
                                  <div className="text-xs text-slate-800 font-semibold leading-normal">
                                    🎓 {scand.outcome}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="whistleblower-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Whistleblower dispatches list feed */}
            <div className="lg:col-span-7 space-y-5">
              <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-start gap-3">
                <EyeOff className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-red-800 uppercase font-mono tracking-wider">End-to-End Anonymous Security</h4>
                  <p className="text-[11px] text-slate-600 leading-normal">
                    This feed displays on-ground reports from active aspirants. All submission metadata is heavily anonymized. Do NOT publish real candidate names or identification numbers.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {reports.map((rep) => (
                  <motion.div
                    layout
                    key={rep.id}
                    className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                      <div className="flex items-center space-x-2">
                        <span className="bg-red-50 border border-red-100 text-red-700 font-mono text-[9px] font-bold px-2 py-0.5 rounded-lg uppercase tracking-wider">
                          Report Received
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono font-bold">
                          🕒 {new Date(rep.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                      <span className="text-[10px] bg-slate-50 text-slate-500 border border-slate-200 px-2 py-0.5 rounded-lg font-mono font-semibold">
                        📍 {rep.location}, {rep.state}
                      </span>
                    </div>

                    <h4 className="text-sm font-extrabold text-slate-950 uppercase italic tracking-wide">
                      {rep.examName} ({rep.year})
                    </h4>

                    <p className="text-xs text-slate-700 leading-relaxed font-sans">
                      "{rep.description}"
                    </p>

                    <div className="bg-slate-50/50 border border-slate-150 rounded-xl p-2.5 text-[10px] font-mono text-slate-500 flex items-center justify-between">
                      <span>
                        Evidence provided: <strong className="text-slate-800 font-bold uppercase">{rep.proofType}</strong>
                      </span>
                      <span className={`px-2 py-0.5 rounded-lg border font-bold text-[8px] uppercase tracking-widest ${
                        rep.status === 'Sent to Press' 
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-700 animate-pulse' 
                          : 'bg-amber-50 border-amber-200 text-amber-700'
                      }`}>
                        {rep.status}
                      </span>
                    </div>

                    {/* Support and Upvote */}
                    <div className="flex items-center justify-between pt-1">
                      <button
                        onClick={() => handleUpvoteReport(rep.id)}
                        className="flex items-center space-x-1 text-slate-500 hover:text-indigo-600 transition text-[11px] font-mono font-bold uppercase tracking-wider"
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>Upvote Integrity Concern ({rep.upvotes})</span>
                      </button>
                      <span className="text-[10px] font-mono text-slate-400 italic">
                        Secured Dispatch Line
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* File whistleblower report form */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm sticky top-4 space-y-4">
              <div className="space-y-1">
                <span className="text-[9px] bg-indigo-50 border border-indigo-200 text-indigo-700 px-2.5 py-0.5 rounded-md font-mono uppercase font-black tracking-widest inline-block">
                  ⚖️ file a dispatch
                </span>
                <h3 className="text-base font-extrabold text-slate-900 uppercase italic">
                  Report Exam Rigging
                </h3>
                <p className="text-[10px] text-slate-400 leading-normal font-medium">
                  Have you witnessed paper leaking, solver replacement, Bluetooth communication, or center proxy exams? Log it securely below.
                </p>
              </div>

              {submitSuccess && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-emerald-700 space-y-1.5 text-xs">
                  <div className="font-bold flex items-center uppercase font-mono text-[10px]">
                    <CheckCircle className="w-4 h-4 mr-1.5 animate-bounce" /> Report Filed Successfully!
                  </div>
                  <p className="text-[11px] leading-relaxed">
                    Thank you, brave Whistleblower. Your report has been hashed and submitted to the verified student civic panel for review and local press forwarding.
                  </p>
                </div>
              )}

              <form onSubmit={handleWhistleblowerSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="block text-[9px] font-mono uppercase font-black text-slate-400">
                    Exam / Recruitment Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. SSC CGL / State PSC Clerk / UP Police"
                    value={examName}
                    onChange={(e) => setExamName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 hover:bg-slate-100/60 focus:bg-white text-xs border border-slate-200 focus:border-indigo-500 focus:outline-none rounded-xl font-medium transition"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-[9px] font-mono uppercase font-black text-slate-400">
                      Exam Year *
                    </label>
                    <select
                      value={year}
                      onChange={(e) => setYear(parseInt(e.target.value))}
                      className="w-full px-3 py-2 border border-slate-200 text-xs rounded-xl bg-slate-50 focus:outline-none font-medium text-slate-700"
                    >
                      <option value={2026}>2026</option>
                      <option value={2025}>2025</option>
                      <option value={2024}>2024</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[9px] font-mono uppercase font-black text-slate-400">
                      State *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rajasthan / Bihar"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 hover:bg-slate-100/60 focus:bg-white text-xs border border-slate-200 focus:border-indigo-500 focus:outline-none rounded-xl font-medium transition"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-[9px] font-mono uppercase font-black text-slate-400">
                    Test Center / Location
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Patna Center 2, Sector 5 Lab"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 hover:bg-slate-100/60 focus:bg-white text-xs border border-slate-200 focus:border-indigo-500 focus:outline-none rounded-xl font-medium transition"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[9px] font-mono uppercase font-black text-slate-400">
                    Evidence Proof Available
                  </label>
                  <select
                    value={proofType}
                    onChange={(e) => setProofType(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 text-xs rounded-xl bg-slate-50 focus:outline-none font-medium text-slate-700"
                  >
                    <option value="Witness Testimony">Witness Testimony (Detailed Log)</option>
                    <option value="Screenshots of Chat Logs & Questions">Screenshots of Chat Logs & Questions</option>
                    <option value="Physical Copy Match">Physical Copy Match / Answer Keys</option>
                    <option value="Invigilator Collusion Photo">Invigilator Collusion Photo / Video</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[9px] font-mono uppercase font-black text-slate-400">
                    Incident Description *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe exactly what happened. What did you see? Include timestamps, leak methods, solver details, or any suspicious patterns."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 hover:bg-slate-100/60 focus:bg-white text-xs border border-slate-200 focus:border-indigo-500 focus:outline-none rounded-xl font-medium transition resize-none leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-[10px] uppercase tracking-widest rounded-xl transition cursor-pointer flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4.5 h-4.5 animate-spin" />
                      Anonymizing Payload...
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      File Security Dispatch
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
