import React, { useState, useEffect, useRef } from 'react';
import { 
  Smile, Palette, Image as ImageIcon, PenTool, Sparkles, Trash2, Undo2, 
  Plus, Check, ChevronRight, MessageSquare, AlertCircle, RefreshCw, Star, Flame
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProtestMeme {
  id: string;
  type: 'slogan' | 'meme' | 'sketch';
  author: string;
  badge: string;
  title: string;
  content: {
    slogan?: string;
    bgStyle?: string;
    fontFamily?: string;
    topText?: string;
    bottomText?: string;
    templateId?: string;
    sketchDataUrl?: string;
  };
  reactions: {
    solidarity: number;
    funny: number;
    relatable: number;
  };
  timestamp: number;
}

export default function MemeProtestMaker() {
  const [activeSubTab, setActiveSubTab] = useState<'slogan' | 'meme' | 'sketch'>('slogan');
  const [publishedMemes, setPublishedMemes] = useState<ProtestMeme[]>([]);
  const [authorName, setAuthorName] = useState('');
  const [activeBadge, setActiveBadge] = useState('⚠️ PAPER LEAKS REBEL');
  const [showConfetti, setShowConfetti] = useState(false);

  // --- 1. SLOGAN DESIGNER STATE ---
  const [sloganText, setSloganText] = useState('degrees on paper, leaks in reality!');
  const [sloganBg, setSloganBg] = useState('linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)');
  const [sloganFont, setSloganFont] = useState('font-display');

  const slogansPresets = [
    'My youth is not your exam playground!',
    'No more paper leaks, we demand transparency!',
    'Paid lakhs in coaching, got leakage in return!',
    'Challenging the PG rental cartel today!',
    'Wake up recruitment boards, youth is waiting!',
    'Rethink the system, respect the candidate!'
  ];

  const badgeOptions = [
    '⚠️ PAPER LEAKS REBEL',
    '🚫 ANTI-CORRUPTION FORCE',
    '🎓 STUDENT STRIKE VIBES',
    '✊ YOUTH INTEGRITY ALLIANCE',
    '🏠 PG EXPLOITATION RESISTER',
    '💼 UNEMPLOYED ASPIRANT'
  ];

  const sloganBgs = [
    { name: 'Pink Dusk', value: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)' },
    { name: 'Lime Electric', value: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)' },
    { name: 'Crimson Fury', value: 'linear-gradient(135deg, #ef4444 0%, #f59e0b 100%)' },
    { name: 'Royal Velvet', value: 'linear-gradient(135deg, #6366f1 0%, #db2777 100%)' },
    { name: 'Midnight Neon', value: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4338ca 100%)' },
  ];

  // --- 2. MEME GENERATOR STATE ---
  const [selectedTemplate, setSelectedTemplate] = useState('infinite-wait');
  const [memeTopText, setMemeTopText] = useState('government plans job recruitment calendar');
  const [memeBottomText, setMemeBottomText] = useState('me waiting in 2026 for 2024 results');
  const [memeBgType, setMemeBgType] = useState<'vector' | 'upload'>('vector');
  const [uploadedMemeImage, setUploadedMemeImage] = useState<string | null>(null);
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const memeTemplates = [
    {
      id: 'infinite-wait',
      title: 'The Infinite Wait',
      description: 'A student waiting so long they turned into a skeleton.',
      renderSvg: () => (
        <svg viewBox="0 0 200 160" className="w-full h-full text-slate-400" fill="none" stroke="currentColor" strokeWidth="1.5">
          {/* Desk */}
          <line x1="20" y1="130" x2="180" y2="130" stroke="white" strokeWidth="3" />
          <line x1="40" y1="130" x2="30" y2="155" stroke="white" strokeWidth="2" />
          <line x1="160" y1="130" x2="170" y2="155" stroke="white" strokeWidth="2" />
          {/* Skeleton skull */}
          <circle cx="100" cy="55" r="22" fill="#1e293b" stroke="white" strokeWidth="2" />
          {/* Eyes */}
          <circle cx="92" cy="52" r="5" fill="red" />
          <circle cx="108" cy="52" r="5" fill="red" />
          {/* Nose */}
          <polygon points="100,58 97,64 103,64" fill="white" />
          {/* Teeth lines */}
          <line x1="93" y1="70" x2="107" y2="70" stroke="white" strokeWidth="2" />
          <line x1="96" y1="67" x2="96" y2="73" stroke="white" />
          <line x1="100" y1="67" x2="100" y2="73" stroke="white" />
          <line x1="104" y1="67" x2="104" y2="73" stroke="white" />
          {/* Rib cage */}
          <line x1="100" y1="77" x2="100" y2="120" stroke="white" strokeWidth="3" />
          <path d="M 85,87 C 85,87 100,80 115,87" stroke="white" strokeWidth="2" />
          <path d="M 82,97 C 82,97 100,90 118,97" stroke="white" strokeWidth="2" />
          <path d="M 80,107 C 80,107 100,100 120,107" stroke="white" strokeWidth="2" />
          {/* Cobweb */}
          <path d="M 20,20 L 45,20 M 20,20 L 20,45 M 20,20 L 38,38" stroke="gray" strokeWidth="1" />
          <path d="M 20,30 Q 30,30 30,20" stroke="gray" fill="none" />
          <path d="M 20,40 Q 40,40 40,20" stroke="gray" fill="none" />
          {/* Book Stack */}
          <rect x="130" y="95" width="35" height="10" fill="#ec4899" rx="1" />
          <rect x="127" y="105" width="40" height="10" fill="#3b82f6" rx="1" />
          <rect x="125" y="115" width="44" height="15" fill="#10b981" rx="1" />
          <text x="135" y="125" fill="black" fontSize="7" fontWeight="bold">MOCKS</text>
        </svg>
      )
    },
    {
      id: 'pg-cat',
      title: 'The PG Landlord Cat',
      description: 'A greedy landlord fat cat counting rent while students squish.',
      renderSvg: () => (
        <svg viewBox="0 0 200 160" className="w-full h-full text-slate-400" fill="none" stroke="currentColor" strokeWidth="1.5">
          {/* Fat Cat Body */}
          <ellipse cx="100" cy="90" rx="45" ry="35" fill="#1e293b" stroke="white" strokeWidth="2" />
          {/* Head */}
          <circle cx="100" cy="50" r="22" fill="#1e293b" stroke="white" strokeWidth="2" />
          {/* Cat Ears */}
          <polygon points="82,38 72,15 90,30" fill="#ef4444" stroke="white" strokeWidth="1.5" />
          <polygon points="118,38 128,15 110,30" fill="#ef4444" stroke="white" strokeWidth="1.5" />
          {/* Mustache / Whiskers */}
          <line x1="75" y1="52" x2="50" y2="48" stroke="white" />
          <line x1="75" y1="56" x2="48" y2="56" stroke="white" />
          <line x1="125" y1="52" x2="150" y2="48" stroke="white" />
          <line x1="125" y1="56" x2="152" y2="56" stroke="white" />
          {/* Greedy Eyes */}
          <text x="88" y="52" fill="yellow" fontSize="11" fontWeight="bold">$$</text>
          <text x="102" y="52" fill="yellow" fontSize="11" fontWeight="bold">$$</text>
          {/* Money Bags */}
          <circle cx="50" cy="115" r="14" fill="#10b981" stroke="white" />
          <text x="45" y="119" fill="black" fontSize="12" fontWeight="black">₹</text>
          <circle cx="150" cy="115" r="14" fill="#10b981" stroke="white" />
          <text x="145" y="119" fill="black" fontSize="12" fontWeight="black">₹</text>
          {/* Tiny student room being squished */}
          <rect x="85" y="125" width="30" height="25" fill="none" stroke="white" strokeWidth="1" />
          <text x="88" y="140" fill="white" fontSize="6">10x10 PG</text>
        </svg>
      )
    },
    {
      id: 'leak-shield',
      title: 'The Sieve Shield',
      description: 'An administrator trying to stop leaking water with a sieve.',
      renderSvg: () => (
        <svg viewBox="0 0 200 160" className="w-full h-full text-slate-400" fill="none" stroke="currentColor" strokeWidth="1.5">
          {/* Sieve (Filter) */}
          <ellipse cx="100" cy="90" rx="55" ry="15" fill="none" stroke="white" strokeWidth="2.5" strokeDasharray="3,3" />
          <ellipse cx="100" cy="90" rx="50" ry="12" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
          {/* Water Leaking out of Sieve */}
          <path d="M 60,95 L 60,150" stroke="#06b6d4" strokeWidth="2.5" strokeDasharray="5,5" className="animate-pulse" />
          <path d="M 80,95 L 80,150" stroke="#06b6d4" strokeWidth="2.5" strokeDasharray="5,5" />
          <path d="M 100,95 L 100,150" stroke="#06b6d4" strokeWidth="2.5" strokeDasharray="5,5" className="animate-pulse" />
          <path d="M 120,95 L 120,150" stroke="#06b6d4" strokeWidth="2.5" strokeDasharray="5,5" />
          <path d="M 140,95 L 140,150" stroke="#06b6d4" strokeWidth="2.5" strokeDasharray="5,5" className="animate-pulse" />
          {/* Hand holding sieve */}
          <rect x="100" y="40" width="12" height="40" fill="#3b82f6" rx="2" />
          <circle cx="106" cy="30" r="10" fill="#1e293b" stroke="white" />
          <text x="102" y="33" fill="white" fontSize="8">ADM</text>
          {/* Labels */}
          <text x="10" y="85" fill="#f43f5e" fontSize="8" fontWeight="bold">PAPER SECURITY</text>
          <text x="110" y="145" fill="#06b6d4" fontSize="8" fontWeight="bold">LEAKS</text>
        </svg>
      )
    },
  ];

  // --- 3. SKETCH BOARD STATE ---
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [brushColor, setBrushColor] = useState('#ec4899');
  const [brushSize, setBrushSize] = useState(4);
  const [drawingHistory, setDrawingHistory] = useState<string[]>([]);

  const colors = [
    { name: 'Pink', hex: '#ec4899' },
    { name: 'Purple', hex: '#8b5cf6' },
    { name: 'Green', hex: '#10b981' },
    { name: 'Amber', hex: '#f59e0b' },
    { name: 'Crimson', hex: '#ef4444' },
    { name: 'Slate', hex: '#000000' }
  ];

  // Initialize Canvas
  useEffect(() => {
    if (activeSubTab === 'sketch' && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = brushColor;
        ctx.lineWidth = brushSize;
        
        // Fill white background once
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    }
  }, [activeSubTab]);

  // Adjust stroke settings when color or size changes
  useEffect(() => {
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      if (ctx) {
        ctx.strokeStyle = brushColor;
        ctx.lineWidth = brushSize;
      }
    }
  }, [brushColor, brushSize]);

  // Drawing Event Handlers
  const getCoordinates = (e: React.MouseEvent | React.TouchEvent) => {
    if (!canvasRef.current) return null;
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    
    // Scale client coords to match canvas intrinsic sizes
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height
    };
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const coords = getCoordinates(e);
    if (!coords || !canvasRef.current) return;

    const ctx = canvasRef.current.getContext('2d');
    if (ctx) {
      ctx.beginPath();
      ctx.moveTo(coords.x, coords.y);
      setIsDrawing(true);
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !canvasRef.current) return;
    e.preventDefault();
    const coords = getCoordinates(e);
    if (!coords) return;

    const ctx = canvasRef.current.getContext('2d');
    if (ctx) {
      ctx.lineTo(coords.x, coords.y);
      ctx.stroke();
    }
  };

  const stopDrawing = () => {
    if (isDrawing && canvasRef.current) {
      setIsDrawing(false);
      // Save canvas state to history for undo
      const dataUrl = canvasRef.current.toDataURL();
      setDrawingHistory(prev => [...prev, dataUrl]);
    }
  };

  const clearCanvas = () => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        setDrawingHistory([]);
      }
    }
  };

  const undoCanvas = () => {
    if (!canvasRef.current || drawingHistory.length === 0) return;
    const historyCopy = [...drawingHistory];
    historyCopy.pop(); // Remove current state
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      if (historyCopy.length > 0) {
        const lastState = historyCopy[historyCopy.length - 1];
        const img = new Image();
        img.src = lastState;
        img.onload = () => {
          ctx.drawImage(img, 0, 0);
        };
      }
      setDrawingHistory(historyCopy);
    }
  };

  // --- LOADING AND PUBLISHING ---
  useEffect(() => {
    const localMemes = localStorage.getItem('yuvaswar_community_memes_list');
    if (localMemes) {
      setPublishedMemes(JSON.parse(localMemes));
    } else {
      const initialMemes: ProtestMeme[] = [
        {
          id: 'pm-1',
          type: 'slogan',
          author: 'Arjun Meena',
          badge: '⚠️ PAPER LEAKS REBEL',
          title: 'Degrees on paper, leaks in reality!',
          content: {
            slogan: 'degrees on paper, leaks in reality!',
            bgStyle: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)',
            fontFamily: 'font-display'
          },
          reactions: { solidarity: 184, funny: 42, relatable: 95 },
          timestamp: Date.now() - 4 * 3600 * 1000
        },
        {
          id: 'pm-2',
          type: 'meme',
          author: 'Anonymous Aspirant',
          badge: '💼 UNEMPLOYED ASPIRANT',
          title: 'The Waiting Room Saga',
          content: {
            templateId: 'infinite-wait',
            topText: 'government plans job recruitment calendar',
            bottomText: 'me waiting in 2026 for 2024 results'
          },
          reactions: { solidarity: 145, funny: 122, relatable: 210 },
          timestamp: Date.now() - 10 * 3600 * 1000
        },
        {
          id: 'pm-3',
          type: 'slogan',
          author: 'Ridhima Shah',
          badge: '🏠 PG EXPLOITATION RESISTER',
          title: 'Challenging the PG rental cartel today!',
          content: {
            slogan: 'Challenging the PG rental cartel today!',
            bgStyle: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
            fontFamily: 'font-mono'
          },
          reactions: { solidarity: 98, funny: 12, relatable: 84 },
          timestamp: Date.now() - 15 * 3600 * 1000
        }
      ];
      setPublishedMemes(initialMemes);
      localStorage.setItem('yuvaswar_community_memes_list', JSON.stringify(initialMemes));
    }
  }, []);

  const handleFileChange = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          setUploadedMemeImage(e.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(true);
  };

  const handleDragLeave = () => {
    setIsDraggingOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handlePublish = () => {
    const creator = authorName.trim() || 'Anonymous Youth';
    let contentObj: any = {};

    if (activeSubTab === 'slogan') {
      contentObj = {
        slogan: sloganText,
        bgStyle: sloganBg,
        fontFamily: sloganFont
      };
    } else if (activeSubTab === 'meme') {
      contentObj = {
        templateId: memeBgType === 'upload' ? undefined : selectedTemplate,
        customImgDataUrl: memeBgType === 'upload' ? uploadedMemeImage : undefined,
        topText: memeTopText,
        bottomText: memeBottomText
      };
    } else if (activeSubTab === 'sketch') {
      if (!canvasRef.current) return;
      contentObj = {
        sketchDataUrl: canvasRef.current.toDataURL()
      };
    }

    const newMeme: ProtestMeme = {
      id: `pm-${Date.now()}`,
      type: activeSubTab,
      author: creator,
      badge: activeBadge,
      title: activeSubTab === 'slogan' ? sloganText : activeSubTab === 'meme' ? memeTopText : 'Doodle Protest Sketch',
      content: contentObj,
      reactions: { solidarity: 1, funny: 0, relatable: 1 },
      timestamp: Date.now()
    };

    const updated = [newMeme, ...publishedMemes];
    setPublishedMemes(updated);
    localStorage.setItem('yuvaswar_community_memes_list', JSON.stringify(updated));

    // Clear form inputs
    setAuthorName('');
    if (activeSubTab === 'sketch') {
      clearCanvas();
    }

    // Dynamic celebratory visual feedback
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  const handleReaction = (memeId: string, type: 'solidarity' | 'funny' | 'relatable') => {
    const updated = publishedMemes.map(m => {
      if (m.id === memeId) {
        return {
          ...m,
          reactions: {
            ...m.reactions,
            [type]: m.reactions[type] + 1
          }
        };
      }
      return m;
    });
    setPublishedMemes(updated);
    localStorage.setItem('yuvaswar_community_memes_list', JSON.stringify(updated));
  };

  return (
    <div className="bg-white border border-slate-150 rounded-[2.5rem] p-6 md:p-8 space-y-8 shadow-sm relative overflow-hidden select-none">
      
      {/* Visual background polygon hints */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-pink-100/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-100/20 rounded-full blur-3xl pointer-events-none" />

      {/* Header section with fun animated tag */}
      <div className="text-center space-y-3">
        <span className="inline-flex items-center gap-1.5 text-[10px] bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white px-4 py-1.5 rounded-full font-mono font-bold tracking-widest uppercase animate-pulse">
          <Sparkles className="w-3.5 h-3.5" /> Creative Rebellion Zone
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase text-black font-display">
          meme, sketch & slogan lab
        </h2>
        <p className="text-xs text-slate-500 max-w-xl mx-auto leading-relaxed">
          The government is serious, but humor is our shield! Design digital slogan cards, customize hilarious exam meme backdrops, or sketch wild doodles to express peaceful protest.
        </p>
      </div>

      {/* Protest Creator Sub-Tabs */}
      <div className="flex justify-center border-b border-slate-100 pb-3">
        <div className="bg-slate-100/80 p-1.5 rounded-2xl flex gap-2 w-full max-w-lg">
          <button
            onClick={() => setActiveSubTab('slogan')}
            className={`flex-1 py-3 text-xs font-bold font-outfit uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeSubTab === 'slogan'
                ? 'bg-white text-black shadow-sm'
                : 'text-slate-500 hover:text-black'
            }`}
          >
            <Palette className="w-4 h-4" /> Slogan Maker
          </button>
          <button
            onClick={() => setActiveSubTab('meme')}
            className={`flex-1 py-3 text-xs font-bold font-outfit uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeSubTab === 'meme'
                ? 'bg-white text-black shadow-sm'
                : 'text-slate-500 hover:text-black'
            }`}
          >
            <Smile className="w-4 h-4" /> Meme Lab
          </button>
          <button
            onClick={() => setActiveSubTab('sketch')}
            className={`flex-1 py-3 text-xs font-bold font-outfit uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeSubTab === 'sketch'
                ? 'bg-white text-black shadow-sm'
                : 'text-slate-500 hover:text-black'
            }`}
          >
            <PenTool className="w-4 h-4" /> Sketch Board
          </button>
        </div>
      </div>

      {/* Main Creator Canvas Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Controls & Creator Inputs (5 cols) */}
        <div className="lg:col-span-5 space-y-6 bg-slate-50/50 p-5 rounded-3xl border border-slate-100">
          
          {/* Section subtitle */}
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ec4899]" />
            <h3 className="text-xs font-black uppercase tracking-wider text-black">protest panel parameters</h3>
          </div>

          {/* Tab 1: Slogan Maker Inputs */}
          {activeSubTab === 'slogan' && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500 block">Slogan Text Chant</label>
                <textarea
                  value={sloganText}
                  onChange={(e) => setSloganText(e.target.value)}
                  rows={3}
                  maxLength={120}
                  placeholder="Enter your loud, peaceful slogan here..."
                  className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs focus:ring-1 focus:ring-black focus:outline-none text-slate-800"
                />
              </div>

              {/* Presets */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500 block">Quick Presets</label>
                <div className="flex flex-wrap gap-1.5">
                  {slogansPresets.map((preset, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSloganText(preset)}
                      className="text-[10px] bg-white hover:bg-black hover:text-white transition border border-slate-200 px-2.5 py-1.5 rounded-lg text-slate-600 font-sans font-medium text-left"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              {/* Background gradient choices */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500 block">Poster Backdrop Color</label>
                <div className="flex gap-2">
                  {sloganBgs.map((bg, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSloganBg(bg.value)}
                      title={bg.name}
                      style={{ background: bg.value }}
                      className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${
                        sloganBg === bg.value ? 'border-black scale-105 shadow-sm' : 'border-transparent'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Font Choice */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500 block">Font Style</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setSloganFont('font-display')}
                    className={`py-2 text-[10px] font-bold border rounded-lg uppercase tracking-wider ${
                      sloganFont === 'font-display' ? 'border-black bg-black text-white' : 'border-slate-200 text-slate-650 hover:border-black'
                    }`}
                  >
                    Space Grotesk
                  </button>
                  <button
                    onClick={() => setSloganFont('font-mono')}
                    className={`py-2 text-[10px] font-bold border rounded-lg uppercase tracking-wider font-mono ${
                      sloganFont === 'font-mono' ? 'border-black bg-black text-white' : 'border-slate-200 text-slate-650 hover:border-black'
                    }`}
                  >
                    JetBrains Mono
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Meme Lab Inputs */}
          {activeSubTab === 'meme' && (
            <div className="space-y-4">
              {/* Selector for vector vs upload */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500 block">Backdrop Mode</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setMemeBgType('vector')}
                    className={`py-2 text-[10px] font-bold border rounded-lg uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                      memeBgType === 'vector' ? 'border-black bg-black text-white' : 'border-slate-200 text-slate-600 bg-white hover:border-black'
                    }`}
                  >
                    🎨 Vector Cartoon
                  </button>
                  <button
                    onClick={() => setMemeBgType('upload')}
                    className={`py-2 text-[10px] font-bold border rounded-lg uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                      memeBgType === 'upload' ? 'border-black bg-black text-white' : 'border-slate-200 text-slate-600 bg-white hover:border-black'
                    }`}
                  >
                    📤 Custom Image
                  </button>
                </div>
              </div>

              {/* Vector Backdrop Choice */}
              {memeBgType === 'vector' ? (
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500 block">Choose Backdrop Vector Cartoon</label>
                  <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
                    {memeTemplates.map((tmpl) => (
                      <button
                        key={tmpl.id}
                        onClick={() => setSelectedTemplate(tmpl.id)}
                        className={`w-full text-left p-3 border rounded-xl flex items-center justify-between transition-all ${
                          selectedTemplate === tmpl.id ? 'border-black bg-slate-100 shadow-sm' : 'border-slate-200 bg-white hover:border-slate-350'
                        }`}
                      >
                        <div>
                          <span className="block text-xs font-bold text-slate-900">{tmpl.title}</span>
                          <span className="block text-[10px] text-slate-400 mt-0.5 leading-snug">{tmpl.description}</span>
                        </div>
                        {selectedTemplate === tmpl.id && <Check className="w-4 h-4 text-[#ec4899]" />}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                /* Upload Backdrop Choice */
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500 block">Upload Meme Template Background</label>
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => document.getElementById('meme-file-picker')?.click()}
                    className={`border-2 border-dashed rounded-2xl p-4 text-center cursor-pointer transition-all flex flex-col items-center justify-center min-h-[140px] gap-2 ${
                      isDraggingOver 
                        ? 'border-[#ec4899] bg-pink-50' 
                        : uploadedMemeImage 
                          ? 'border-slate-300 bg-slate-50/50 hover:border-slate-400' 
                          : 'border-slate-200 bg-white hover:border-slate-350'
                    }`}
                  >
                    <input
                      id="meme-file-picker"
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        if (e.target.files && e.target.files.length > 0) {
                          handleFileChange(e.target.files[0]);
                        }
                      }}
                      className="hidden"
                    />
                    
                    {uploadedMemeImage ? (
                      <div className="w-full flex items-center gap-3">
                        <img 
                          src={uploadedMemeImage} 
                          alt="Uploaded template preview" 
                          referrerPolicy="no-referrer"
                          className="w-16 h-16 object-cover rounded-lg border border-slate-200"
                        />
                        <div className="text-left flex-1 min-w-0">
                          <span className="block text-xs font-bold text-slate-900 truncate">Custom Template Loaded</span>
                          <span className="block text-[10px] text-slate-400">Ready to overlay text captions</span>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setUploadedMemeImage(null);
                          }}
                          className="p-1.5 bg-slate-100 hover:bg-red-50 hover:text-red-600 rounded-lg text-slate-500 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <ImageIcon className="w-8 h-8 text-slate-400 animate-pulse" />
                        <span className="text-xs font-bold text-slate-800">Drag & Drop Image or Click</span>
                        <span className="text-[10px] text-slate-400">Supports PNG, JPG, WebP, GIF</span>
                      </>
                    )}
                  </div>
                </div>
              )}

              {/* Caption Inputs */}
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500 block">Top Text Caption</label>
                  <input
                    type="text"
                    value={memeTopText}
                    onChange={(e) => setMemeTopText(e.target.value)}
                    maxLength={70}
                    placeholder="Enter funny expectation..."
                    className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-black focus:outline-none text-slate-800"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500 block">Bottom Text Caption</label>
                  <input
                    type="text"
                    value={memeBottomText}
                    onChange={(e) => setMemeBottomText(e.target.value)}
                    maxLength={70}
                    placeholder="Enter funny reality..."
                    className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-black focus:outline-none text-slate-800"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Sketch Canvas Tools */}
          {activeSubTab === 'sketch' && (
            <div className="space-y-4">
              <span className="block text-xs text-slate-500 leading-relaxed">
                Use your finger or mouse pointer to draw on the whiteboard on the right. Create cartoons or slogan banners.
              </span>

              {/* Brush Color Picker */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500 block">Brush Color</label>
                <div className="flex flex-wrap gap-2">
                  {colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setBrushColor(c.hex)}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                      className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-115 ${
                        brushColor === c.hex ? 'border-black scale-105' : 'border-transparent'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Brush Size Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-[10px] uppercase tracking-widest font-bold text-slate-500">
                  <span>Brush Size</span>
                  <span className="font-mono text-xs">{brushSize}px</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="15"
                  value={brushSize}
                  onChange={(e) => setBrushSize(Number(e.target.value))}
                  className="w-full accent-black"
                />
              </div>

              {/* Canvas Action Triggers */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={undoCanvas}
                  disabled={drawingHistory.length === 0}
                  className={`py-2 text-[10px] font-bold uppercase tracking-widest border rounded-xl flex items-center justify-center gap-1 ${
                    drawingHistory.length === 0 ? 'border-slate-100 text-slate-300' : 'border-slate-200 text-slate-750 hover:bg-slate-50'
                  }`}
                >
                  <Undo2 className="w-3.5 h-3.5" /> Undo Last
                </button>
                <button
                  type="button"
                  onClick={clearCanvas}
                  className="py-2 text-[10px] font-bold uppercase tracking-widest border border-slate-200 hover:bg-slate-50 text-slate-750 rounded-xl flex items-center justify-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5 text-red-500" /> Clear Board
                </button>
              </div>
            </div>
          )}

          {/* Global Branding & Identification Parameters */}
          <div className="pt-4 border-t border-slate-100 space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500 block">Protest Coalition Badge Tag</label>
              <select
                value={activeBadge}
                onChange={(e) => setActiveBadge(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:outline-none text-slate-800 font-medium"
              >
                {badgeOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500 block">Your Alias (Name / State)</label>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="e.g. Rahul from Bihar (or blank for anonymous)"
                className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-black focus:outline-none text-slate-800"
              />
            </div>

            <button
              onClick={handlePublish}
              className="w-full py-3 bg-black hover:bg-slate-900 text-white font-bold text-[10px] uppercase tracking-widest transition-all rounded-xl shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <Flame className="w-4 h-4 text-red-500 animate-pulse" /> Publish to Protest Wall
            </button>
          </div>

        </div>

        {/* RIGHT COLUMN: Live Interactive Screen Preview (7 cols) */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center space-y-4">
          <span className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-widest">
            🖥️ Real-time Interactive Protest Canvas Preview
          </span>

          {/* Slogan Preview rendering */}
          {activeSubTab === 'slogan' && (
            <motion.div
              style={{ background: sloganBg }}
              className="w-full aspect-video rounded-[2.5rem] flex flex-col justify-between p-8 text-white relative shadow-lg overflow-hidden select-none border border-white/10 group cursor-grab"
              whileHover={{ rotateY: 2, rotateX: -2 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              {/* Mesh geometric overlay lines to match user's low poly theme */}
              <div className="absolute inset-0 opacity-[0.08] pointer-events-none low-poly-grid" />
              
              <div className="flex justify-between items-start z-10">
                <span className="text-[9px] bg-white/20 backdrop-blur-md px-3 py-1 rounded-full font-mono uppercase tracking-widest font-bold">
                  {activeBadge}
                </span>
                <span className="text-[9px] font-mono text-white/70">YUVA SHAKTI COALITION</span>
              </div>

              <div className="z-10 text-center py-4">
                <h3 className={`text-2xl md:text-3xl font-black uppercase leading-tight tracking-tight drop-shadow-md ${sloganFont}`}>
                  "{sloganText}"
                </h3>
              </div>

              <div className="flex justify-between items-end z-10 text-[9px] font-mono opacity-80">
                <span>📍 DEMAND TRANSPARENCY</span>
                <span>{authorName.trim() || 'Anonymous Supporter'}</span>
              </div>
            </motion.div>
          )}

          {/* Meme Preview rendering */}
          {activeSubTab === 'meme' && (
            <div className="w-full aspect-video bg-slate-900 rounded-[2.5rem] p-6 text-white flex flex-col justify-between relative shadow-lg overflow-hidden border border-slate-800">
              {/* Outer top text */}
              <div className="text-center z-10 px-4">
                <p className="font-display font-black text-xs md:text-sm uppercase tracking-wider text-[#ef4444] drop-shadow-md leading-tight">
                  {memeTopText || 'TOP TEXT'}
                </p>
              </div>

              {/* Backdrop inside */}
              <div className="w-full h-[60%] flex items-center justify-center py-2 opacity-95 relative">
                {memeBgType === 'upload' ? (
                  uploadedMemeImage ? (
                    <img 
                      src={uploadedMemeImage} 
                      alt="Uploaded Backdrop" 
                      referrerPolicy="no-referrer"
                      className="max-h-full max-w-full object-contain rounded-xl border border-slate-750"
                    />
                  ) : (
                    <div className="text-center p-4 border border-dashed border-slate-700 rounded-xl text-slate-500 text-xs">
                      No custom background image uploaded.
                      <span className="block text-[10px] text-slate-600 mt-1">Please upload one using the panel on the left.</span>
                    </div>
                  )
                ) : (
                  memeTemplates.find(t => t.id === selectedTemplate)?.renderSvg()
                )}
              </div>

              {/* Outer bottom text */}
              <div className="text-center z-10 px-4">
                <p className="font-display font-black text-xs md:text-sm uppercase tracking-wider text-[#10b981] drop-shadow-md leading-tight">
                  {memeBottomText || 'BOTTOM TEXT'}
                </p>
              </div>
            </div>
          )}

          {/* Sketch Drawboard Canvas rendering */}
          {activeSubTab === 'sketch' && (
            <div className="w-full bg-slate-100 rounded-[2.5rem] p-4 flex flex-col items-center shadow-lg border border-slate-200">
              <div className="relative bg-white rounded-2xl overflow-hidden border border-slate-200 w-full aspect-video shadow-inner">
                
                {/* Real Canvas element */}
                <canvas
                  ref={canvasRef}
                  width={640}
                  height={360}
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                  onTouchStart={startDrawing}
                  onTouchMove={draw}
                  onTouchEnd={stopDrawing}
                  className="w-full h-full cursor-crosshair block bg-white touch-none"
                />

                {drawingHistory.length === 0 && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 pointer-events-none p-4 text-center space-y-2">
                    <PenTool className="w-8 h-8 text-[#ec4899] animate-bounce" />
                    <span className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400">Draw Your Protest Sketch Here</span>
                    <span className="text-[10px] text-slate-300 font-sans">Pick colors from the left parameters</span>
                  </div>
                )}
              </div>
            </div>
          )}

        </div>

      </div>

      {/* Published Protest Community Wall Feed */}
      <div className="space-y-4 pt-4 border-t border-slate-100">
        
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-pink-500"></span>
            </span>
            <h3 className="text-sm font-bold font-mono uppercase tracking-wider text-slate-800">
              📣 national youth solidarity stream
            </h3>
          </div>
          <span className="text-[10px] bg-slate-100 px-3 py-1 rounded-lg text-slate-500 font-mono font-bold">
            Live Streamed Creations: {publishedMemes.length} Active
          </span>
        </div>

        {/* Masonry/Grid of published protest cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {publishedMemes.map((meme) => (
              <motion.div
                key={meme.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white border border-slate-150 rounded-3xl p-5 shadow-sm space-y-4 flex flex-col justify-between transition-all hover:border-slate-300 hover:shadow-md"
              >
                
                {/* Card Header info */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[9px] font-mono text-slate-400">
                    <span className="font-extrabold text-black uppercase tracking-wider block max-w-[150px] truncate">
                      👤 {meme.author}
                    </span>
                    <span>{new Date(meme.timestamp).toLocaleDateString()}</span>
                  </div>
                  
                  <span className="inline-block text-[8px] font-mono font-black bg-pink-50 text-[#ec4899] border border-pink-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    {meme.badge}
                  </span>
                </div>

                {/* Card Content display depending on type */}
                <div className="flex-1 flex items-center justify-center">
                  {meme.type === 'slogan' && (
                    <div 
                      style={{ background: meme.content.bgStyle }}
                      className="w-full aspect-video rounded-2xl p-4 text-white flex flex-col justify-between relative overflow-hidden shadow-sm"
                    >
                      <div className="absolute inset-0 opacity-[0.06] low-poly-grid" />
                      <span className="text-[8px] font-mono opacity-80 block uppercase tracking-widest font-bold">Yuva Slogan Poster</span>
                      <p className={`text-sm md:text-base font-black text-center text-white my-auto uppercase drop-shadow-md ${meme.content.fontFamily}`}>
                        "{meme.content.slogan}"
                      </p>
                      <span className="text-[8px] font-mono opacity-80 text-right block uppercase">✊ #SpeakUp</span>
                    </div>
                  )}

                  {meme.type === 'meme' && (
                    <div className="w-full aspect-video bg-slate-950 rounded-2xl p-4 text-white flex flex-col justify-between relative overflow-hidden border border-slate-800">
                      <p className="font-display font-bold text-[10px] text-[#ef4444] text-center uppercase leading-none truncate block">
                        {meme.content.topText}
                      </p>
                      
                      <div className="w-full h-[55%] flex items-center justify-center py-1 opacity-90 relative">
                        {meme.content.customImgDataUrl ? (
                          <img 
                            src={meme.content.customImgDataUrl} 
                            alt="Custom Backdrop" 
                            referrerPolicy="no-referrer"
                            className="max-h-full max-w-full object-contain rounded-lg border border-slate-700/50"
                          />
                        ) : (
                          memeTemplates.find(t => t.id === meme.content.templateId)?.renderSvg()
                        )}
                      </div>

                      <p className="font-display font-bold text-[10px] text-[#10b981] text-center uppercase leading-none truncate block">
                        {meme.content.bottomText}
                      </p>
                    </div>
                  )}

                  {meme.type === 'sketch' && (
                    <div className="w-full bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden aspect-video relative flex items-center justify-center shadow-inner">
                      <img
                        src={meme.content.sketchDataUrl}
                        alt="User Protest Doodle Sketch"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain block"
                      />
                    </div>
                  )}
                </div>

                {/* Reaction Actions Bar */}
                <div className="border-t border-slate-100 pt-3 flex items-center justify-between text-[11px] font-bold font-mono">
                  
                  <button
                    onClick={() => handleReaction(meme.id, 'solidarity')}
                    className="flex items-center gap-1 text-slate-500 hover:text-black transition uppercase text-[10px] tracking-widest cursor-pointer"
                  >
                    ✊ {meme.reactions.solidarity} solidarity
                  </button>

                  <button
                    onClick={() => handleReaction(meme.id, 'funny')}
                    className="flex items-center gap-1 text-slate-500 hover:text-black transition uppercase text-[10px] tracking-widest cursor-pointer"
                  >
                    😂 {meme.reactions.funny} laugh
                  </button>

                  <button
                    onClick={() => handleReaction(meme.id, 'relatable')}
                    className="flex items-center gap-1 text-slate-500 hover:text-black transition uppercase text-[10px] tracking-widest cursor-pointer"
                  >
                    🎯 {meme.reactions.relatable} relate
                  </button>

                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* Confetti alert simulation block */}
      <AnimatePresence>
        {showConfetti && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 right-8 z-50 bg-emerald-500 border border-emerald-400 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3"
          >
            <div className="p-1 bg-white/20 rounded-full">
              <Check className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="block font-bold font-mono text-xs uppercase tracking-widest">Rebel Voice Dispatched!</span>
              <span className="block text-[11px] opacity-90 font-sans">Slogan/Meme published to the ground wall feed.</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
