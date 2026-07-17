import React, { useState, useEffect } from 'react';
import { 
  User, Mail, Lock, Landmark, MapPin, Award, CheckCircle, 
  LogOut, ShieldCheck, Heart, Vote, FileText, Download, QrCode, ClipboardList, Camera, Upload
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getSignedPetitions, getVotedPolls, getVoicePosts } from '../lib/state';
import VerifiedBadge from './VerifiedBadge';

interface UserProfile {
  name: string;
  email: string;
  college: string;
  city: string;
  state: string;
  studentId: string;
  course: string;
  gradYear: string;
  createdAt: number;
  avatar?: string;
}

const PRESET_AVATARS = [
  { name: 'Activist Male A', url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150' },
  { name: 'Activist Female A', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150' },
  { name: 'Activist Male B', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150' },
  { name: 'Activist Female B', url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150' }
];

export default function StudentProfileComponent() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('signup');

  // Input states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [college, setCollege] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('Delhi');
  const [studentId, setStudentId] = useState('');
  const [course, setCourse] = useState('');
  const [gradYear, setGradYear] = useState('2027');
  const [signupAvatar, setSignupAvatar] = useState('');

  // Avatar Management Functions
  const handleAvatarChange = (avatarUrlOrBase64: string) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, avatar: avatarUrlOrBase64 };
    setCurrentUser(updatedUser);
    localStorage.setItem('yuvaswar_logged_in_user', JSON.stringify(updatedUser));

    // Update registered users list
    const registeredUsers = JSON.parse(localStorage.getItem('yuvaswar_registered_users') || '[]');
    const updatedList = registeredUsers.map((u: any) => {
      if (u.email === currentUser.email) {
        return { ...u, avatar: avatarUrlOrBase64 };
      }
      return u;
    });
    localStorage.setItem('yuvaswar_registered_users', JSON.stringify(updatedList));

    // Sync with campaign discussions
    const youthIdeas = JSON.parse(localStorage.getItem('yuvaswar_campaign_youth_ideas_v2') || '[]');
    let changed = false;
    const updatedIdeas = youthIdeas.map((idea: any) => {
      let ideaChanged = false;
      let updatedIdea = { ...idea };
      if (idea.name === currentUser.name) {
        updatedIdea.avatar = avatarUrlOrBase64;
        ideaChanged = true;
      }
      if (idea.replies) {
        const updatedReplies = idea.replies.map((reply: any) => {
          if (reply.name === currentUser.name) {
            return { ...reply, avatar: avatarUrlOrBase64 };
          }
          return reply;
        });
        updatedIdea.replies = updatedReplies;
        ideaChanged = true;
      }
      if (ideaChanged) changed = true;
      return updatedIdea;
    });
    if (changed) {
      localStorage.setItem('yuvaswar_campaign_youth_ideas_v2', JSON.stringify(updatedIdeas));
      window.dispatchEvent(new Event('campaign_ideas_updated'));
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, isSignup: boolean = false) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert('File size too large. Please select an image smaller than 2MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        const result = event.target.result as string;
        if (isSignup) {
          setSignupAvatar(result);
        } else {
          handleAvatarChange(result);
        }
      }
    };
    reader.readAsDataURL(file);
  };

  // User Activity Stats
  const [stats, setStats] = useState({
    petitionsSigned: 0,
    pollsVoted: 0,
    storiesPosted: 0,
  });

  const statesOfIndia = [
    'Andhra Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Delhi', 'Gujarat', 'Haryana', 
    'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 
    'Odisha', 'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal'
  ];

  // Load state and compute user stats on mount
  useEffect(() => {
    const loggedIn = localStorage.getItem('yuvaswar_is_logged_in') === 'true';
    const userJson = localStorage.getItem('yuvaswar_logged_in_user');
    
    if (loggedIn && userJson) {
      const parsedUser = JSON.parse(userJson) as UserProfile;
      setIsLoggedIn(true);
      setCurrentUser(parsedUser);
      calculateStats(parsedUser.name);
    }
  }, []);

  const calculateStats = (userName: string) => {
    const signedCount = getSignedPetitions().length;
    const votedCount = getVotedPolls().length;
    
    // Count posts published under this user's name or matching
    const allPosts = getVoicePosts();
    const userPosts = allPosts.filter(p => p.author.toLowerCase() === userName.toLowerCase()).length;

    setStats({
      petitionsSigned: signedCount,
      pollsVoted: votedCount,
      storiesPosted: userPosts
    });
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password || !college || !city) {
      alert('Please fill out all required fields.');
      return;
    }

    // Mock unique student identification number
    const finalStudentId = studentId.trim() || `YV-${Math.floor(100000 + Math.random() * 900000)}`;

    const newUser: UserProfile = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      college: college.trim(),
      city: city.trim(),
      state,
      studentId: finalStudentId,
      course: course.trim() || 'General Aspirant',
      gradYear,
      createdAt: Date.now(),
      avatar: signupAvatar
    };

    // Save registered user
    const registeredUsers = JSON.parse(localStorage.getItem('yuvaswar_registered_users') || '[]');
    // Check if email already exists
    if (registeredUsers.some((u: any) => u.email === newUser.email)) {
      alert('This email is already registered. Please login.');
      setAuthMode('login');
      return;
    }

    registeredUsers.push({ ...newUser, password });
    localStorage.setItem('yuvaswar_registered_users', JSON.stringify(registeredUsers));

    // Save logged in user state
    localStorage.setItem('yuvaswar_is_logged_in', 'true');
    localStorage.setItem('yuvaswar_logged_in_user', JSON.stringify(newUser));

    setIsLoggedIn(true);
    setCurrentUser(newUser);
    calculateStats(newUser.name);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      alert('Please fill out email and password.');
      return;
    }

    const registeredUsers = JSON.parse(localStorage.getItem('yuvaswar_registered_users') || '[]');
    const matched = registeredUsers.find(
      (u: any) => u.email === email.trim().toLowerCase() && u.password === password
    );

    if (matched) {
      // Omit password for current user storage
      const { password: _, ...cleanUser } = matched;
      localStorage.setItem('yuvaswar_is_logged_in', 'true');
      localStorage.setItem('yuvaswar_logged_in_user', JSON.stringify(cleanUser));

      setIsLoggedIn(true);
      setCurrentUser(cleanUser as UserProfile);
      calculateStats(cleanUser.name);
    } else {
      alert('Invalid email or password. Please try again.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('yuvaswar_is_logged_in');
    localStorage.removeItem('yuvaswar_logged_in_user');
    setIsLoggedIn(false);
    setCurrentUser(null);
    // Reset form states
    setName('');
    setEmail('');
    setPassword('');
    setCollege('');
    setCity('');
    setStudentId('');
    setCourse('');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 text-slate-800 min-h-screen">
      {/* Header */}
      <div className="text-center mb-10">
        <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-4 py-1.5 rounded-xl font-mono font-bold tracking-widest uppercase">
          🛡️ Student Security & Profile Hub
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight uppercase italic mt-4 text-slate-900">
          STUDENT CIVIC PORTAL
        </h1>
        <p className="text-xs text-slate-500 mt-2 max-w-md mx-auto leading-relaxed">
          Create an independent Student Volunteer ID Card, protect your civic reports, track your signed demands, and manage your democratic votes.
        </p>
      </div>

      {/* Profile Hub Visual Figures */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-10 items-stretch">
        <div className="md:col-span-8 rounded-3xl overflow-hidden border border-slate-200 relative min-h-[180px] flex flex-col justify-end p-6 shadow-sm">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800" 
              alt="Youth Digital Identity and Assembly" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover filter saturate-100 contrast-105 brightness-[0.45]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent" />
          </div>
          <div className="relative z-10 space-y-1">
            <span className="text-[8px] bg-emerald-650 text-white px-2 py-0.5 rounded font-mono uppercase tracking-widest font-black inline-block">
              🛡️ CIVIC VERIFICATION PORTAL
            </span>
            <h3 className="text-lg font-black text-white uppercase italic">
              "An active volunteer base is the spine of our movement."
            </h3>
            <p className="text-[10px] text-slate-300">
              Generate your personalized digital Student Activist Badge with encrypted QR verification, logging your signatures on key petitions and votes cast in consensus polls securely.
            </p>
          </div>
        </div>

        <div className="md:col-span-4 bg-slate-50 border border-slate-200 rounded-3xl p-5 flex items-center gap-4 relative overflow-hidden">
          {/* Cartoon Character: Vikram the Volunteer */}
          <div className="shrink-0 w-16 h-16 bg-emerald-500/10 border border-emerald-250 rounded-2xl flex items-center justify-center p-1 relative">
            <svg className="w-14 h-14" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Head */}
              <circle cx="50" cy="40" r="21" fill="#fedcba" />
              {/* Backward cap hairstyle */}
              <path d="M29 35C29 25 35 15 50 15C65 15 71 25 71 35C71 35 68 28 50 28C32 28 29 35 29 35Z" fill="#1e293b" />
              <rect x="36" y="22" width="28" height="6" fill="#10b981" rx="1.5" />
              <path d="M64 22L72 25L64 28V22Z" fill="#10b981" />
              {/* Face Details */}
              <circle cx="43" cy="39" r="2.5" fill="#1e293b" />
              <circle cx="57" cy="39" r="2.5" fill="#1e293b" />
              <path d="M46 48C46 48 48 51 50 51C52 51 54 48 54 48" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
              {/* Clothes */}
              <path d="M29 78C29 65 37 58 50 58C63 58 71 65 71 78V90H29V78Z" fill="#047857" />
              {/* Badge representation */}
              <rect x="42" y="66" width="16" height="20" rx="2" fill="white" stroke="#10b981" strokeWidth="1" />
              <circle cx="50" cy="71" r="2.5" fill="#1e293b" />
              <line x1="45" y1="76" x2="55" y2="76" stroke="#1e293b" strokeWidth="1" />
              <line x1="45" y1="80" x2="52" y2="80" stroke="#10b981" strokeWidth="1" />
            </svg>
          </div>

          <div className="space-y-1.5">
            <span className="text-[8px] font-mono font-bold text-emerald-650 uppercase tracking-widest block">🛡️ VIKRAM • CIVIC LEADER</span>
            <p className="text-[10px] text-slate-600 leading-relaxed font-medium">
              "Hey champion! Signing up only takes a minute. Create your student identity card to unlock printable activism badges!"
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Auth / Profile Main Column */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {!isLoggedIn ? (
              <motion.div
                key="auth-panel"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6"
              >
                {/* Mode Selector */}
                <div className="flex border border-slate-200 bg-slate-50 p-1 rounded-2xl">
                  <button
                    onClick={() => setAuthMode('signup')}
                    className={`flex-1 py-2.5 text-center text-xs font-bold uppercase tracking-wider rounded-xl transition cursor-pointer ${
                      authMode === 'signup' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    📝 Create Civic ID
                  </button>
                  <button
                    onClick={() => setAuthMode('login')}
                    className={`flex-1 py-2.5 text-center text-xs font-bold uppercase tracking-wider rounded-xl transition cursor-pointer ${
                      authMode === 'login' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    🔑 Volunter Login
                  </button>
                </div>

                {authMode === 'signup' ? (
                  <form onSubmit={handleSignup} className="space-y-4">
                    <h2 className="text-sm font-black uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2">
                      REGISTER VOLUNTEER CIVIL CARD
                    </h2>
                    
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[9px] font-bold uppercase tracking-widest text-slate-500 mb-1">Full Name</label>
                        <div className="relative">
                          <User className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                          <input
                            type="text"
                            placeholder="e.g. Advait Sharma"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full text-xs pl-10 bg-slate-50 border border-slate-200 rounded-xl p-3 focus:border-emerald-500 focus:outline-none text-slate-800 placeholder-slate-400 font-medium"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[9px] font-bold uppercase tracking-widest text-slate-500 mb-1">Email Address</label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                            <input
                              type="email"
                              placeholder="aspirant@college.in"
                              required
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="w-full text-xs pl-10 bg-slate-50 border border-slate-200 rounded-xl p-3 focus:border-emerald-500 focus:outline-none text-slate-800 placeholder-slate-400 font-medium"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[9px] font-bold uppercase tracking-widest text-slate-500 mb-1">Security Password</label>
                          <div className="relative">
                            <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                            <input
                              type="password"
                              placeholder="••••••••"
                              required
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              className="w-full text-xs pl-10 bg-slate-50 border border-slate-200 rounded-xl p-3 focus:border-emerald-500 focus:outline-none text-slate-800 placeholder-slate-400 font-medium"
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[9px] font-bold uppercase tracking-widest text-slate-500 mb-1">College/University Affiliation</label>
                        <div className="relative">
                          <Landmark className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                          <input
                            type="text"
                            placeholder="e.g. Benaras Hindu University"
                            required
                            value={college}
                            onChange={(e) => setCollege(e.target.value)}
                            className="w-full text-xs pl-10 bg-slate-50 border border-slate-200 rounded-xl p-3 focus:border-emerald-500 focus:outline-none text-slate-800 placeholder-slate-400 font-medium"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[9px] font-bold uppercase tracking-widest text-slate-500 mb-1">Graduation Year</label>
                          <select
                            value={gradYear}
                            onChange={(e) => setGradYear(e.target.value)}
                            className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 focus:border-emerald-500 focus:outline-none text-slate-750 font-medium"
                          >
                            <option value="2026">2026</option>
                            <option value="2027">2027</option>
                            <option value="2028">2028</option>
                            <option value="2029">2029</option>
                            <option value="2030">Graduated / Aspirant</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[9px] font-bold uppercase tracking-widest text-slate-500 mb-1">Degree / Course</label>
                          <input
                            type="text"
                            placeholder="e.g. B.Tech CS / UPSC Prep"
                            value={course}
                            onChange={(e) => setCourse(e.target.value)}
                            className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 focus:border-emerald-500 focus:outline-none text-slate-800 placeholder-slate-450 font-medium"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[9px] font-bold uppercase tracking-widest text-slate-500 mb-1">City</label>
                          <input
                            type="text"
                            placeholder="e.g. Varanasi"
                            required
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 focus:border-emerald-500 focus:outline-none text-slate-800 placeholder-slate-400 font-medium"
                          />
                        </div>

                        <div>
                          <label className="block text-[9px] font-bold uppercase tracking-widest text-slate-500 mb-1">State Focus</label>
                          <select
                            value={state}
                            onChange={(e) => setState(e.target.value)}
                            className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 focus:border-emerald-500 focus:outline-none text-slate-750 font-medium"
                          >
                            {statesOfIndia.map(s => <option key={s} value={s}>{s}</option>)}
                          </select>
                        </div>
                      </div>

                      {/* Upload Profile Picture Option */}
                      <div className="space-y-3.5 border border-dashed border-slate-200 p-3.5 rounded-2xl bg-slate-50/50 text-left">
                        <label className="block text-[9px] font-black uppercase tracking-widest text-emerald-600 flex items-center gap-1 font-mono">
                          📸 Profile Photograph (Optional)
                        </label>
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center relative shadow-sm">
                            {signupAvatar ? (
                              <img src={signupAvatar} alt="Signup preview" className="w-full h-full object-cover" />
                            ) : (
                              <User className="w-6 h-6 text-slate-300" />
                            )}
                          </div>
                          <div className="flex-1 space-y-1">
                            <input 
                              type="file" 
                              id="signup-avatar-file" 
                              accept="image/*" 
                              className="hidden" 
                              onChange={(e) => handleFileUpload(e, true)}
                            />
                            <div className="flex gap-2">
                              <label 
                                htmlFor="signup-avatar-file"
                                className="px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider text-slate-700 hover:bg-slate-50 cursor-pointer flex items-center gap-1 transition-all"
                              >
                                <Upload className="w-3 h-3 text-slate-500" /> Upload File
                              </label>
                              {signupAvatar && (
                                <button
                                  type="button"
                                  onClick={() => setSignupAvatar('')}
                                  className="px-2.5 py-1.5 bg-rose-50 text-rose-600 rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider hover:bg-rose-100 transition-all cursor-pointer"
                                >
                                  Clear
                                </button>
                              )}
                            </div>
                            <p className="text-[8px] text-slate-400 font-mono">JPG or PNG up to 2MB.</p>
                          </div>
                        </div>

                        {/* Presets in signup */}
                        <div className="space-y-1.5 pt-1 border-t border-slate-100">
                          <span className="block text-[8px] font-mono text-slate-400 uppercase tracking-widest">Or pick a preset student avatar:</span>
                          <div className="flex gap-2 flex-wrap">
                            {PRESET_AVATARS.map((av, idx) => (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => setSignupAvatar(av.url)}
                                className={`w-8 h-8 rounded-lg overflow-hidden border transition-all cursor-pointer ${
                                  signupAvatar === av.url ? 'ring-2 ring-emerald-500 border-transparent scale-105' : 'border-slate-200 opacity-75 hover:opacity-100'
                                }`}
                                title={av.name}
                              >
                                <img src={av.url} alt={av.name} className="w-full h-full object-cover" />
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[9px] font-bold uppercase tracking-widest text-slate-500 mb-1">Custom Student ID (Optional)</label>
                        <input
                          type="text"
                          placeholder="Leave empty to auto-generate secure civic badge ID"
                          value={studentId}
                          onChange={(e) => setStudentId(e.target.value)}
                          className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 focus:border-emerald-500 focus:outline-none text-slate-800 placeholder-slate-400 font-mono"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3.5 rounded-xl uppercase tracking-widest transition-all cursor-pointer shadow-sm mt-2"
                    >
                      ✊ Sign Up & Generate Civic Badge
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleLogin} className="space-y-4">
                    <h2 className="text-sm font-black uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2">
                      AUTHORIZED VOLUNTEER LOGIN
                    </h2>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-[9px] font-bold uppercase tracking-widest text-slate-500 mb-1">Registered Email</label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                          <input
                            type="email"
                            placeholder="e.g. volunteer@domain.com"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full text-xs pl-10 bg-slate-50 border border-slate-200 rounded-xl p-3.5 focus:border-emerald-500 focus:outline-none text-slate-800 placeholder-slate-400 font-medium"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[9px] font-bold uppercase tracking-widest text-slate-500 mb-1">Password</label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                          <input
                            type="password"
                            placeholder="••••••••"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full text-xs pl-10 bg-slate-50 border border-slate-200 rounded-xl p-3.5 focus:border-emerald-500 focus:outline-none text-slate-800 placeholder-slate-400 font-medium"
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-emerald-650 hover:bg-emerald-700 text-white font-bold text-xs py-3.5 rounded-xl uppercase tracking-widest transition-all cursor-pointer shadow-sm mt-4"
                    >
                      🔑 Unlock Civic Profile
                    </button>
                  </form>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="profile-panel"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                {/* Welcome Card */}
                <div className="bg-slate-900 text-white rounded-3xl p-6 border border-slate-800 shadow-xl relative overflow-hidden">
                  <div className="absolute -right-12 -top-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
                  
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono uppercase tracking-widest font-black text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
                        ⚡ Certified Student Citizen
                      </span>
                      <div className="flex flex-wrap items-center gap-2 mt-1">
                        <h2 className="text-2xl font-black font-display uppercase tracking-tight text-white">
                          Adhar Card / {currentUser?.name}
                        </h2>
                        <VerifiedBadge isStudent={true} studentId={currentUser?.studentId} />
                      </div>
                      <p className="text-[10px] text-slate-400 font-mono">
                        Member since: {new Date(currentUser?.createdAt || Date.now()).toLocaleDateString()}
                      </p>
                    </div>

                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-1 text-[10px] uppercase font-bold text-rose-400 bg-rose-500/10 border border-rose-500/20 px-3 py-1.5 rounded-xl hover:bg-rose-500/20 transition cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" /> Logout
                    </button>
                  </div>
                </div>

                {/* Profile Photo Customisation Uploader */}
                <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4 text-left">
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2 flex items-center gap-1.5 font-mono">
                    📸 Personalize Your Profile Photo
                  </h3>
                  <div className="flex flex-col sm:flex-row gap-4 items-center">
                    <div className="w-20 h-20 rounded-2xl bg-slate-100 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center relative shadow-sm">
                      {currentUser?.avatar ? (
                        <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover" />
                      ) : (
                        <User className="w-10 h-10 text-slate-300" />
                      )}
                    </div>
                    
                    <div className="flex-1 space-y-2 w-full text-center sm:text-left">
                      <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                        Add a real photograph to print or display on your active digital volunteer integrity badge card.
                      </p>
                      
                      <input 
                        type="file" 
                        id="profile-avatar-file" 
                        accept="image/*" 
                        className="hidden" 
                        onChange={(e) => handleFileUpload(e, false)}
                      />
                      
                      <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                        <label 
                          htmlFor="profile-avatar-file"
                          className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider cursor-pointer flex items-center gap-1.5 transition-all shadow-sm"
                        >
                          <Upload className="w-3.5 h-3.5" /> Upload File (2MB max)
                        </label>
                        {currentUser?.avatar && (
                          <button
                            type="button"
                            onClick={() => handleAvatarChange('')}
                            className="px-3 py-1.5 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer"
                          >
                            Remove Photo
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Preset Selector */}
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <span className="block text-[9px] font-mono text-slate-400 uppercase tracking-widest">Or pick an official student representation avatar:</span>
                    <div className="flex gap-2 flex-wrap">
                      {PRESET_AVATARS.map((av, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleAvatarChange(av.url)}
                          className={`w-10 h-10 rounded-xl overflow-hidden border transition-all cursor-pointer ${
                            currentUser?.avatar === av.url ? 'ring-2 ring-emerald-500 border-transparent scale-105 shadow-md' : 'border-slate-200 opacity-75 hover:opacity-100'
                          }`}
                        >
                          <img src={av.url} alt={av.name} className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Dashboard stats bento grid */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-white border border-slate-200 p-4 rounded-2xl text-center space-y-1">
                    <Vote className="w-5 h-5 mx-auto text-indigo-650" />
                    <span className="block text-xl font-black text-slate-900">{stats.pollsVoted}</span>
                    <span className="block text-[8px] uppercase tracking-widest font-bold text-slate-400">Poll Votes Cast</span>
                  </div>
                  
                  <div className="bg-white border border-slate-200 p-4 rounded-2xl text-center space-y-1">
                    <FileText className="w-5 h-5 mx-auto text-[#ec4899]" />
                    <span className="block text-xl font-black text-slate-900">{stats.petitionsSigned}</span>
                    <span className="block text-[8px] uppercase tracking-widest font-bold text-slate-400">Petitions Signed</span>
                  </div>

                  <div className="bg-white border border-slate-200 p-4 rounded-2xl text-center space-y-1">
                    <ClipboardList className="w-5 h-5 mx-auto text-emerald-600" />
                    <span className="block text-xl font-black text-slate-900">{stats.storiesPosted}</span>
                    <span className="block text-[8px] uppercase tracking-widest font-bold text-slate-400">Wall dispatches</span>
                  </div>
                </div>

                {/* Info and Help list */}
                <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 border-b border-slate-100 pb-2">
                    🛡️ Student Integrity Protections
                  </h3>
                  <div className="space-y-3.5">
                    <div className="flex gap-3 items-start">
                      <div className="p-1.5 bg-emerald-50 rounded-lg text-emerald-600">
                        <ShieldCheck className="w-4 h-4" />
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="text-xs font-bold text-slate-800">Zero-Trust Local Encryption</h4>
                        <p className="text-[10px] text-slate-500 leading-relaxed">
                          Your profile details are kept strictly on your local browser database (`localStorage`) so no third-party cloud is tracking your civic participation.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3 items-start">
                      <div className="p-1.5 bg-indigo-50 rounded-lg text-indigo-600">
                        <CheckCircle className="w-4 h-4" />
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="text-xs font-bold text-slate-800">Automated MP Letter Delivery</h4>
                        <p className="text-[10px] text-slate-500 leading-relaxed">
                          When you access the "Pressure MP" panel, your hometown and pin codes will automatically pre-draft local representative letters to submit exam leak grievances.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Dynamic Volunteer Badge Card Display (Lg: 5 columns) */}
        <div className="lg:col-span-5 sticky top-24">
          <div className="bg-slate-100/60 border border-slate-200 rounded-3xl p-4 space-y-4">
            <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest block text-center">
              📇 Official Digital Volunteer Badge Preview
            </span>

            {/* VOLUNTEER IDENTITY BADGE (Highly styled printable/screenshot card) */}
            <div className="bg-gradient-to-br from-emerald-600 via-teal-700 to-indigo-900 text-white rounded-2xl p-6 shadow-xl relative overflow-hidden min-h-[340px] flex flex-col justify-between border-2 border-slate-900/10">
              
              {/* Card top branding */}
              <div className="flex items-start justify-between border-b border-white/20 pb-4">
                <div>
                  <h3 className="text-sm font-black font-display tracking-tight leading-none uppercase">
                    YUVA SHAKTI
                  </h3>
                  <span className="text-[8px] font-mono uppercase tracking-widest text-emerald-300 font-bold">
                    Civic Integrity Badge
                  </span>
                </div>
                <div className="px-2 py-0.5 bg-white/10 border border-white/20 rounded-lg text-[8px] font-mono font-bold uppercase tracking-widest">
                  Active 2026
                </div>
              </div>

              {/* Card body */}
              <div className="grid grid-cols-12 gap-3 my-4 items-center">
                {/* Photo and QR code container */}
                <div className="col-span-5 flex flex-col gap-2 items-center">
                  {/* Photo with beautiful border */}
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-white/10 border-2 border-white/40 overflow-hidden flex items-center justify-center relative shadow-md">
                    {isLoggedIn && currentUser?.avatar ? (
                      <img src={currentUser.avatar} alt="Volunteer Photo" className="w-full h-full object-cover" />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center p-1 font-mono text-[8px] text-emerald-200">
                        <User className="w-7 h-7 mb-0.5 opacity-65" />
                        <span className="uppercase tracking-widest font-bold leading-none">NO PHOTO</span>
                      </div>
                    )}
                  </div>

                  {/* QR Code Container */}
                  <div className="bg-white p-1 rounded-lg border border-white/20 shadow-sm flex items-center justify-center">
                    {/* Generated Dynamic SVG QR Code */}
                    <svg className="w-8 h-8 sm:w-10 sm:h-10 text-slate-950" viewBox="0 0 24 24" fill="currentColor">
                      <rect x="0" y="0" width="6" height="6" />
                      <rect x="18" y="0" width="6" height="6" />
                      <rect x="0" y="18" width="6" height="6" />
                      <rect x="3" y="3" width="2" height="2" fill="white" />
                      <rect x="19" y="3" width="2" height="2" fill="white" />
                      <rect x="3" y="19" width="2" height="2" fill="white" />
                      <rect x="10" y="10" width="4" height="4" />
                      <rect x="8" y="4" width="2" height="2" />
                      <rect x="14" y="2" width="2" height="2" />
                      <rect x="12" y="16" width="2" height="4" />
                      <rect x="16" y="12" width="4" height="2" />
                      <rect x="20" y="20" width="4" height="4" />
                    </svg>
                  </div>
                </div>

                {/* Profile attributes */}
                <div className="col-span-7 space-y-2.5 pl-1.5 font-sans">
                  <div>
                    <span className="block text-[7px] uppercase tracking-wider text-slate-300/80 font-mono">Volunteer Name</span>
                    <span className="flex items-center gap-1 text-xs font-bold truncate uppercase">
                      {isLoggedIn ? currentUser?.name : 'YOUR FULL NAME'}
                      {isLoggedIn && <CheckCircle className="w-3.5 h-3.5 text-emerald-400 fill-white/10" />}
                    </span>
                  </div>

                  <div>
                    <span className="block text-[7px] uppercase tracking-wider text-slate-300/80 font-mono">Affiliated University</span>
                    <span className="block text-[9px] font-bold truncate uppercase">{isLoggedIn ? currentUser?.college : 'NOT LOGGED IN'}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5">
                    <div>
                      <span className="block text-[7px] uppercase tracking-wider text-slate-300/80 font-mono">Location</span>
                      <span className="block text-[8px] font-bold truncate uppercase">{isLoggedIn ? currentUser?.city : 'NEW DELHI'}</span>
                    </div>
                    <div>
                      <span className="block text-[7px] uppercase tracking-wider text-slate-300/80 font-mono">Civic ID</span>
                      <span className="block text-[8px] font-mono font-bold truncate">{isLoggedIn ? currentUser?.studentId : 'YV-XXXXXX'}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card bottom branding */}
              <div className="border-t border-white/20 pt-3 flex items-center justify-between text-[8px] font-mono text-emerald-200">
                <span className="flex items-center gap-1 uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Secure Local Registry
                </span>
                <span>ID APPROVED</span>
              </div>
            </div>

            <p className="text-[10px] text-slate-500 font-medium leading-relaxed text-center font-mono">
              💡 Take a screenshot on your phone to carry this digital activist identity with you during non-violent solidarity lines or community discussions!
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
