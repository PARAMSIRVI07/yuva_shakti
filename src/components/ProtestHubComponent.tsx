import React, { useState, useEffect, useRef } from 'react';
import { 
  Flame, Landmark, Heart, Volume2, Mic, Square, Play, Pause, AlertCircle, 
  Send, User, MapPin, Sparkles, Phone, Shield, Clock, HelpCircle, Check 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ProtestSite } from '../types';
import { getProtestSites, saveProtestSites, registerSolidarityClick, getSolidarityClicks } from '../lib/state';
import MemeProtestMaker from './MemeProtestMaker';

interface SolidarityMsg {
  id: string;
  name: string;
  city: string;
  text: string;
  timestamp: number;
}

export default function ProtestHubComponent() {
  const [sites, setSites] = useState<ProtestSite[]>([]);
  const [solidarityMsgs, setSolidarityMsgs] = useState<SolidarityMsg[]>([]);
  const [clickedSolidarities, setClickedSolidarities] = useState<string[]>([]);

  // Submissions for solidarity messages
  const [msgName, setMsgName] = useState('');
  const [msgCity, setMsgCity] = useState('');
  const [msgText, setMsgText] = useState('');

  // Voice Recording Playlist states
  const [voicePlaylist, setVoicePlaylist] = useState<Array<{ id: string; author: string; city: string; audioUrl: string; duration: number; timestamp: number }>>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [recordDuration, setRecordDuration] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordIntervalRef = useRef<number | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  // Track playing audio playlist item
  const [playingItemId, setPlayingItemId] = useState<string | null>(null);
  const [playingAudio, setPlayingAudio] = useState<HTMLAudioElement | null>(null);

  // Synchronized action countdown state
  const [timeLeft, setTimeLeft] = useState<string>('00:00:00');
  const [isMomentActive, setIsMomentActive] = useState(false);

  useEffect(() => {
    setSites(getProtestSites());
    setClickedSolidarities(getSolidarityClicks());
    
    // Load local messages
    const localMsgs = localStorage.getItem('yuvaswar_solidarity_wall_messages');
    if (localMsgs) {
      setSolidarityMsgs(JSON.parse(localMsgs));
    } else {
      const initialMsgs = [
        { id: 'sm-1', name: 'Rajesh Sen', city: 'Sikar', text: 'Standing in absolute support from Rajasthan. Your courage at Jantar Mantar gives all of us hope!', timestamp: Date.now() - 2 * 3600 * 1000 },
        { id: 'sm-2', name: 'Nandita Nair', city: 'Trivandrum', text: 'All universities in Kerala are organizing local poster campaigns in solidarity with hunger strikers.', timestamp: Date.now() - 6 * 3600 * 1000 }
      ];
      setSolidarityMsgs(initialMsgs);
      localStorage.setItem('yuvaswar_solidarity_wall_messages', JSON.stringify(initialMsgs));
    }

    // Load local voice playlist
    const localVoice = localStorage.getItem('yuvaswar_solidarity_playlist_voices');
    if (localVoice) {
      setVoicePlaylist(JSON.parse(localVoice));
    } else {
      const initialVoice = [
        { id: 'vpl-1', author: 'Aman Deep', city: 'Patiala', audioUrl: '', duration: 12, timestamp: Date.now() - 4 * 3600 * 1000 }
      ];
      setVoicePlaylist(initialVoice);
    }

    // Synchronized countdown timer to 6 PM (Every day we simulate a 6 PM unified moment!)
    const timer = setInterval(() => {
      const now = new Date();
      const target = new Date();
      target.setHours(18, 0, 0, 0); // 6:00 PM today

      if (now.getTime() > target.getTime()) {
        // If past 6 PM, target tomorrow 6 PM
        target.setDate(target.getDate() + 1);
      }

      const diffMs = target.getTime() - now.getTime();
      const hours = Math.floor(diffMs / (3600 * 1000));
      const mins = Math.floor((diffMs % (3600 * 1000)) / (60 * 1000));
      const secs = Math.floor((diffMs % (60 * 1000)) / 1000);

      // Format
      const hStr = hours.toString().padStart(2, '0');
      const mStr = mins.toString().padStart(2, '0');
      const sStr = secs.toString().padStart(2, '0');

      setTimeLeft(`${hStr}:${mStr}:${sStr}`);

      // Active state: if within 15 minutes of 6 PM (or simple simulation if close)
      if (hours === 0 && mins < 15) {
        setIsMomentActive(true);
      } else {
        setIsMomentActive(false);
      }
    }, 1000);

    return () => {
      clearInterval(timer);
      if (playingAudio) {
        playingAudio.pause();
      }
    };
  }, []);

  const handleDigitalSolidarity = (siteId: string) => {
    if (clickedSolidarities.includes(siteId)) return;

    const registered = registerSolidarityClick(siteId);
    if (registered) {
      const updated = sites.map(s => {
        if (s.id === siteId) {
          return {
            ...s,
            digitalSolidarityCount: s.digitalSolidarityCount + 1
          };
        }
        return s;
      });
      setSites(updated);
      saveProtestSites(updated);
      setClickedSolidarities([...clickedSolidarities, siteId]);
    }
  };

  const handlePostSolidarityMsg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgText.trim()) return;

    const newMsg: SolidarityMsg = {
      id: `sm-${Date.now()}`,
      name: msgName.trim() || 'Supporter',
      city: msgCity.trim() || 'Unknown City',
      text: msgText.trim(),
      timestamp: Date.now()
    };

    const updated = [newMsg, ...solidarityMsgs];
    setSolidarityMsgs(updated);
    localStorage.setItem('yuvaswar_solidarity_wall_messages', JSON.stringify(updated));

    // Reset Form
    setMsgName('');
    setMsgCity('');
    setMsgText('');
  };

  // Start Mic Recording for 15s solidarity voice clip
  const startRecordingVoice = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      chunksRef.current = [];
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/mp3' });
        const url = URL.createObjectURL(blob);
        setAudioUrl(url);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordDuration(0);

      recordIntervalRef.current = window.setInterval(() => {
        setRecordDuration(prev => {
          if (prev >= 15) {
            stopRecordingVoice();
            return 15;
          }
          return prev + 1;
        });
      }, 1000);
    } catch (err) {
      alert('Microphone access denied. Please grant permissions to record a message.');
    }
  };

  const stopRecordingVoice = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (recordIntervalRef.current) clearInterval(recordIntervalRef.current);
    }
  };

  const handlePublishVoice = () => {
    if (!audioUrl) return;

    const authorName = msgName.trim() || 'Youth Supporter';
    const authorCity = msgCity.trim() || 'Sikar';

    const newItem = {
      id: `vpl-${Date.now()}`,
      author: authorName,
      city: authorCity,
      audioUrl: audioUrl,
      duration: recordDuration,
      timestamp: Date.now()
    };

    const updated = [newItem, ...voicePlaylist];
    setVoicePlaylist(updated);
    localStorage.setItem('yuvaswar_solidarity_playlist_voices', JSON.stringify(updated));

    setAudioUrl(null);
    setRecordDuration(0);
    setMsgName('');
    setMsgCity('');
  };

  const handlePlayPlaylistItem = (item: any) => {
    if (!item.audioUrl) {
      alert('Note: This initial seed voice note has no recorded local buffer. Record your own voice note below to test live playback!');
      return;
    }

    if (playingItemId === item.id) {
      if (playingAudio) {
        if (playingAudio.paused) {
          playingAudio.play();
        } else {
          playingAudio.pause();
          setPlayingItemId(null);
        }
      }
    } else {
      if (playingAudio) playingAudio.pause();
      const audio = new Audio(item.audioUrl);
      setPlayingAudio(audio);
      setPlayingItemId(item.id);
      audio.play();
      audio.onended = () => {
        setPlayingItemId(null);
        setPlayingAudio(null);
      };
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 text-slate-800 min-h-screen">
      
      {/* Header */}
      <div className="text-center mb-8">
        <span className="text-[10px] bg-indigo-50/80 text-indigo-700 border border-indigo-200 px-4 py-1.5 rounded-xl font-mono font-bold tracking-widest uppercase">
          ⚡ Ground-Zero Solidarity
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight uppercase italic mt-4 text-slate-900">
          PROTEST & SOLIDARITY
        </h1>
        <p className="text-xs text-slate-500 mt-2 max-w-md mx-auto leading-relaxed">
          Coordinate with physical student camps and back the movement digitally. Express remote solidarity, review ground alerts, and record voice clips.
        </p>
      </div>

      {/* Prominent Always-Visible Mental Health Banner */}
      <div className="bg-red-50/50 border border-red-200/60 p-4 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl">
        <div className="flex items-center space-x-3 text-left">
          <div className="p-2.5 bg-red-100/50 rounded-xl border border-red-200">
            <Phone className="w-5 h-5 text-red-600 animate-pulse" />
          </div>
          <div>
            <h3 className="font-bold text-xs tracking-widest uppercase text-red-700">🚨 Stress Helpline</h3>
            <p className="text-[11px] text-slate-600 mt-0.5 leading-snug font-sans">
              Academic stress and exam uncertainties are deeply distressing. You are not alone. Reach out for 100% confidential support.
            </p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto shrink-0 font-mono text-[10px] font-bold">
          <div className="bg-white border border-slate-200 px-3.5 py-1.5 rounded-xl text-slate-700">
            ICALL MUMBAI: <span className="text-red-600">+91 9152987821</span>
          </div>
          <div className="bg-white border border-slate-200 px-3.5 py-1.5 rounded-xl text-slate-700">
            TELE-MANAS: <span className="text-red-600">14416 (24/7)</span>
          </div>
        </div>
      </div>

      {/* July 20 Jantar Mantar Mobilization Alert Card */}
      <div className="bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-indigo-500/10 border border-pink-500/25 p-6 mb-8 rounded-3xl relative overflow-hidden shadow-sm">
        <div className="absolute top-0 right-0 p-3 bg-pink-500 text-white font-mono text-[9px] font-bold tracking-widest uppercase rounded-bl-2xl">
          ⚠️ critical mobilization notice
        </div>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 text-left">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[9px] font-extrabold font-mono tracking-wider text-pink-700 bg-pink-100 border border-pink-200 uppercase">
              🗓️ Jantar Mantar July 20th Mobilization
            </span>
            <h2 className="text-xl font-black text-slate-900 uppercase italic tracking-tight leading-tight">
              If the demands are completed before 20 July, protests at Jantar Mantar will grow to a huge celebratory assembly!
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed font-sans max-w-2xl">
              Our regional student coalitions, the Cockroach Janta Party (CJP) led by Abhijeet Dipke, and esteemed satyagrahi Sonam Wangchuk have issued a unified national declaration. If our core educational reform and systemic safety demands are successfully met before July 20, a peaceful celebratory assembly of historic proportions will gather at Jantar Mantar; otherwise, a massive satyagraha protest will mobilize in unprecedented student numbers to secure our rights.
            </p>
          </div>
          <div className="shrink-0 bg-white border border-slate-250 p-4 rounded-2xl shadow-sm text-center font-mono w-full md:w-auto">
            <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">DAYS REMAINING</div>
            <div className="text-3xl font-black text-pink-600 tracking-tight">4 DAYS</div>
            <div className="text-[8px] text-slate-400 mt-1 uppercase">Target: 20 July 2026</div>
          </div>
        </div>
      </div>

      {/* Protest Solidarity Figures */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-8 items-stretch">
        {/* Real photo representation of student power */}
        <div className="md:col-span-8 rounded-3xl overflow-hidden border border-slate-200 relative min-h-[200px] flex flex-col justify-end p-6 shadow-sm">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800" 
              alt="Indian Student Protest Assembly" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover filter saturate-110 contrast-100 brightness-[0.45]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent" />
          </div>
          <div className="relative z-10 space-y-1">
            <span className="text-[8px] bg-red-600 text-white px-2.5 py-0.5 rounded font-mono uppercase tracking-widest font-black inline-block">
              ✊ PEACEFUL SOLIDARITY
            </span>
            <h3 className="text-lg font-black text-white uppercase italic leading-tight">
              "We demand justice, we demand systemic integrity."
            </h3>
            <p className="text-[10px] text-slate-300">
              Students from over 150 college chapters standing peacefully to express direct concern, holding mock paper-leak keys and demanding direct central accountability.
            </p>
          </div>
        </div>

        {/* Cartoon Character: Samar the Drummer */}
        <div className="md:col-span-4 bg-slate-50 border border-slate-200 rounded-3xl p-5 flex items-center gap-4 relative overflow-hidden">
          <div className="shrink-0 w-16 h-16 bg-red-500/10 border border-red-250 rounded-2xl flex items-center justify-center p-1 relative">
            <svg className="w-14 h-14" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Head */}
              <circle cx="50" cy="40" r="21" fill="#fedcba" />
              {/* Cool cap / Bandana */}
              <path d="M29 35C29 35 35 20 50 20C65 20 71 35 71 35V30H29V35Z" fill="#ef4444" />
              <rect x="25" y="30" width="50" height="4" fill="#ef4444" rx="2" />
              {/* Face Details */}
              <circle cx="43" cy="41" r="2.5" fill="#1e293b" />
              <circle cx="57" cy="41" r="2.5" fill="#1e293b" />
              <path d="M46 49C46 49 48 53 50 53C52 53 54 49 54 49" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
              {/* Clothes */}
              <path d="M29 78C29 65 37 58 50 58C63 58 71 65 71 78V90H29V78Z" fill="#1d4ed8" />
              {/* Drum/Instrument represent */}
              <ellipse cx="50" cy="74" rx="14" ry="6" fill="#f59e0b" stroke="#1e293b" strokeWidth="2" />
              <path d="M36 74V84C36 84 39 90 50 90C61 90 64 84 64 84V74" fill="#d97706" stroke="#1e293b" strokeWidth="2" />
            </svg>
          </div>

          <div className="space-y-1.5">
            <span className="text-[8px] font-mono font-bold text-red-650 uppercase tracking-widest block">🥁 SAMAR • PROTEST COORDINATOR</span>
            <p className="text-[10px] text-slate-600 leading-relaxed font-medium">
              "We represent the heartbeat of youth. Support us by clicking the ground solidarity buttons or reporting the real status!"
            </p>
          </div>
        </div>
      </div>

      {/* Synchronized Action Moment Countdown */}
      <div className={`border rounded-2xl p-5 mb-8 text-center transition-all ${
        isMomentActive 
          ? 'bg-indigo-50 border-indigo-500 animate-pulse shadow-sm' 
          : 'bg-indigo-50/30 border-indigo-200/85 shadow-sm'
      }`}>
        <div className="max-w-md mx-auto space-y-2">
          <span className="text-[9px] bg-indigo-100 border border-indigo-200 px-2.5 py-1 rounded-xl text-indigo-700 font-mono font-bold tracking-widest uppercase">
            {isMomentActive ? "🚨 Unified Action Moment Active!" : "⚡ Unified Action Countdown"}
          </span>
          <h3 className="text-base md:text-lg font-bold uppercase text-slate-900 tracking-widest italic">
            {isMomentActive ? "LIGHT CANDLE & POST THE HASHTAG #YuvaShakti NOW!" : "Unified Daily Vigil Moment (6:00 PM)"}
          </h3>
          <p className="text-xs text-slate-600 leading-normal font-sans">
            At 6 PM, the entire platform switches colors. Supporter screens light up with shared chants. Join student communities nationwide.
          </p>
          <div className="font-mono text-2xl md:text-3xl font-bold text-indigo-600">
            {timeLeft}
          </div>
        </div>
      </div>

      {/* Funny Meme & Protest Slogan Maker Component */}
      <div className="mb-8">
        <MemeProtestMaker />
      </div>

      {/* Grid: Protest Camps on Left, Solidarity Wall & Voice Playlist on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Physical Protest Camps (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <h2 className="text-sm font-bold font-mono uppercase tracking-wider text-indigo-650 flex items-center">
            <Flame className="w-4 h-4 mr-1.5 text-red-500" /> Ground Zero Camps
          </h2>

          <div className="space-y-4">
            {sites.map(site => {
              const isClicked = clickedSolidarities.includes(site.id);
              return (
                <div key={site.id} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono text-slate-500 bg-slate-50 px-2 py-0.5 rounded-lg border border-slate-200 uppercase font-bold tracking-wider">
                      {site.state}
                    </span>
                    <span className="text-[9px] text-red-600 font-bold bg-red-50 border border-red-200 px-2.5 py-0.5 rounded-lg uppercase tracking-widest flex items-center">
                      <span className="relative flex h-1.5 w-1.5 mr-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500"></span>
                      </span>
                      {site.liveStatus}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-bold text-sm text-slate-900 flex items-center uppercase italic tracking-wide">
                      <MapPin className="w-4 h-4 mr-1.5 text-indigo-600" /> {site.city} Camp
                    </h3>
                    <p className="text-[10px] font-mono text-slate-500 mt-1 uppercase tracking-wider font-bold">
                      {site.location}
                    </p>
                    <p className="text-slate-700 text-xs leading-relaxed font-sans mt-2.5">
                      {site.description}
                    </p>
                  </div>

                  {/* Bullet Feed of Recent Live Alerts */}
                  <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3 space-y-2">
                    <span className="text-[9px] font-bold font-mono text-indigo-700 uppercase tracking-widest">Ground Updates:</span>
                    <div className="space-y-2 max-h-32 overflow-y-auto pr-1">
                      {site.updates.map(upd => (
                        <div key={upd.id} className="text-xs border-l border-slate-200 pl-2 font-sans">
                          <p className="text-[9px] font-mono text-slate-400 uppercase font-semibold">{upd.time}</p>
                          <p className="text-slate-700 font-medium leading-relaxed mt-0.5">{upd.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Remote Solidarity Support Button */}
                  <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                    <button
                      onClick={() => handleDigitalSolidarity(site.id)}
                      disabled={isClicked}
                      className={`flex items-center px-3.5 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition cursor-pointer shadow-sm ${
                        isClicked 
                          ? 'bg-slate-100 border border-slate-200 text-slate-400 cursor-not-allowed' 
                          : 'bg-indigo-600 text-white hover:bg-indigo-500'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 mr-1.5 ${isClicked ? 'fill-slate-400 text-slate-400' : 'fill-white text-white'}`} />
                      {isClicked ? 'SUPPORTED' : 'SUPPORT CAMP'}
                    </button>
                    <span className="text-[10px] font-mono font-bold text-slate-650 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-lg uppercase tracking-widest">
                      ✊ {site.digitalSolidarityCount.toLocaleString()} backing
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Solidarity wall and Vocal Playlist (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Send Your Voice Audio Recorder */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-sm">
            <h2 className="text-xs font-bold font-mono uppercase tracking-widest text-indigo-650 flex items-center">
              <Volume2 className="w-4 h-4 mr-1.5 text-indigo-600" /> Send Voice to physical camps
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed font-sans">
              Record a 15-second supportive voice message. This gets compiled into an offline MP3 playlist played by physical student coalition speakers at Jantar Mantar and Azad Maidan.
            </p>

            <div className="space-y-3 bg-slate-50 p-4 border border-slate-200 rounded-xl">
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Your Name (e.g. Shreya)"
                  value={msgName}
                  onChange={(e) => setMsgName(e.target.value)}
                  className="w-full text-xs bg-white border border-slate-200 rounded-xl p-2.5 focus:border-indigo-650 focus:outline-none text-slate-800"
                />
                <input
                  type="text"
                  placeholder="City (e.g. Pune)"
                  value={msgCity}
                  onChange={(e) => setMsgCity(e.target.value)}
                  className="w-full text-xs bg-white border border-slate-200 rounded-xl p-2.5 focus:border-indigo-650 focus:outline-none text-slate-800"
                />
              </div>

              <div className="flex items-center space-x-3 pt-2">
                {!isRecording && !audioUrl && (
                  <button
                    type="button"
                    onClick={startRecordingVoice}
                    className="flex items-center px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer shadow-sm"
                  >
                    <Mic className="w-4 h-4 mr-1.5 animate-pulse" /> Start Recording
                  </button>
                )}

                {isRecording && (
                  <button
                    type="button"
                    onClick={stopRecordingVoice}
                    className="flex items-center px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest animate-pulse cursor-pointer shadow-sm"
                  >
                    <Square className="w-3.5 h-3.5 mr-1.5 fill-white text-white" /> Stop ({recordDuration}s / 15s)
                  </button>
                )}

                {audioUrl && (
                  <div className="flex items-center space-x-2 bg-indigo-50/50 p-2 border border-indigo-100 rounded-xl w-full">
                    <span className="text-[10px] font-mono text-emerald-700 font-bold flex-1 flex items-center uppercase tracking-wider">
                      <Check className="w-3.5 h-3.5 mr-1 text-emerald-600" /> Vocal Captured ({recordDuration}s)
                    </span>
                    <button
                      type="button"
                      onClick={handlePublishVoice}
                      className="text-[9px] bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-3.5 py-1.5 rounded-lg uppercase tracking-widest cursor-pointer shadow-sm"
                    >
                      Publish
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Vocal Playlist */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold font-mono text-slate-500 uppercase tracking-widest block">Voice Stream Playlist:</span>
              <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                {voicePlaylist.map((item) => (
                  <div key={item.id} className="flex items-center justify-between bg-slate-50 p-2.5 border border-slate-200 rounded-xl">
                    <div className="flex items-center space-x-2.5">
                      <button
                        onClick={() => handlePlayPlaylistItem(item)}
                        className="p-2 bg-indigo-600 hover:scale-105 text-white rounded-full cursor-pointer shadow-sm"
                      >
                        {playingItemId === item.id ? (
                          <Pause className="w-3.5 h-3.5 fill-white text-white" />
                        ) : (
                          <Play className="w-3.5 h-3.5 fill-white text-white" />
                        )}
                      </button>
                      <div>
                        <span className="text-xs font-bold text-slate-800 block">{item.author} ({item.city})</span>
                        <span className="text-[9px] font-mono text-slate-500 uppercase font-semibold">Duration: {item.duration}s | Recorded via WebAPI</span>
                      </div>
                    </div>
                    <span className="text-[9px] font-mono text-slate-400 font-bold">
                      {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Digital Solidarity Wall */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-sm">
            <h2 className="text-xs font-bold font-mono uppercase tracking-widest text-slate-800 flex items-center">
              <Sparkles className="w-4 h-4 mr-1.5 text-indigo-600" /> Digital Solidarity Wall
            </h2>

            <form onSubmit={handlePostSolidarityMsg} className="space-y-2.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Your Name (e.g. Arjun)"
                  value={msgName}
                  onChange={(e) => setMsgName(e.target.value)}
                  className="w-full text-xs bg-white border border-slate-200 rounded-lg p-2 focus:border-indigo-650 focus:outline-none text-slate-800"
                />
                <input
                  type="text"
                  placeholder="City (e.g. Aligarh)"
                  value={msgCity}
                  onChange={(e) => setMsgCity(e.target.value)}
                  className="w-full text-xs bg-white border border-slate-200 rounded-lg p-2 focus:border-indigo-650 focus:outline-none text-slate-800"
                />
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type a supporting message or chant (e.g. #CancelTheSolvers)..."
                  value={msgText}
                  onChange={(e) => setMsgText(e.target.value)}
                  required
                  className="w-full text-xs bg-white border border-slate-200 rounded-lg p-2 focus:border-indigo-650 focus:outline-none text-slate-800"
                />
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 rounded-lg font-bold text-[10px] uppercase tracking-widest cursor-pointer shadow-sm"
                >
                  Post
                </button>
              </div>
            </form>

            {/* Messages feed */}
            <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
              {solidarityMsgs.map(msg => (
                <div key={msg.id} className="bg-slate-50/60 p-3 border border-slate-200/80 rounded-xl text-xs">
                  <div className="flex justify-between items-center text-[9px] text-slate-400 font-mono mb-1 uppercase font-bold tracking-wider">
                    <span className="font-bold text-slate-700">{msg.name} ({msg.city})</span>
                    <span>{new Date(msg.timestamp).toLocaleDateString()}</span>
                  </div>
                  <p className="text-slate-600 italic font-sans leading-relaxed">
                    "{msg.text}"
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
