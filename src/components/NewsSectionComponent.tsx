import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Newspaper, Play, Pause, Volume2, Calendar, Share2, Award, 
  ChevronRight, Sparkles, AlertCircle, Quote, Eye, ThumbsUp, 
  MapPin, Clock, Search, Send, CheckCircle, Video, Download, HelpCircle
} from 'lucide-react';
import VerifiedBadge from './VerifiedBadge';

interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: 'Integrity' | 'Welfare' | 'Careers' | 'Advocacy';
  categoryLabel: string;
  date: string;
  readTime: string;
  source: string;
  imageUrl: string;
  reporter: string;
  solidarityCount: number;
  tags: string[];
  isHot: boolean;
  verificationUrl?: string;
  verificationSource?: string;
}

interface YouthPortrait {
  id: string;
  name: string;
  role: string;
  city: string;
  hub: string;
  quote: string;
  demand: string;
  avatarBg: string;
  portraitUrl: string;
  solidaritySignatures: number;
}

const MOTIVATIONAL_THOUGHTS = [
  {
    text: "Arise, awake, and stop not till the goal is reached.",
    author: "Swami Vivekananda",
    context: "Inspiring youth leadership & structural focus"
  },
  {
    text: "Dream is not that which you see while sleeping, it is something that does not let you sleep.",
    author: "Dr. A.P.J. Abdul Kalam",
    context: "Fueling the fire of competitive exam aspirants"
  },
  {
    text: "It is easy to kill individuals, but you cannot kill ideas. Great empires crumbled, while the ideas survived.",
    author: "Shaheed Bhagat Singh",
    context: "A reminder of peaceful intellectual solidarity"
  },
  {
    text: "Cultivation of mind should be the ultimate aim of human existence.",
    author: "Dr. B. R. Ambedkar",
    context: "Demanding rights through education and legal knowledge"
  },
  {
    text: "The power of youth is the common wealth of the entire world. No face can match the shine of determined youth.",
    author: "Contemporary Student Union Manifesto",
    context: "A joint statement of the Indian Student Union"
  }
];

const INITIAL_YOUTH_PORTRAITS: YouthPortrait[] = [
  {
    id: 'yp-1',
    name: "Meera Deshmukh",
    role: "UPSC Aspirant & Rent Advocate",
    city: "Old Rajinder Nagar, Delhi",
    hub: "Delhi University Hub",
    quote: "Our tiny basement PG library is flooded every monsoon, and landlords charge ₹20,000 rent. We aren't cash cows; we need statutory rent limits.",
    demand: "Statutory PG/Hostel Rent Caps & Safety Audits",
    avatarBg: "bg-pink-100 border-pink-250",
    portraitUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400",
    solidaritySignatures: 4820
  },
  {
    id: 'yp-2',
    name: "Amanpreet Singh",
    role: "SSC Candidate & RTI Campaigner",
    city: "Patiala, Punjab",
    hub: "State Recruitment Coalition",
    quote: "Waiting 36 months for a typing test result is a career death sentence. My age limit is expiring while papers sit in locked bureaucratic trunks.",
    demand: "Mandatory 90-day Exam-to-Joining Fast Track Law",
    avatarBg: "bg-blue-100 border-blue-250",
    portraitUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400",
    solidaritySignatures: 6140
  },
  {
    id: 'yp-3',
    name: "Kavitha Srinivasan",
    role: "Mental Health Support Volunteer",
    city: "Anna Nagar, Chennai",
    hub: "Tamil Nadu Medical Aspirants Association",
    quote: "An exam failure shouldn't mean the end of life. Every student coaching hub needs free, immediate, on-site professional counselling without stigma.",
    demand: "Coaching Centre Liability on Student Mental Health Support",
    avatarBg: "bg-emerald-100 border-emerald-250",
    portraitUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
    solidaritySignatures: 3890
  },
  {
    id: 'yp-4',
    name: "Rahul Maheswari",
    role: "Railway Recruitment Board Activist",
    city: "Prayagraj, Uttar Pradesh",
    hub: "Aspirants Youth Brigade",
    quote: "We don't want freebies. We want scheduled annual recruitment calendars so we don't have to launch Twitter hashtags just to hear about vacancy notifications.",
    demand: "Publishing of Binding National Job Calendars",
    avatarBg: "bg-amber-100 border-amber-250",
    portraitUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400",
    solidaritySignatures: 7320
  }
];

