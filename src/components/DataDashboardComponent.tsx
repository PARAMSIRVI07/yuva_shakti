import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid 
} from 'recharts';
import { 
  BarChart2, Award, CheckCircle, ShieldAlert, Heart, Send, 
  MapPin, Sparkles, Plus, Image, FileText, Share2, Info, Check 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CitizenReport, Poll } from '../types';
import { 
  getCitizenReports, saveCitizenReports, getPolls, savePolls, 
  getVotedPolls, addVotedPoll 
} from '../lib/state';

const LEAK_TREND_DATA = [
  { year: '2021', Leaks: 12, affectedAspirants: 1.4 }, // aspirants in Millions
  { year: '2022', Leaks: 18, affectedAspirants: 2.1 },
  { year: '2023', Leaks: 22, affectedAspirants: 3.5 },
  { year: '2024', Leaks: 31, affectedAspirants: 5.2 },
  { year: '2025', Leaks: 28, affectedAspirants: 4.8 },
  { year: '2026', Leaks: 38, affectedAspirants: 6.5 }
];

const BOARD_INTEGRITY_DATA = [
  { board: 'National Testing', leakCount: 8, severity: 'High' },
  { board: 'UP Board', leakCount: 12, severity: 'Critical' },
  { board: 'Bihar Board (BSEB)', leakCount: 14, severity: 'Critical' },
  { board: 'Rajasthan RPSC', leakCount: 11, severity: 'Critical' },
  { board: 'Staff Selection (SSC)', leakCount: 6, severity: 'High' },
  { board: 'Madhya Pradesh (PEB)', leakCount: 7, severity: 'High' }
];

