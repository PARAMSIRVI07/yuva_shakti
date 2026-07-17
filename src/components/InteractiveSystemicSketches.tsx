import React from 'react';
import { motion } from 'motion/react';
import { Flame, Shield, TrendingDown, FileWarning, Eye, AlertCircle, Sparkles, Home, Wallet } from 'lucide-react';

export default function InteractiveSystemicSketches() {
  return (
    <div className="space-y-12">
      {/* 1. Animated Patriotism Solidarity Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm"
      >
        {/* Abstract tricolor glowing gradients behind */}
        <div className="absolute inset-0 pointer-events-none opacity-5 flex justify-between z-0">
          <div className="w-1/3 h-full bg-orange-500 blur-3xl rounded-full transform -translate-x-12 -translate-y-12" />
          <div className="w-1/3 h-full bg-white blur-3xl rounded-full" />
          <div className="w-1/3 h-full bg-emerald-500 blur-3xl rounded-full transform translate-x-12 translate-y-12" />
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Slogan & Text Content */}
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold font-mono tracking-widest text-orange-600 bg-orange-50 border border-orange-200 uppercase">
              🇮🇳 Satyameva Jayate • सत्यमेव जयते
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight uppercase italic">
              Unified for Indian Youth Rights
            </h2>
            <p className="text-xs text-slate-650 leading-relaxed font-sans max-w-xl">
              We stand together, not merely as students, but as the active generation of India's future. This peaceful, patriotic civic movement aims to secure integrity in our national exams, transparent job recruitments, dignified living conditions for student migrants, and vital support for youth mental health nationwide.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">
                <span className="w-2 h-2 rounded-full bg-orange-500" />
                <span className="text-[10px] font-bold font-mono text-slate-600 uppercase">Saffron: Courage</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">
                <span className="w-2 h-2 rounded-full bg-slate-300" />
                <span className="text-[10px] font-bold font-mono text-slate-600 uppercase">White: Truth</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-[10px] font-bold font-mono text-slate-600 uppercase">Green: Prosperity</span>
              </div>
            </div>
          </div>

          {/* Animated Chakra Figurine Center */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative p-4">
            {/* Pulsing Aura Rings */}
            <motion.div 
              animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.05, 0.15] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute w-52 h-52 rounded-full bg-indigo-500/10 border border-indigo-500/20"
            />
            <motion.div 
              animate={{ scale: [1.1, 1.3, 1.1], opacity: [0.1, 0.02, 0.1] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 1 }}
              className="absolute w-64 h-64 rounded-full bg-orange-500/5 border border-orange-500/10"
            />

            {/* Rising glowing tricolor particle stars */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full w-1.5 h-1.5"
                  style={{
                    backgroundColor: i % 3 === 0 ? '#f97316' : i % 3 === 1 ? '#ffffff' : '#10b981',
                    left: `${20 + i * 12}%`,
                    bottom: '10%',
                  }}
                  animate={{
                    y: [-20, -180],
                    opacity: [0, 1, 0],
                    scale: [0.5, 1.2, 0.5],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 3 + i * 0.5,
                    delay: i * 0.4,
                    ease: "easeOut"
                  }}
                />
              ))}
            </div>

            {/* Highly detailed Navy Blue Ashoka Chakra SVG */}
            <div className="relative bg-white/85 p-6 rounded-full shadow-md border border-slate-100 z-10">
              <motion.svg
                width="140"
                height="140"
                viewBox="0 0 140 140"
                className="text-indigo-900"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
              >
                {/* Outer Ring */}
                <circle cx="70" cy="70" r="64" fill="none" stroke="currentColor" strokeWidth="3" />
                <circle cx="70" cy="70" r="67" fill="none" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3, 3" />
                
                {/* Inner ring */}
                <circle cx="70" cy="70" r="16" fill="none" stroke="currentColor" strokeWidth="2" />
                
                {/* Center hub */}
                <circle cx="70" cy="70" r="5" fill="currentColor" />

                {/* 24 Spokes & Little semicircles along the edge */}
                {Array.from({ length: 24 }).map((_, idx) => {
                  const angle = (idx * 360) / 24;
                  const rad = (angle * Math.PI) / 180;
                  const xOuter = 70 + 64 * Math.cos(rad);
                  const yOuter = 70 + 64 * Math.sin(rad);
                  const xInner = 70 + 16 * Math.cos(rad);
                  const yInner = 70 + 16 * Math.sin(rad);

                  // Little triangles on spokes
                  const widthRad = (1.5 * Math.PI) / 180;
                  const xTipLeft = 70 + 44 * Math.cos(rad - widthRad);
                  const yTipLeft = 70 + 44 * Math.sin(rad - widthRad);
                  const xTipRight = 70 + 44 * Math.cos(rad + widthRad);
                  const yTipRight = 70 + 44 * Math.sin(rad + widthRad);

                  return (
                    <g key={idx}>
                      {/* Radial Line */}
                      <line 
                        x1={xInner} 
                        y1={yInner} 
                        x2={xOuter} 
                        y2={yOuter} 
                        stroke="currentColor" 
                        strokeWidth="1.5" 
                      />
                      {/* Diamond shape overlay for artistic depth */}
                      <polygon 
                        points={`${xInner},${yInner} ${xTipLeft},${yTipLeft} ${xOuter},${yOuter} ${xTipRight},${yTipRight}`}
                        fill="currentColor"
                        opacity="0.3"
                      />
                      {/* Small teardrop-like decorations between spokes on outer edge */}
                      <circle 
                        cx={70 + 59 * Math.cos(rad + (15 * Math.PI / 180 / 2))} 
                        cy={70 + 59 * Math.sin(rad + (15 * Math.PI / 180 / 2))} 
                        r="1.75" 
                        fill="currentColor" 
                      />
                    </g>
                  );
                })}
              </motion.svg>

              {/* Centered Miniature India Map silhouette icon overlay or simply a central shield */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <motion.div 
                  animate={{ scale: [0.95, 1.08, 0.95] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                  className="w-10 h-10 bg-white border border-indigo-100 rounded-full flex items-center justify-center shadow-sm text-indigo-700"
                >
                  <Flame className="w-5 h-5 fill-indigo-100" />
                </motion.div>
              </div>
            </div>

            <span className="text-[10px] font-mono font-black text-slate-500 uppercase mt-4 tracking-widest bg-slate-50 px-3 py-1 rounded-xl border border-slate-150 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-yellow-500 animate-pulse" /> 100% Student Coordinated
            </span>
          </div>
        </div>
      </motion.div>

      {/* 2. Interactive Systemic Crisis Sketches Section */}
      <div className="space-y-6">
        <div className="border-b border-slate-200 pb-3">
          <h2 className="text-xs font-bold font-mono uppercase tracking-widest text-indigo-700 flex items-center gap-1.5">
            <Eye className="w-4 h-4 text-indigo-600" /> The Integrity Dashboard: Youth Bottlenecks
          </h2>
          <p className="text-[11px] text-slate-500 mt-1 uppercase font-bold tracking-wider">
            Sourced data visualizers paired with interactive structural sketches representing day-to-day youth crises.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* A. Paper Leak Figure */}
          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4 flex flex-col justify-between hover:shadow-md hover:border-indigo-500/25 transition group">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-mono font-bold text-red-600 bg-red-50 border border-red-150 px-2 py-0.5 rounded-lg uppercase tracking-wider">
                  Critical Leak
                </span>
                <FileWarning className="w-4 h-4 text-red-500 group-hover:rotate-12 transition" />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-900 font-mono">
                1. Exam Malpractices
              </h3>
              <p className="text-[11px] text-slate-600 leading-normal font-sans">
                Compromised examination blueprints, leaked answer keys, and offline center compromises before the official timer starts.
              </p>
            </div>

            {/* High-fidelity Vector SVG Sketch: Leaking Document */}
            <div className="bg-slate-50/50 rounded-2xl border border-slate-150 p-4 flex items-center justify-center aspect-video relative overflow-hidden">
              <svg width="100%" height="100" viewBox="0 0 160 100" className="text-slate-800">
                {/* Background Grid */}
                <line x1="10" y1="0" x2="10" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="30" y1="0" x2="30" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="50" y1="0" x2="50" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="70" y1="0" x2="70" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="90" y1="0" x2="90" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="110" y1="0" x2="110" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="130" y1="0" x2="130" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="150" y1="0" x2="150" y2="100" stroke="#f1f5f9" strokeWidth="1" />

                {/* Leaking Document Outline */}
                <g transform="translate(15, 10)">
                  {/* Outer Sheet */}
                  <rect x="10" y="5" width="40" height="55" rx="3" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
                  {/* Folded corner */}
                  <polygon points="40,5 50,5 50,15 40,15" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1" />
                  <line x1="40" y1="5" x2="40" y2="15" stroke="#94a3b8" strokeWidth="1.5" />
                  <line x1="40" y1="15" x2="50" y2="15" stroke="#94a3b8" strokeWidth="1.5" />

                  {/* Faux exam questions on sheet */}
                  <line x1="16" y1="20" x2="35" y2="20" stroke="#cbd5e1" strokeWidth="1.5" />
                  <line x1="16" y1="28" x2="44" y2="28" stroke="#cbd5e1" strokeWidth="1.5" />
                  <line x1="16" y1="36" x2="30" y2="36" stroke="#cbd5e1" strokeWidth="1.5" />
                  
                  {/* Broken Wax Seal Emblem */}
                  <circle cx="30" cy="46" r="6" fill="#fecaca" stroke="#dc2626" strokeWidth="1" />
                  {/* Broken lightning zig-zag through seal */}
                  <path d="M 29 42 L 31 46 L 29 46 L 31 50" stroke="#dc2626" strokeWidth="1.25" fill="none" />
                </g>

                {/* Arrow from document pointing to leak particles */}
                <path d="M 72 40 L 92 40" stroke="#dc2626" strokeWidth="1" strokeDasharray="3,3" fill="none" />
                <polygon points="92,37 98,40 92,43" fill="#dc2626" />

                {/* Leaking digital particles drifting down-right */}
                <g>
                  {/* Particles animation */}
                  <motion.circle 
                    cx="110" cy="35" r="3.5" fill="#ef4444" 
                    animate={{ x: [0, 25, 0], y: [0, 15, 0], scale: [1, 1.3, 1] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  />
                  <motion.circle 
                    cx="125" cy="48" r="2" fill="#f87171" 
                    animate={{ x: [0, -15, 0], y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 0.5 }}
                  />
                  <motion.rect 
                    x="115" y="55" width="5" height="5" rx="1" fill="#f87171" transform="rotate(45 115 55)"
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                  />
                  <motion.circle 
                    cx="135" cy="28" r="2.5" fill="#fca5a5" 
                    animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  />
                </g>

                {/* Floating "A, B, C, D" answers sliding out */}
                <motion.text 
                  x="110" y="25" fill="#ef4444" fontSize="8" fontFamily="monospace" fontWeight="bold"
                  animate={{ y: [25, 15], opacity: [0, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 2.5, ease: "easeOut" }}
                >
                  ANS_A
                </motion.text>
                <motion.text 
                  x="125" y="70" fill="#ef4444" fontSize="8" fontFamily="monospace" fontWeight="bold"
                  animate={{ y: [70, 60], opacity: [0, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeOut", delay: 0.8 }}
                >
                  KEY_Q4
                </motion.text>
              </svg>
            </div>

            <div className="flex justify-between items-center text-[10px] font-mono border-t border-slate-100 pt-2 text-slate-500 font-bold">
              <span>LEAK INCIDENCE</span>
              <span className="text-red-600 bg-red-50 px-1.5 py-0.5 rounded">6 Major Leaks (2025-26)</span>
            </div>
          </div>

          {/* B. Systemic Corruption Figure */}
          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4 flex flex-col justify-between hover:shadow-md hover:border-indigo-500/25 transition group">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-mono font-bold text-amber-600 bg-amber-50 border border-amber-150 px-2 py-0.5 rounded-lg uppercase tracking-wider">
                  Bribery & Rigging
                </span>
                <AlertCircle className="w-4 h-4 text-amber-500 group-hover:scale-110 transition" />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-900 font-mono">
                2. Corruption & Bias
              </h3>
              <p className="text-[11px] text-slate-600 leading-normal font-sans">
                Opaque grading matrices, compromised evaluation software, and private syndicates favoring pay-to-win scams over true merit.
              </p>
            </div>

            {/* High-fidelity Vector SVG Sketch: Unbalanced Scales of Justice */}
            <div className="bg-slate-50/50 rounded-2xl border border-slate-150 p-4 flex items-center justify-center aspect-video relative overflow-hidden">
              <svg width="100%" height="100" viewBox="0 0 160 100" className="text-slate-800">
                {/* Background Grid */}
                <line x1="10" y1="0" x2="10" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="30" y1="0" x2="30" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="50" y1="0" x2="50" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="70" y1="0" x2="70" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="90" y1="0" x2="90" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="110" y1="0" x2="110" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="130" y1="0" x2="130" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="150" y1="0" x2="150" y2="100" stroke="#f1f5f9" strokeWidth="1" />

                {/* Central Pillar of Scale */}
                <rect x="78" y="15" width="4" height="65" rx="1" fill="#94a3b8" />
                <rect x="72" y="77" width="16" height="5" rx="1" fill="#64748b" />
                <circle cx="80" cy="18" r="3" fill="#475569" />

                {/* Animated Tilting Balance Beam */}
                <motion.g 
                  animate={{ rotate: [-6, 6, -6] }}
                  transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                  style={{ originX: '80px', originY: '18px' }}
                >
                  {/* Balance Beam */}
                  <line x1="40" y1="18" x2="120" y2="18" stroke="#64748b" strokeWidth="2.5" />
                  
                  {/* Left Pan (Merit Books - Weighted lighter/higher) */}
                  <line x1="40" y1="18" x2="30" y2="45" stroke="#94a3b8" strokeWidth="1" />
                  <line x1="40" y1="18" x2="50" y2="45" stroke="#94a3b8" strokeWidth="1" />
                  <path d="M 25 45 L 55 45 L 40 50 Z" fill="#cbd5e1" stroke="#64748b" strokeWidth="1" />
                  {/* Stack of books icon inside Left Pan */}
                  <rect x="33" y="38" width="14" height="4" rx="0.5" fill="#fff" stroke="#4f46e5" strokeWidth="0.75" />
                  <rect x="35" y="41" width="11" height="4" rx="0.5" fill="#fff" stroke="#4f46e5" strokeWidth="0.75" />

                  {/* Right Pan (Malpractice Cash Bag - Weighted heavier/lower) */}
                  <line x1="120" y1="18" x2="110" y2="55" stroke="#94a3b8" strokeWidth="1" />
                  <line x1="120" y1="18" x2="130" y2="55" stroke="#94a3b8" strokeWidth="1" />
                  <path d="M 105 55 L 135 55 L 120 60 Z" fill="#fca5a5" stroke="#b91c1c" strokeWidth="1" />
                  {/* Cash bundle sketch inside Right Pan */}
                  <rect x="112" y="46" width="16" height="8" rx="1" fill="#fecaca" stroke="#dc2626" strokeWidth="0.75" transform="rotate(10 112 46)" />
                  <line x1="117" y1="50" x2="123" y2="50" stroke="#dc2626" strokeWidth="1" />
                </motion.g>

                {/* Floating "corruption node" overlay circle */}
                <motion.g 
                  animate={{ scale: [0.9, 1.1, 0.9] }}
                  transition={{ repeat: Infinity, duration: 2.5 }}
                >
                  <circle cx="120" cy="46" r="2.5" fill="#ef4444" />
                  <circle cx="120" cy="46" r="5" fill="none" stroke="#ef4444" strokeWidth="0.5" strokeDasharray="2,2" />
                </motion.g>
              </svg>
            </div>

            <div className="flex justify-between items-center text-[10px] font-mono border-t border-slate-100 pt-2 text-slate-500 font-bold">
              <span>UNFAIR PREMIUM</span>
              <span className="text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">High Bias Registered</span>
            </div>
          </div>

          {/* C. Youth Unemployment / Lost-Years Figure */}
          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4 flex flex-col justify-between hover:shadow-md hover:border-indigo-500/25 transition group">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-mono font-bold text-indigo-600 bg-indigo-50 border border-indigo-150 px-2 py-0.5 rounded-lg uppercase tracking-wider">
                  Career Delay
                </span>
                <TrendingDown className="w-4 h-4 text-indigo-500 group-hover:-translate-y-1 transition" />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-900 font-mono">
                3. Recruitment Stagnation
              </h3>
              <p className="text-[11px] text-slate-600 leading-normal font-sans">
                Aspirants spending 3–5 prime years waiting for delayed joining letters, result audits, and rescheduled recruitments.
              </p>
            </div>

            {/* High-fidelity Vector SVG Sketch: Hourglass of Wasted Years */}
            <div className="bg-slate-50/50 rounded-2xl border border-slate-150 p-4 flex items-center justify-center aspect-video relative overflow-hidden">
              <svg width="100%" height="100" viewBox="0 0 160 100" className="text-slate-800">
                {/* Background Grid */}
                <line x1="10" y1="0" x2="10" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="30" y1="0" x2="30" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="50" y1="0" x2="50" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="70" y1="0" x2="70" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="90" y1="0" x2="90" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="110" y1="0" x2="110" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="130" y1="0" x2="130" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="150" y1="0" x2="150" y2="100" stroke="#f1f5f9" strokeWidth="1" />

                {/* Hourglass container outline */}
                <g transform="translate(60, 10)">
                  {/* Top / Bottom wooden slabs */}
                  <rect x="5" y="5" width="30" height="4" rx="1" fill="#475569" stroke="#334155" strokeWidth="1" />
                  <rect x="5" y="71" width="30" height="4" rx="1" fill="#475569" stroke="#334155" strokeWidth="1" />

                  {/* Glass bulbs contours */}
                  <path d="M 8 9 L 8 25 C 8 35, 17 38, 17 40 C 17 42, 8 45, 8 55 L 8 71" fill="none" stroke="#94a3b8" strokeWidth="1.5" />
                  <path d="M 32 9 L 32 25 C 32 35, 23 38, 23 40 C 23 42, 32 45, 32 55 L 32 71" fill="none" stroke="#94a3b8" strokeWidth="1.5" />

                  {/* Sand in top bulb (depleting pile) */}
                  <path d="M 10 11 L 30 11 C 28 22, 23 27, 20 28 C 17 27, 12 22, 10 11 Z" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="0.5" />
                  {/* Top cap - graduation hat sketch sitting inside sand */}
                  <path d="M 15 15 L 20 13 L 25 15 L 20 17 Z" fill="#6366f1" />
                  <line x1="20" y1="17" x2="20" y2="21" stroke="#6366f1" strokeWidth="1" />
                  <rect x="18" y="21" width="4" height="1.5" rx="0.25" fill="#6366f1" />

                  {/* Falling grains of sand (animated stream) */}
                  <motion.line 
                    x1="20" y1="40" x2="20" y2="70" stroke="#818cf8" strokeWidth="1.5" strokeDasharray="3, 3"
                    animate={{ strokeDashoffset: [0, 6] }}
                    transition={{ repeat: Infinity, duration: 0.5, ease: "linear" }}
                  />

                  {/* Accumulating sand at bottom (growing pile) */}
                  <motion.path 
                    d="M 9 70 Q 20 62 31 70 Z" fill="#818cf8" 
                    animate={{ d: ["M 11 70 Q 20 67 29 70 Z", "M 9 70 Q 20 59 31 70 Z", "M 11 70 Q 20 67 29 70 Z"] }}
                    transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
                  />
                </g>

                {/* Clock indicator rotating next to it */}
                <motion.g 
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
                  style={{ originX: '120px', originY: '45px' }}
                >
                  <circle cx="120" cy="45" r="8" fill="none" stroke="#cbd5e1" strokeWidth="1" />
                  <line x1="120" y1="45" x2="120" y2="40" stroke="#6366f1" strokeWidth="1.25" strokeLinecap="round" />
                  <line x1="120" y1="45" x2="124" y2="45" stroke="#6366f1" strokeWidth="1" strokeLinecap="round" />
                </motion.g>
              </svg>
            </div>

            <div className="flex justify-between items-center text-[10px] font-mono border-t border-slate-100 pt-2 text-slate-500 font-bold">
              <span>LOST PRIME YEARS</span>
              <span className="text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded">3.2 Years Avg Delay</span>
            </div>
          </div>

          {/* D. Hostel & PG Rental Exploitation Figure (NEW!) */}
          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4 flex flex-col justify-between hover:shadow-md hover:border-indigo-500/25 transition group">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-mono font-bold text-indigo-600 bg-indigo-50 border border-indigo-150 px-2 py-0.5 rounded-lg uppercase tracking-wider">
                  Living Standard
                </span>
                <Home className="w-4 h-4 text-indigo-500 group-hover:scale-110 transition" />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-900 font-mono">
                4. Hostel & Rent Trap
              </h3>
              <p className="text-[11px] text-slate-600 leading-normal font-sans">
                Predatory rent inflation, withheld security deposits, fire hazards, and poor sanitation in cramped student zones.
              </p>
            </div>

            {/* High-fidelity Vector SVG Sketch: Predatory Rent Scale */}
            <div className="bg-slate-50/50 rounded-2xl border border-slate-150 p-4 flex items-center justify-center aspect-video relative overflow-hidden">
              <svg width="100%" height="100" viewBox="0 0 160 100" className="text-slate-800">
                {/* Background Grid */}
                <line x1="10" y1="0" x2="10" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="30" y1="0" x2="30" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="50" y1="0" x2="50" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="70" y1="0" x2="70" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="90" y1="0" x2="90" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="110" y1="0" x2="110" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="130" y1="0" x2="130" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="150" y1="0" x2="150" y2="100" stroke="#f1f5f9" strokeWidth="1" />

                {/* PG Room Sketch */}
                <g transform="translate(20, 15)">
                  {/* The PG Building/Room Outline */}
                  <rect x="5" y="10" width="36" height="48" rx="3" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
                  {/* Tiny window with cross grids representing crammed housing */}
                  <rect x="11" y="18" width="11" height="11" rx="1" fill="none" stroke="#94a3b8" strokeWidth="1" />
                  <line x1="16.5" y1="18" x2="16.5" y2="29" stroke="#cbd5e1" strokeWidth="1" />
                  <line x1="11" y1="23.5" x2="22" y2="23.5" stroke="#cbd5e1" strokeWidth="1" />
                  
                  {/* Locked/Forbidding Door */}
                  <rect x="25" y="36" width="11" height="22" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1" />
                  <circle cx="30.5" cy="47" r="1.5" fill="#ef4444" />
                </g>

                {/* Cracked savings & rising rent bills */}
                <g transform="translate(85, 20)">
                  {/* A piggy bank with a distinct crack line */}
                  <path d="M 5 25 C 5 15, 25 10, 30 18 C 35 15, 45 25, 40 35 C 35 40, 15 40, 5 25 Z" fill="none" stroke="#cbd5e1" strokeWidth="1.5" />
                  <path d="M 20 15 L 20 22 L 18 20 L 22 24" stroke="#ef4444" strokeWidth="1" fill="none" />
                  {/* Rupee Symbol inside broken savings */}
                  <text x="14" y="29" fill="#94a3b8" fontSize="10" fontFamily="sans-serif" fontWeight="bold">₹</text>
                  
                  {/* Rising red upward arrows (uncontrolled inflation) */}
                  <motion.path 
                    d="M 28 10 L 28 2 M 28 2 L 25 5 M 28 2 L 31 5" 
                    stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                    animate={{ y: [4, -4, 4] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                  />
                  <motion.text 
                    x="35" y="7" fill="#ef4444" fontSize="7" fontFamily="monospace" fontWeight="bold"
                    animate={{ opacity: [0.2, 1, 0.2] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  >
                    +35% FEE
                  </motion.text>
                </g>

                {/* Animated leaking golden coins going down-right */}
                <motion.circle 
                  cx="48" cy="63" r="2.5" fill="#fbbf24" stroke="#d97706" strokeWidth="0.5"
                  animate={{ x: [0, 42], y: [0, 8], opacity: [1, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeOut" }}
                />
                <motion.circle 
                  cx="48" cy="63" r="2.5" fill="#fbbf24" stroke="#d97706" strokeWidth="0.5"
                  animate={{ x: [10, 52], y: [-5, 12], opacity: [1, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeOut", delay: 1 }}
                />
              </svg>
            </div>

            <div className="flex justify-between items-center text-[10px] font-mono border-t border-slate-100 pt-2 text-slate-500 font-bold">
              <span>SECURITY WITHELD</span>
              <span className="text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded">91% Face Deductions</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