const INITIAL_NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'art-jantar-mantar-mobilization',
    title: "July 20 Jantar Mantar Protest & Celebration Map Drafted",
    summary: "Student wings and civic groups declare huge numbers will assemble at Jantar Mantar depending on whether core demands are completed before July 20.",
    content: "Spokespersons for the Joint Student Coalition and Coachroch Janta Party (CJP) leader Abhijeet Dipke declared a critical mass warning: If the education reform demands are completed before 20 July, a massive celebratory assembly will gather at Jantar Mantar. If the demands are not met, the peaceful protests there will swell to historic, huge numbers.",
    category: 'Advocacy',
    categoryLabel: '✊ Protest Call',
    date: 'July 15, 2026',
    readTime: '3 min read',
    source: 'National Student Council Dispatch',
    imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=600',
    reporter: 'Abhijeet Dipke (CJP Desk)',
    solidarityCount: 9540,
    tags: ['Jantar Mantar', 'July 20', 'Mobilization', 'Protest Hub'],
    isHot: true,
    verificationUrl: 'https://delhipolice.gov.in/',
    verificationSource: 'Delhi Police Public Assembly Registry'
  },
  {
    id: 'art-1',
    title: "National Student Union Drafts Charter For Unified Anti-Leak Standards",
    summary: "A coalition of student groups from 12 states has published a model code of conduct for printing press logistics, demanding severe criminal liability for leak syndicates.",
    content: "Following consecutive exam postponements, a cross-university coalition has drafted an 'Exam Integrity Charter'. The document demands that examination papers be printed exclusively in secure government presses, transport logs be tracked via satellite GPS, and secondary audits be led by independent university vice-chancellors. Over 85,000 students have signed digital backing for this proposal.",
    category: 'Integrity',
    categoryLabel: '📑 Exam Integrity',
    date: 'July 14, 2026',
    readTime: '3 min read',
    source: 'Independent Student Press Council',
    imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=600',
    reporter: 'Sreya K. (DU Desk)',
    solidarityCount: 1450,
    tags: ['Anti-Leak Law', 'Exam Reforms', 'Student Charter'],
    isHot: true,
    verificationUrl: 'https://parliamentofindia.nic.in/',
    verificationSource: 'Public Bill Draft Submissions'
  },
  {
    id: 'art-2',
    title: "Old Rajinder Nagar Rent Caps: Local SDM Directs Landlord Audit",
    summary: "Following extensive peaceful candlelight assemblies, the Sub-Divisional Magistrate has initiated a review of student safety standards in basements.",
    content: "Responding to a collective grievance filed through Yuva Shakti, local authorities have served notices to 84 PG owners. The notices demand immediate compliance with the Delhi Fire Services code, removal of libraries from low-lying waterlogged basements, and an explanation for arbitrary 30% rent hikes. Student delegates are demanding that a permanent Rent Regulation Committee be constituted.",
    category: 'Welfare',
    categoryLabel: '🛡️ Student Welfare',
    date: 'July 13, 2026',
    readTime: '4 min read',
    source: 'Delhi Civic Journal',
    imageUrl: 'https://images.unsplash.com/photo-1505664194779-8bebcb95c553?auto=format&fit=crop&q=80&w=600',
    reporter: 'Aarav Mehta (Civil Lines Reporter)',
    solidarityCount: 2120,
    tags: ['Rent Control', 'PG Safety', 'Student Rights'],
    isHot: true,
    verificationUrl: 'https://delhi.gov.in/',
    verificationSource: 'Delhi District Administration Notice'
  },
  {
    id: 'art-3',
    title: "Aspirants Flag Systemic Result Delays in Railway & SSC Boards",
    summary: "Over 4 lakh aspirants wait for final joining schedules after clearing CBT exams. Leaders call for standard annual calendars.",
    content: "An RTI query has revealed that over 12,000 government recruitment vacancies remain stayed due to minor administrative disputes. 'We study for 2 years, clear the cut-off, and then spend another 1.5 years waiting for court audits,' says an affected candidate. Activists have compiled a comprehensive list of these delays to submit a Memorandum to the Ministry.",
    category: 'Careers',
    categoryLabel: '💼 Job Delays',
    date: 'July 10, 2026',
    readTime: '5 min read',
    source: 'National Employment Monitor',
    imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600',
    reporter: 'Samarth Kulkarni (UP Desk)',
    solidarityCount: 3180,
    tags: ['SSC Result', 'RRB Calendars', 'Aspirants Campaign'],
    isHot: false,
    verificationUrl: 'https://ssc.gov.in/',
    verificationSource: 'SSC Grievance & RTI Desk'
  },
  {
    id: 'art-4',
    title: "State Assembly to Table Landmark Mental Well-being Bill",
    summary: "The proposed law mandates coaching centres to reduce testing stress, install active helplines, and hire permanent clinical psychologists.",
    content: "Following intense campaigning by medical and engineering aspirants, a path-breaking Student Wellness Bill will be discussed in the State Assembly. Under the proposed provisions, competitive coaching centers with over 500 students must limit weekly test frequencies, remove comparative marks display boards, and set up mandatory, confidential counseling units. Non-compliance could lead to heavy financial penalties.",
    category: 'Advocacy',
    categoryLabel: '🎓 Student Wellness',
    date: 'July 08, 2026',
    readTime: '3 min read',
    source: 'Health & Policy Review',
    imageUrl: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=600',
    reporter: 'Kavitha S. (Chennai Bureau)',
    solidarityCount: 1980,
    tags: ['Mental Health', 'Wellness Bill', 'Kota Support'],
    isHot: false,
    verificationUrl: 'https://sansad.in/',
    verificationSource: 'Legislative Assembly Registry'
  }
];

