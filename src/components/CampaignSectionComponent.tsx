import React, { useState, useEffect } from 'react';
import { 
  Flame, Award, AlertTriangle, Users, Heart, Share2, 
  CheckCircle, Sparkles, Send, ShieldAlert, Landmark, Play, Scale, Activity, Droplets, Smile, MessageSquare, Info, ThumbsUp, Link2, Camera, Download, HelpCircle, Cpu, X, Eye, RefreshCw, Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import SocialShareModal from './SocialShareModal';
import { createSolidarityCardDataUrl as generateSolidarityCardDataUrl } from '../lib/canvasUtils';

interface CampaignSectionComponentProps {
  checkAuthAndRun: (message: string, callback: () => void) => void;
}

interface YouthIdeaReply {
  id: string;
  name: string;
  college: string;
  reply: string;
  timestamp: number;
  parentId?: string;
  replyToName?: string;
}

interface YouthIdea {
  id: string;
  name: string;
  college: string;
  city: string;
  idea: string;
  upvotes: number;
  hasUpvoted?: boolean;
  timestamp: number;
  replies?: YouthIdeaReply[];
}

interface PollOption {
  id: string;
  text: string;
  votes: number;
}

export default function CampaignSectionComponent({ checkAuthAndRun }: CampaignSectionComponentProps) {
  // Share Modal State
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [sharePlatform, setSharePlatform] = useState<'facebook' | 'instagram'>('instagram');

  // Campaign signature count
  const [totalStands, setTotalStands] = useState(128450);
  const [hasSigned, setHasSigned] = useState(false);

  // Sonam Wangchung Support state
  const [sonamStands, setSonamStands] = useState(94280);
  const [hasStoodWithSonam, setHasStoodWithSonam] = useState(false);

  // Poll state
  const [hasVoted, setHasVoted] = useState(false);
  const [pollOptions, setPollOptions] = useState<PollOption[]>([
    { id: 'opt-pradhan', text: 'Immediate resignation of Dharmendra Pradhan (for administrative accountability)', votes: 54120 },
    { id: 'opt-leak', text: 'Strict execution of Public Examinations Act 2024 with mandatory 10-year prison sentences', votes: 41050 },
    { id: 'opt-calendar', text: 'Enacting a statutory 90-day exam-to-appointment annual recruitment calendar', votes: 35480 },
    { id: 'opt-rent', text: 'Setting statutory rent caps & compulsory electrical/fire audits for coaching basements', votes: 28200 },
    { id: 'opt-monopoly', text: 'Massive public funding for modern state libraries to break commercial private coaching monopolies', votes: 19400 },
    { id: 'opt-other', text: 'Other (Propose your own reform idea for collective student consensus)', votes: 24800 }
  ]);

  // Interactive Polling 'Other' State
  const [isEnteringOtherIdea, setIsEnteringOtherIdea] = useState(false);
  const [otherIdeaText, setOtherIdeaText] = useState('');
  const [otherIdeaName, setOtherIdeaName] = useState('');
  const [otherIdeaCollege, setOtherIdeaCollege] = useState('');

  // Interactive commenting/replying state
  const [replyInputs, setReplyInputs] = useState<Record<string, string>>({});
  const [activeReplyId, setActiveReplyId] = useState<string | null>(null);

  // Comments / Solution Ideas board state
  const [youthIdeas, setYouthIdeas] = useState<YouthIdea[]>([]);
  const [newIdeaText, setNewIdeaText] = useState('');
  
  // Sharing States
  const [shareCount, setShareCount] = useState(4890);
  const [showCopiedAlert, setShowCopiedAlert] = useState(false);
  const [activeShareTab, setActiveShareTab] = useState<'preview' | 'instagram' | 'facebook' | 'twitter' | 'whatsapp'>('preview');

  // Sub tab tracking
  const [activeSubTab, setActiveSubTab] = useState<'overview' | 'live-strike' | 'sketches' | 'action'>('overview');

  // Pulse rate simulation for satyagraha indicators
  const [wangchukPulse, setWangchukPulse] = useState(72);
  const [protestStrength, setProtestStrength] = useState(15400);

  // Sonam Wangchuk bio interactive tabs
  const [wangchukBioTab, setWangchukBioTab] = useState<'about' | 'innovations' | 'achievements' | 'stance'>('about');

  // Card customization states
  const [cardName, setCardName] = useState('Verified Aspirant');
  const [cardCollege, setCardCollege] = useState('Student Union Member');
  const [cardCity, setCardCity] = useState('India');
  const [cardId, setCardId] = useState(`YS-SONAM-${Math.floor(1000 + Math.random() * 9000)}`);
  const [cardTheme, setCardTheme] = useState<'mountain' | 'satyagraha' | 'dark' | 'tricolor'>('mountain');
  const [cardComment, setCardComment] = useState('I stand with Sonam Wangchuk for educational accountability & exam integrity.');
  const [isGeneratingCard, setIsGeneratingCard] = useState(false);
  const [cardGeneratedSuccess, setCardGeneratedSuccess] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  // Interactive Youth Power Banner States
  const [bannerClickPower, setBannerClickPower] = useState(94280); // base from sonamStands
  const [showPowerPulse, setShowPowerPulse] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  const [isBannerHovered, setIsBannerHovered] = useState(false);

  // Preview Modal States
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [previewImageDataUrl, setPreviewImageDataUrl] = useState('');

  // Load and init state from local storage
  useEffect(() => {
    // Pre-load card user details if logged in
    const userObj = JSON.parse(localStorage.getItem('yuvaswar_logged_in_user') || '{}');
    if (userObj.name) setCardName(userObj.name);
    if (userObj.college) setCardCollege(userObj.college);
    if (userObj.city) setCardCity(userObj.city);

    // 1. Load signatures / stands
    const savedStands = localStorage.getItem('yuvaswar_campaign_stands_v2');
    if (savedStands) {
      setTotalStands(parseInt(savedStands, 10));
    } else {
      localStorage.setItem('yuvaswar_campaign_stands_v2', '128450');
    }

    const savedSigned = localStorage.getItem('yuvaswar_campaign_has_signed_v2') === 'true';
    setHasSigned(savedSigned);

    // Load Sonam Wangchung support
    const savedSonamStands = localStorage.getItem('yuvaswar_sonam_stands');
    if (savedSonamStands) {
      const val = parseInt(savedSonamStands, 10);
      setSonamStands(val);
      setBannerClickPower(val);
    } else {
      localStorage.setItem('yuvaswar_sonam_stands', '94280');
      setBannerClickPower(94280);
    }

    const savedHasStoodWithSonam = localStorage.getItem('yuvaswar_has_stood_with_sonam') === 'true';
    setHasStoodWithSonam(savedHasStoodWithSonam);

    // 2. Load Poll
    const savedPollVoted = localStorage.getItem('yuvaswar_campaign_poll_voted_v2') === 'true';
    setHasVoted(savedPollVoted);

    const savedPollOptions = localStorage.getItem('yuvaswar_campaign_poll_options_v2');
    if (savedPollOptions) {
      setPollOptions(JSON.parse(savedPollOptions));
    }

    // 3. Load Shares
    const savedShares = localStorage.getItem('yuvaswar_campaign_shares_v2');
    if (savedShares) {
      setShareCount(parseInt(savedShares, 10));
    } else {
      localStorage.setItem('yuvaswar_campaign_shares_v2', '4890');
    }

    // 4. Load or Init Youth Ideas
    const savedIdeas = localStorage.getItem('yuvaswar_campaign_youth_ideas_v2');
    if (savedIdeas) {
      setYouthIdeas(JSON.parse(savedIdeas));
    } else {
      const initialIdeas: YouthIdea[] = [
        {
          id: 'idea-1',
          name: 'Priya Sharma',
          college: 'Miranda House, Delhi University',
          city: 'Delhi',
          idea: 'We need decentralized testing hubs in state universities instead of outsourced single-vendor private test centers to prevent system-wide hacking.',
          upvotes: 842,
          timestamp: Date.now() - 3600000 * 5
        },
        {
          id: 'idea-2',
          name: 'Abhishek Mishra',
          college: 'Aspirant (UPSC CSE)',
          city: 'Old Rajinder Nagar, Delhi',
          idea: 'Proposing an independent statutory Student Ombudsman who is empowered to audit testing agencies, investigate leak complaints, and protect whistleblowers.',
          upvotes: 620,
          timestamp: Date.now() - 3600000 * 3
        },
        {
          id: 'idea-3',
          name: 'Sneha Patil',
          college: 'ILS Law College',
          city: 'Pune',
          idea: 'In addition to demanding Dharmendra Pradhan\'s resignation, we must ensure future ministers are legally bound to hold public town halls quarterly with student organizations.',
          upvotes: 511,
          timestamp: Date.now() - 3600000 * 1
        }
      ];
      setYouthIdeas(initialIdeas);
      localStorage.setItem('yuvaswar_campaign_youth_ideas_v2', JSON.stringify(initialIdeas));
    }

    // Pulse rate simulator
    const interval = setInterval(() => {
      setWangchukPulse(Math.floor(70 + Math.random() * 6));
      setProtestStrength(prev => prev + Math.floor(Math.random() * 5));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Handlers
  const handleSignCampaign = () => {
    checkAuthAndRun('Sign our verified national campaign demanding education reform and the resignation of Dharmendra Pradhan.', () => {
      if (hasSigned) return;
      
      const newStands = totalStands + 1;
      setTotalStands(newStands);
      setHasSigned(true);
      localStorage.setItem('yuvaswar_campaign_stands_v2', newStands.toString());
      localStorage.setItem('yuvaswar_campaign_has_signed_v2', 'true');

      // Add a user comment
      const userObj = JSON.parse(localStorage.getItem('yuvaswar_logged_in_user') || '{}');
      const newIdea: YouthIdea = {
        id: `signed-sys-${Date.now()}`,
        name: userObj.name || 'Verified Aspirant',
        college: userObj.college || 'Youth wing',
        city: userObj.city || 'India',
        idea: 'I officially stand in solidarity! Demanding immediate administrative accountability, resignation of Dharmendra Pradhan, and leakage-free testing systems.',
        upvotes: 1,
        timestamp: Date.now()
      };
      const updatedIdeas = [newIdea, ...youthIdeas];
      setYouthIdeas(updatedIdeas);
      localStorage.setItem('yuvaswar_campaign_youth_ideas_v2', JSON.stringify(updatedIdeas));
    });
  };

  const handleStandWithSonam = () => {
    checkAuthAndRun('Register your support and stand with Sonam Wangchung for education and systemic reforms.', () => {
      if (hasStoodWithSonam) {
        const el = document.getElementById('sonam-card-studio');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      
      const newStands = sonamStands + 1;
      setSonamStands(newStands);
      setHasStoodWithSonam(true);
      localStorage.setItem('yuvaswar_sonam_stands', newStands.toString());
      localStorage.setItem('yuvaswar_has_stood_with_sonam', 'true');

      // Add a user comment specifically standing with Sonam Wangchung
      const userObj = JSON.parse(localStorage.getItem('yuvaswar_logged_in_user') || '{}');
      if (userObj.name) setCardName(userObj.name);
      if (userObj.college) setCardCollege(userObj.college);
      if (userObj.city) setCardCity(userObj.city);

      const newIdea: YouthIdea = {
        id: `sonam-sys-${Date.now()}`,
        name: userObj.name || 'Verified Aspirant',
        college: userObj.college || 'Student Union Member',
        city: userObj.city || 'India',
        idea: 'I stand in absolute solidarity with Sonam Wangchung! Together we demand systemic accountability and an end to corruption in competitive exams.',
        upvotes: 1,
        timestamp: Date.now()
      };
      const updatedIdeas = [newIdea, ...youthIdeas];
      setYouthIdeas(updatedIdeas);
      localStorage.setItem('yuvaswar_campaign_youth_ideas_v2', JSON.stringify(updatedIdeas));

      setTimeout(() => {
        const el = document.getElementById('sonam-card-studio');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    });
  };

  const createSolidarityCardDataUrl = (
    name: string,
    id: string,
    college: string,
    city: string,
    comment: string,
    theme: string
  ): string => {
    return generateSolidarityCardDataUrl({ name, id, college, city, comment, theme });
  };

  const handleDownloadCard = () => {
    setIsGeneratingCard(true);
    setCardGeneratedSuccess(false);

    setTimeout(() => {
      try {
        const dataUrl = createSolidarityCardDataUrl(cardName, cardId, cardCollege, cardCity, cardComment, cardTheme);
        setPreviewImageDataUrl(dataUrl);
        setShowPreviewModal(true);
        setIsGeneratingCard(false);
      } catch (err) {
        console.error("Card preview canvas generation failed: ", err);
        setIsGeneratingCard(false);
      }
    }, 1200);
  };

  const handleCommitDownload = () => {
    try {
      const element = document.createElement("a");
      element.href = previewImageDataUrl;
      element.download = `${cardName.replace(/\s+/g, '_')}_stands_with_sonam.png`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
      setCardGeneratedSuccess(true);
    } catch (err) {
      console.error("Card download commitment failed: ", err);
    }
  };

  // Auto-update modal image preview on change
  useEffect(() => {
    if (showPreviewModal) {
      try {
        const dataUrl = createSolidarityCardDataUrl(cardName, cardId, cardCollege, cardCity, cardComment, cardTheme);
        setPreviewImageDataUrl(dataUrl);
      } catch (err) {
        console.error("Real-time preview auto-regeneration failed: ", err);
      }
    }
  }, [cardName, cardId, cardCollege, cardCity, cardComment, cardTheme, showPreviewModal]);

  const handleVotePoll = (optionId: string) => {
    if (optionId === 'opt-other') {
      setIsEnteringOtherIdea(true);
      return;
    }

    checkAuthAndRun('Cast your vote in our live national youth priority poll.', () => {
      if (hasVoted) return;

      const updatedOptions = pollOptions.map(opt => {
        if (opt.id === optionId) {
          return { ...opt, votes: opt.votes + 1 };
        }
        return opt;
      });

      setPollOptions(updatedOptions);
      setHasVoted(true);
      
      // Also increment total stands of youth standing for this campaign!
      const newStands = totalStands + 1;
      setTotalStands(newStands);

      localStorage.setItem('yuvaswar_campaign_stands_v2', newStands.toString());
      localStorage.setItem('yuvaswar_campaign_poll_voted_v2', 'true');
      localStorage.setItem('yuvaswar_campaign_poll_options_v2', JSON.stringify(updatedOptions));
    });
  };

  const handleConfirmOtherIdea = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otherIdeaText.trim()) return;

    checkAuthAndRun('Cast your vote on a custom reform idea.', () => {
      const userObj = JSON.parse(localStorage.getItem('yuvaswar_logged_in_user') || '{}');
      const authorName = otherIdeaName.trim() || userObj.name || 'Verified Aspirant';
      const authorCollege = otherIdeaCollege.trim() || userObj.college || 'Youth Consensus Group';
      
      // 1. Create custom poll option
      const customId = `custom-opt-${Date.now()}`;
      const newOption: PollOption = {
        id: customId,
        text: `Custom: ${otherIdeaText.trim()} (by ${authorName})`,
        votes: 1
      };

      // 2. Add to pollOptions, increment the generic 'opt-other' as well
      const updatedOptions = pollOptions.map(opt => {
        if (opt.id === 'opt-other') {
          return { ...opt, votes: opt.votes + 1 };
        }
        return opt;
      });

      const finalOptions = [...updatedOptions, newOption];
      setPollOptions(finalOptions);
      setHasVoted(true);

      // 3. Post as a YouthIdea for upvoting and commenting on the reform discussion board
      const newIdea: YouthIdea = {
        id: `idea-other-${Date.now()}`,
        name: authorName,
        college: authorCollege,
        city: userObj.city || 'India',
        idea: `[Custom Poll Option Proposed]: ${otherIdeaText.trim()}`,
        upvotes: 1,
        timestamp: Date.now(),
        replies: []
      };

      const updatedIdeas = [newIdea, ...youthIdeas];
      setYouthIdeas(updatedIdeas);
      localStorage.setItem('yuvaswar_campaign_youth_ideas_v2', JSON.stringify(updatedIdeas));

      // 4. Update signatures/stands count
      const newStands = totalStands + 1;
      setTotalStands(newStands);

      localStorage.setItem('yuvaswar_campaign_stands_v2', newStands.toString());
      localStorage.setItem('yuvaswar_campaign_poll_voted_v2', 'true');
      localStorage.setItem('yuvaswar_campaign_poll_options_v2', JSON.stringify(finalOptions));

      // 5. Clean up entry inputs
      setOtherIdeaText('');
      setOtherIdeaName('');
      setOtherIdeaCollege('');
      setIsEnteringOtherIdea(false);
    });
  };

  const handlePostReply = (ideaId: string, replyText: string, parentId?: string, replyToName?: string) => {
    if (!replyText.trim()) return;

    checkAuthAndRun('Post a comment or reply to this proposal.', () => {
      const userObj = JSON.parse(localStorage.getItem('yuvaswar_logged_in_user') || '{}');
      const newReply: YouthIdeaReply = {
        id: `reply-${Date.now()}`,
        name: userObj.name || 'Verified Aspirant',
        college: userObj.college || 'Student Union Member',
        reply: replyText.trim(),
        timestamp: Date.now(),
        parentId,
        replyToName
      };

      const updated = youthIdeas.map(idea => {
        if (idea.id === ideaId) {
          const existingReplies = idea.replies || [];
          return {
            ...idea,
            replies: [...existingReplies, newReply]
          };
        }
        return idea;
      });

      setYouthIdeas(updated);
      localStorage.setItem('yuvaswar_campaign_youth_ideas_v2', JSON.stringify(updated));
      
      // Clear reply text and active reply id
      const inputKey = parentId ? `${ideaId}-${parentId}` : ideaId;
      setReplyInputs(prev => ({ ...prev, [inputKey]: '', [ideaId]: '' }));
      setActiveReplyId(null);
    });
  };

  const handlePostIdea = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newIdeaText.trim()) return;

    checkAuthAndRun('Post your verified solution idea directly to the youth reform board.', () => {
      const userObj = JSON.parse(localStorage.getItem('yuvaswar_logged_in_user') || '{}');
      
      const newIdea: YouthIdea = {
        id: `idea-user-${Date.now()}`,
        name: userObj.name || 'Verified Youth Advocate',
        college: userObj.college || 'Competitive Student Wing',
        city: userObj.city || 'India',
        idea: newIdeaText.trim(),
        upvotes: 1,
        timestamp: Date.now()
      };

      const updated = [newIdea, ...youthIdeas];
      setYouthIdeas(updated);
      localStorage.setItem('yuvaswar_campaign_youth_ideas_v2', JSON.stringify(updated));
      setNewIdeaText('');

      // Increment stands count slightly for fresh community interaction
      const newStands = totalStands + 1;
      setTotalStands(newStands);
      localStorage.setItem('yuvaswar_campaign_stands_v2', newStands.toString());
    });
  };

  const handleUpvoteIdea = (ideaId: string) => {
    const updated = youthIdeas.map(idea => {
      if (idea.id === ideaId) {
        const alreadyUpvoted = idea.hasUpvoted;
        return {
          ...idea,
          upvotes: alreadyUpvoted ? idea.upvotes - 1 : idea.upvotes + 1,
          hasUpvoted: !alreadyUpvoted
        };
      }
      return idea;
    });
    setYouthIdeas(updated);
    localStorage.setItem('yuvaswar_campaign_youth_ideas_v2', JSON.stringify(updated));
  };

  const handleIncrementShare = (platform: string) => {
    const newShareCount = shareCount + 1;
    setShareCount(newShareCount);
    localStorage.setItem('yuvaswar_campaign_shares_v2', newShareCount.toString());

    const campaignMsg = `I stand with Sonam Wangchuk and Abhijeet Dipke (CJP) in the National Exam Integrity Crusade! Demanding the immediate resignation of Dharmendra Pradhan for administrative failure and strict anti-leak laws. View the beautiful interactive campaign dashboard, cast your vote, and join us:`;
    const url = window.location.origin;

    if (platform === 'copy') {
      const text = `${campaignMsg} ${url}`;
      navigator.clipboard.writeText(text).then(() => {
        setShowCopiedAlert(true);
        setTimeout(() => setShowCopiedAlert(false), 3000);
      });
    } else {
      let shareUrl = '';
      const encodedMsg = encodeURIComponent(campaignMsg);
      const encodedUrl = encodeURIComponent(url);
      
      if (platform === 'twitter') {
        shareUrl = `https://twitter.com/intent/tweet?text=${encodedMsg}&url=${encodedUrl}`;
      } else if (platform === 'whatsapp') {
        shareUrl = `https://api.whatsapp.com/send?text=${encodedMsg}%20${encodedUrl}`;
      } else if (platform === 'telegram') {
        shareUrl = `https://t.me/share/url?url=${encodedUrl}&text=${encodedMsg}`;
      } else if (platform === 'facebook' || platform === 'instagram') {
        setSharePlatform(platform);
        setIsShareModalOpen(true);
        return;
      }
      
      window.open(shareUrl, '_blank', 'noopener,noreferrer');
    }
  };

  // Poll percentage calculator
  const totalPollVotes = pollOptions.reduce((acc, opt) => acc + opt.votes, 0);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 text-slate-800 space-y-10">
      
      {/* 1. HERO CAMPAIGN BANNER */}
      <div className="relative bg-slate-950 text-white rounded-[2.5rem] p-6 md:p-12 overflow-hidden border border-slate-900 shadow-2xl">
        
        {/* Animated Tricolor Ambient Overlay */}
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <div className="absolute top-0 left-0 w-[50%] h-full bg-gradient-to-r from-orange-500 to-transparent blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-0 w-[50%] h-full bg-gradient-to-l from-emerald-500 to-transparent blur-3xl" />
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-8 space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold font-mono tracking-wider text-pink-400 bg-pink-500/10 border border-pink-500/20 uppercase">
              ⚡ LIVE UNIFIED MOVEMENT
            </span>
            
            <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight italic leading-[1.05]">
              National Campaign for <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-500 to-purple-400">Exam Integrity</span> <br/>
              & Dharmendra Pradhan's Resignation
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl font-light">
              Join Magsaysay Reformer <strong className="text-white font-bold">Sonam Wangchuk</strong> and <strong className="text-white font-bold">Abhijeet Dipke</strong> (Cockroach Janta Party) standing hand-in-hand with student unions. We demand immediate systemic protection from competitive paper leaks, unsafe basement libraries, and the accountability resignation of Union Education Minister <strong className="text-pink-400 font-bold">Dharmendra Pradhan</strong>.
            </p>

            <div className="flex flex-wrap gap-3 items-center">
              <div className="bg-slate-900 border border-slate-800 px-4 py-2.5 rounded-2xl flex items-center gap-2">
                <Flame className="w-4 h-4 text-orange-500 animate-pulse" />
                <span className="text-[10px] font-mono tracking-wider uppercase text-slate-300">
                  Day 12 of Reforms Mobilization
                </span>
              </div>
              <div className="bg-slate-900 border border-slate-800 px-4 py-2.5 rounded-2xl flex items-center gap-2">
                <Users className="w-4 h-4 text-emerald-400" />
                <span className="text-[10px] font-mono tracking-wider uppercase text-slate-300">
                  {totalStands.toLocaleString()} Youth Stand Registered
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 bg-white/5 border border-white/10 backdrop-blur-md rounded-3xl p-6 text-center space-y-4">
            <div className="text-xs font-mono tracking-widest text-pink-400 font-bold uppercase">CAMPAIGN SUPPORT BASE</div>
            <div className="text-3xl md:text-4xl font-black text-white font-display tracking-tight">
              {totalStands.toLocaleString()}
            </div>
            
            <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-gradient-to-r from-pink-500 to-indigo-500 h-full transition-all duration-1000"
                style={{ width: `${Math.min(100, (totalStands / 150000) * 100)}%` }}
              />
            </div>
            
            <div className="text-[9px] text-slate-400 font-mono flex justify-between">
              <span>Goal: 150,000 Support Stands</span>
              <span>{((totalStands / 150000) * 100).toFixed(1)}% complete</span>
            </div>

            <button
              onClick={handleSignCampaign}
              className={`w-full py-3 font-mono font-bold uppercase tracking-widest text-[10px] transition-all rounded-xl cursor-pointer ${
                hasSigned 
                  ? 'bg-emerald-500 text-white cursor-default border border-emerald-600' 
                  : 'bg-white hover:bg-pink-500 hover:text-white text-black'
              }`}
            >
              {hasSigned ? '✓ Support Stand Registered' : 'Stand in Solidarity & Sign'}
            </button>

            {/* Sonam Wangchung solidarity block */}
            <div className="border-t border-white/10 pt-4 mt-2 text-left space-y-2">
              <div className="flex justify-between items-center text-[9px] font-mono">
                <span className="text-orange-400 font-black uppercase tracking-widest">Standing with Sonam Wangchung</span>
                <span className="text-white font-bold">{sonamStands.toLocaleString()} Youths</span>
              </div>
              
              <button
                onClick={handleStandWithSonam}
                className={`w-full py-2.5 font-mono font-bold uppercase tracking-widest text-[9px] transition-all rounded-xl cursor-pointer ${
                  hasStoodWithSonam
                    ? 'bg-orange-500 text-white cursor-default border border-orange-600 animate-none'
                    : 'bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white shadow-md animate-pulse'
                }`}
              >
                {hasStoodWithSonam ? '✓ Standing with Sonam Wangchung' : 'Stand with Sonam Wangchung'}
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* 2. TABBED NAVIGATION */}
      <div className="flex border-b border-slate-200 overflow-x-auto scrollbar-none">
        {[
          { id: 'overview', label: 'Campaign Overview & Leaders' },
          { id: 'live-strike', label: 'Protest & Status Monitor' },
          { id: 'sketches', label: 'Youth Potential Gallery' },
          { id: 'action', label: 'Youth Ideas & Solutions Forum' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id as any)}
            className={`px-4 sm:px-6 pb-3 text-xs font-bold font-mono uppercase tracking-wider border-b-2 cursor-pointer transition shrink-0 ${
              activeSubTab === tab.id 
                ? 'border-pink-500 text-pink-600' 
                : 'border-transparent text-slate-400 hover:text-slate-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 3. CONDITIONAL SECTIONS */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSubTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.15 }}
          className="space-y-8"
        >

          {/* OVERVIEW TAB */}
          {activeSubTab === 'overview' && (
            <div className="space-y-8">
              
              {/* Main row: Poll + Details */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Campaign Demands and Details (7 cols) */}
                <div className="lg:col-span-7 bg-white border border-slate-150 rounded-3xl p-6 md:p-8 space-y-6 shadow-sm">
                  <div>
                    <h2 className="text-xl font-black uppercase italic tracking-tight text-slate-900">
                      Why we protest the Indian education system:
                    </h2>
                    <p className="text-xs text-slate-500 font-sans leading-relaxed mt-1">
                      Our national testing framework has been corrupted by commercial paper-solving syndicates, zero-accountability test administrators, and predatory pricing. Jointly co-led by Magsaysay Awardee Sonam Wangchuk and CJP digital mobilizer Abhijeet Dipke, we raise a peaceful satyagraha protest until structural protections are legalized.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 border border-slate-100 bg-slate-50 rounded-2xl space-y-2">
                      <span className="text-xs bg-pink-100 text-pink-850 font-mono px-2 py-0.5 rounded-md font-bold">Demand 01</span>
                      <h4 className="font-extrabold text-sm text-slate-900">Dharmendra Pradhan's Resignation</h4>
                      <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                        Demanding the immediate resignation of Education Minister Dharmendra Pradhan to set a precedent for strict administrative accountability over repeated national exam failures.
                      </p>
                    </div>

                    <div className="p-4 border border-slate-100 bg-slate-50 rounded-2xl space-y-2">
                      <span className="text-xs bg-orange-100 text-orange-850 font-mono px-2 py-0.5 rounded-md font-bold">Demand 02</span>
                      <h4 className="font-extrabold text-sm text-slate-900">Strict Anti-Leak Criminalization</h4>
                      <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                        Rigorous, fast-tracked implementation of the Public Examinations Act 2024 with a minimum of 10-year prison terms and full asset confiscation for leak syndicates.
                      </p>
                    </div>

                    <div className="p-4 border border-slate-100 bg-slate-50 rounded-2xl space-y-2">
                      <span className="text-xs bg-orange-100 text-orange-850 font-mono px-2 py-0.5 rounded-md font-bold">Demand 03</span>
                      <h4 className="font-extrabold text-sm text-slate-900">Mandatory recruitment Calendar</h4>
                      <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                        Legislate that government testing boards must complete answer keys, results, and mandatory job joinings within 90 days to end multi-year career freezes.
                      </p>
                    </div>

                    <div className="p-4 border border-slate-100 bg-slate-50 rounded-2xl space-y-2">
                      <span className="text-xs bg-pink-100 text-pink-850 font-mono px-2 py-0.5 rounded-md font-bold">Demand 04</span>
                      <h4 className="font-extrabold text-sm text-slate-900">Rent Caps & Safety Audits</h4>
                      <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                        Establish student-centric local tribunals to enforce structural safety, proper ventilation, and rent controls in coaching hubs like Mukherjee Nagar, Kota, and Pune.
                      </p>
                    </div>
                  </div>

                  <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wider font-mono">
                        Joint Protest Statement
                      </h4>
                      <p className="text-[11px] text-amber-800 leading-relaxed font-sans mt-1">
                        "Every paper leak steals a year of an aspirant's hard-earned life. When testing structures fall, and student safety in basements is compromised for profit, the leadership must accept moral liability. We stand united against the institutional decay of our education system." <br/>
                        <strong className="block mt-1 text-amber-900">— Sonam Wangchuk & Abhijeet Dipke</strong>
                      </p>
                    </div>
                  </div>
                </div>

                {/* INTERACTIVE POLL: Collective Consensus Solutions & Priorities Poll (5 cols) */}
                <div id="youth-poll" className="lg:col-span-5 bg-white border border-slate-150 rounded-3xl p-6 space-y-6 shadow-sm">
                  <div className="space-y-1">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-black font-mono tracking-widest text-pink-600 bg-pink-50 border border-pink-100 uppercase">
                      🗳️ 'Collective Consensus' Solutions Poll
                    </span>
                    <h3 className="text-base font-black text-slate-900 uppercase italic">
                      Vote on Proposed Solutions or Add Your Own
                    </h3>
                    <p className="text-xs text-slate-450 font-sans">
                      Youth voting trends determine exactly which legal bills our coalition pushes to the Parliament floor. Cast your vote.
                    </p>
                  </div>

                  <div className="space-y-3">
                    {isEnteringOtherIdea ? (
                      <form onSubmit={handleConfirmOtherIdea} className="p-4 border-2 border-dashed border-pink-300 bg-pink-50/20 rounded-2xl space-y-4 text-left">
                        <div className="flex justify-between items-center pb-2 border-b border-pink-100">
                          <span className="text-[10px] font-black font-mono text-pink-600 uppercase tracking-widest flex items-center gap-1.5">
                            <Sparkles className="w-4 h-4" /> Propose Custom Reform Solution
                          </span>
                          <button 
                            type="button" 
                            onClick={() => setIsEnteringOtherIdea(false)}
                            className="text-slate-400 hover:text-slate-600 text-[10px] font-mono font-bold uppercase"
                          >
                            Cancel
                          </button>
                        </div>

                        <div className="space-y-3">
                          <div className="space-y-1">
                            <label className="text-[9px] font-bold font-mono text-slate-500 uppercase block">Your Alternative Solution Idea *</label>
                            <textarea
                              placeholder="Describe your idea on how to address the Sonam Wangchuk-CJP protest demands..."
                              value={otherIdeaText}
                              onChange={(e) => setOtherIdeaText(e.target.value)}
                              rows={3}
                              className="w-full text-xs p-3 border border-slate-200 bg-white rounded-xl focus:border-pink-500 focus:outline-none focus:ring-1 focus:ring-pink-500 font-sans"
                              required
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <div className="space-y-1">
                              <label className="text-[9px] font-bold font-mono text-slate-500 uppercase block">Your Name (Optional)</label>
                              <input
                                type="text"
                                placeholder="Aspirant Name"
                                value={otherIdeaName}
                                onChange={(e) => setOtherIdeaName(e.target.value)}
                                className="w-full text-xs px-3 py-2 border border-slate-200 bg-white rounded-xl focus:border-pink-500 focus:outline-none font-sans"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-[9px] font-bold font-mono text-slate-500 uppercase block">College / City (Optional)</label>
                              <input
                                type="text"
                                placeholder="JNU, New Delhi"
                                value={otherIdeaCollege}
                                onChange={(e) => setOtherIdeaCollege(e.target.value)}
                                className="w-full text-xs px-3 py-2 border border-slate-200 bg-white rounded-xl focus:border-pink-500 focus:outline-none font-sans"
                              />
                            </div>
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="w-full py-2.5 bg-pink-600 hover:bg-pink-700 text-white font-mono font-bold text-[10px] uppercase tracking-widest rounded-xl transition flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                        >
                          <Send className="w-3.5 h-3.5" /> Post Idea & Cast Vote
                        </button>
                      </form>
                    ) : (
                      pollOptions.map((opt) => {
                        const percentage = totalPollVotes > 0 ? (opt.votes / totalPollVotes) * 100 : 0;
                        return (
                          <div key={opt.id} className="relative">
                            {hasVoted ? (
                              // Voted / Results State
                              <div className="border border-slate-100 bg-slate-50/50 rounded-2xl p-4 space-y-2 overflow-hidden relative">
                                <div 
                                  className="absolute top-0 left-0 bottom-0 bg-gradient-to-r from-pink-500/10 to-indigo-500/10 transition-all duration-1000"
                                  style={{ width: `${percentage}%` }}
                                />
                                <div className="relative z-10 flex justify-between items-center text-xs font-sans">
                                  <span className="font-bold text-slate-900 max-w-[80%]">{opt.text}</span>
                                  <span className="font-mono font-bold text-pink-600">{percentage.toFixed(1)}%</span>
                                </div>
                                <div className="relative z-10 text-[9px] text-slate-400 font-mono">
                                  {opt.votes.toLocaleString()} verified youth votes
                                </div>
                              </div>
                            ) : (
                              // Active Voting State
                              <button
                                onClick={() => handleVotePoll(opt.id)}
                                className="w-full text-left p-4 border border-slate-200 hover:border-pink-500 hover:bg-pink-500/5 transition-all rounded-2xl text-xs font-sans font-bold text-slate-800 flex justify-between items-center group cursor-pointer"
                              >
                                <span className="group-hover:text-pink-700 transition max-w-[90%]">{opt.text}</span>
                                <Sparkles className="w-4 h-4 text-slate-350 group-hover:text-pink-500 shrink-0" />
                              </button>
                            )}
                          </div>
                        );
                      })
                    )}
                  </div>

                  {hasVoted && (
                    <div className="text-center p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl">
                      <p className="text-xs text-emerald-800 font-sans font-bold flex items-center justify-center gap-1.5">
                        <CheckCircle className="w-4 h-4 text-emerald-600" />
                        Thank you! Your vote has been verified and registered.
                      </p>
                      <p className="text-[10px] text-slate-500 font-mono mt-1">
                        Total votes cast in this campaign: {totalPollVotes.toLocaleString()}
                      </p>
                    </div>
                  )}

                  {/* SOCIAL ENGAGEMENT AREA (CRITICAL) */}
                  <div className="border-t border-slate-100 pt-5 space-y-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="text-xs font-black uppercase italic text-slate-900">Amplify the Campaign</h4>
                        <p className="text-[10px] text-slate-400 font-mono">ENGAGE THE YOUTH & SPREAD THE WORD</p>
                      </div>
                      <div className="text-[10px] font-mono font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-md">
                        {shareCount.toLocaleString()} Shares
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => handleIncrementShare('twitter')}
                        className="py-2.5 bg-slate-900 hover:bg-slate-850 text-white rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-1 transition cursor-pointer"
                      >
                        <Share2 className="w-4 h-4" />
                        <span>X / Twitter</span>
                      </button>
                      <button
                        onClick={() => handleIncrementShare('whatsapp')}
                        className="py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-1 transition cursor-pointer"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>WhatsApp</span>
                      </button>
                      <button
                        onClick={() => handleIncrementShare('telegram')}
                        className="py-2.5 bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider flex flex-col items-center justify-center gap-1 transition cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        <span>Telegram</span>
                      </button>
                      <button
                        onClick={() => handleIncrementShare('facebook')}
                        className="py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider flex flex-col items-center justify-center gap-1 transition cursor-pointer"
                      >
                        <ThumbsUp className="w-4 h-4" />
                        <span>Facebook</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <button
                        onClick={() => handleIncrementShare('instagram')}
                        className="py-2.5 bg-gradient-to-r from-purple-600 to-pink-500 hover:opacity-90 text-white rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider flex flex-col items-center justify-center gap-1 transition cursor-pointer"
                      >
                        <Camera className="w-4 h-4" />
                        <span>Instagram</span>
                      </button>
                      <button
                        onClick={() => handleIncrementShare('copy')}
                        className="py-2.5 bg-slate-150 hover:bg-slate-200 text-slate-800 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider flex flex-col items-center justify-center gap-1 transition cursor-pointer border border-slate-250"
                      >
                        <Link2 className="w-4 h-4" />
                        <span>Copy Share Text</span>
                      </button>
                    </div>

                    <AnimatePresence>
                      {showCopiedAlert && (
                        <motion.div
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 5 }}
                          className="p-2 bg-pink-50 border border-pink-200 rounded-xl text-center text-[10px] font-mono text-pink-700 font-bold"
                        >
                          📋 Sticker text copied! Share directly on Instagram & Facebook stories!
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                </div>

              </div>

              {/* BEAUTIFUL VISUAL THUMBNAIL PREVIEW WORKSPACE (AS REQUESTED) */}
              <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 md:p-8 space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9px] font-black font-mono tracking-widest text-[#ec4899] bg-pink-50 border border-pink-100 uppercase">
                      🖼️ LIVE SHAREABLE THUMBNAIL CARD
                    </span>
                    <h3 className="text-lg font-black text-slate-900 uppercase italic mt-1">
                      Visual Preview of Campaign Thumbnail for Social Media Stories
                    </h3>
                    <p className="text-xs text-slate-500">
                      We have generated this beautiful dual-identity thumbnail card representing the true faces of this movement. Share this image on Instagram Stories, Facebook, and Twitter to build direct awareness!
                    </p>
                  </div>

                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => {
                        setSharePlatform('instagram');
                        setIsShareModalOpen(true);
                      }}
                      className="px-4 py-2.5 bg-pink-600 hover:bg-pink-700 text-white text-[10px] font-mono font-bold uppercase tracking-wider rounded-xl flex items-center gap-1.5 transition cursor-pointer shadow-md shadow-pink-500/10"
                    >
                      <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Configure & Export Card (JPEG/PNG)
                    </button>
                  </div>
                </div>

                {/* Actual Custom Created Thumbnail Preview Frame */}
                <div className="max-w-2xl mx-auto bg-slate-950 border-4 border-white shadow-2xl rounded-3xl overflow-hidden text-white relative font-sans aspect-[16/9] flex flex-col justify-between p-6">
                  
                  {/* Top Header Watermark inside preview */}
                  <div className="flex justify-between items-center relative z-10">
                    <div className="flex items-center gap-1 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                      <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping" />
                      <span className="text-[9px] font-mono font-black tracking-widest uppercase text-slate-100">Verified Youth Satyagraha</span>
                    </div>
                    <div className="text-[9px] font-mono font-black tracking-widest uppercase bg-pink-500 px-2 py-1 rounded-md">
                      #YUVASHAKTI
                    </div>
                  </div>

                  {/* Central Dual visual Split Thumbnail Frame */}
                  <div className="absolute inset-0 grid grid-cols-2 opacity-50 z-0">
                    
                    {/* Left Panel: Real representation of Sonam Wangchuk hunger fast */}
                    <div className="relative overflow-hidden group">
                      <img 
                        src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600" 
                        alt="Sonam Wangchuk Sitting in Satyagraha"
                        className="absolute inset-0 w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 transition-all duration-700"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/20 to-transparent" />
                      <div className="absolute bottom-2 left-2 bg-black/70 px-2 py-1 rounded text-[8px] font-mono border border-white/10 uppercase">
                        🏔️ SONAM WANGCHUK SATYAGRAHA
                      </div>
                    </div>

                    {/* Right Panel: Student CJP candles Jantar Mantar */}
                    <div className="relative overflow-hidden">
                      <img 
                        src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=600" 
                        alt="Students holding candles in solidarity"
                        className="absolute inset-0 w-full h-full object-cover brightness-75 grayscale hover:grayscale-0 transition-all duration-700"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-l from-slate-950 via-slate-950/20 to-transparent" />
                      <div className="absolute bottom-2 right-2 bg-black/70 px-2 py-1 rounded text-[8px] font-mono border border-white/10 uppercase">
                        ✊ CJP ASPIRANT CANDLE MARCH
                      </div>
                    </div>

                  </div>

                  {/* Gradient to darken background for copy legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-slate-950/30 z-1" />

                  {/* Headline Overlay */}
                  <div className="relative z-10 space-y-2 mt-auto text-left">
                    <span className="text-[10px] font-mono font-bold tracking-widest text-orange-400 uppercase">
                      CO-LED BY WANGCHUK & DIPKE
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight italic text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-300 leading-tight">
                      NATIONAL EXAM INTEGRITY CRUSADE: <br/>
                      DHARMENDRA PRADHAN MUST RESIGN!
                    </h2>
                    
                    <div className="flex justify-between items-center text-[9px] font-mono text-slate-300 pt-2 border-t border-white/10">
                      <span>✊ Joint Student Protest Initiative</span>
                      <span className="font-bold text-pink-400">🗳️ {totalStands.toLocaleString()} STANDING WITH US</span>
                    </div>
                  </div>

                </div>

                {/* Social Instructions box */}
                <div className="bg-white border border-slate-200 rounded-2xl p-4 flex gap-3">
                  <Info className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                  <div className="text-xs space-y-1">
                    <h4 className="font-bold text-slate-900">How to Share directly on Instagram & Facebook Stories:</h4>
                    <ul className="list-disc pl-4 text-slate-600 space-y-1 font-sans">
                      <li>Use the <strong>Copy Share Text</strong> button to copy the campaign sticker link.</li>
                      <li>Take a screenshot or save this visual card directly.</li>
                      <li>Open Instagram / Facebook, upload the card screenshot, add the <strong>Link Sticker</strong> with URL: <code className="bg-slate-100 px-1 py-0.5 rounded text-pink-600 font-bold">{window.location.origin}</code></li>
                      <li>Paste the copied text to invite your friends to vote!</li>
                    </ul>
                  </div>
                </div>

              </div>

              {/* Profiles of Leaders - Enhanced and Detailed as Requested */}
              <div className="space-y-10">
                
                {/* Sonam Wangchuk Majestic Interactive Showcase */}
                <div className="bg-white border border-slate-200 rounded-[2rem] overflow-hidden shadow-md">
                  
                  {/* Top Header Banner with Unsplash Mountain Backdrop */}
                  <div className="relative h-44 sm:h-56 bg-slate-900 overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200"
                      alt="Ladakh Mountain Range"
                      className="w-full h-full object-cover object-center opacity-40 blur-[1px]"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-black/30" />
                    
                    {/* Badge */}
                    <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex gap-2">
                      <span className="bg-amber-500 text-white text-[9px] font-mono font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-sm">
                        🎖️ Magsaysay Laureate
                      </span>
                      <span className="bg-pink-600 text-white text-[9px] font-mono font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-sm">
                        🏔️ Mountain Innovator
                      </span>
                    </div>
                  </div>

                  {/* Profile Info Overlay (Negative Margin Content) */}
                  <div className="px-6 md:px-10 pb-8 text-left relative z-10 -mt-16 sm:-mt-20 space-y-6">
                    <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 sm:gap-6">
                      
                      {/* Detailed avatar layout */}
                      <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-3xl bg-slate-100 border-4 border-white shadow-xl overflow-hidden shrink-0 relative">
                        <img 
                          src="https://upload.wikimedia.org/wikipedia/commons/e/e0/Sonam_Wangchuk_in_August_2021.jpg" 
                          alt="Sonam Wangchuk"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-[8px] font-mono py-1 text-center font-bold">
                          LEADER
                        </div>
                      </div>

                      <div className="space-y-1.5 pb-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-2xl sm:text-3xl font-black uppercase italic tracking-tight text-slate-900 leading-none">
                            Sonam Wangchuk
                          </h3>
                          <span className="bg-emerald-100 text-emerald-800 text-[9px] font-mono font-bold px-2 py-0.5 rounded-md uppercase">
                            Verified Reformer
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm font-semibold text-slate-550 font-mono tracking-wide uppercase">
                          Mechanical Engineer, Education Activist & Satyagrahi
                        </p>
                        <div className="flex flex-wrap gap-2 text-[10px] text-slate-400 font-mono">
                          <span>📍 Born: 1 Sept 1966, Uleytokpo (Ladakh)</span>
                          <span>•</span>
                          <span>🎓 NIT Srinagar Graduate</span>
                        </div>
                      </div>

                    </div>

                    {/* Interactive Showcase Tabs */}
                    <div className="flex border-b border-slate-150 overflow-x-auto scrollbar-none gap-2 pb-1">
                      {[
                        { id: 'about', label: 'Biography & Mission' },
                        { id: 'achievements', label: 'Laurels & Achievements' },
                        { id: 'innovations', label: 'Groundbreaking Innovations' },
                        { id: 'stance', label: 'Stance on Exam Integrity' }
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          onClick={() => setWangchukBioTab(tab.id as any)}
                          className={`px-3.5 py-2 text-[10px] sm:text-xs font-bold font-mono uppercase tracking-wider rounded-t-xl border-b-2 cursor-pointer transition shrink-0 ${
                            wangchukBioTab === tab.id 
                              ? 'border-pink-500 text-pink-600 bg-pink-500/5' 
                              : 'border-transparent text-slate-400 hover:text-slate-750'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    {/* Tab contents with smooth height/opacity transitions */}
                    <div className="bg-slate-50 border border-slate-150/80 rounded-2xl p-5 md:p-6 min-h-[180px] text-xs text-slate-600 font-sans leading-relaxed space-y-4">
                      
                      {wangchukBioTab === 'about' && (
                        <div className="space-y-4">
                          <div className="flex items-center gap-2 text-slate-900 font-bold text-sm uppercase font-mono tracking-tight">
                            <Users className="w-4 h-4 text-pink-500" /> Overcoming Adversity: The Journey
                          </div>
                          <p>
                            Sonam Wangchuk's extraordinary path started in a tiny Ladakhi hamlet with no school. He spent his early childhood learning to read and write in his mother tongue (Ladakhi) from his mother, only entering a formal school environment at the age of 9. He often mentions that this "unconventional, natural start" protected him from standard rote-learning constraints and fostered his intense passion for practical problem-solving.
                          </p>
                          <p>
                            After pursuing <strong>Mechanical Engineering</strong> from NIT Srinagar (1987), Sonam noticed that the government public school system in Ladakh had a staggering <strong>95% failure rate</strong> in matriculation exams. The state curriculum, textbooks, and examinations were formulated in alien languages and contexts (e.g., questions about oceans and tigers for children who had only seen frozen streams and snow leopards).
                          </p>
                          <p>
                            In 1988, Sonam co-founded <strong>SECMOL (Students' Educational and Cultural Movement of Ladakh)</strong> with local youth. SECMOL revolutionized high-altitude learning by treating failure as an invitation to innovate, completely reshaping public education and empowering dropouts to lead global sustainable initiatives.
                          </p>
                        </div>
                      )}

                      {wangchukBioTab === 'achievements' && (
                        <div className="space-y-4">
                          <div className="flex items-center gap-2 text-slate-900 font-bold text-sm uppercase font-mono tracking-tight">
                            <Award className="w-4 h-4 text-amber-500" /> Prestige Laurels & Global Recognitions
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-1.5 shadow-xs">
                              <div className="flex justify-between items-center">
                                <span className="text-[10px] font-black font-mono text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md uppercase">Ramon Magsaysay Award (2018)</span>
                                <span className="text-[10px] text-slate-400 font-mono">ASIA'S NOBEL</span>
                              </div>
                              <p className="text-[11px] leading-relaxed">
                                Honored for his uniquely systematic, collaborative, and practical community educational reforms, transforming Ladakhi youth prospects and creating sustainable solutions.
                              </p>
                            </div>

                            <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-1.5 shadow-xs">
                              <div className="flex justify-between items-center">
                                <span className="text-[10px] font-black font-mono text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md uppercase">Rolex Award for Enterprise (2016)</span>
                                <span className="text-[10px] text-slate-400 font-mono">GLOBAL INNOVATION</span>
                              </div>
                              <p className="text-[11px] leading-relaxed">
                                Awarded in London for inventing the iconic "Ice Stupa" artificial glaciers, which solved severe spring crop-planting water crises for remote trans-Himalayan farmers.
                              </p>
                            </div>

                            <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-1.5 shadow-xs">
                              <div className="flex justify-between items-center">
                                <span className="text-[10px] font-black font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md uppercase">Sustainable Architecture Award (2017)</span>
                                <span className="text-[10px] text-slate-400 font-mono">PARIS, FRANCE</span>
                              </div>
                              <p className="text-[11px] leading-relaxed">
                                Awarded for his highly efficient, passive solar-heated mud brick buildings, proving that buildings can remain hot (+18°C) in freezing winters using purely natural sun tracking.
                              </p>
                            </div>

                            <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-1.5 shadow-xs">
                              <div className="flex justify-between items-center">
                                <span className="text-[10px] font-black font-mono text-pink-600 bg-pink-50 px-2 py-0.5 rounded-md uppercase">Real Heroes Award (2008)</span>
                                <span className="text-[10px] text-slate-400 font-mono">CNN-IBN</span>
                              </div>
                              <p className="text-[11px] leading-relaxed">
                                Nationally recognized for driving path-breaking educational equity, giving voice to marginalized mountain students, and pioneering practical eco-pedagogies.
                              </p>
                            </div>
                          </div>
                        </div>
                      )}

                      {wangchukBioTab === 'innovations' && (
                        <div className="space-y-4">
                          <div className="flex items-center gap-2 text-slate-900 font-bold text-sm uppercase font-mono tracking-tight">
                            <Cpu className="w-4 h-4 text-emerald-500" /> Engineering for the Grassroots
                          </div>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div className="bg-white border border-slate-150 p-4 rounded-xl space-y-2">
                              <h4 className="font-bold text-slate-900 text-xs">01. The Ice Stupa</h4>
                              <p className="text-[10.5px] leading-relaxed text-slate-500">
                                A technique to store unused winter stream water as massive conical ice towers. Because cones have a low surface area to volume ratio, they melt extremely slowly, providing vital water for crop irrigation during dry spring months.
                              </p>
                            </div>
                            <div className="bg-white border border-slate-150 p-4 rounded-xl space-y-2">
                              <h4 className="font-bold text-slate-900 text-xs">02. Solar Heated Mud Buildings</h4>
                              <p className="text-[10.5px] leading-relaxed text-slate-500">
                                Mud-brick buildings engineered with south-facing double glazed thermal insulation and sun-walls. Keeps temperatures at +15°C to +20°C even when outside temperatures plummet to -20°C in Ladakh, burning zero wood.
                              </p>
                            </div>
                            <div className="bg-white border border-slate-150 p-4 rounded-xl space-y-2">
                              <h4 className="font-bold text-slate-900 text-xs">03. SECMOL Eco-Campus</h4>
                              <p className="text-[10.5px] leading-relaxed text-slate-500">
                                An alternative, off-grid school run entirely on solar energy. Students manage all campus administration, learn hands-on green technologies, organic farming, cow husbandry, and launch localized start-ups.
                              </p>
                            </div>
                          </div>
                        </div>
                      )}

                      {wangchukBioTab === 'stance' && (
                        <div className="space-y-4">
                          <div className="flex items-center gap-2 text-slate-900 font-bold text-sm uppercase font-mono tracking-tight">
                            <Sparkles className="w-4 h-4 text-pink-500" /> Why a Sustainable Visionary is Standing for Students
                          </div>
                          <div className="border-l-4 border-pink-500 pl-4 py-1 italic text-slate-700 bg-white p-4 rounded-r-xl">
                            "A country's education system is its most vital life-support mechanism. If we allow national exams like NEET and civil services pipelines to become commercial playgrounds for syndicates and leaks, we don't just compromise marks — we destroy the integrity and moral backbone of the future generation. When basements of coaching institutes flood or lack ventilation, and leaders refuse to take moral responsibility, it represents a deep systemic decay. We must stand together for transparent, on-time, and safe student infrastructure."
                          </div>
                          <p className="text-[11px] text-slate-550">
                            Sonam Wangchuk's participation in this joint national crusade brings global ethical focus to youth demands. He is calling for full administrative accountability, strict anti-leak enforcement, and statutory student rent controls to guarantee honest pathways for India's 4 crore aspirants.
                          </p>
                        </div>
                      )}

                    </div>

                    <div className="flex justify-between items-center text-[10px] font-mono text-amber-700 bg-amber-500/5 border border-amber-500/10 p-3 rounded-2xl">
                      <span className="flex items-center gap-1.5">
                        <Flame className="w-4 h-4 text-orange-500 animate-pulse" /> Unified Democratic Student Satyagraha Desk
                      </span>
                      <span className="font-bold">🏔️ Stand with Ladakh, Stand with Indian Youth</span>
                    </div>

                  </div>

                </div>

                {/* --- DIGITAL SOLIDARITY CARD STUDIO --- */}
                <div id="sonam-card-studio" className="bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-slate-800 rounded-[2.5rem] p-6 md:p-10 text-white space-y-8 shadow-2xl relative overflow-hidden">
                  {/* Light leak backgrounds */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
                  <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />

                  {/* INTERACTIVE & BEAUTIFUL YOUTH POWER SOLIDARITY BANNER */}
                  <div 
                    className="relative rounded-[2rem] overflow-hidden border border-slate-800/80 bg-slate-950 min-h-[300px] flex flex-col justify-between p-6 sm:p-8 md:p-10 transition-all duration-500"
                    onMouseEnter={() => setIsBannerHovered(true)}
                    onMouseLeave={() => {
                      setIsBannerHovered(false);
                      setActiveHotspot(null);
                    }}
                  >
                    {/* Background "Youth Power" image with dynamic zoom-scale and color grading */}
                    <div className="absolute inset-0 z-0 overflow-hidden">
                      <img 
                        src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1200"
                        alt="Youth Power Assembly"
                        className={`w-full h-full object-cover object-center transition-transform duration-1000 ease-out brightness-[0.35] ${
                          isBannerHovered ? 'scale-[1.05] blur-[0.5px]' : 'scale-100'
                        }`}
                        referrerPolicy="no-referrer"
                      />
                      {/* Deep dark gradient overlay protecting copy legibility */}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/85 to-slate-950/45" />
                      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-950 to-transparent" />
                    </div>

                    {/* Interactive Click Power Pulse Visual Flash overlay */}
                    <AnimatePresence>
                      {showPowerPulse && (
                        <motion.div 
                          initial={{ opacity: 0.8 }}
                          animate={{ opacity: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.6 }}
                          className="absolute inset-0 bg-gradient-to-r from-amber-500/20 via-orange-500/15 to-pink-500/20 z-10 pointer-events-none mix-blend-screen"
                        />
                      )}
                    </AnimatePresence>

                    {/* Top row: Badge and Quick Stats */}
                    <div className="relative z-20 flex flex-wrap gap-4 items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black font-mono tracking-widest text-amber-400 bg-amber-500/15 border border-amber-500/30 uppercase shadow-lg shadow-amber-500/5">
                        ✊ ADVOCATE CARD STUDIO
                      </span>

                      {/* Hotspots Container for supreme interactivity */}
                      <div className="flex gap-2">
                        {[
                          { id: 'ladakh', label: '🏔️ Ladakh base', text: 'Peaceful hunger fasts co-organized at 11,500ft with hot water & salt.' },
                          { id: 'alliance', label: '🎓 Student alliance', text: 'Unified SECMOL & CJP front representing 94,280+ active defenders.' },
                          { id: 'reforms', label: '⚡ Reforms agenda', text: 'Enforcing statutory rent caps, safe basements, and anti-leak technology.' }
                        ].map((hot) => (
                          <div key={hot.id} className="relative">
                            <button
                              onMouseEnter={() => setActiveHotspot(hot.id)}
                              onClick={() => setActiveHotspot(activeHotspot === hot.id ? null : hot.id)}
                              className={`px-2.5 py-1 text-[9px] font-mono font-bold uppercase rounded-md border transition-all cursor-pointer ${
                                activeHotspot === hot.id
                                  ? 'bg-amber-500/20 border-amber-400 text-amber-350'
                                  : 'bg-black/50 hover:bg-slate-900 border-slate-800 text-slate-350'
                              }`}
                            >
                              {hot.label}
                            </button>
                            
                            {/* Floating glassmorphic info tooltip */}
                            <AnimatePresence>
                              {activeHotspot === hot.id && (
                                <motion.div
                                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                  animate={{ opacity: 1, y: 0, scale: 1 }}
                                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                  className="absolute bottom-full mb-2 right-0 w-56 p-3 bg-slate-950/95 border border-amber-500/30 backdrop-blur-md rounded-xl text-left shadow-2xl z-50 text-[10.5px] leading-relaxed text-slate-300 font-sans"
                                >
                                  <div className="w-2.5 h-2.5 bg-amber-500 rounded-full animate-ping absolute -top-1 -right-1" />
                                  <p>{hot.text}</p>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Middle Section: Big Beautiful Headline and Energy Booster */}
                    <div className="relative z-20 my-auto text-left space-y-4 max-w-4xl py-6 sm:py-8">
                      <h3 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight italic text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-300 leading-none">
                        #StandWithSonam <br className="hidden sm:block"/>
                        Solidarity Card Creator
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 max-w-2xl font-sans leading-relaxed">
                        Join hands with Ladakh's legendary reformer, Sonam Wangchuk, to demand accountability, leak-free testing, and statutory safety protocols for Indian competitive aspirants. Create your high-resolution custom credential below!
                      </p>

                      {/* Interactive voice power up container */}
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                        
                        {/* Power Boost trigger button */}
                        <button
                          onClick={() => {
                            setBannerClickPower(prev => prev + 1);
                            setSonamStands(prev => prev + 1);
                            setShowPowerPulse(true);
                            setTimeout(() => setShowPowerPulse(false), 500);
                          }}
                          className="px-5 py-3.5 bg-gradient-to-r from-amber-500 via-orange-500 to-pink-500 hover:from-amber-600 hover:via-orange-600 hover:to-pink-600 text-slate-950 font-mono font-black text-xs uppercase tracking-widest rounded-xl transition-all active:scale-95 shadow-xl shadow-orange-500/20 cursor-pointer flex items-center justify-center gap-2 border border-white/10"
                        >
                          <span className="animate-bounce">✊</span> Amplify Youth Voice
                        </button>

                        {/* Interactive Stats and Progress Meter */}
                        <div className="flex-1 bg-slate-900/60 border border-slate-800 rounded-2xl p-3 flex flex-col justify-center text-left font-mono">
                          <div className="flex justify-between text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1.5">
                            <span>Movement Energy Level</span>
                            <span className="text-amber-400">{(Math.min(94 + (bannerClickPower - 94280) * 0.1, 100)).toFixed(1)}% Power</span>
                          </div>
                          <div className="relative w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                            <div 
                              className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-amber-500 via-orange-500 to-pink-500 transition-all duration-300"
                              style={{ width: `${Math.min(94 + (bannerClickPower - 94280) * 0.1, 100)}%` }}
                            />
                          </div>
                          <div className="flex justify-between items-center text-[9px] text-slate-500 mt-1">
                            <span>🗳️ {bannerClickPower.toLocaleString()} Satyagrahis</span>
                            <span>⚡ Interactive click booster active</span>
                          </div>
                        </div>

                      </div>
                    </div>

                    {/* Bottom Status / Guidelines Bar */}
                    <div className="relative z-20 flex flex-col sm:flex-row gap-3 items-center justify-between border-t border-slate-800/80 pt-4 text-[10px] font-mono text-slate-400">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${hasStoodWithSonam ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500 animate-pulse'}`} />
                        <span>Status: <strong className="text-slate-200">{hasStoodWithSonam ? "Verified Campaign Supporter" : "Offline / Locked"}</strong></span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span>🌱 100% peaceful</span>
                        <span className="text-slate-600">|</span>
                        <span>🇮🇳 SECMOL Approved</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
                    {/* Left Column: Customizer Form (5 cols) */}
                    <div className="lg:col-span-5 space-y-6 text-left bg-slate-950/40 p-6 rounded-3xl border border-slate-800/60">
                      <div className="space-y-4">
                        <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2 font-mono">
                          <Sparkles className="w-4 h-4 text-amber-400" /> Customize Your Details
                        </h4>

                        {/* Name input */}
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-extrabold uppercase font-mono text-slate-400 block">Full Name / Display Name</label>
                          <input
                            type="text"
                            value={cardName}
                            onChange={(e) => {
                              setCardName(e.target.value);
                              setCardGeneratedSuccess(false);
                            }}
                            maxLength={30}
                            placeholder="e.g. Priyanshu Singh"
                            className="w-full text-xs bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 font-sans"
                          />
                        </div>

                        {/* Affiliation / College input */}
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-extrabold uppercase font-mono text-slate-400 block">College / Student Union / Affiliation</label>
                          <input
                            type="text"
                            value={cardCollege}
                            onChange={(e) => {
                              setCardCollege(e.target.value);
                              setCardGeneratedSuccess(false);
                            }}
                            maxLength={40}
                            placeholder="e.g. Miranda House, DU"
                            className="w-full text-xs bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 font-sans"
                          />
                        </div>

                        {/* City / State input */}
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-extrabold uppercase font-mono text-slate-400 block">City / State</label>
                          <input
                            type="text"
                            value={cardCity}
                            onChange={(e) => {
                              setCardCity(e.target.value);
                              setCardGeneratedSuccess(false);
                            }}
                            maxLength={25}
                            placeholder="e.g. New Delhi"
                            className="w-full text-xs bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 font-sans"
                          />
                        </div>

                        {/* Custom Message input */}
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-extrabold uppercase font-mono text-slate-400 block">Personal Advocacy Statement</label>
                          <textarea
                            value={cardComment}
                            onChange={(e) => {
                              setCardComment(e.target.value);
                              setCardGeneratedSuccess(false);
                            }}
                            maxLength={120}
                            rows={2}
                            placeholder="Why are you standing in solidarity?"
                            className="w-full text-xs bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 font-sans resize-none"
                          />
                          <span className="text-[9px] font-mono text-slate-500 block text-right">{120 - cardComment.length} characters remaining</span>
                        </div>

                        {/* Card Theme Buttons */}
                        <div className="space-y-2">
                          <label className="text-[10px] font-extrabold uppercase font-mono text-slate-400 block">Select Poster Backdrop</label>
                          <div className="grid grid-cols-2 gap-2">
                            {[
                              { id: 'mountain', label: 'Himalayan Peak', desc: 'Ladakh Slate & Sky', bg: 'bg-indigo-950/80 border-sky-400/30' },
                              { id: 'satyagraha', label: 'Satyagraha Gold', desc: 'Vibrant Amber Glow', bg: 'bg-orange-950/80 border-orange-500/30' },
                              { id: 'dark', label: 'Cosmic Charcoal', desc: 'Minimal Obsidian', bg: 'bg-neutral-900/80 border-neutral-800' },
                              { id: 'tricolor', label: 'Tricolor Ripple', desc: 'Democratic Accent', bg: 'bg-slate-950/80 border-emerald-500/20' }
                            ].map((theme) => (
                              <button
                                key={theme.id}
                                onClick={() => {
                                  setCardTheme(theme.id as any);
                                  setCardGeneratedSuccess(false);
                                }}
                                className={`p-2.5 rounded-xl border text-left transition hover:border-amber-500/50 cursor-pointer ${theme.bg} ${cardTheme === theme.id ? 'ring-2 ring-amber-500 border-amber-500' : 'opacity-70'}`}
                              >
                                <div className="text-[10px] font-extrabold uppercase tracking-tight text-white">{theme.label}</div>
                                <div className="text-[8px] font-mono text-slate-400">{theme.desc}</div>
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Regenerate Participant ID */}
                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={() => {
                              setCardId(`YS-SONAM-${Math.floor(1000 + Math.random() * 9000)}`);
                              setCardGeneratedSuccess(false);
                            }}
                            className="text-[9px] font-mono text-amber-400 hover:text-amber-350 transition flex items-center gap-1 uppercase tracking-wider bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 hover:border-slate-700 cursor-pointer"
                          >
                            🔄 Regenerate Official Participant ID
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Visual Poster Card representation (7 cols) */}
                    <div className="lg:col-span-7 flex flex-col items-center justify-center space-y-6">
                      
                      {/* Visual Card component wrapped in elegant stage container */}
                      <div className="relative w-full max-w-md bg-slate-950 border border-slate-800 rounded-3xl p-3 shadow-2xl overflow-hidden group">
                        
                        {/* Dynamic theme style container */}
                        <div 
                          className={`w-full aspect-[4/5] rounded-[1.75rem] p-6 relative overflow-hidden flex flex-col justify-between text-white border border-white/5 transition-all duration-700 ${
                            cardTheme === 'mountain' 
                              ? 'bg-gradient-to-br from-indigo-950 via-slate-900 to-sky-950' 
                              : cardTheme === 'satyagraha' 
                              ? 'bg-gradient-to-br from-orange-600 via-amber-600 to-amber-800' 
                              : cardTheme === 'dark' 
                              ? 'bg-gradient-to-br from-black via-neutral-900 to-neutral-950' 
                              : 'bg-gradient-to-br from-orange-950/20 via-slate-900 to-emerald-950/20'
                          }`}
                        >
                          {/* Decorative background vectors depending on themes */}
                          {cardTheme === 'mountain' && (
                            <div className="absolute inset-0 pointer-events-none opacity-20">
                              <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-sky-400/20 rounded-full blur-3xl" />
                              <div className="absolute bottom-0 right-0 w-full h-40 bg-gradient-to-t from-slate-900/60 to-transparent" />
                              <div className="absolute top-12 right-12 text-[80px] font-sans font-black select-none text-white/5 tracking-tighter">
                                LADAKH
                              </div>
                            </div>
                          )}
                          {cardTheme === 'satyagraha' && (
                            <div className="absolute inset-0 pointer-events-none opacity-25">
                              <div className="absolute -top-10 -right-10 w-72 h-72 bg-red-500/20 rounded-full blur-3xl" />
                              <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-amber-950/50 to-transparent" />
                              <div className="absolute top-16 left-8 text-[64px] font-sans font-black select-none text-white/5 tracking-tight uppercase">
                                TRUTH
                              </div>
                            </div>
                          )}
                          {cardTheme === 'dark' && (
                            <div className="absolute inset-0 pointer-events-none opacity-15">
                              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl" />
                              <div className="absolute top-20 right-8 text-[70px] font-mono select-none text-white/5 tracking-tighter uppercase">
                                COSMIC
                              </div>
                            </div>
                          )}
                          {cardTheme === 'tricolor' && (
                            <div className="absolute inset-0 pointer-events-none">
                              <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-orange-500/5 to-transparent" />
                              <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-emerald-500/5 to-transparent" />
                              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[100px] font-bold text-white/5 select-none font-sans">
                                🇮🇳
                              </div>
                            </div>
                          )}

                          {/* Card Top Stamp Header */}
                          <div className="flex justify-between items-start relative z-10">
                            <div className="space-y-1 text-left">
                              <span className="text-[8px] font-mono tracking-widest font-black uppercase text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-md">
                                SOLIDARITY COALITION
                              </span>
                              <h5 className="text-[9px] font-bold uppercase font-mono tracking-wider text-slate-300 leading-none">
                                #YUVASHAKTI SATYAGRAHA
                              </h5>
                            </div>
                            
                            <div className="flex items-center gap-1 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                              <span className="text-[7.5px] font-mono font-bold tracking-widest uppercase text-slate-100">
                                {cardId}
                              </span>
                            </div>
                          </div>

                          {/* Main Card Dynamic Copy */}
                          <div className="relative z-10 my-auto text-left space-y-4">
                            
                            <div className="space-y-1">
                              <span className="text-[9px] font-mono font-bold text-slate-400 tracking-widest uppercase block">
                                ADVOCACY DECLARATION
                              </span>
                              <div className="text-xl sm:text-2xl font-black italic tracking-tight uppercase leading-[1.1] text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-200">
                                I, <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-400 to-amber-300 font-sans font-black">{cardName || 'Verified Aspirant'}</span>
                              </div>
                              <div className="text-2xl sm:text-3xl font-black uppercase tracking-tight italic leading-none text-white">
                                STAND WITH SONAM WANGCHUK
                              </div>
                            </div>

                            {/* Affiliation Bar */}
                            <div className="flex items-center gap-2 border-t border-b border-white/10 py-2">
                              <div className="w-6 h-6 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                                <Users className="w-3.5 h-3.5 text-amber-400" />
                              </div>
                              <div className="text-left font-mono">
                                <div className="text-[9px] font-bold text-white uppercase truncate max-w-[280px]">
                                  {cardCollege || 'Student Union Member'}
                                </div>
                                <div className="text-[7.5px] text-slate-400 uppercase tracking-widest leading-none">
                                  📍 {cardCity || 'India'}
                                </div>
                              </div>
                            </div>

                            {/* Custom support statement */}
                            <div className="bg-black/30 backdrop-blur-xs border border-white/5 p-3 rounded-xl min-h-[50px] flex items-center justify-center">
                              <p className="text-[10px] text-slate-300 italic text-center font-sans leading-relaxed">
                                "{cardComment || 'Together we demand systemic accountability, strict anti-leak enforcement, and safe basements.'}"
                              </p>
                            </div>

                          </div>

                          {/* Card Footer Bar */}
                          <div className="relative z-10 flex justify-between items-end border-t border-white/10 pt-4 mt-2 text-left">
                            <div className="text-left space-y-0.5">
                              <div className="text-[7px] text-slate-400 font-mono tracking-widest uppercase">
                                OFFICIAL MOVEMENT CREDENTIAL
                              </div>
                              <div className="text-[8px] font-mono text-slate-300 flex items-center gap-1">
                                <Award className="w-3 h-3 text-amber-400" /> SECMOL & YUVASHAKTI COALITION
                              </div>
                            </div>

                            {/* Stamp Graphic */}
                            <div className="flex items-center gap-2">
                              <div className="bg-white p-1 rounded-md shrink-0 opacity-80 group-hover:opacity-100 transition">
                                <div className="grid grid-cols-3 gap-[1px] w-6 h-6">
                                  {[...Array(9)].map((_, i) => (
                                    <div 
                                      key={i} 
                                      className={`rounded-[1px] ${
                                        (i % 2 === 0 && cardTheme === 'mountain') || 
                                        (i % 3 === 0 && cardTheme === 'satyagraha') || 
                                        i === 4 || i === 7 
                                          ? 'bg-black' 
                                          : 'bg-transparent'
                                      }`} 
                                    />
                                  ))}
                                </div>
                              </div>

                              <div className="border border-white/20 px-2 py-1 rounded-lg text-[7px] font-mono font-black uppercase text-pink-400 bg-pink-500/5 rotate-[-3deg] tracking-wider select-none shrink-0">
                                ✊ SATYAGRAHA
                              </div>
                            </div>
                          </div>

                        </div>

                        {/* Overlay state if they haven't clicked stand yet */}
                        {!hasStoodWithSonam && (
                          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md z-20 flex flex-col items-center justify-center p-6 text-center space-y-4">
                            <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 rounded-full flex items-center justify-center">
                              <ShieldAlert className="w-6 h-6 text-amber-500 animate-pulse" />
                            </div>
                            <div className="space-y-1">
                              <h4 className="text-sm font-extrabold uppercase text-white font-mono">Solidarity Badge Locked</h4>
                              <p className="text-[11px] text-slate-400 max-w-xs font-sans leading-relaxed">
                                Please register your support by clicking the <strong className="text-amber-400">"Stand with Sonam Wangchuk"</strong> button above to unlock and customize this official solidarity card!
                              </p>
                            </div>
                            <button
                              onClick={handleStandWithSonam}
                              className="px-4 py-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-mono font-black uppercase tracking-widest text-[9px] rounded-xl transition cursor-pointer flex items-center gap-1"
                            >
                              <Flame className="w-3.5 h-3.5" /> Stand with Sonam Now
                            </button>
                          </div>
                        )}

                      </div>

                      {/* Action Buttons underneath card */}
                      {hasStoodWithSonam && (
                        <div className="w-full max-w-md space-y-3.5">
                          <div className="grid grid-cols-2 gap-3">
                            <button
                              onClick={handleDownloadCard}
                              disabled={isGeneratingCard}
                              className="py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-mono font-black text-[10px] uppercase tracking-widest rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-amber-500/10"
                            >
                              {isGeneratingCard ? (
                                <>
                                  <div className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                                  <span>Generating...</span>
                                </>
                              ) : (
                                <>
                                  <Eye className="w-4 h-4" />
                                  <span>Verify & Preview</span>
                                </>
                              )}
                            </button>

                            <button
                              onClick={() => {
                                const messageText = `I just registered my support for Sonam Wangchuk's National Satyagraha! My verified Solidarity ID is ${cardId}. Stand with us for education reform and exam integrity at: ${window.location.origin}`;
                                navigator.clipboard.writeText(messageText).then(() => {
                                  setDownloadSuccess(true);
                                  setTimeout(() => setDownloadSuccess(false), 3000);
                                });
                              }}
                              className="py-3 bg-slate-900 hover:bg-slate-800 text-white font-mono font-bold text-[10px] uppercase tracking-widest rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer border border-slate-800"
                            >
                              <Share2 className="w-4 h-4" />
                              <span>Copy Share Text</span>
                            </button>
                          </div>

                          {/* Share/Confirm alerts */}
                          <AnimatePresence>
                            {cardGeneratedSuccess && (
                              <motion.div
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 5 }}
                                className="p-3 bg-emerald-950/40 border border-emerald-500/20 rounded-2xl text-left space-y-1"
                              >
                                <div className="text-[10px] font-mono text-emerald-400 font-bold uppercase flex items-center gap-1.5">
                                  <CheckCircle className="w-4 h-4" /> Card Saved Successfully!
                                </div>
                                <p className="text-[10.5px] text-slate-400 leading-relaxed font-sans">
                                  Your custom high-resolution solidarity poster image has been saved.
                                  Upload this image to your Instagram, X, or WhatsApp story, and use a <strong>Link Sticker</strong> targeting <code>{window.location.origin}</code> to invite others!
                                </p>
                              </motion.div>
                            )}

                            {downloadSuccess && (
                              <motion.div
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 5 }}
                                className="p-3 bg-indigo-950/40 border border-indigo-500/20 rounded-2xl text-left"
                              >
                                <p className="text-[10.5px] text-indigo-300 font-mono font-bold flex items-center gap-1.5">
                                  📋 Custom share message with your ID copied to clipboard! Share it on your socials.
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )}

                    </div>
                  </div>
                </div>

                {/* Co-Leader: Abhijeet Dipke (CJP Desk) Profile */}
                <div className="bg-white border border-slate-200 rounded-[2rem] p-6 md:p-8 space-y-6 shadow-sm">
                  <div className="flex flex-col sm:flex-row gap-5 items-start">
                    
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center font-extrabold text-indigo-600 text-xl shadow-inner shrink-0 relative overflow-hidden">
                      <img 
                        src="https://pbs.twimg.com/profile_images/1691340156994793472/k-9R5bM0_400x400.jpg" 
                        alt="Abhijeet Dipke"
                        className="w-full h-full object-cover grayscale-0 brightness-100"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <div className="space-y-2 text-left">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-black text-lg text-slate-900 uppercase">Abhijeet Dipke</h4>
                        <span className="bg-indigo-100 text-indigo-800 text-[8px] font-mono font-bold px-2 py-0.5 rounded uppercase">CJP Leader</span>
                      </div>
                      <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider leading-none">Co-Mobilizer & Student Advocate</p>
                      <p className="text-xs text-slate-500 leading-relaxed font-sans">
                        Founder and core digital mobilizer of the Cockroach Janta Party (CJP), a major transparent digital youth rights platform. Abhijeet coordinates real-time student grievance registries across major coaching hub networks such as Mukherjee Nagar, Old Rajinder Nagar (New Delhi), Kota, Pune, and Patna. He has successfully lodged multiple RTIs exposed testing freezes, and organized clean student safety committees to inspect and seal illegal, flooded, and non-ventilated commercial library basements.
                      </p>
                    </div>

                  </div>

                  <div className="text-[10px] font-mono text-indigo-650 bg-indigo-50/50 p-2.5 rounded-xl flex items-center gap-1.5 justify-center">
                    <Landmark className="w-3.5 h-3.5 text-indigo-650" /> Cockroach Janta Party (CJP) Mobilization Desk
                  </div>
                </div>

                {/* Co-Leader: Sonam Wangchung Profile */}
                <div className="bg-gradient-to-br from-amber-500/5 to-orange-500/5 border border-orange-200 rounded-[2rem] p-6 md:p-8 space-y-6 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 bg-orange-500 text-white text-[8px] font-mono font-bold px-3 py-1 rounded-bl-xl uppercase tracking-widest">
                    YOUTH ICON
                  </div>
                  <div className="flex flex-col sm:flex-row gap-5 items-start">
                    
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center font-extrabold text-orange-600 text-xl shadow-inner shrink-0 relative overflow-hidden">
                      <img 
                        src="https://upload.wikimedia.org/wikipedia/commons/3/3a/Sonam_Wangchuk.jpg" 
                        alt="Sonam Wangchung"
                        className="w-full h-full object-cover grayscale-0 brightness-100 object-top"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <div className="space-y-2 text-left">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-black text-lg text-slate-900 uppercase">Sonam Wangchung</h4>
                        <span className="bg-orange-100 text-orange-850 text-[8px] font-mono font-bold px-2 py-0.5 rounded uppercase">Solidarity Leader</span>
                      </div>
                      <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider leading-none">Core Mobilizer & Environmental Youth Advocate</p>
                      <p className="text-xs text-slate-500 leading-relaxed font-sans">
                        Sonam Wangchung is a key catalyst driving youth solidarity and academic structural reforms alongside Himalayan activists. Known for mobilizing grassroots campaigns to protect the rights of competitive exam aspirants, Sonam leads public outreach efforts targeting transparency, standard fee caps, and safe environments for young students in metropolitan educational hubs.
                      </p>
                    </div>

                  </div>

                  <div className="flex flex-col sm:flex-row justify-between items-center gap-3 bg-white p-4 border border-orange-100 rounded-2xl">
                    <div className="text-left">
                      <h5 className="text-[10px] font-mono text-slate-400 uppercase font-black tracking-widest">Youth Solidarity Index</h5>
                      <p className="text-xs text-slate-700 font-bold font-sans mt-0.5">
                        Over <span className="text-orange-600 font-black">{sonamStands.toLocaleString()}</span> students have pledged their support to stand with Sonam Wangchung.
                      </p>
                    </div>
                    <button
                      onClick={handleStandWithSonam}
                      className={`px-5 py-2 rounded-xl text-[9px] font-mono font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                        hasStoodWithSonam
                          ? 'bg-orange-500 border-orange-500 text-white'
                          : 'bg-white border-orange-300 text-orange-600 hover:bg-orange-50 hover:border-orange-400'
                      }`}
                    >
                      {hasStoodWithSonam ? '✓ Standing in Support' : 'Stand with Sonam'}
                    </button>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* LIVE PROTEST STATUS MONITOR */}
          {activeSubTab === 'live-strike' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Health Metrics & State (5 cols) */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-white border border-slate-150 rounded-3xl p-6 space-y-6 shadow-sm">
                  <h3 className="text-xs font-bold font-mono text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                    <Activity className="w-4 h-4 text-red-500" /> Factual Satyagraha Status
                  </h3>

                  <div className="space-y-4 p-4 border border-pink-100 bg-pink-50/20 rounded-2xl">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-900">Sonam Wangchuk Fasts Status</span>
                      <span className="text-[10px] font-mono bg-pink-100 text-pink-800 px-2 py-0.5 rounded-md font-bold">Active Support Fast</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-center text-xs font-mono">
                      <div className="bg-white p-2.5 rounded-xl border border-slate-100">
                        <div className="text-[10px] text-slate-400 uppercase">HEART RATE</div>
                        <div className="font-bold text-slate-900 text-sm">{wangchukPulse} BPM</div>
                      </div>
                      <div className="bg-white p-2.5 rounded-xl border border-slate-100">
                        <div className="text-[10px] text-slate-400 uppercase">SYS/DIA BP</div>
                        <div className="font-bold text-slate-900 text-sm">118/79 mmHg</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] text-teal-650 font-bold font-mono">
                      <Droplets className="w-3.5 h-3.5 text-teal-650" /> State: 100% peaceful. Fasts on hot water and salt.
                    </div>
                  </div>

                  <div className="space-y-3.5 p-4 border border-indigo-100 bg-indigo-50/20 rounded-2xl">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-900">Abhijeet Dipke (CJP Desk)</span>
                      <span className="text-[10px] font-mono bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-md font-bold">Digital Coordination Desk</span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-normal font-sans">
                      Directing verified RTI filing campaigns, hosting legal desks, and setting up student safety committees across Pune and Delhi student library hubs.
                    </p>
                    <div className="flex items-center gap-2 text-[10px] text-emerald-600 font-bold font-mono">
                      <CheckCircle className="w-3.5 h-3.5" /> Status: active local and online coordination hubs.
                    </div>
                  </div>
                </div>

                <div className="bg-slate-950 text-slate-300 rounded-3xl p-6 border border-slate-850 space-y-3.5">
                  <h4 className="text-xs font-bold font-mono tracking-wider text-pink-400 uppercase">✊ Peaceful Satyagraha Core Rules</h4>
                  <ul className="space-y-2 text-[11px] leading-relaxed font-sans">
                    <li className="flex items-start gap-2">
                      <span className="text-pink-400">⚡</span> <strong>100% Non-Violent:</strong> Inspired entirely by Mahatma Gandhi's satyagraha principles of constitutional, peaceful focus.
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-pink-400">⚡</span> <strong>Grounded Factuality:</strong> All demand logs must trace to authentic administrative sources and legislative acts.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Campaign Milestones timeline (7 cols) */}
              <div className="lg:col-span-7 bg-white border border-slate-150 rounded-3xl p-6 space-y-6 shadow-sm">
                <div>
                  <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-900">Verified Campaign Milestones</h3>
                  <p className="text-xs text-slate-450 font-mono mt-1">REAL-TIME MOVEMENT TIMELINE</p>
                </div>

                <div className="space-y-6 relative pl-4 border-l border-slate-100">
                  <div className="relative space-y-1.5">
                    <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 bg-pink-500 rounded-full ring-4 ring-pink-50" />
                    <div className="text-[10px] font-mono text-pink-600 font-bold">JULY 2026 - CURRENT</div>
                    <h4 className="font-bold text-sm text-slate-900">Joint Satyagraha Declaration</h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                      Sonam Wangchuk joins CJP to demand the immediate resignation of Dharmendra Pradhan and standard safety/coaching regulatory structures across India.
                    </p>
                  </div>

                  <div className="relative space-y-1.5">
                    <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 bg-slate-300 rounded-full ring-4 ring-slate-50" />
                    <div className="text-[10px] font-mono text-slate-400">JULY 2026</div>
                    <h4 className="font-bold text-sm text-slate-900">Basement Safety Audits Enforced</h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                      Following massive candle protests by CJP, municipal teams issue warning and closure notices to 32 unsafe basement libraries operating illegally in New Delhi and Pune.
                    </p>
                  </div>

                  <div className="relative space-y-1.5">
                    <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 bg-slate-300 rounded-full ring-4 ring-slate-50" />
                    <div className="text-[10px] font-mono text-slate-400">JUNE 2026</div>
                    <h4 className="font-bold text-sm text-slate-900">180+ RTIs Lodged for Vacant Posts</h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                      Student coalition documents over 1.2 lakh vacant government school and administrative posts frozen in audits, creating a national demand for standardized on-time recruitment calendars.
                    </p>
                  </div>

                  <div className="relative space-y-1.5">
                    <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 bg-slate-300 rounded-full ring-4 ring-slate-50" />
                    <div className="text-[10px] font-mono text-slate-400">HISTORIC OVERHAUL</div>
                    <h4 className="font-bold text-sm text-slate-900">Public Examinations Act 2024 Passed</h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                      Following extreme NEET-UG paper leak debates, the anti-leak law officially comes into legal force prescribing 10-year prison terms and ₹1 crore fines for syndicates.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* COLORFUL YOUTH POTENTIAL SKETCHES GALLERY */}
          {activeSubTab === 'sketches' && (
            <div className="space-y-8">
              <div className="bg-white border border-slate-150 rounded-3xl p-6 space-y-2 shadow-sm text-center">
                <h3 className="text-base font-black uppercase italic tracking-tight text-slate-900 flex justify-center items-center gap-1.5">
                  <Sparkles className="w-5 h-5 text-amber-500" /> Indian Youth Potential Sketch Gallery
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-sans max-w-2xl mx-auto">
                  A beautiful series of visual custom sketch representations depicting the energy, unity, and patriotic innovative power of India's students marching for truth and a quality education system.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Sketch 1: The Dawn of Youth Power */}
                <div className="bg-white border border-slate-150 rounded-3xl p-5 space-y-4 shadow-sm group">
                  <div className="aspect-[16/10] rounded-2xl overflow-hidden relative border border-slate-100 flex flex-col justify-end p-5 text-white bg-slate-950">
                    <div className="absolute inset-0 z-0">
                      <svg viewBox="0 0 400 250" fill="none" className="w-full h-full opacity-85">
                        <defs>
                          <radialGradient id="sunGrad" cx="200" cy="180" r="140" fx="200" fy="180">
                            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
                            <stop offset="50%" stopColor="#ec4899" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.1" />
                          </radialGradient>
                        </defs>
                        <circle cx="200" cy="180" r="120" fill="url(#sunGrad)" />
                        <path d="M50,40 Q55,35 60,40 Q65,35 70,40" stroke="#f472b6" strokeWidth="1.5" strokeLinecap="round" />
                        <path d="M80,55 Q85,50 90,55 Q95,50 100,55" stroke="#f472b6" strokeWidth="1.5" strokeLinecap="round" />
                        <path d="M320,50 Q325,45 330,50 Q335,45 340,50" stroke="#c084fc" strokeWidth="1.5" strokeLinecap="round" />
                        <path d="M0,210 L30,210 L30,170 L60,170 L60,190 L90,190 L90,150 L110,150 L110,210 L150,210 L150,140 L180,140 L180,210 L230,210 L230,160 L260,160 L260,180 L310,180 L310,130 L340,130 L340,210 L400,210" fill="#1e1b4b" />
                        <rect x="0" y="210" width="400" height="40" fill="#0f172a" />
                        <path d="M70,210 L75,180 L80,150 L85,160 M80,150 L75,152 M80,150 L86,148 M80,150 Q80,142 80,140" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
                        <circle cx="80" cy="136" r="4" fill="#fbbf24" />
                        <path d="M140,160 L145,130 L155,100 L165,120 M155,100 L142,105 M155,100 L168,95" stroke="#ec4899" strokeWidth="4" strokeLinecap="round" />
                        <circle cx="155" cy="94" r="4" fill="#ec4899" />
                        <path d="M210,150 L205,120 L212,85 L225,115 M212,85 L198,90 M212,85 L226,82" stroke="#a855f7" strokeWidth="4" strokeLinecap="round" />
                        <circle cx="212" cy="79" r="4" fill="#a855f7" />
                        <path d="M280,170 L275,140 L285,110 L295,130" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" />
                        <circle cx="285" cy="104" r="4" fill="#3b82f6" />
                        <path d="M330,210 L335,185 L340,155 L345,165" stroke="#10b981" strokeWidth="4" strokeLinecap="round" />
                        <circle cx="340" cy="149" r="4" fill="#10b981" />
                      </svg>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent z-1" />
                    <div className="relative z-10 space-y-1 text-left">
                      <span className="text-[9px] font-mono font-bold tracking-widest text-[#ec4899] uppercase">SKETCH 01</span>
                      <h4 className="text-sm font-black uppercase italic">The Dawn of Youth Power</h4>
                      <p className="text-[10px] text-slate-300 font-sans leading-normal">
                        Art representation of collective hopes rising like the sun over city horizons, co-designed with student supporters.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Sketch 2: Youth Empowerment Solidarity */}
                <div className="bg-white border border-slate-150 rounded-3xl p-5 space-y-4 shadow-sm group">
                  <div className="aspect-[16/10] rounded-2xl overflow-hidden relative border border-slate-100 flex flex-col justify-end p-5 text-white bg-slate-950">
                    <div className="absolute inset-0 z-0">
                      <svg viewBox="0 0 400 250" fill="none" className="w-full h-full opacity-85">
                        <circle cx="100" cy="100" r="80" fill="#f97316" className="opacity-20 blur-2xl" />
                        <circle cx="300" cy="120" r="90" fill="#ec4899" className="opacity-25 blur-3xl" />
                        <circle cx="200" cy="180" r="70" fill="#3b82f6" className="opacity-15 blur-2xl" />
                        <path d="M0,230 Q200,200 400,230 L400,250 L0,250 Z" fill="#0f172a" />
                        <path d="M80,225 L85,180 L92,150 L102,175" stroke="#f97316" strokeWidth="5" strokeLinecap="round" />
                        <circle cx="92" cy="144" r="5" fill="#f97316" />
                        <path d="M160,220 L165,170 L170,140 L180,165" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
                        <circle cx="170" cy="134" r="5" fill="#f59e0b" />
                        <line x1="162" y1="210" x2="162" y2="80" stroke="#f59e0b" strokeWidth="2.5" />
                        <path d="M162,80 L200,85 L200,105 L162,100 Z" fill="#f97316" />
                        <path d="M162,100 L200,105 L200,115 L162,110 Z" fill="#ffffff" />
                        <path d="M162,110 L200,115 L200,125 L162,120 Z" fill="#10b981" />
                        <circle cx="181" cy="108" r="3" fill="#3b82f6" />
                        <path d="M240,215 L242,175 L250,145 L260,170" stroke="#ec4899" strokeWidth="5" strokeLinecap="round" />
                        <circle cx="250" cy="139" r="5" fill="#ec4899" />
                        <path d="M310,220 L315,180 L322,150 L330,175" stroke="#3b82f6" strokeWidth="5" strokeLinecap="round" />
                        <circle cx="322" cy="144" r="5" fill="#3b82f6" />
                      </svg>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent z-1" />
                    <div className="relative z-10 space-y-1 text-left">
                      <span className="text-[9px] font-mono font-bold tracking-widest text-[#ec4899] uppercase">SKETCH 02</span>
                      <h4 className="text-sm font-black uppercase italic">Youth Empowerment & Solidarity</h4>
                      <p className="text-[10px] text-slate-300 font-sans leading-normal">
                        Vibrant high-contrast watercolor silhouettes expressing collective energy and national pride.
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* YOUTH IDEAS & SOLUTIONS FORUM */}
          {activeSubTab === 'action' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              
              {/* Form to submit support idea (5 cols) */}
              <div className="lg:col-span-5 bg-white border border-slate-150 rounded-3xl p-6 flex flex-col justify-between shadow-sm h-fit space-y-6">
                <div>
                  <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                    <Send className="w-4 h-4 text-pink-600" /> Share Your Reform Idea
                  </h3>
                  <p className="text-[11px] text-slate-500 leading-normal font-sans mt-1">
                    What concrete solution or policy change do you propose to restore the integrity of the Indian education system? Submit it to the public voting board.
                  </p>
                </div>

                <form onSubmit={handlePostIdea} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold font-mono text-slate-500 uppercase">Your Suggestion / Idea *</label>
                    <textarea
                      placeholder="e.g., Mandatory decentralization of testing centers into district government colleges with live CCTV streams accessible to the public."
                      rows={4}
                      value={newIdeaText}
                      onChange={(e) => setNewIdeaText(e.target.value)}
                      className="w-full text-xs p-3 border border-slate-200 bg-slate-50 rounded-xl focus:border-pink-500 focus:outline-none"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-slate-900 hover:bg-[#ec4899] text-white font-mono font-bold text-[10px] uppercase tracking-widest rounded-xl transition cursor-pointer"
                  >
                    Post Idea to Public Board
                  </button>
                </form>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-[10px] text-slate-500 font-mono text-center">
                  💡 Ideas on this board are reviewed by CJP team & legal advisors to formulate future petitions.
                </div>
              </div>

              {/* Verified Ideas Board feed with full Threaded comments (7 cols) */}
              <div className="lg:col-span-7 bg-white border border-slate-150 rounded-3xl p-6 space-y-4 shadow-sm">
                <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                  <div>
                    <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-900">Reform Discussion Board</h3>
                    <p className="text-[10px] text-slate-400 font-mono">PROPOSALS & THREADED STUDENT DEBATES</p>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-pink-600 bg-pink-50 px-2 py-1 rounded-md">
                    {youthIdeas.length} Active Ideas
                  </span>
                </div>

                <div className="space-y-5 max-h-[520px] overflow-y-auto pr-1">
                  {youthIdeas.map((idea) => {
                    const ideaReplies = idea.replies || [];
                    const rootReplies = ideaReplies.filter(r => !r.parentId);
                    const getChildrenOf = (pId: string) => ideaReplies.filter(r => r.parentId === pId);

                    return (
                      <div key={idea.id} className="p-4 border border-slate-100 bg-slate-50/50 rounded-2xl space-y-3.5 text-left transition-all hover:border-slate-200">
                        
                        {/* OP (Original Poster) Header */}
                        <div className="flex justify-between items-start">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full bg-pink-500/10 border border-pink-500/20 flex items-center justify-center font-bold text-pink-600 text-xs shrink-0 uppercase font-mono">
                              {idea.name.substring(0, 2)}
                            </div>
                            <div>
                              <span className="text-xs font-bold text-slate-900">{idea.name}</span>
                              <span className="text-[9px] text-slate-400 font-mono block">
                                {idea.college} • {idea.city}
                              </span>
                            </div>
                          </div>
                          
                          <button
                            onClick={() => handleUpvoteIdea(idea.id)}
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold border transition-all flex items-center gap-1.5 cursor-pointer ${
                              idea.hasUpvoted 
                                ? 'bg-pink-500 text-white border-pink-600 shadow-sm' 
                                : 'bg-white hover:bg-slate-100 text-slate-600 border-slate-200'
                            }`}
                          >
                            <ThumbsUp className="w-3 h-3" />
                            <span>{idea.upvotes}</span>
                          </button>
                        </div>

                        {/* Proposal Text */}
                        <p className="text-[11.5px] text-slate-700 leading-relaxed font-sans font-medium pl-1 bg-white/40 p-2 rounded-xl border border-slate-100/50">
                          "{idea.idea}"
                        </p>

                        {/* OP Actions bar */}
                        <div className="flex justify-between items-center pt-1 border-t border-slate-100/50">
                          <div className="text-[8px] text-slate-400 font-mono">
                            Submitted {new Date(idea.timestamp).toLocaleDateString()}
                          </div>

                          <button
                            onClick={() => setActiveReplyId(activeReplyId === idea.id ? null : idea.id)}
                            className="text-[9px] font-black font-mono text-[#ec4899] hover:text-pink-700 flex items-center gap-1 uppercase transition cursor-pointer"
                          >
                            <MessageSquare className="w-3 h-3" />
                            <span>{activeReplyId === idea.id ? 'Close' : 'Discuss / Reply'}</span>
                          </button>
                        </div>

                        {/* Inline Reply Input for OP */}
                        {activeReplyId === idea.id && (
                          <div className="p-2.5 bg-white rounded-xl border border-pink-100 flex gap-2 animate-fadeIn shadow-sm">
                            <input
                              type="text"
                              placeholder={`Reply to ${idea.name}...`}
                              value={replyInputs[idea.id] || ''}
                              onChange={(e) => setReplyInputs(prev => ({ ...prev, [idea.id]: e.target.value }))}
                              className="flex-1 text-[11px] px-3 py-1.5 border border-slate-200 bg-slate-50 rounded-lg focus:border-pink-500 focus:outline-none font-sans"
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  handlePostReply(idea.id, replyInputs[idea.id] || '');
                                }
                              }}
                            />
                            <button
                              onClick={() => handlePostReply(idea.id, replyInputs[idea.id] || '')}
                              className="px-3.5 py-1.5 bg-pink-500 hover:bg-pink-600 text-white rounded-lg text-[10px] font-mono font-bold uppercase cursor-pointer transition-all"
                            >
                              Post
                            </button>
                          </div>
                        )}

                        {/* Threaded Replies Block */}
                        {rootReplies.length > 0 && (
                          <div className="space-y-3.5 mt-3 pl-2 border-l border-pink-200/60">
                            {rootReplies.map((reply) => {
                              const children = getChildrenOf(reply.id);
                              const isReplyFormOpen = activeReplyId === reply.id;

                              return (
                                <div key={reply.id} className="space-y-2">
                                  {/* Root level threaded reply */}
                                  <div className="bg-white/80 p-3 rounded-2xl text-left border border-slate-100 shadow-sm relative group">
                                    <div className="flex justify-between items-center text-[9px] text-slate-400 font-mono pb-1 border-b border-slate-50">
                                      <span className="font-extrabold text-slate-800 flex items-center gap-1">
                                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0" />
                                        {reply.name}
                                      </span>
                                      <span className="opacity-80">{reply.college}</span>
                                    </div>
                                    <p className="text-[10.5px] text-slate-600 leading-relaxed font-sans pt-1">{reply.reply}</p>
                                    
                                    <div className="flex justify-end gap-2 mt-1">
                                      <button 
                                        onClick={() => setActiveReplyId(isReplyFormOpen ? null : reply.id)}
                                        className="text-[8px] font-bold font-mono text-slate-400 hover:text-pink-600 uppercase transition cursor-pointer"
                                      >
                                        {isReplyFormOpen ? 'Cancel' : 'Reply'}
                                      </button>
                                    </div>
                                  </div>

                                  {/* Inline Form to Reply to a Reply (Nested Threading) */}
                                  {isReplyFormOpen && (
                                    <div className="ml-4 p-2 bg-slate-50 rounded-xl border border-indigo-100 flex gap-2 animate-fadeIn">
                                      <input
                                        type="text"
                                        placeholder={`Reply to ${reply.name}...`}
                                        value={replyInputs[`${idea.id}-${reply.id}`] || ''}
                                        onChange={(e) => setReplyInputs(prev => ({ ...prev, [`${idea.id}-${reply.id}`]: e.target.value }))}
                                        className="flex-1 text-[10px] px-2.5 py-1.5 border border-slate-200 bg-white rounded-lg focus:border-indigo-500 focus:outline-none font-sans"
                                        onKeyDown={(e) => {
                                          if (e.key === 'Enter') {
                                            handlePostReply(idea.id, replyInputs[`${idea.id}-${reply.id}`] || '', reply.id, reply.name);
                                          }
                                        }}
                                      />
                                      <button
                                        onClick={() => handlePostReply(idea.id, replyInputs[`${idea.id}-${reply.id}`] || '', reply.id, reply.name)}
                                        className="px-3 py-1 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg text-[9px] font-mono font-bold uppercase cursor-pointer"
                                      >
                                        Post
                                      </button>
                                    </div>
                                  )}

                                  {/* Nested Sub-Replies (Level 2 children) */}
                                  {children.length > 0 && (
                                    <div className="ml-4 pl-3 border-l-2 border-indigo-100/50 space-y-1.5">
                                      {children.map((subReply) => (
                                        <div key={subReply.id} className="bg-[#f8fafc]/90 p-2.5 rounded-xl text-left border border-slate-100/80 space-y-0.5">
                                          <div className="flex justify-between items-center text-[9px] text-slate-400 font-mono">
                                            <span className="font-extrabold text-indigo-700 flex items-center gap-1">
                                              <span>{subReply.name}</span>
                                              <span className="text-[8px] font-light text-slate-400 bg-slate-200/60 px-1 py-0.5 rounded">
                                                replied to @{subReply.replyToName}
                                              </span>
                                            </span>
                                            <span className="text-[8px]">{subReply.college.split(',')[0]}</span>
                                          </div>
                                          <p className="text-[10px] text-slate-600 leading-normal font-sans pt-0.5">{subReply.reply}</p>
                                        </div>
                                      ))}
                                    </div>
                                  )}

                                </div>
                              );
                            })}
                          </div>
                        )}

                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

        </motion.div>
      </AnimatePresence>

      <SocialShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        campaignTitle="National Campaign for Exam Integrity & Dharmendra Pradhan's Resignation"
        totalStands={totalStands}
        platform={sharePlatform}
      />

      {/* Solidarity Card Preview & Verification Modal */}
      <AnimatePresence>
        {showPreviewModal && (
          <div className="fixed inset-0 z-50 overflow-y-auto" id="card-preview-modal">
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPreviewModal(false)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
            />

            {/* Modal Content container */}
            <div className="flex min-h-screen items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", duration: 0.5 }}
                className="relative bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden w-full max-w-4xl shadow-2xl z-10 flex flex-col md:flex-row"
              >
                {/* Left Side: Dynamic Thumbnail Preview */}
                <div className="md:w-1/2 bg-slate-950 p-6 flex flex-col justify-center items-center border-b md:border-b-0 md:border-r border-slate-800 relative min-h-[380px]">
                  <div className="absolute top-4 left-4 bg-slate-900/80 border border-slate-700/50 px-3 py-1 rounded-full text-[10px] font-mono text-amber-400 font-bold tracking-widest uppercase">
                    Live Preview
                  </div>

                  {previewImageDataUrl ? (
                    <div className="relative group max-w-[340px] w-full">
                      <img
                        src={previewImageDataUrl}
                        className="w-full h-auto rounded-2xl border border-slate-700/50 shadow-2xl object-contain"
                        referrerPolicy="no-referrer"
                        alt="Stands with Sonam Wangchuk poster"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 rounded-2xl flex items-center justify-center pointer-events-none">
                        <span className="text-[11px] font-mono font-bold text-white bg-slate-950/80 border border-white/10 px-3 py-1.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                          <Check className="w-3.5 h-3.5 text-emerald-400" /> High-Resolution Ready
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center space-y-3">
                      <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
                      <p className="text-xs font-mono text-slate-400">Rendering Solidarity Card...</p>
                    </div>
                  )}

                  <div className="mt-4 text-center">
                    <p className="text-[11px] font-mono text-slate-500">
                      Standard size: 1080 × 1350 px (Perfect for Instagram, WhatsApp & X)
                    </p>
                  </div>
                </div>

                {/* Right Side: Verification and live editing checklist */}
                <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between space-y-6">
                  {/* Close button */}
                  <button
                    onClick={() => setShowPreviewModal(false)}
                    className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-800 p-2 rounded-full transition cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="space-y-4">
                    <div>
                      <span className="text-[10px] font-mono font-extrabold uppercase tracking-widest text-pink-500">
                        SOLIDARITY VERIFICATION STAGE
                      </span>
                      <h3 className="text-xl font-extrabold text-white tracking-tight mt-1">
                        Verify Your Advocacy Poster
                      </h3>
                      <p className="text-[11.5px] text-slate-400 leading-normal font-sans mt-1">
                        Ensure all auto-populated credentials match your offline academic credentials before publishing this card.
                      </p>
                    </div>

                    {/* Interactive Editor Checklist */}
                    <div className="space-y-3.5 border-t border-b border-slate-800 py-4">
                      {/* Name input */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                          Verified Name
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value)}
                            placeholder="Enter your name"
                            className="w-full bg-slate-950 border border-slate-800 text-slate-100 rounded-xl px-3 py-2 text-xs font-sans focus:outline-none focus:border-amber-500 transition"
                          />
                        </div>
                      </div>

                      {/* Affiliation input */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                          Institution / Union Affiliation
                        </label>
                        <input
                          type="text"
                          value={cardCollege}
                          onChange={(e) => setCardCollege(e.target.value)}
                          placeholder="e.g. Pune University, CJP Desk"
                          className="w-full bg-slate-950 border border-slate-800 text-slate-100 rounded-xl px-3 py-2 text-xs font-sans focus:outline-none focus:border-amber-500 transition"
                        />
                      </div>

                      {/* City/Location input */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                          City/State Location
                        </label>
                        <input
                          type="text"
                          value={cardCity}
                          onChange={(e) => setCardCity(e.target.value)}
                          placeholder="e.g. Pune, Maharashtra"
                          className="w-full bg-slate-950 border border-slate-800 text-slate-100 rounded-xl px-3 py-2 text-xs font-sans focus:outline-none focus:border-amber-500 transition"
                        />
                      </div>

                      {/* Comment input */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                          Custom Support Slogan
                        </label>
                        <textarea
                          rows={2}
                          value={cardComment}
                          onChange={(e) => setCardComment(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 text-slate-100 rounded-xl p-3 text-[11px] font-sans focus:outline-none focus:border-amber-500 transition resize-none leading-relaxed"
                          placeholder="Why do you stand with Sonam Wangchuk?"
                        />
                      </div>

                      {/* Theme selection directly in modal for supreme usability */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                          Choose Poster Style / Backdrop
                        </label>
                        <div className="grid grid-cols-4 gap-1.5">
                          {[
                            { id: 'mountain', name: 'Sky Peak', bg: 'bg-slate-950' },
                            { id: 'satyagraha', name: 'Satyagraha', bg: 'bg-orange-800' },
                            { id: 'dark', name: 'Onyx Dark', bg: 'bg-neutral-900' },
                            { id: 'tricolor', name: 'Tricolor', bg: 'bg-emerald-900' }
                          ].map((themeOpt) => (
                            <button
                              key={themeOpt.id}
                              onClick={() => setCardTheme(themeOpt.id as any)}
                              className={`py-1.5 px-1 text-[9px] font-mono font-bold rounded-lg border uppercase transition text-center flex flex-col items-center justify-center gap-1 cursor-pointer ${
                                cardTheme === themeOpt.id
                                  ? 'border-amber-500 text-amber-400 bg-amber-500/5'
                                  : 'border-slate-800 text-slate-400 bg-slate-950 hover:border-slate-700'
                              }`}
                            >
                              <div className={`w-3.5 h-3.5 rounded-full ${themeOpt.bg} border border-white/10`} />
                              <span>{themeOpt.name}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Participant ID with Regenerate trigger */}
                      <div className="flex items-center justify-between p-2.5 bg-slate-950 border border-slate-800/80 rounded-xl">
                        <div className="text-left font-mono">
                          <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wider block">
                            OFFICIAL VERIFICATION ID
                          </span>
                          <span className="text-xs font-black text-amber-400">{cardId}</span>
                        </div>
                        <button
                          onClick={() => setCardId(`YS-SONAM-${Math.floor(1000 + Math.random() * 9000)}`)}
                          className="flex items-center gap-1 px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-lg text-[9px] font-mono font-bold uppercase text-slate-300 transition cursor-pointer"
                          title="Generate new random Solidarity ID"
                        >
                          <RefreshCw className="w-3 h-3 text-amber-500 animate-spin-slow" /> Reset ID
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Actions footer inside modal */}
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => {
                          handleCommitDownload();
                          setShowPreviewModal(false);
                        }}
                        className="py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-mono font-black text-[10px] uppercase tracking-widest rounded-xl transition flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-500/10"
                      >
                        <Download className="w-4 h-4" /> Download Poster
                      </button>

                      <button
                        onClick={() => {
                          const messageText = `I just registered my support for Sonam Wangchuk's National Satyagraha! My verified Solidarity ID is ${cardId}. Stand with us for education reform and exam integrity at: ${window.location.origin}`;
                          navigator.clipboard.writeText(messageText).then(() => {
                            setDownloadSuccess(true);
                            setTimeout(() => setDownloadSuccess(false), 3000);
                          });
                        }}
                        className="py-3 bg-slate-950 hover:bg-slate-800 text-white font-mono font-bold text-[10px] uppercase tracking-widest rounded-xl transition flex items-center justify-center gap-2 cursor-pointer border border-slate-800"
                      >
                        <Share2 className="w-4 h-4" /> Copy Share Text
                      </button>
                    </div>

                    <button
                      onClick={() => setShowPreviewModal(false)}
                      className="w-full py-2 bg-slate-900/40 hover:bg-slate-900 text-slate-400 hover:text-slate-300 font-mono font-semibold text-[9px] uppercase tracking-widest rounded-lg transition text-center"
                    >
                      Close & Edit Later
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