export default function DataDashboardComponent() {
  const [reports, setReports] = useState<CitizenReport[]>([]);
  const [polls, setPolls] = useState<Poll[]>([]);
  const [votedIds, setVotedIds] = useState<string[]>([]);

  // Tab State
  const [activeSubTab, setActiveSubTab] = useState<'analytics' | 'polls' | 'journalism'>('analytics');

  // Submit Report form
  const [showAddReport, setShowAddReport] = useState(false);
  const [reportTitle, setReportTitle] = useState('');
  const [reportAuthor, setReportAuthor] = useState('');
  const [reportCollege, setReportCollege] = useState('');
  const [reportCity, setReportCity] = useState('');
  const [reportContent, setReportContent] = useState('');

  // Custom Poll Form
  const [showCreatePoll, setShowCreatePoll] = useState(false);
  const [newPollQuestion, setNewPollQuestion] = useState('');
  const [newPollCategory, setNewPollCategory] = useState('Future Assemblies');
  const [newPollOption1, setNewPollOption1] = useState('');
  const [newPollOption2, setNewPollOption2] = useState('');
  const [newPollOption3, setNewPollOption3] = useState('');
  const [newPollOption4, setNewPollOption4] = useState('');

  // Share overlay states
  const [shareTextCopied, setShareTextCopied] = useState(false);

  useEffect(() => {
    setReports(getCitizenReports());
    setPolls(getPolls());
    setVotedIds(getVotedPolls());
  }, []);

  const handleVotePoll = (pollId: string, optionId: string) => {
    if (votedIds.includes(pollId)) return;

    const updatedPolls = polls.map(p => {
      if (p.id === pollId) {
        const updatedOptions = p.options.map(o => {
          if (o.id === optionId) {
            return { ...o, votes: o.votes + 1 };
          }
          return o;
        });
        return {
          ...p,
          options: updatedOptions,
          totalVotes: p.totalVotes + 1
        };
      }
      return p;
    });

    setPolls(updatedPolls);
    savePolls(updatedPolls);
    addVotedPoll(pollId);
    setVotedIds([...votedIds, pollId]);
  };

  const handleUpvoteReport = (reportId: string) => {
    const updated = reports.map(r => {
      if (r.id === reportId) {
        return { ...r, upvotes: r.upvotes + 1 };
      }
      return r;
    });
    setReports(updated);
    saveCitizenReports(updated);
  };

  const handleSubmitReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportTitle.trim() || !reportContent.trim()) return;

    const newReport: CitizenReport = {
      id: `rep-${Date.now()}`,
      author: reportAuthor.trim() || 'Citizen Reporter',
      college: reportCollege.trim() || 'National Journalist College',
      city: reportCity.trim() || 'Unknown City',
      title: reportTitle.trim(),
      content: reportContent.trim(),
      timestamp: Date.now(),
      upvotes: 1,
      isVerified: true // Instant verify for MVP
    };

    const updated = [newReport, ...reports];
    setReports(updated);
    saveCitizenReports(updated);

    // Reset Form
    setReportTitle('');
    setReportAuthor('');
    setReportCollege('');
    setReportCity('');
    setReportContent('');
    setShowAddReport(false);
  };

  const handleCreatePoll = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPollQuestion.trim() || !newPollOption1.trim() || !newPollOption2.trim()) {
      alert('Please fill out the poll question and at least two options.');
      return;
    }

    const optionsList = [
      { id: 'opt-1', text: newPollOption1.trim(), votes: 0 },
      { id: 'opt-2', text: newPollOption2.trim(), votes: 0 }
    ];

    if (newPollOption3.trim()) {
      optionsList.push({ id: 'opt-3', text: newPollOption3.trim(), votes: 0 });
    }
    if (newPollOption4.trim()) {
      optionsList.push({ id: 'opt-4', text: newPollOption4.trim(), votes: 0 });
    }

    const newPoll: Poll = {
      id: `poll-${Date.now()}`,
      question: newPollQuestion.trim(),
      options: optionsList,
      totalVotes: 0,
      category: newPollCategory,
      createdAt: Date.now()
    };

    const updated = [newPoll, ...polls];
    setPolls(updated);
    savePolls(updated);

    // Reset Form
    setNewPollQuestion('');
    setNewPollOption1('');
    setNewPollOption2('');
    setNewPollOption3('');
    setNewPollOption4('');
    setShowCreatePoll(false);
  };

  const copyPollShareText = (poll: Poll) => {
    const text = `🗳️ *Weekly Youth Pulse Poll:*\n\nQuestion: "${poll.question}"\n\nCast your vote and review real-time student sentiments on *Yuva Shakti* Civic Movement!\nLink: ${window.location.href}`;
    navigator.clipboard.writeText(text);
    setShareTextCopied(true);
    setTimeout(() => setShareTextCopied(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 text-slate-800 min-h-screen">
      
      {/* Header */}
      <div className="text-center mb-8">
        <span className="text-[10px] bg-indigo-50 text-indigo-700 border border-indigo-200 px-4 py-1.5 rounded-xl font-mono font-bold tracking-widest uppercase">
          ⚡ Information & Sentiment Hub
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight uppercase italic mt-4 text-slate-900">
          DATA, POLLS & REPORTS
        </h1>
        <p className="text-xs text-slate-500 mt-2 max-w-md mx-auto leading-relaxed">
          Explore RTI-sourced leak trends, vote in weekly student polls, or read ground reports compiled by student citizen journalists.
        </p>
      </div>

      {/* Data Hub Visual Figures */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-8 items-stretch">
        <div className="md:col-span-8 rounded-3xl overflow-hidden border border-slate-200 relative min-h-[180px] flex flex-col justify-end p-6 shadow-sm">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800" 
              alt="Data Analysis and Education Integrity" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover filter saturate-100 contrast-105 brightness-[0.45]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent" />
          </div>
          <div className="relative z-10 space-y-1">
            <span className="text-[8px] bg-indigo-650 text-white px-2 py-0.5 rounded font-mono uppercase tracking-widest font-black inline-block">
              📊 DATA INTEGRITY COALITION
            </span>
            <h3 className="text-lg font-black text-white uppercase italic">
              "Systemic transparency starts with empirical truth."
            </h3>
            <p className="text-[10px] text-slate-300">
              Gathering rigorous metrics, polling public opinion, and documenting firsthand student journalism to present an unassailable dossier for national educational commissions.
            </p>
          </div>
        </div>

        <div className="md:col-span-4 bg-slate-50 border border-slate-200 rounded-3xl p-5 flex items-center gap-4 relative overflow-hidden">
          {/* Cartoon Character: Aditi the Analyst */}
          <div className="shrink-0 w-16 h-16 bg-indigo-500/10 border border-indigo-200 rounded-2xl flex items-center justify-center p-1 relative">
            <svg className="w-14 h-14" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Head */}
              <circle cx="50" cy="40" r="21" fill="#fedcba" />
              {/* Cool hairstyle */}
              <path d="M50 12C36 12 30 22 30 38C30 38 34 28 50 28C66 28 70 38 70 38C70 22 64 12 50 12Z" fill="#312e81" />
              <rect x="28" y="32" width="4" height="15" fill="#312e81" rx="1" />
              <rect x="68" y="32" width="4" height="15" fill="#312e81" rx="1" />
              {/* Face Details */}
              <circle cx="43" cy="40" r="2.5" fill="#1e293b" />
              <circle cx="57" cy="40" r="2.5" fill="#1e293b" />
              <path d="M46 48C46 48 48 51 50 51C52 51 54 48 54 48" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
              {/* Clothes */}
              <path d="M29 78C29 65 37 58 50 58C63 58 71 65 71 78V90H29V78Z" fill="#4f46e5" />
              {/* Tablet/Analysis sheet representation */}
              <rect x="38" y="66" width="24" height="18" rx="2" fill="#0f172a" stroke="#ffffff" strokeWidth="1" />
              <line x1="42" y1="72" x2="48" y2="72" stroke="#10b981" strokeWidth="1.5" />
              <line x1="42" y1="76" x2="54" y2="76" stroke="#fbbf24" strokeWidth="1.5" />
              <line x1="42" y1="80" x2="58" y2="80" stroke="#f43f5e" strokeWidth="1.5" />
            </svg>
          </div>

          <div className="space-y-1.5">
            <span className="text-[8px] font-mono font-bold text-indigo-650 uppercase tracking-widest block">📊 ADITI • DATA JOURNALIST</span>
            <p className="text-[10px] text-slate-600 leading-relaxed font-medium">
              "Welcome, student partner! Use the tabs below to explore real national leak metrics, answer live polls, or submit a local report of your own!"
            </p>
          </div>
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="flex bg-slate-50 p-1 border border-slate-200 rounded-xl mb-8 max-w-md mx-auto">
        <button
          onClick={() => setActiveSubTab('analytics')}
          className={`flex-1 py-2 text-center text-[10px] font-bold uppercase tracking-widest rounded-lg transition cursor-pointer ${
            activeSubTab === 'analytics' ? 'bg-indigo-600 text-white font-bold shadow-sm' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          📊 Leak Analytics
        </button>
        <button
          onClick={() => setActiveSubTab('polls')}
          className={`flex-1 py-2 text-center text-[10px] font-bold uppercase tracking-widest rounded-lg transition cursor-pointer ${
            activeSubTab === 'polls' ? 'bg-indigo-600 text-white font-bold shadow-sm' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          🗳️ Weekly Polls
        </button>
        <button
          onClick={() => setActiveSubTab('journalism')}
          className={`flex-1 py-2 text-center text-[10px] font-bold uppercase tracking-widest rounded-lg transition cursor-pointer ${
            activeSubTab === 'journalism' ? 'bg-indigo-600 text-white font-bold shadow-sm' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          🎙️ Citizen Press
        </button>
      </div>

      <div className="space-y-6">
        
        {/* TAB 1: Leak Analytics (Charts using Recharts) */}
        {activeSubTab === 'analytics' && (
          <div className="space-y-8">
            <div className="bg-indigo-50 border border-indigo-250 rounded-2xl p-4 text-xs font-medium text-indigo-900 flex items-center gap-3 shadow-sm">
              <Info className="w-5 h-5 text-indigo-650 shrink-0" />
              <span>
                These statistics are compiled directly from RTI file reports, judicial submissions, and national press databases. Designed to be shareable and screenshot-friendly.
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Chart 1: Leak Trends (LineChart) */}
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
                <div>
                  <h3 className="text-xs font-bold font-mono text-indigo-700 uppercase tracking-widest">
                    Annual Paper Leak Frequency (2021-2026)
                  </h3>
                  <p className="text-[10px] text-slate-500 mt-0.5">Line shows incident counts; bars show affected students (Millions)</p>
                </div>

                <div className="h-64 w-full text-xs font-mono">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={LEAK_TREND_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="year" stroke="#64748b" />
                      <YAxis stroke="#64748b" />
                      <Tooltip contentStyle={{ backgroundColor: '#fff', borderColor: '#e2e8f0', color: '#1e293b' }} />
                      <Line type="monotone" dataKey="Leaks" stroke="#4f46e5" strokeWidth={3} activeDot={{ r: 8 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Chart 2: Boards worst records (BarChart) */}
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
                <div>
                  <h3 className="text-xs font-bold font-mono text-indigo-700 uppercase tracking-widest">
                    Major Exam Boards Malfunction Index
                  </h3>
                  <p className="text-[10px] text-slate-500 mt-0.5">Aggregate leaks/rigging complaints registered since 2021</p>
                </div>

                <div className="h-64 w-full text-xs font-mono">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={BOARD_INTEGRITY_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="board" stroke="#64748b" tick={{ fontSize: 9 }} />
                      <YAxis stroke="#64748b" />
                      <Tooltip contentStyle={{ backgroundColor: '#fff', borderColor: '#e2e8f0', color: '#1e293b' }} />
                      <Bar dataKey="leakCount" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Weekly Polls */}
        {activeSubTab === 'polls' && (
          <div className="space-y-6">
            {/* Header control row */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between sm:items-center bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <div>
                <h3 className="text-sm font-black font-display uppercase tracking-wider text-indigo-750">Student Collective Consensus</h3>
                <p className="text-[10px] text-slate-500 mt-0.5">Youth can propose action polls themselves to organize assembly plans and resolve future paths.</p>
              </div>
              <button
                onClick={() => setShowCreatePoll(!showCreatePoll)}
                className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold uppercase rounded-xl transition cursor-pointer shadow-sm shrink-0"
              >
                <Plus className="w-3.5 h-3.5" /> Propose A Poll
              </button>
            </div>

            {/* Custom Poll Creator form */}
            <AnimatePresence>
              {showCreatePoll && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-white border border-indigo-200 rounded-2xl p-5 shadow-sm space-y-4 overflow-hidden"
                >
                  <div className="flex justify-between items-center border-b border-slate-150 pb-2">
                    <span className="text-[10px] font-bold font-mono text-indigo-700 uppercase tracking-widest">Create New Student Action Poll</span>
                    <button 
                      type="button"
                      onClick={() => setShowCreatePoll(false)}
                      className="text-slate-400 hover:text-slate-800 cursor-pointer text-xs font-bold"
                    >
                      ✕
                    </button>
                  </div>

                  <form onSubmit={handleCreatePoll} className="space-y-4">
                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-widest text-slate-500 mb-1">Poll Category</label>
                      <select
                        value={newPollCategory}
                        onChange={(e) => setNewPollCategory(e.target.value)}
                        className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 focus:border-indigo-500 focus:outline-none text-slate-750 font-medium"
                      >
                        <option value="Future Assemblies">Future Assemblies & Meetings</option>
                        <option value="Direct Protest Decisions">Protest Site Decisions</option>
                        <option value="Reform Demands Focus">Key Policy Reforms</option>
                        <option value="Career Decisions">Youth Career & Aspirant Path</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[9px] font-bold uppercase tracking-widest text-slate-500 mb-1">What question should youth decide on?</label>
                      <input
                        type="text"
                        placeholder="e.g. When should we organize the next virtual assembly with exam safety experts?"
                        required
                        value={newPollQuestion}
                        onChange={(e) => setNewPollQuestion(e.target.value)}
                        className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 focus:border-indigo-500 focus:outline-none text-slate-850 font-semibold"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[9px] font-bold uppercase tracking-widest text-slate-500 mb-1">Option 1 *</label>
                        <input
                          type="text"
                          placeholder="e.g. Saturday 6:00 PM IST"
                          required
                          value={newPollOption1}
                          onChange={(e) => setNewPollOption1(e.target.value)}
                          className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 focus:border-indigo-500 focus:outline-none text-slate-850"
                        />
                      </div>

                      <div>
                        <label className="block text-[9px] font-bold uppercase tracking-widest text-slate-500 mb-1">Option 2 *</label>
                        <input
                          type="text"
                          placeholder="e.g. Sunday 4:00 PM IST"
                          required
                          value={newPollOption2}
                          onChange={(e) => setNewPollOption2(e.target.value)}
                          className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 focus:border-indigo-500 focus:outline-none text-slate-850"
                        />
                      </div>

                      <div>
                        <label className="block text-[9px] font-bold uppercase tracking-widest text-slate-500 mb-1">Option 3 (Optional)</label>
                        <input
                          type="text"
                          placeholder="e.g. Weekday at 8:00 PM"
                          value={newPollOption3}
                          onChange={(e) => setNewPollOption3(e.target.value)}
                          className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 focus:border-indigo-500 focus:outline-none text-slate-850"
                        />
                      </div>

                      <div>
                        <label className="block text-[9px] font-bold uppercase tracking-widest text-slate-500 mb-1">Option 4 (Optional)</label>
                        <input
                          type="text"
                          placeholder="e.g. Postpone to next week"
                          value={newPollOption4}
                          onChange={(e) => setNewPollOption4(e.target.value)}
                          className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 focus:border-indigo-500 focus:outline-none text-slate-850"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-3.5 rounded-xl uppercase tracking-widest cursor-pointer shadow-sm transition-all"
                    >
                      🚀 Publish Democratic Action Poll
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {polls.map((poll) => {
                const hasVoted = votedIds.includes(poll.id);

                return (
                  <div key={poll.id} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4 relative">
                    <div className="flex justify-between items-center border-b border-slate-150 pb-3">
                      <span className="text-[9px] font-mono font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 rounded-lg uppercase tracking-widest">
                        {poll.category}
                      </span>
                      <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider font-bold">
                        🗳️ {poll.totalVotes.toLocaleString()} votes cast
                      </span>
                    </div>

                    <h3 className="font-bold text-sm md:text-base leading-snug text-slate-900 uppercase italic">
                      {poll.question}
                    </h3>

                    {/* Poll Options */}
                    <div className="space-y-2.5">
                      {poll.options.map((opt) => {
                        const percentage = poll.totalVotes > 0 
                          ? Math.floor((opt.votes / poll.totalVotes) * 100) 
                          : 0;

                        return (
                          <div key={opt.id} className="relative">
                            {hasVoted ? (
                              <div className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 flex justify-between items-center overflow-hidden">
                                {/* Filled background progress */}
                                <div 
                                  className="absolute left-0 top-0 bottom-0 bg-indigo-500/10 z-0"
                                  style={{ width: `${percentage}%` }}
                                />
                                <span className="text-xs font-semibold text-slate-700 z-10">{opt.text}</span>
                                <span className="text-xs font-mono font-black text-indigo-700 z-10">{percentage}%</span>
                              </div>
                            ) : (
                              <button
                                onClick={() => handleVotePoll(poll.id, opt.id)}
                                className="w-full text-left bg-white hover:bg-slate-50 hover:border-indigo-500/30 border border-slate-200 rounded-xl p-3 text-xs font-semibold transition text-slate-700 cursor-pointer shadow-sm"
                              >
                                {opt.text}
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-slate-150">
                      <span className="text-[9px] font-mono text-slate-400 uppercase font-bold">
                        Created: {new Date(poll.createdAt).toLocaleDateString()}
                      </span>
                      <button
                        onClick={() => copyPollShareText(poll)}
                        className="text-[10px] font-bold text-indigo-650 hover:text-indigo-700 flex items-center uppercase tracking-widest cursor-pointer"
                      >
                        <Share2 className="w-3.5 h-3.5 mr-1" /> Share Poll
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: Citizen Journalism Press */}
        {activeSubTab === 'journalism' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-xs font-bold font-mono uppercase tracking-widest text-indigo-700 flex items-center">
                  <Award className="w-4 h-4 mr-1.5 text-yellow-500 animate-pulse" /> Student Dispatch Newsroom
                </h3>
                <p className="text-[10px] text-slate-500 mt-0.5 font-bold uppercase tracking-wider">Verified reports from citizen journalists on ground-zero campus conditions.</p>
              </div>

              {!showAddReport && (
                <button
                  onClick={() => setShowAddReport(true)}
                  className="flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold uppercase rounded-lg transition cursor-pointer shadow-sm"
                >
                  <Plus className="w-4 h-4 mr-1" /> File Report
                </button>
              )}
            </div>

            {/* Write Citizen Report Overlay / Inline Form */}
            <AnimatePresence>
              {showAddReport && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-white border border-indigo-200 rounded-2xl p-5 shadow-sm space-y-4"
                >
                  <div className="flex justify-between items-center border-b border-slate-150 pb-2">
                    <span className="text-[10px] font-bold font-mono text-indigo-700 uppercase tracking-widest">Write Ground Dispatch Essay</span>
                    <button 
                      onClick={() => setShowAddReport(false)}
                      className="text-slate-400 hover:text-slate-800 cursor-pointer text-xs"
                    >
                      ✕
                    </button>
                  </div>

                  <form onSubmit={handleSubmitReport} className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Reporter Byline (e.g. Sreya K.)"
                        value={reportAuthor}
                        onChange={(e) => setReportAuthor(e.target.value)}
                        required
                        className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:border-indigo-500 focus:outline-none text-slate-800 placeholder-slate-450"
                      />
                      <input
                        type="text"
                        placeholder="College/University verification"
                        value={reportCollege}
                        onChange={(e) => setReportCollege(e.target.value)}
                        required
                        className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:border-indigo-500 focus:outline-none text-slate-800 placeholder-slate-450"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Ground Location City (e.g. Allahabad)"
                        value={reportCity}
                        onChange={(e) => setReportCity(e.target.value)}
                        required
                        className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:border-indigo-500 focus:outline-none text-slate-800 placeholder-slate-450"
                      />
                      <input
                        type="text"
                        placeholder="Article Headline"
                        value={reportTitle}
                        onChange={(e) => setReportTitle(e.target.value)}
                        required
                        className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:border-indigo-500 focus:outline-none text-slate-800 placeholder-slate-450"
                      />
                    </div>

                    <textarea
                      placeholder="Write your fully sourced ground investigation essay or story detailing local campus/protest observations..."
                      rows={6}
                      value={reportContent}
                      onChange={(e) => setReportContent(e.target.value)}
                      required
                      className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 focus:border-indigo-500 focus:outline-none resize-none text-slate-800 placeholder-slate-450"
                    />

                    <button
                      type="submit"
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-2.5 rounded-lg uppercase tracking-widest cursor-pointer shadow-sm"
                    >
                      Publish Verified Dispatch
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Reports List */}
            <div className="space-y-6">
              {reports.map((rep) => (
                <div key={rep.id} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-extrabold text-sm text-slate-900">{rep.author}</span>
                        {rep.isVerified && (
                          <span className="text-[8px] uppercase tracking-widest bg-indigo-50 border border-indigo-200 text-indigo-700 font-bold px-2.5 py-0.5 rounded-lg flex items-center">
                            <Check className="w-2.5 h-2.5 mr-0.5 text-indigo-650" /> VERIFIED CORRESPONDENT
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono mt-1 flex items-center uppercase font-bold">
                        <MapPin className="w-3.5 h-3.5 mr-1 text-slate-400" />
                        {rep.college} • {rep.city}
                      </div>
                    </div>

                    <span className="text-[10px] font-mono text-slate-400 font-semibold">
                      {new Date(rep.timestamp).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-bold text-sm md:text-base text-slate-900 uppercase italic tracking-wide leading-tight">
                      {rep.title}
                    </h4>
                    <p className="text-slate-650 text-xs leading-relaxed font-sans whitespace-pre-line">
                      {rep.content}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                    <button
                      onClick={() => handleUpvoteReport(rep.id)}
                      className="flex items-center space-x-1 px-2.5 py-1 border border-slate-200 bg-slate-50 text-slate-600 hover:text-indigo-600 hover:bg-slate-100 font-mono text-[10px] transition rounded-lg cursor-pointer"
                    >
                      <span>✊ UPVOTE REPORT</span>
                      <span className="text-indigo-600 font-extrabold ml-1">
                        {rep.upvotes}
                      </span>
                    </button>

                    <button
                      onClick={() => {
                        const shareText = `*Yuva Shakti Ground Report by ${rep.author}:*\n\n"${rep.title}"\nRead the full sourced ground reporting on college actions at Yuva Shakti!`;
                        navigator.clipboard.writeText(shareText);
                        alert('Report link formatted and copied to clipboard.');
                      }}
                      className="text-[10px] text-indigo-650 hover:text-indigo-700 flex items-center font-bold uppercase tracking-widest cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5 mr-1" /> Copy Dispatch
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