export default function NewsSectionComponent() {
  const [news, setNews] = useState<NewsArticle[]>(INITIAL_NEWS_ARTICLES);
  const [portraits, setPortraits] = useState<YouthPortrait[]>(INITIAL_YOUTH_PORTRAITS);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Carousel for Motivational Thoughts
  const [currentThoughtIndex, setCurrentThoughtIndex] = useState(0);

  // Video Dispatch Simulation State
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [videoDispatchSelected, setVideoDispatchSelected] = useState<number>(0);
  const [videoTime, setVideoTime] = useState(24); // mock seek time in seconds

  const dispatches = [
    {
      id: 1,
      title: "Kota Ground Report: Aspirants Outline Extreme Stress",
      reporter: "Arpit Sharma",
      location: "Kota Coaching Hub",
      duration: "02:15",
      subtitles: [
        "We study for 14 hours a day, but the fear of sudden cancellations looms over us.",
        "When paper leaks happen, a year of our family's savings is instantly wasted.",
        "We are organizing a silent protest to demand free peer-to-peer counselling tables."
      ]
    },
    {
      id: 2,
      title: "Prayagraj RRB Candidates Demand Fast-Track Joining",
      reporter: "Siddharth Dwivedi",
      location: "Prayagraj Station Protest Site",
      duration: "01:45",
      subtitles: [
        "It's been 18 months since the merit list was officially published.",
        "We are filing mass RTIs to force the board to declare actual joining dates.",
        "We demand a mandatory timeline law to protect our prime youth career years."
      ]
    }
  ];

  const handleNextThought = () => {
    setCurrentThoughtIndex((prev) => (prev + 1) % MOTIVATIONAL_THOUGHTS.length);
  };

  const handlePrevThought = () => {
    setCurrentThoughtIndex((prev) => (prev - 1 + MOTIVATIONAL_THOUGHTS.length) % MOTIVATIONAL_THOUGHTS.length);
  };

  const handleIncrementSolidarity = (id: string) => {
    setNews(prev => prev.map(art => {
      if (art.id === id) {
        return { ...art, solidarityCount: art.solidarityCount + 1 };
      }
      return art;
    }));
  };

  const handlePortraitSolidarity = (id: string) => {
    setPortraits(prev => prev.map(p => {
      if (p.id === id) {
        return { ...p, solidaritySignatures: p.solidaritySignatures + 1 };
      }
      return p;
    }));
  };

  const filteredNews = news.filter(art => {
    const matchesCategory = selectedCategory === 'All' || art.category === selectedCategory;
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          art.summary.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          art.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-12">
      
      {/* HEADER SECTION */}
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold font-mono tracking-widest text-[#ec4899] bg-[#ec4899]/5 border border-pink-200 uppercase">
          📢 youth rights press room
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-none uppercase italic">
          Yuva Shakti News & Demands
        </h2>
        <p className="text-xs text-slate-500 leading-relaxed font-sans">
          Ground journalism covering student assembly milestones, anti-leak legal challenges, accommodation rights campaigns, and active policy demands.
        </p>
      </div>

      {/* MOTIVATIONAL THOUGHT BANNER */}
      <div className="relative overflow-hidden bg-slate-950 text-white rounded-3xl p-6 md:p-8 shadow-md border border-slate-900">
        <div className="absolute inset-0 pointer-events-none opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <line x1="0" y1="20" x2="100" y2="80" stroke="white" strokeWidth="0.5" />
            <line x1="100" y1="20" x2="0" y2="80" stroke="white" strokeWidth="0.5" />
            <circle cx="50" cy="50" r="30" stroke="white" strokeWidth="0.25" fill="none" />
          </svg>
        </div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="shrink-0 bg-[#ec4899]/15 p-4 rounded-2xl border border-[#ec4899]/25 text-[#ec4899] self-start md:self-auto">
            <Quote className="w-8 h-8 fill-[#ec4899]" />
          </div>
          
          <div className="flex-1 space-y-2">
            <span className="text-[9px] font-mono tracking-widest text-pink-400 font-bold uppercase block">
              💡 MOTIVATED THOUGHT OF THE DAY
            </span>
            <p className="text-sm md:text-base font-outfit font-extrabold italic leading-relaxed text-white">
              "{MOTIVATIONAL_THOUGHTS[currentThoughtIndex].text}"
            </p>
            <div className="flex items-center gap-2 pt-1">
              <span className="text-[10px] font-mono font-bold text-slate-300">
                — {MOTIVATIONAL_THOUGHTS[currentThoughtIndex].author}
              </span>
              <span className="text-[8px] px-2 py-0.5 rounded bg-white/10 text-slate-300 font-mono">
                {MOTIVATIONAL_THOUGHTS[currentThoughtIndex].context}
              </span>
            </div>
          </div>

          <div className="flex gap-2 shrink-0">
            <button 
              onClick={handlePrevThought}
              className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white transition flex items-center justify-center cursor-pointer text-sm font-bold"
            >
              ←
            </button>
            <button 
              onClick={handleNextThought}
              className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white transition flex items-center justify-center cursor-pointer text-sm font-bold"
            >
              →
            </button>
          </div>
        </div>
      </div>

      {/* MAIN LAYOUT: VIDEOS DISPATCH & SKETCHES PORTRAIT ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* INTERACTIVE VIDEO BROADCAST MONITOR (7 COLS) */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Video className="w-4 h-4 text-red-500" />
              <h3 className="text-xs font-bold font-mono uppercase tracking-widest text-slate-800">
                Live On-Ground Video Dispatches
              </h3>
            </div>
            <span className="text-[8px] bg-red-50 text-red-600 border border-red-250 px-2 py-0.5 rounded font-mono font-bold">
              AUDIO STREAM ACTIVE
            </span>
          </div>

          {/* SIMULATED VIDEO PLAYER */}
          <div className="relative aspect-video bg-slate-950 rounded-2xl overflow-hidden border border-slate-900 flex flex-col justify-between p-4 shadow-inner group">
            {/* Scanlines Overlay for realism */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.15)_50%)] bg-[length:100%_4px] pointer-events-none z-10" />
            
            {/* Live blinking tag */}
            <div className="flex justify-between items-start z-10">
              <span className="inline-flex items-center gap-1 text-[9px] font-mono text-red-500 bg-black/75 px-2.5 py-1 rounded-md border border-red-500/20 font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                CAM DISPATCH: #{dispatches[videoDispatchSelected].id}
              </span>
              <span className="text-[9px] font-mono text-slate-300 bg-black/60 px-2 py-0.5 rounded">
                IST (UTC +5:30)
              </span>
            </div>

            {/* Video content: Animated visual representation */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
              {isVideoPlaying ? (
                /* Simulated live audio spectrum wave when playing */
                <div className="space-y-4">
                  <div className="flex items-end justify-center gap-1.5 h-12">
                    {[...Array(14)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="w-1.5 bg-[#ec4899] rounded-full"
                        animate={{ height: [10, 48, 12, 36, 10][i % 5] }}
                        transition={{
                          repeat: Infinity,
                          duration: 1 + (i % 3) * 0.2,
                          ease: "easeInOut"
                        }}
                      />
                    ))}
                  </div>
                  <p className="text-[11px] text-slate-400 font-mono uppercase tracking-widest">
                    Dispatch playing... 512Kbps Stereo
                  </p>
                </div>
              ) : (
                /* Poster state */
                <div className="space-y-3 cursor-pointer" onClick={() => setIsVideoPlaying(true)}>
                  <div className="w-16 h-16 rounded-full bg-[#ec4899] text-white flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition mx-auto">
                    <Play className="w-8 h-8 fill-white ml-1" />
                  </div>
                  <span className="block text-xs font-bold text-white tracking-widest uppercase">
                    Play Video Dispatch Testimony
                  </span>
                  <span className="block text-[10px] text-slate-400 font-mono">
                    Recorded live in {dispatches[videoDispatchSelected].location} by {dispatches[videoDispatchSelected].reporter}
                  </span>
                </div>
              )}
            </div>

            {/* Video Subtitles Banner */}
            <div className="w-full bg-black/80 border border-slate-800 p-2.5 rounded-xl text-center z-10">
              <p className="text-[11px] font-medium text-amber-300 leading-normal font-sans">
                {isVideoPlaying 
                  ? `"${dispatches[videoDispatchSelected].subtitles[Math.floor(videoTime / 10) % dispatches[videoDispatchSelected].subtitles.length]}"`
                  : `Select a dispatch below to play student recordings...`
                }
              </p>
            </div>

            {/* Simulated Seek Bar and Playback Controls */}
            <div className="flex justify-between items-center z-10 pt-2 border-t border-white/5 bg-slate-950/80 p-2 rounded-lg mt-1">
              <button 
                onClick={() => setIsVideoPlaying(!isVideoPlaying)}
                className="p-1.5 bg-white text-black hover:bg-slate-200 rounded-lg text-xs font-bold cursor-pointer transition shrink-0"
              >
                {isVideoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-black" />}
              </button>
              
              <div className="flex-1 mx-3 flex items-center gap-2">
                <span className="text-[9px] font-mono text-slate-400">00:{videoTime < 10 ? `0${videoTime}` : videoTime}</span>
                <input 
                  type="range" 
                  min="0" 
                  max="30" 
                  value={videoTime} 
                  onChange={(e) => {
                    setVideoTime(parseInt(e.target.value));
                    if(!isVideoPlaying) setIsVideoPlaying(true);
                  }}
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#ec4899]"
                />
                <span className="text-[9px] font-mono text-slate-400">{dispatches[videoDispatchSelected].duration}</span>
              </div>

              <div className="flex items-center gap-1 text-slate-400">
                <Volume2 className="w-3.5 h-3.5" />
                <span className="text-[9px] font-mono">100%</span>
              </div>
            </div>
          </div>

          {/* DISPATCH SELECTOR LIST */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {dispatches.map((disp, index) => (
              <button
                key={disp.id}
                onClick={() => {
                  setVideoDispatchSelected(index);
                  setIsVideoPlaying(true);
                  setVideoTime(0);
                }}
                className={`p-4 border text-left rounded-2xl transition cursor-pointer flex flex-col justify-between ${
                  videoDispatchSelected === index 
                    ? 'bg-[#ec4899]/5 border-[#ec4899]/30' 
                    : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[8px] font-mono text-slate-500 uppercase tracking-widest font-black">
                    <span>📍 {disp.location}</span>
                    <span>⏱️ {disp.duration}</span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-800 uppercase italic">
                    {disp.title}
                  </h4>
                </div>
                <div className="text-[9px] text-[#ec4899] font-mono font-bold mt-2 flex items-center">
                  By {disp.reporter} • Listen dispatch →
                </div>
              </button>
            ))}
          </div>

        </div>

        {/* REGIONAL STUDENT PORTRAITS & SKETCHES PORTAL (5 COLS) */}
        <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <div className="border-b border-slate-200 pb-2.5 flex items-center justify-between">
              <div className="space-y-0.5">
                <h3 className="text-xs font-black font-display uppercase tracking-widest text-slate-800">
                  Regional Youth Sketches
                </h3>
                <p className="text-[9px] text-slate-500 font-mono uppercase tracking-wider font-bold">
                  Sketches and portraits of student activists.
                </p>
              </div>
              <span className="text-[8px] bg-indigo-50 border border-indigo-250 text-indigo-700 px-2 py-0.5 rounded font-mono font-bold">
                PORTRAIT GALLERY
              </span>
            </div>

            {/* SCROLLABLE GRID OF STUDENT STORIES AND SVG CARTOONS */}
            <div className="space-y-4 max-h-[440px] overflow-y-auto pr-1">
              {portraits.map((p) => (
                <div 
                  key={p.id}
                  className="bg-white border border-slate-200 p-4 rounded-2xl space-y-3.5 hover:shadow-sm transition"
                >
                  <div className="flex items-center gap-3">
                    {/* Portrait Image with ReferrerPolicy */}
                    <div className="shrink-0 w-12 h-12 rounded-xl overflow-hidden border border-slate-200 shadow-inner relative">
                      <img 
                        src={p.portraitUrl} 
                        alt={p.name} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover filter saturate-100"
                      />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 uppercase">{p.name}</h4>
                      <p className="text-[9px] text-indigo-600 font-mono uppercase font-black tracking-wider leading-none mt-0.5">
                        {p.role}
                      </p>
                      <p className="text-[8px] text-slate-400 font-mono mt-0.5">
                        📍 {p.city}
                      </p>
                    </div>
                  </div>

                  <div className="bg-slate-50 border border-slate-150 p-2.5 rounded-xl relative">
                    <p className="text-[10px] text-slate-600 leading-normal font-medium italic">
                      "{p.quote}"
                    </p>
                  </div>

                  <div className="flex justify-between items-center text-[10px] bg-slate-50 p-2 rounded-xl border border-slate-150">
                    <div className="space-y-0.5">
                      <span className="text-[8px] font-mono text-slate-400 uppercase font-bold block leading-none">DEMAND</span>
                      <span className="text-[9px] text-slate-800 font-bold uppercase">{p.demand}</span>
                    </div>
                    
                    <button
                      onClick={() => handlePortraitSolidarity(p.id)}
                      className="px-2.5 py-1.5 bg-[#ec4899] hover:bg-pink-600 text-white rounded-lg text-[8px] font-mono uppercase font-bold tracking-widest cursor-pointer transition flex items-center gap-1 shrink-0"
                    >
                      ✊ SOLIDARITY ({p.solidaritySignatures.toLocaleString()})
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-100 border border-slate-200 rounded-2xl p-4 text-[10px] font-mono text-slate-550 leading-relaxed font-bold uppercase tracking-wider text-center mt-4">
            🎨 ALL PORTRAITS VERIFIED BY STUDENT HUB REPRESENTATIVES
          </div>
        </div>

      </div>

      {/* FILTERABLE NEWS ARTICLES FEED */}
      <div className="space-y-6">
        
        {/* FILTERS HEADER */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center border-b border-slate-200 pb-4">
          <div className="flex flex-wrap gap-2">
            {['All', 'Integrity', 'Welfare', 'Careers', 'Advocacy'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-[10px] font-bold font-mono uppercase tracking-widest transition cursor-pointer ${
                  selectedCategory === cat 
                    ? 'bg-slate-900 text-white font-bold' 
                    : 'bg-slate-50 text-slate-500 hover:text-slate-900 border border-slate-200'
                }`}
              >
                {cat === 'All' ? '📂 ALL STORIES' : cat === 'Integrity' ? '📑 INTEGRITY' : cat === 'Welfare' ? '🛡️ WELFARE' : cat === 'Careers' ? '💼 CAREER DELAYS' : '🎓 WELLNESS'}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative max-w-xs w-full">
            <input
              type="text"
              placeholder="Search news & demands..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 focus:border-indigo-500 focus:outline-none text-slate-800 placeholder-slate-400"
            />
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          </div>
        </div>

        {/* ARTICLES FEED */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredNews.map((art) => (
              <motion.div
                key={art.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                onClick={() => {
                  if (art.verificationUrl) {
                    window.open(art.verificationUrl, '_blank', 'noopener,noreferrer');
                  }
                }}
                className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md hover:border-slate-350 transition relative group cursor-pointer"
              >
                {/* Hot badge */}
                {art.isHot && (
                  <span className="absolute top-4 left-4 z-10 bg-red-600 text-white text-[8px] font-mono uppercase font-black tracking-widest px-2 py-0.5 rounded">
                    ⚡ HOT UPDATE
                  </span>
                )}

                {/* News Image with ReferrerPolicy */}
                <div className="aspect-video w-full bg-slate-100 overflow-hidden relative">
                  <img 
                    src={art.imageUrl} 
                    alt={art.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
                  
                  {/* Redirect Hover Overlay */}
                  {art.verificationUrl && (
                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
                      <span className="bg-white/95 text-slate-950 text-[9px] font-mono font-bold tracking-widest px-3.5 py-2 rounded-xl shadow-lg border border-slate-200 uppercase flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-all duration-350">
                        <Newspaper className="w-3.5 h-3.5 text-indigo-600 animate-pulse" /> Open Official Source ↗
                      </span>
                    </div>
                  )}

                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-[10px] text-white font-mono font-bold uppercase z-10">
                    <span>{art.categoryLabel}</span>
                    <span>{art.date}</span>
                  </div>
                </div>

                {/* Content Box */}
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    {art.verificationUrl && (
                      <div className="mb-2.5">
                        <VerifiedBadge url={art.verificationUrl} sourceName={art.verificationSource} />
                      </div>
                    )}
                    <h3 className="text-base md:text-lg font-black text-slate-900 uppercase italic leading-tight group-hover:text-indigo-650 transition">
                      {art.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed font-sans">
                      {art.summary}
                    </p>
                    <p className="text-[11px] text-slate-500 font-sans border-l-2 border-slate-200 pl-3 italic py-1 bg-slate-50/50 rounded-r-lg">
                      {art.content}
                    </p>
                  </div>

                  <div className="space-y-3.5 pt-4 border-t border-slate-150">
                    <div className="flex flex-wrap gap-1.5">
                      {art.tags.map(t => (
                        <span key={t} className="text-[8px] font-mono text-slate-500 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded font-bold uppercase">
                          #{t}
                        </span>
                      ))}
                    </div>

                    <div className="flex justify-between items-center text-[10px]">
                      <div className="space-y-0.5">
                        <span className="text-[8px] text-slate-400 font-mono font-bold block leading-none">REPORTER BYLINE</span>
                        <span className="font-bold text-slate-700">{art.reporter}</span>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleIncrementSolidarity(art.id);
                        }}
                        className="px-3 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl font-mono text-slate-700 hover:text-black font-black uppercase transition cursor-pointer flex items-center gap-1.5"
                      >
                        <ThumbsUp className="w-3.5 h-3.5 text-slate-500" />
                        Solidarity ({art.solidarityCount})
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredNews.length === 0 && (
          <div className="text-center py-16 bg-slate-50 rounded-3xl border border-slate-200 space-y-2">
            <AlertCircle className="w-8 h-8 text-slate-400 mx-auto" />
            <h4 className="text-sm font-bold uppercase text-slate-700">No Articles Match Your Search</h4>
            <p className="text-xs text-slate-500">Try choosing a different category filter or typing other keywords.</p>
          </div>
        )}
      </div>

    </div>
  );
}
