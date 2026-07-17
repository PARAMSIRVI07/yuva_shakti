import React from 'react';
import { CheckCircle, ExternalLink, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface VerifiedBadgeProps {
  url?: string;
  sourceName?: string;
  className?: string;
  isStudent?: boolean;
  studentId?: string;
}

export default function VerifiedBadge({ 
  url, 
  sourceName = 'Official Records', 
  className = '',
  isStudent = false,
  studentId
}: VerifiedBadgeProps) {
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card expansions or page navigations
  };

  if (isStudent) {
    return (
      <div className={`relative inline-block group ${className}`} onClick={handleClick}>
        {/* Soft pulsing green glow behind the badge */}
        <span className="absolute inset-0 rounded-full bg-emerald-400/25 blur-sm animate-pulse-glow pointer-events-none" />

        <motion.div 
          initial={{ scale: 0.85, opacity: 0, rotate: -3 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ 
            type: "spring", 
            stiffness: 260, 
            damping: 15,
            delay: 0.1 
          }}
          className="relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-mono font-extrabold tracking-wider uppercase bg-gradient-to-r from-emerald-500/10 via-teal-500/15 to-emerald-500/10 border border-emerald-500/40 text-emerald-600 shadow-[0_0_12px_rgba(16,185,129,0.15)] hover:shadow-[0_0_16px_rgba(16,185,129,0.3)] transition-all duration-300"
        >
          {/* Morph checkmark circle container */}
          <motion.span
            initial={{ scale: 0.6 }}
            animate={{ scale: [0.6, 1.2, 1] }}
            transition={{ delay: 0.25, duration: 0.4 }}
            className="flex items-center justify-center"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-500 fill-emerald-500/20" />
          </motion.span>
          <span>Verified Student</span>
        </motion.div>

        {/* Tooltip on hover */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:flex flex-col items-center z-50 pointer-events-none w-52 text-center animate-fade-in">
          <div className="bg-slate-900 text-white text-[9px] font-mono tracking-wide py-2 px-3 rounded-xl shadow-xl border border-slate-800 flex flex-col items-center gap-1">
            <span className="text-[8px] text-emerald-400 font-bold uppercase tracking-widest">Identity Corroborated</span>
            <span className="font-semibold text-white truncate max-w-full">Roll/Student ID: {studentId || 'Verified Enrollment'}</span>
            <span className="text-[7px] text-slate-400 italic">Academic affiliation verified</span>
          </div>
          <div className="w-2 h-2 bg-slate-900 rotate-45 -mt-1 border-r border-b border-slate-800" />
        </div>
      </div>
    );
  }

  if (!url) return null;

  return (
    <div className={`relative inline-block group ${className}`} onClick={handleClick}>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9px] font-mono font-bold tracking-wider uppercase bg-emerald-50 border border-emerald-250 text-emerald-700 hover:bg-emerald-100 hover:border-emerald-350 transition-all duration-200 cursor-pointer shadow-sm shadow-emerald-100/50"
      >
        <CheckCircle className="w-3 h-3 text-emerald-600 fill-emerald-100/30" />
        <span className="flex items-center gap-1">
          Verified Factual Data
          <ExternalLink className="w-2.5 h-2.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </span>
      </a>

      {/* Tooltip on hover */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:flex flex-col items-center z-50 pointer-events-none w-48 text-center animate-fade-in">
        <div className="bg-slate-900 text-white text-[9px] font-mono tracking-wide py-1.5 px-2.5 rounded-lg shadow-xl border border-slate-850 flex flex-col items-center gap-1">
          <span className="text-[8px] text-emerald-400 font-bold uppercase tracking-widest">Corroborated Source</span>
          <span className="font-semibold text-white max-w-full truncate">{sourceName}</span>
          <span className="text-[7px] text-slate-400 italic">Click to view official registry</span>
        </div>
        <div className="w-2 h-2 bg-slate-900 rotate-45 -mt-1 border-r border-b border-slate-850" />
      </div>
    </div>
  );
}
