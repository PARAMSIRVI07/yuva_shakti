import React, { useState, useEffect, useRef } from 'react';
import { 
  Award, Heart, Share2, CheckCircle, Flame, MapPin, MessageSquare, 
  Send, Users, Check, TrendingUp, Sparkles, AlertCircle, Link,
  Search, X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Petition } from '../types';
import { getPetitions, savePetitions, getSignedPetitions, addSignedPetition } from '../lib/state';
import SocialShareModal from './SocialShareModal';
import { useLanguage } from '../lib/LanguageContext';

// Self-contained Canvas Confetti Class for Milestone Celebrations!
class ConfettiManager {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private particles: Array<{
    x: number; y: number; size: number; color: string;
    speedX: number; speedY: number; rotation: number; rotationSpeed: number;
  }> = [];
  private animationId: number | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Could not get 2D context');
    this.ctx = context;
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  burst(x: number, y: number) {
    const colors = ['#f59e0b', '#f97316', '#ef4444', '#10b981', '#3b82f6', '#ec4899'];
    for (let i = 0; i < 150; i++) {
      this.particles.push({
        x,
        y,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedX: Math.random() * 20 - 10,
        speedY: Math.random() * -15 - 5,
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 10 - 5
      });
    }
    if (!this.animationId) {
      this.tick();
    }
  }

  private tick = () => {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.speedX;
      p.y += p.speedY;
      p.speedY += 0.4; // gravity
      p.rotation += p.rotationSpeed;

      // Draw particle
      this.ctx.save();
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate((p.rotation * Math.PI) / 180);
      this.ctx.fillStyle = p.color;
      this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      this.ctx.restore();

      // Filter out-of-screen particles
      if (p.y > this.canvas.height) {
        this.particles.splice(i, 1);
      }
    }

    if (this.particles.length > 0) {
      this.animationId = requestAnimationFrame(this.tick);
    } else {
      this.animationId = null;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  };
}

interface PetitionTrackerProps {
  checkAuthAndRun?: (message: string, callback: () => void) => void;
}

