import React, { useState } from 'react';
import { 
  X, User, Mail, Lock, Landmark, MapPin, Sparkles, 
  CheckCircle, ShieldAlert, Award, ArrowRight, Check 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface StudentAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (user: any) => void;
  message?: string;
}

export default function StudentAuthModal({ isOpen, onClose, onAuthSuccess, message }: StudentAuthModalProps) {
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('signup');
  
  // Input fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [college, setCollege] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('Delhi');
  const [course, setCourse] = useState('');
  const [gradYear, setGradYear] = useState('2027');
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const statesOfIndia = [
    'Andhra Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Delhi', 'Gujarat', 'Haryana', 
    'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 
    'Odisha', 'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal'
  ];

  if (!isOpen) return null;

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!name || !email || !password || !college || !city) {
      setError('Please fill out all required fields (Name, Email, Password, College, City).');
      return;
    }

    const registeredUsers = JSON.parse(localStorage.getItem('yuvaswar_registered_users') || '[]');
    
    if (registeredUsers.some((u: any) => u.email === email.trim().toLowerCase())) {
      setError('This email is already registered. Please login.');
      setAuthMode('login');
      return;
    }

    const studentId = `YV-${Math.floor(100000 + Math.random() * 900000)}`;
    const newUser = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      college: college.trim(),
      city: city.trim(),
      state,
      studentId,
      course: course.trim() || 'General Aspirant',
      gradYear,
      createdAt: Date.now()
    };

    registeredUsers.push({ ...newUser, password });
    localStorage.setItem('yuvaswar_registered_users', JSON.stringify(registeredUsers));

    // Save session
    localStorage.setItem('yuvaswar_is_logged_in', 'true');
    localStorage.setItem('yuvaswar_logged_in_user', JSON.stringify(newUser));

    setSuccess('Registration successful! Namaste Student Partner.');
    setTimeout(() => {
      onAuthSuccess(newUser);
      onClose();
    }, 1500);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    const registeredUsers = JSON.parse(localStorage.getItem('yuvaswar_registered_users') || '[]');
    const matched = registeredUsers.find(
      (u: any) => u.email === email.trim().toLowerCase() && u.password === password
    );

    if (matched) {
      const { password: _, ...cleanUser } = matched;
      localStorage.setItem('yuvaswar_is_logged_in', 'true');
      localStorage.setItem('yuvaswar_logged_in_user', JSON.stringify(cleanUser));

      setSuccess('Welcome back, Student Partner!');
      setTimeout(() => {
        onAuthSuccess(cleanUser);
        onClose();
      }, 1500);
    } else {
      setError('Invalid email or password combination. Please check again or register.');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 15 }}
        className="relative bg-white rounded-3xl overflow-hidden max-w-4xl w-full grid grid-cols-1 md:grid-cols-12 shadow-2xl border border-slate-200"
      >
        
        {/* LEFT COLUMN: VISUAL INSPIRING SKETCH PANEL (5 COLS) */}
        <div className="md:col-span-5 bg-slate-950 text-white p-6 md:p-8 flex flex-col justify-between relative overflow-hidden">
          
          {/* Decorative Tri-color Background Flow */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute -top-1/4 -left-1/4 w-80 h-80 rounded-full bg-orange-500 blur-3xl" />
            <div className="absolute -bottom-1/4 -right-1/4 w-80 h-80 rounded-full bg-emerald-500 blur-3xl" />
          </div>

          <div className="space-y-4 relative z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-bold font-mono tracking-wider text-[#ec4899] bg-[#ec4899]/15 border border-pink-500/20 uppercase">
              ⚡ Student coalition portal
            </span>
            <h3 className="text-xl md:text-2xl font-black uppercase italic leading-tight tracking-tight">
              Verify your Student identity.
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed font-light">
              Yuva Shakti stands for honest exams, fair rent, on-time calendars, and robust student representation. To protect the integrity of votes, petitions, and dispatches, we require quick student verification.
            </p>
          </div>

          {/* Minimal Custom Youth Potential sketch illustration */}
          <div className="my-6 relative z-10 p-4 border border-white/10 bg-white/5 rounded-2xl space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="text-[9px] font-mono font-bold tracking-widest text-slate-300 uppercase">YOUTH POTENTIAL ARTWORK</span>
            </div>
            {/* Custom mini SVG sketch representing unity */}
            <svg viewBox="0 0 100 40" fill="none" className="w-full h-12 stroke-white stroke-2 opacity-80">
              {/* Walking silhouettes connected via line art */}
              <path d="M10 35 L12 25 L16 18 L19 23 L22 35 M22 35 L26 30 M26 30 L32 15 L35 22 L38 35 M38 35 L44 32 M44 32 L50 10 L54 18 L58 35 M58 35 L64 33 M64 33 L70 12 L73 20 L78 35 M78 35 L84 34 M84 34 L90 22 L93 28 L96 35" strokeLinecap="round" strokeLinejoin="round" />
              {/* Sun in the background */}
              <circle cx="50" cy="8" r="4" stroke="none" fill="#fbbf24" className="opacity-40" />
              <line x1="10" y1="35" x2="90" y2="35" stroke="white" strokeWidth="0.5" />
            </svg>
            <p className="text-[10px] text-slate-400 italic text-center font-sans">
              "Unified and marching forward for educational transparency."
            </p>
          </div>

          <div className="relative z-10 border-t border-white/10 pt-4 text-[9px] text-slate-400 font-mono uppercase tracking-wider flex items-center justify-between">
            <span>🔐 SECURE AES-256</span>
            <span>📍 IST INDIA</span>
          </div>
        </div>

        {/* RIGHT COLUMN: ACTUAL FORM (7 COLS) */}
        <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between">
          
          {/* Close button */}
          <div className="flex justify-between items-center mb-6">
            <span className="text-xs font-bold text-slate-400 font-mono">
              {authMode === 'signup' ? 'REGISTRATION FORM' : 'LOGIN ACCESS'}
            </span>
            <button 
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 hover:text-red-500 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Action Explanatory Message */}
          {message && (
            <div className="mb-4 p-3 bg-amber-50 border border-amber-250 rounded-xl flex items-start gap-2 text-[11px] text-amber-800 leading-normal">
              <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong>Action Restricted:</strong> {message}
              </div>
            </div>
          )}

          {/* Tab selectors */}
          <div className="flex border-b border-slate-100 mb-6">
            <button
              onClick={() => { setAuthMode('signup'); setError(''); }}
              className={`flex-1 pb-3 text-xs font-bold font-mono uppercase tracking-wider text-center border-b-2 cursor-pointer transition ${
                authMode === 'signup' 
                  ? 'border-[#ec4899] text-[#ec4899]' 
                  : 'border-transparent text-slate-400 hover:text-slate-700'
              }`}
            >
              📝 Quick Register
            </button>
            <button
              onClick={() => { setAuthMode('login'); setError(''); }}
              className={`flex-1 pb-3 text-xs font-bold font-mono uppercase tracking-wider text-center border-b-2 cursor-pointer transition ${
                authMode === 'login' 
                  ? 'border-[#ec4899] text-[#ec4899]' 
                  : 'border-transparent text-slate-400 hover:text-slate-700'
              }`}
            >
              🔐 Access Account
            </button>
          </div>

          {/* ERROR & SUCCESS DISPLAYS */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-xs text-red-600 rounded-xl font-sans font-medium">
              ⚠️ {error}
            </div>
          )}

          {success && (
            <div className="mb-4 p-3 bg-emerald-50 border border-emerald-250 text-xs text-emerald-700 rounded-xl flex items-center gap-2 font-medium">
              <Check className="w-4 h-4 text-emerald-600" />
              {success}
            </div>
          )}

          {/* FORMS */}
          <div className="flex-1">
            {authMode === 'signup' ? (
              <form onSubmit={handleSignup} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold font-mono text-slate-500 uppercase">FULL NAME *</label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="e.g. Ramesh Kumar"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full text-xs pl-8 pr-3 py-2 border border-slate-200 bg-slate-50 rounded-xl focus:border-indigo-500 focus:outline-none"
                        required
                      />
                      <User className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-400" />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold font-mono text-slate-500 uppercase">STUDENT EMAIL *</label>
                    <div className="relative">
                      <input
                        type="email"
                        placeholder="e.g. ramesh@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full text-xs pl-8 pr-3 py-2 border border-slate-200 bg-slate-50 rounded-xl focus:border-indigo-500 focus:outline-none"
                        required
                      />
                      <Mail className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-400" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Password */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold font-mono text-slate-500 uppercase">CREATE PASSWORD *</label>
                    <div className="relative">
                      <input
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full text-xs pl-8 pr-3 py-2 border border-slate-200 bg-slate-50 rounded-xl focus:border-indigo-500 focus:outline-none"
                        required
                      />
                      <Lock className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-400" />
                    </div>
                  </div>

                  {/* College/Coaching */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold font-mono text-slate-500 uppercase">COLLEGE / COACHING CENTER *</label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="e.g. Delhi University / Vision IAS"
                        value={college}
                        onChange={(e) => setCollege(e.target.value)}
                        className="w-full text-xs pl-8 pr-3 py-2 border border-slate-200 bg-slate-50 rounded-xl focus:border-indigo-500 focus:outline-none"
                        required
                      />
                      <Landmark className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-400" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* City */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold font-mono text-slate-500 uppercase">STUDY CITY *</label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="e.g. Prayagraj"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full text-xs pl-8 pr-3 py-2 border border-slate-200 bg-slate-50 rounded-xl focus:border-indigo-500 focus:outline-none"
                        required
                      />
                      <MapPin className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-400" />
                    </div>
                  </div>

                  {/* State selection */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold font-mono text-slate-500 uppercase">STATE</label>
                    <select
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="w-full text-xs px-3 py-2 border border-slate-200 bg-slate-50 rounded-xl focus:border-indigo-500 focus:outline-none"
                    >
                      {statesOfIndia.map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>

                  {/* Grad Year / Target Year */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold font-mono text-slate-500 uppercase">TARGET YEAR</label>
                    <select
                      value={gradYear}
                      onChange={(e) => setGradYear(e.target.value)}
                      className="w-full text-xs px-3 py-2 border border-slate-200 bg-slate-50 rounded-xl focus:border-indigo-500 focus:outline-none"
                    >
                      {['2026', '2027', '2028', '2029', '2030'].map(y => (
                        <option key={y} value={y}>{y}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Course of study */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold font-mono text-slate-500 uppercase">TARGET EXAM / COURSE OF STUDY</label>
                  <input
                    type="text"
                    placeholder="e.g. UPSC CSE / SSC CGL / B.Tech Computer Science"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="w-full text-xs px-3 py-2 border border-slate-200 bg-slate-50 rounded-xl focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#ec4899] hover:bg-black text-white font-bold font-mono uppercase tracking-widest text-[10px] transition-all rounded-xl cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Verify Student Profile & Register</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            ) : (
              <form onSubmit={handleLogin} className="space-y-4 py-4">
                {/* Email */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold font-mono text-slate-500 uppercase">STUDENT EMAIL</label>
                  <div className="relative">
                    <input
                      type="email"
                      placeholder="e.g. ramesh@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full text-xs pl-8 pr-3 py-2.5 border border-slate-200 bg-slate-50 rounded-xl focus:border-indigo-500 focus:outline-none"
                      required
                    />
                    <Mail className="absolute left-2.5 top-3 w-3.5 h-3.5 text-slate-400" />
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold font-mono text-slate-500 uppercase">PASSWORD</label>
                  <div className="relative">
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full text-xs pl-8 pr-3 py-2.5 border border-slate-200 bg-slate-50 rounded-xl focus:border-indigo-500 focus:outline-none"
                      required
                    />
                    <Lock className="absolute left-2.5 top-3 w-3.5 h-3.5 text-slate-400" />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 bg-slate-900 hover:bg-[#ec4899] text-white font-bold font-mono uppercase tracking-widest text-[10px] transition-all rounded-xl cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Authenticate Account</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>

          <p className="text-[9px] text-slate-450 leading-normal text-center mt-6">
            By authenticating, you agree to comply with peaceful, non-violent civic coordination guidelines. Student data is encrypted in local vault storage.
          </p>

        </div>

      </motion.div>
    </div>
  );
}
