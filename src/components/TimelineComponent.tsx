import React, { useState, useEffect } from 'react';
import { 
  AlertCircle, Bookmark, CheckCircle, ExternalLink, HelpCircle, 
  Map, MessageSquare, Shield, Sliders, Calendar, ChevronRight 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TimelineEvent } from '../types';
import { getTimelineEvents } from '../lib/state';

export default function TimelineComponent() {
  const [events, setEvents] = useState<TimelineEvent[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  // Interactive Timeline Scrub state (index of events)
  const [scrubIndex, setScrubIndex] = useState<number>(4); // Default to latest (index 4)

  useEffect(() => {
    // Events are in order of oldest to newest in seed, let's load them
    const evts = getTimelineEvents();
    setEvents(evts);
    setScrubIndex(evts.length - 1);
  }, []);

  const categories = ['All', 'leak', 'statement', 'protest', 'reform'];

  const filteredEvents = events.filter(e => {
    if (selectedCategory === 'All') return true;
    return e.category === selectedCategory;
  });

  // Filter based on the scrub slider (shows everything up to the selected index)
  const scrubbedEvents = filteredEvents.filter((e) => {
    const originalIndex = events.findIndex(ev => ev.id === e.id);
    return originalIndex <= scrubIndex;
  });

  const getBadgeColor = (badge: 'Verified' | 'Developing' | 'Disputed') => {
    switch (badge) {
      case 'Verified':
        return 'bg-emerald-50 border-emerald-200 text-emerald-700';
      case 'Developing':
        return 'bg-amber-50 border-amber-200 text-amber-700';
      case 'Disputed':
        return 'bg-red-50 border-red-200 text-red-700';
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 text-slate-800 min-h-screen">
      
      {/* Header */}
      <div className="text-center mb-8">
        <span className="text-[10px] bg-indigo-50/80 text-indigo-700 border border-indigo-200 px-4 py-1.5 rounded-xl font-mono font-bold tracking-widest uppercase">
          🛡️ Fact-Checked Chronicle
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight uppercase italic mt-4 text-slate-900">
          ACCOUNTABILITY TIMELINE
        </h1>
        <p className="text-xs text-slate-500 mt-2 max-w-md mx-auto leading-relaxed">
          An interactive, fully referenced paper trail mapping exam malfunctions, leaks, protests, and judicial notices.
        </p>
      </div>

      {/* Week's Alert Digest */}
      <div className="bg-red-50/50 border border-red-200/60 rounded-2xl p-5 mb-8">
        <div className="flex items-center space-x-2 text-red-700 mb-2">
          <AlertCircle className="w-5 h-5 animate-pulse" />
          <h2 className="text-xs font-bold font-mono uppercase tracking-widest">Weekly Focus Digest</h2>
        </div>
        <p className="text-xs text-slate-700 leading-relaxed font-sans">
          The Ministry has tabled the emergency Anti-Paper Leak guidelines, following strong protests at Lucknow University. Cybercells are tracking compromised answer sheets distributed through private coaching custodians. Over <span className="text-indigo-700 font-bold">87,400+ students</span> have signed our direct demands.
        </p>
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-2xl p-3 mb-6 shadow-sm">
        <span className="text-xs font-mono text-slate-500 flex items-center uppercase font-bold tracking-wider">
          <Sliders className="w-3.5 h-3.5 mr-1.5 text-indigo-650" /> Filter Log:
        </span>
        <div className="flex flex-wrap gap-1">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest transition cursor-pointer ${
                selectedCategory === cat 
                  ? 'bg-indigo-600 text-white shadow-sm' 
                  : 'bg-slate-50 text-slate-600 border border-slate-200 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {cat === 'All' ? 'Full Archive' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive scrub slider */}
      {events.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 mb-10 space-y-3 shadow-sm">
          <div className="flex justify-between items-center text-xs font-mono uppercase tracking-wider font-bold">
            <span className="text-indigo-700 font-bold flex items-center">
              <Calendar className="w-3.5 h-3.5 mr-1.5" />
              Scrub Timeline History
            </span>
            <span className="text-slate-600 font-bold">
              Up to: {events[scrubIndex]?.date}
            </span>
          </div>

          <div className="relative">
            <input
              type="range"
              min="0"
              max={events.length - 1}
              value={scrubIndex}
              onChange={(e) => setScrubIndex(parseInt(e.target.value))}
              className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600 focus:outline-none"
            />
            {/* Tick marks representing events */}
            <div className="flex justify-between text-[8px] font-mono text-slate-500 mt-1.5 px-1 select-none">
              {events.map((evt, idx) => (
                <span 
                  key={evt.id} 
                  onClick={() => setScrubIndex(idx)}
                  className={`cursor-pointer font-bold uppercase tracking-wider ${idx <= scrubIndex ? 'text-indigo-600 font-bold' : 'text-slate-405'}`}
                >
                  {evt.date.split(',')[0]}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Chronological Vertical Thread */}
      <div className="relative border-l-2 border-slate-200 ml-3 md:ml-6 space-y-8 pb-12">
        <AnimatePresence mode="popLayout">
          {scrubbedEvents.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pl-8 text-center text-slate-500 italic text-xs py-4"
            >
              No timeline events recorded before this selected marker.
            </motion.div>
          ) : (
            // Reverse order to show newest/current status on top
            [...scrubbedEvents].reverse().map((evt) => {
              const BadgeColor = getBadgeColor(evt.factCheckBadge);

              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 15 }}
                  transition={{ duration: 0.2 }}
                  key={evt.id}
                  className="relative pl-6 md:pl-10"
                >
                  {/* Pin Circle on Timeline Axis */}
                  <div className="absolute -left-[9px] top-1.5 h-4 w-4 bg-white border-2 border-indigo-500 rounded-lg flex items-center justify-center">
                    <div className="h-1.5 w-1.5 bg-indigo-600 rounded-full animate-pulse" />
                  </div>

                  {/* Log Card */}
                  <div className="bg-white border border-slate-200 hover:border-indigo-500/20 rounded-2xl p-5 shadow-sm transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                      <div className="flex items-center space-x-2">
                        <span className="text-indigo-700 font-bold text-[9px] font-mono bg-indigo-50 border border-indigo-150 px-2 py-0.5 rounded-lg uppercase tracking-widest">
                          {evt.category}
                        </span>
                        <span className="text-slate-600 text-xs font-mono flex items-center font-bold">
                          <Calendar className="w-3.5 h-3.5 mr-1 text-slate-400" />
                          {evt.date}
                        </span>
                      </div>
                      
                      {/* FactCheck Badge */}
                      <span className={`text-[9px] font-bold uppercase tracking-widest border px-2.5 py-0.5 rounded-lg font-mono ${BadgeColor} w-fit`}>
                        🛡️ {evt.factCheckBadge}
                      </span>
                    </div>

                    <h3 className="font-bold text-sm md:text-base text-slate-900 leading-tight mb-2 uppercase italic tracking-wide">
                      {evt.title}
                    </h3>

                    <p className="text-slate-700 text-xs leading-relaxed font-sans mb-3">
                      {evt.description}
                    </p>

                    <div className="flex items-center justify-between border-t border-slate-100 pt-2.5">
                      <span className="text-[10px] font-mono text-slate-500 italic uppercase font-semibold">
                        Verified Source: {evt.source}
                      </span>
                      <a 
                        href="#source" 
                        onClick={(e) => {
                          e.preventDefault();
                          alert(`Original Document Reference: [${evt.source}] retrieved via RTIOffline/Ministry Bulletin. Contact Yuva Shakti legal desk for file downloads.`);
                        }}
                        className="text-[10px] text-indigo-600 hover:text-indigo-800 font-bold flex items-center uppercase tracking-widest cursor-pointer"
                      >
                        Source <ExternalLink className="w-3 h-3 ml-1" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