export default function PetitionTrackerComponent({ checkAuthAndRun }: PetitionTrackerProps) {
  const { t } = useLanguage();
  const [petitions, setPetitions] = useState<Petition[]>([]);
  const [signedIds, setSignedIds] = useState<string[]>([]);
  const [selectedPetition, setSelectedPetition] = useState<Petition | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Signing form state
  const [signerName, setSignerName] = useState('');
  const [signerState, setSignerState] = useState('Delhi');
  const [signerComment, setSignerComment] = useState('');
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationMilestone, setCelebrationMilestone] = useState(0);

  // Share Modal State
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [sharePlatform, setSharePlatform] = useState<'facebook' | 'instagram'>('instagram');
  const [linkCopied, setLinkCopied] = useState(false);

  const handleOpenShare = (platform: 'facebook' | 'instagram') => {
    setSharePlatform(platform);
    setIsShareModalOpen(true);
  };

  const handleCopyShareableLink = () => {
    if (!selectedPetition) return;
    const shareableUrl = `${window.location.origin}?tab=petitions&petition=${selectedPetition.id}`;
    navigator.clipboard.writeText(shareableUrl).then(() => {
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2500);
    }).catch(err => {
      console.error('Failed to copy link:', err);
    });
  };

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const confettiManagerRef = useRef<ConfettiManager | null>(null);

  const statesOfIndia = [
    'Andhra Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Delhi', 'Gujarat', 'Haryana', 
    'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 
    'Odisha', 'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal'
  ];

  useEffect(() => {
    const loadedPetitions = getPetitions();
    setPetitions(loadedPetitions);
    setSignedIds(getSignedPetitions());

    // Auto-select petition from query param if available
    const params = new URLSearchParams(window.location.search);
    const petParam = params.get('petition');
    if (petParam) {
      const matched = loadedPetitions.find(p => p.id === petParam);
      if (matched) {
        setSelectedPetition(matched);
      }
    }

    // Auto-fill form if student is authenticated
    const loggedIn = localStorage.getItem('yuvaswar_is_logged_in') === 'true';
    if (loggedIn) {
      try {
        const userObj = JSON.parse(localStorage.getItem('yuvaswar_logged_in_user') || '{}');
        if (userObj.name) setSignerName(userObj.name);
        if (userObj.state) setSignerState(userObj.state);
      } catch (e) {
        // Safe fallback
      }
    }
  }, []);

  useEffect(() => {
    if (canvasRef.current) {
      const manager = new ConfettiManager(canvasRef.current);
      confettiManagerRef.current = manager;
      manager.resize();
      window.addEventListener('resize', () => manager.resize());
      return () => {
        window.removeEventListener('resize', () => manager.resize());
      };
    }
  }, [canvasRef.current]);

  const handleSelectPetition = (pet: Petition) => {
    setSelectedPetition(pet);
    // Reset form
    setSignerName('');
    setSignerComment('');
  };

  const handleSignPetition = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPetition) return;
    if (signedIds.includes(selectedPetition.id)) {
      alert('You have already signed this petition.');
      return;
    }

    const performSigning = () => {
      const newSignerName = signerName.trim() || 'Aspirant';
      const newSignerComment = signerComment.trim() || 'Demanding justice and system reform!';

      // Increment signature
      const nextSigs = selectedPetition.currentSignatures + 1;
      const nextByState = { ...selectedPetition.signaturesByState };
      nextByState[signerState] = (nextByState[signerState] || 0) + 1;

      const newComment = {
        id: `comm-${Date.now()}`,
        author: newSignerName,
        state: signerState,
        comment: newSignerComment,
        timestamp: Date.now()
      };

      const updatedPetitions = petitions.map(p => {
        if (p.id === selectedPetition.id) {
          return {
            ...p,
            currentSignatures: nextSigs,
            signaturesByState: nextByState,
            comments: [newComment, ...p.comments]
          };
        }
        return p;
      });

      setPetitions(updatedPetitions);
      savePetitions(updatedPetitions);
      addSignedPetition(selectedPetition.id);
      setSignedIds([...signedIds, selectedPetition.id]);

      // Update selected petition view
      setSelectedPetition({
        ...selectedPetition,
        currentSignatures: nextSigs,
        signaturesByState: nextByState,
        comments: [newComment, ...selectedPetition.comments]
      });

      // Confetti Burst Celebration!
      if (confettiManagerRef.current) {
        confettiManagerRef.current.burst(window.innerWidth / 2, window.innerHeight / 2);
      }

      // Determine if user pushed it across a major milestone! (e.g. multiples of 10 or large markers, simulated)
      setShowCelebration(true);
      setCelebrationMilestone(nextSigs);
      setTimeout(() => {
        setShowCelebration(false);
      }, 4000);

      // Reset Form
      setSignerName('');
      setSignerComment('');
    };

    if (checkAuthAndRun) {
      checkAuthAndRun('Sign this petition to voice your demand for reform.', performSigning);
    } else {
      performSigning();
    }
  };

  // Convert petition stats to a sorted array for the leaderboard
  const getLeaderboard = (pet: Petition) => {
    return Object.entries(pet.signaturesByState)
      .map(([state, sigs]) => ({ state, sigs }))
      .sort((a, b) => b.sigs - a.sigs);
  };

  const filteredPetitions = petitions.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = searchQuery.trim() === '' || 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 text-slate-800 min-h-screen relative">
      {/* Absolute overlay canvas for confetti */}
      <canvas 
        ref={canvasRef} 
        className="fixed inset-0 pointer-events-none z-50 w-full h-full"
      />

      {/* Celebration Banner */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-indigo-600 text-white border border-indigo-400/30 p-5 rounded-xl shadow-[0_10px_25px_rgba(99,102,241,0.2)] text-center max-w-sm w-full"
          >
            <Sparkles className="w-8 h-8 text-white animate-bounce mx-auto mb-1" />
            <h3 className="font-bold uppercase tracking-widest text-xs">Milestone Celebrated!</h3>
            <p className="text-slate-100 text-xs font-semibold mt-1">
              Your signature registered! Petition pushed to <span className="underline font-bold">{celebrationMilestone}</span> voices!
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="text-center mb-10">
        <span className="text-[10px] bg-indigo-50/80 text-indigo-700 border border-indigo-200 px-4 py-1.5 rounded-xl font-mono font-bold tracking-widest uppercase">
          ⚡ Citizen Signatures
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight uppercase italic mt-4 text-slate-900">
          PETITION ENGINE
        </h1>
        <p className="text-xs text-slate-500 mt-2 max-w-md mx-auto leading-relaxed">
          Direct democracy in action. Sign student-led petitions demanding independent audits, system safety reforms, and student rights safety structures.
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-2.5 items-center">
          <span className="text-[10px] bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 text-white font-mono font-black tracking-widest uppercase px-3.5 py-1.5 rounded-full shadow-[0_3px_10px_rgba(249,115,22,0.2)] flex items-center gap-1.5 animate-pulse">
            📢 Active Awareness Campaign: #yuvashakti
          </span>
          <span className="text-[10px] text-slate-500 font-mono">
            Elevate student voices. Share petitions with <span className="font-extrabold text-indigo-600 underline decoration-indigo-400">#yuvashakti</span> across social channels!
          </span>
        </div>
      </div>

      {/* Petition Hub Visual Figures */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-10 items-stretch">
        <div className="md:col-span-8 rounded-3xl overflow-hidden border border-slate-200 relative min-h-[180px] flex flex-col justify-end p-6 shadow-sm">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800" 
              alt="Youth Unity and Education Reform" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover filter saturate-100 contrast-105 brightness-[0.45]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent" />
          </div>
          <div className="relative z-10 space-y-1">
            <span className="text-[8px] bg-indigo-600 text-white px-2 py-0.5 rounded font-mono uppercase tracking-widest font-black inline-block">
              ✊ NATIONAL UNITY FORUM
            </span>
            <h3 className="text-lg font-black text-white uppercase italic">
              "When we write our demands together, they cannot ignore us."
            </h3>
            <p className="text-[10px] text-slate-300">
              Thousands of signed student mandates submitted directly to education boards, pushing for secure decentralized exam platforms and independent student commissions.
            </p>
          </div>
        </div>

        <div className="md:col-span-4 bg-slate-50 border border-slate-200 rounded-3xl p-5 flex items-center gap-4 relative overflow-hidden">
          {/* Cartoon Character: Kriti the Scribe */}
          <div className="shrink-0 w-16 h-16 bg-indigo-500/10 border border-indigo-200 rounded-2xl flex items-center justify-center p-1 relative">
            <svg className="w-14 h-14" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Head */}
              <circle cx="50" cy="40" r="21" fill="#fedcba" />
              {/* Cute hair with high ponytail */}
              <path d="M50 12C35 12 29 25 29 40C29 40 33 30 50 30C67 30 71 40 71 40C71 25 65 12 50 12Z" fill="#78350f" />
              <circle cx="70" cy="30" r="9" fill="#78350f" />
              {/* Face Details */}
              <circle cx="43" cy="39" r="2.5" fill="#1e293b" />
              <circle cx="57" cy="39" r="2.5" fill="#1e293b" />
              <path d="M46 47C46 47 48 50 50 50C52 50 54 47 54 47" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
              {/* Glasses */}
              <circle cx="43" cy="39" r="5" stroke="#10b981" strokeWidth="1.5" />
              <circle cx="57" cy="39" r="5" stroke="#10b981" strokeWidth="1.5" />
              {/* Clothes */}
              <path d="M29 78C29 65 37 58 50 58C63 58 71 65 71 78V90H29V78Z" fill="#db2777" />
              {/* Signed scroll/pen representation */}
              <rect x="62" y="60" width="12" height="18" rx="2" fill="white" stroke="#1e293b" strokeWidth="1.5" />
              <line x1="65" y1="65" x2="71" y2="65" stroke="#db2777" strokeWidth="1" />
              <line x1="65" y1="70" x2="71" y2="70" stroke="#db2777" strokeWidth="1" />
            </svg>
          </div>

          <div className="space-y-1.5">
            <span className="text-[8px] font-mono font-bold text-pink-650 uppercase tracking-widest block">📝 KRITI • CITIZEN SCRIBE</span>
            <p className="text-[10px] text-slate-600 leading-relaxed font-medium">
              "Hey there! Sign any petition on the left to add your voice. Every single signature creates a permanent civic receipt!"
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Hand: Petition Selection list (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <h2 className="text-xs font-bold font-mono uppercase tracking-widest text-indigo-650 flex items-center mb-3">
              <Flame className="w-4 h-4 mr-1.5 animate-pulse text-indigo-600" /> Active Demands
            </h2>

            {/* Search Input Bar */}
            <div className="relative mb-3.5">
              <Search className="w-4 h-4 text-slate-405 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search petitions by keyword or title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-9 py-2.5 bg-white border border-slate-200 rounded-2xl text-xs font-medium placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition shadow-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            
            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-1.5 pt-1 pb-3 border-b border-slate-100">
              {['All', 'Exam Integrity', 'Campus Housing', 'Fee Disputes', 'Policy Reform'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer border ${
                    selectedCategory === cat
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredPetitions.length === 0 ? (
              <div className="text-center py-10 bg-slate-50 border border-slate-200 rounded-2xl p-6">
                <AlertCircle className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                  {searchQuery ? 'No petitions match your search query' : 'No petitions in this category.'}
                </p>
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="mt-2 text-[10px] font-mono text-indigo-600 underline font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Clear Search
                  </button>
                )}
              </div>
            ) : (
              filteredPetitions.map(pet => {
                const isSigned = signedIds.includes(pet.id);
                const progressPercent = Math.min(100, Math.floor((pet.currentSignatures / pet.targetSignatures) * 100));
                const isSelected = selectedPetition?.id === pet.id;

                return (
                  <div
                    key={pet.id}
                    onClick={() => handleSelectPetition(pet)}
                    className={`border p-5 cursor-pointer transition-all rounded-2xl ${
                      isSelected 
                        ? 'bg-indigo-50/30 border-indigo-500 shadow-sm' 
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[9px] font-mono text-slate-500 bg-slate-50 px-2 py-0.5 rounded-lg border border-slate-200 font-bold uppercase tracking-wider">
                        {pet.category}
                      </span>
                      {isSigned && (
                        <span className="text-[9px] text-indigo-700 font-bold uppercase tracking-widest flex items-center bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-lg">
                          <Check className="w-3 h-3 mr-0.5" /> Signed
                        </span>
                      )}
                    </div>

                    <h3 className="font-bold text-sm text-slate-950 hover:text-indigo-600 transition leading-snug mb-3 uppercase italic">
                      {pet.title}
                    </h3>

                    {/* ProgressBar */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-[10px] font-mono">
                        <span className="text-indigo-700 font-bold uppercase tracking-wider">
                          {pet.currentSignatures.toLocaleString()} Signed
                        </span>
                        <span className="text-slate-600 font-bold uppercase">
                          Target: {pet.targetSignatures.toLocaleString()}
                        </span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-lg h-1.5 overflow-hidden">
                        <div 
                          className="bg-indigo-600 h-1.5 rounded-lg"
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Hand: Detailed Petition View & Form & Leaderboard (7 cols) */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {!selectedPetition ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-450 h-full flex flex-col justify-center items-center shadow-sm"
              >
                <Award className="w-12 h-12 text-slate-300 mb-4" />
                <p className="text-xs font-bold uppercase tracking-wider max-w-xs text-slate-500">Select an active petition from the list to sign, view comment statements, and inspect active state leaderboards.</p>
              </motion.div>
            ) : (
              <motion.div
                key={selectedPetition.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6"
              >
                {/* Meta details */}
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 border-b border-slate-100 pb-4">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 text-[10px] text-indigo-600 font-mono tracking-widest uppercase mb-1">
                      <span>Organized by: {selectedPetition.creator}</span>
                      <span>•</span>
                      <span>Created {new Date(selectedPetition.createdAt).toLocaleDateString()}</span>
                    </div>
                    <h2 className="text-xl md:text-2xl font-bold text-slate-900 uppercase italic tracking-tighter leading-tight">
                      {selectedPetition.title}
                    </h2>
                  </div>
                  
                  {/* Share buttons */}
                  <div className="flex items-center gap-2 shrink-0 self-start md:self-center">
                    <button
                      onClick={handleCopyShareableLink}
                      className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] uppercase tracking-widest rounded-xl transition flex items-center gap-1.5 cursor-pointer shadow-sm"
                      title="Copy Direct Shareable Link"
                    >
                      {linkCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Link className="w-3.5 h-3.5" />
                          <span>Copy Link</span>
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => handleOpenShare('instagram')}
                      className="px-3.5 py-2 bg-pink-500 hover:bg-pink-600 text-white font-bold text-[10px] uppercase tracking-widest rounded-xl transition flex items-center gap-1.5 cursor-pointer shadow-sm"
                      title="Generate Instagram Story Card"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Insta Story</span>
                    </button>
                    <button
                      onClick={() => handleOpenShare('facebook')}
                      className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[10px] uppercase tracking-widest rounded-xl transition flex items-center gap-1.5 cursor-pointer shadow-sm"
                      title="Generate Facebook Story Card"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>FB Story</span>
                    </button>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed font-sans border-b border-slate-100 pb-4">
                  {selectedPetition.description}
                </p>

                {/* Demands Checklist */}
                <div>
                  <h3 className="text-xs font-bold font-mono text-indigo-650 uppercase tracking-widest mb-3">
                    Core Action Demands
                  </h3>
                  <div className="space-y-2">
                    {selectedPetition.demands.map((demand, i) => (
                      <div key={i} className="flex items-start bg-slate-50/50 border border-slate-150 p-3 rounded-xl">
                        <CheckCircle className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5 mr-2.5" />
                        <span className="text-xs text-slate-700 font-medium leading-relaxed font-sans">
                          {demand}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Grid: Signing Form (Left) & State Leaderboard (Right) */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-4 border-t border-slate-100">
                  
                  {/* Signing Form */}
                  <div className="md:col-span-7 bg-slate-50/50 border border-slate-200 rounded-2xl p-4">
                    <h4 className="text-xs font-bold font-mono text-slate-800 uppercase tracking-wider mb-3 flex items-center">
                      <Sparkles className="w-3.5 h-3.5 mr-1.5 text-indigo-600" /> Sign this demand
                    </h4>

                    {signedIds.includes(selectedPetition.id) ? (
                      <div className="bg-indigo-50 border border-indigo-150 text-indigo-700 text-xs font-semibold p-4 rounded-xl text-center leading-relaxed">
                        ✊ Your signature is active! Thank you for standing in solidarity. Spread the word to double the pressure.
                      </div>
                    ) : (
                      <form onSubmit={handleSignPetition} className="space-y-3">
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            placeholder="Your Name"
                            value={signerName}
                            onChange={(e) => setSignerName(e.target.value)}
                            required
                            className="w-full text-xs bg-white border border-slate-200 rounded-xl p-2.5 focus:border-indigo-600 focus:outline-none text-slate-800"
                          />
                          <select
                            value={signerState}
                            onChange={(e) => setSignerState(e.target.value)}
                            className="w-full text-xs bg-white border border-slate-200 rounded-xl p-2.5 focus:border-indigo-600 focus:outline-none text-slate-800"
                          >
                            {statesOfIndia.map(s => <option key={s} className="bg-white text-slate-800" value={s}>{s}</option>)}
                          </select>
                        </div>
                        <textarea
                          placeholder="Why are you signing? (e.g. 'Spent 3 years preparing in Kota...')"
                          rows={2}
                          value={signerComment}
                          onChange={(e) => setSignerComment(e.target.value)}
                          className="w-full text-xs bg-white border border-slate-200 rounded-xl p-2.5 focus:border-indigo-600 focus:outline-none resize-none text-slate-800"
                        />
                        <button
                          type="submit"
                          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-2.5 rounded-xl uppercase tracking-widest transition-all cursor-pointer shadow-sm"
                        >
                          Sign Demands File
                        </button>
                      </form>
                    )}
                  </div>

                  {/* Leaderboard */}
                  <div className="md:col-span-5 bg-slate-50/30 border border-slate-200 rounded-2xl p-4">
                    <h4 className="text-xs font-bold font-mono text-slate-500 uppercase tracking-wider mb-2.5 flex items-center">
                      <TrendingUp className="w-3.5 h-3.5 mr-1.5 text-indigo-600" /> State Leaderboard
                    </h4>
                    <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                      {getLeaderboard(selectedPetition).slice(0, 6).map((item, idx) => (
                        <div key={item.state} className="flex items-center justify-between text-xs font-mono py-1 border-b border-slate-100 last:border-0">
                          <span className="text-slate-500 flex items-center">
                            <span className="font-bold text-[10px] text-indigo-600 mr-1.5">
                              #{idx + 1}
                            </span>
                            {item.state}
                          </span>
                          <span className="text-slate-900 font-bold text-[11px]">
                            {item.sigs.toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Comment Section / Activity Wall */}
                <div className="pt-4 border-t border-slate-100">
                  <h3 className="text-xs font-bold font-mono text-slate-500 uppercase tracking-widest mb-3 flex items-center">
                    <MessageSquare className="w-3.5 h-3.5 mr-1.5 text-slate-400" /> Recent Signee Statements
                  </h3>
                  <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
                    {selectedPetition.comments.length === 0 ? (
                      <p className="text-xs text-slate-450 italic">No statement comments added yet.</p>
                    ) : (
                      selectedPetition.comments.map(c => (
                        <div key={c.id} className="bg-slate-50/55 p-2.5 rounded-xl border border-slate-200 text-xs">
                          <div className="flex justify-between items-center mb-1 font-mono text-[10px] text-slate-500">
                            <span className="font-bold text-slate-700">{c.author} ({c.state})</span>
                            <span>{new Date(c.timestamp).toLocaleDateString()}</span>
                          </div>
                          <p className="text-slate-600 italic font-sans leading-relaxed">
                            "{c.comment}"
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {selectedPetition && (
        <SocialShareModal
          isOpen={isShareModalOpen}
          onClose={() => setIsShareModalOpen(false)}
          campaignTitle={selectedPetition.title}
          totalStands={selectedPetition.currentSignatures}
          platform={sharePlatform}
          isPetition={true}
          petitionCreator={selectedPetition.creator}
          petitionCategory={selectedPetition.category}
        />
      )}
    </div>
  );
}
