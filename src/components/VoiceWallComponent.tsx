import React, { useState, useRef, useEffect } from 'react';
import { 
  Volume2, Mic, Square, Play, Pause, Share2, Heart, Shield, MessageCircle, 
  Send, User, MapPin, EyeOff, Sparkles, Filter, Download, Check, Image, Video, Trash2, Paperclip
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { VoicePost } from '../types';
import { getVoicePosts, saveVoicePosts } from '../lib/state';

interface VoiceWallProps {
  checkAuthAndRun?: (message: string, callback: () => void) => void;
}

export default function VoiceWallComponent({ checkAuthAndRun }: VoiceWallProps) {
  const [posts, setPosts] = useState<VoicePost[]>([]);
  const [filterTag, setFilterTag] = useState<string>('All');
  
  // Post Creator State
  const [author, setAuthor] = useState('');
  const [college, setCollege] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('Delhi');
  const [storyText, setStoryText] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [isAnonymous, setIsAnonymous] = useState(false);

  // File Upload State
  const [attachedImageUrl, setAttachedImageUrl] = useState<string | null>(null);
  const [attachedVideoUrl, setAttachedVideoUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  
  // Audio Recording State
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [recordDuration, setRecordDuration] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordIntervalRef = useRef<number | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  // Currently playing audio states
  const [playingPostId, setPlayingPostId] = useState<string | null>(null);
  const [playingAudio, setPlayingAudio] = useState<HTMLAudioElement | null>(null);

  // Quote Card Export State
  const [selectedQuotePost, setSelectedQuotePost] = useState<VoicePost | null>(null);
  const [copiedState, setCopiedState] = useState(false);

  // Web Speech API / Hands-free Speech-to-Text State
  const [isListeningSpeech, setIsListeningSpeech] = useState(false);
  const recognitionRef = useRef<any>(null);

  const startSpeechToText = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech Recognition is not supported in this browser. Please try Chrome, Edge, or Safari.');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-IN'; // Best support for Indian English & Hindi bilingual inputs

      recognition.onstart = () => {
        setIsListeningSpeech(true);
      };

      recognition.onresult = (event: any) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          }
        }
        if (finalTranscript) {
          setStoryText(prev => prev + (prev ? ' ' : '') + finalTranscript);
        }
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        if (event.error === 'not-allowed') {
          alert('Microphone permission is required for speech-to-text.');
        }
        setIsListeningSpeech(false);
      };

      recognition.onend = () => {
        setIsListeningSpeech(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (e) {
      console.error('Speech recognition error:', e);
    }
  };

  const stopSpeechToText = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListeningSpeech(false);
    }
  };

  const toggleSpeechToText = () => {
    if (isListeningSpeech) {
      stopSpeechToText();
    } else {
      startSpeechToText();
    }
  };

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const availableTags = ['Paper Leaks', 'Exam Reform', 'Mental Health', 'Unemployment', 'Hostel & PG Issues', 'Civic Safety', 'Cost of Coaching', 'Student Rights'];

  const statesOfIndia = [
    'Andhra Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Delhi', 'Gujarat', 'Haryana', 
    'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 
    'Odisha', 'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal'
  ];

  useEffect(() => {
    setPosts(getVoicePosts());

    // Auto-fill form if student is authenticated
    const loggedIn = localStorage.getItem('yuvaswar_is_logged_in') === 'true';
    if (loggedIn) {
      try {
        const userObj = JSON.parse(localStorage.getItem('yuvaswar_logged_in_user') || '{}');
        if (userObj.name) setAuthor(userObj.name);
        if (userObj.college) setCollege(userObj.college);
        if (userObj.city) setCity(userObj.city);
        if (userObj.state) setState(userObj.state);
      } catch (e) {
        // Safe fallback
      }
    }
  }, []);

  // Cleanup playing audio on unmount
  useEffect(() => {
    return () => {
      if (playingAudio) {
        playingAudio.pause();
      }
    };
  }, [playingAudio]);

  const handleToggleTag = (tag: string) => {
    if (tags.includes(tag)) {
      setTags(tags.filter(t => t !== tag));
    } else {
      if (tags.length < 3) {
        setTags([...tags, tag]);
      }
    }
  };

  // Start Audio Recording
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioChunksRef.current = [];
      
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/mp3' });
        setAudioBlob(blob);
        const url = URL.createObjectURL(blob);
        setAudioUrl(url);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordDuration(0);

      recordIntervalRef.current = window.setInterval(() => {
        setRecordDuration(prev => {
          if (prev >= 30) {
            stopRecording();
            return 30;
          }
          return prev + 1;
        });
      }, 1000);
    } catch (err) {
      console.error('Error opening microphone:', err);
      alert('Could not access microphone. Please ensure microphone permissions are granted.');
    }
  };

  // Stop Audio Recording
  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (recordIntervalRef.current) {
        clearInterval(recordIntervalRef.current);
      }
    }
  };

  // Play / Pause inline audio voice notes
  const handleTogglePlayAudio = (post: VoicePost) => {
    if (!post.audioUrl) return;

    if (playingPostId === post.id) {
      if (playingAudio) {
        if (playingAudio.paused) {
          playingAudio.play();
        } else {
          playingAudio.pause();
          setPlayingPostId(null);
        }
      }
    } else {
      if (playingAudio) {
        playingAudio.pause();
      }
      const audio = new Audio(post.audioUrl);
      setPlayingAudio(audio);
      setPlayingPostId(post.id);
      audio.play();
      audio.onended = () => {
        setPlayingPostId(null);
        setPlayingAudio(null);
      };
    }
  };

  // Reaction voting
  const handleReact = (postId: string, type: 'upvotes' | 'support' | 'angry') => {
    const updated = posts.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          reactions: {
            ...p.reactions,
            [type]: p.reactions[type] + 1
          }
        };
      }
      return p;
    });
    setPosts(updated);
    saveVoicePosts(updated);
  };

  // Helper for processing media files
  const processUploadedFile = (file: File) => {
    if (!file) return;
    const isImage = file.type.startsWith('image/');
    const isVideo = file.type.startsWith('video/');

    if (!isImage && !isVideo) {
      alert('Only images and video files are supported for evidence dispatches.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (isImage) {
        setAttachedImageUrl(result);
        setAttachedVideoUrl(null);
      } else if (isVideo) {
        setAttachedVideoUrl(result);
        setAttachedImageUrl(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processUploadedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processUploadedFile(e.target.files[0]);
    }
  };

  // Submit Voice Post
  const handleSubmitPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!storyText.trim() && !audioUrl && !attachedImageUrl && !attachedVideoUrl) {
      alert('Please write a testimony, record a voice note, or upload an image/video file.');
      return;
    }

    const performSubmission = () => {
      const newPost: VoicePost = {
        id: `post-${Date.now()}`,
        author: isAnonymous ? 'Anonymous Student' : (author.trim() || 'Aspirant'),
        college: isAnonymous ? undefined : (college.trim() || undefined),
        city: city.trim() || 'Unknown City',
        state: state,
        text: storyText.trim() || 'Uploaded media evidence file from ground-zero.',
        timestamp: Date.now(),
        reactions: { upvotes: 1, support: 0, angry: 0 },
        tags: tags.length > 0 ? tags : ['Student Rights'],
        audioUrl: audioUrl || undefined,
        audioDuration: audioUrl ? recordDuration : undefined,
        attachedImageUrl: attachedImageUrl || undefined,
        attachedVideoUrl: attachedVideoUrl || undefined,
        isAnonymous,
        status: 'approved' // Safe instant approval for MVP
      };

      const updated = [newPost, ...posts];
      setPosts(updated);
      saveVoicePosts(updated);

      // Reset Form
      setStoryText('');
      setTags([]);
      setAudioBlob(null);
      setAudioUrl(null);
      setRecordDuration(0);
      setAttachedImageUrl(null);
      setAttachedVideoUrl(null);
      setIsAnonymous(false);
      
      // Keep author details populated if authenticated, otherwise clear
      const loggedIn = localStorage.getItem('yuvaswar_is_logged_in') === 'true';
      if (!loggedIn) {
        setAuthor('');
        setCollege('');
        setCity('');
      }
    };

    if (checkAuthAndRun) {
      checkAuthAndRun('Submit a testimony or voice recording on the voice wall.', performSubmission);
    } else {
      performSubmission();
    }
  };

  const filteredPosts = posts.filter(p => {
    if (filterTag === 'All') return true;
    return p.tags.includes(filterTag);
  });

  const handleShareQuoteCard = (post: VoicePost) => {
    setSelectedQuotePost(post);
    setCopiedState(false);
  };

  const copyShareText = () => {
    if (!selectedQuotePost) return;
    const shareText = `"${selectedQuotePost.text}"\n\n— By ${selectedQuotePost.author} (${selectedQuotePost.city}, ${selectedQuotePost.state})\nRead and sign student demands at Yuva Shakti: Civic Voice Platform!`;
    navigator.clipboard.writeText(shareText);
    setCopiedState(true);
    setTimeout(() => setCopiedState(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 text-slate-800 min-h-screen">
      {/* Header */}
      <div className="text-center mb-12">
        <span className="text-[10px] bg-indigo-50/80 text-indigo-700 border border-indigo-200 px-4 py-1.5 rounded-xl font-mono font-bold tracking-widest uppercase">
          ⚡ Youth Testimonials
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight uppercase italic mt-4 text-slate-900">
          THE VOICE WALL
        </h1>
        <p className="text-xs text-slate-500 mt-2 max-w-lg mx-auto leading-relaxed">
          Unfiltered, verified reports and perspectives on paper leaks, recruitment delays, rent exploitation, and academic stress from youth on the ground.
        </p>
      </div>

      {/* Voice Wall Visual Figures */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-10 items-stretch">
        <div className="md:col-span-8 rounded-3xl overflow-hidden border border-slate-200 relative min-h-[180px] flex flex-col justify-end p-6 shadow-sm">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800" 
              alt="Indian Student Voice Wall Solidarity" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover filter saturate-100 contrast-105 brightness-[0.45]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent" />
          </div>
          <div className="relative z-10 space-y-1">
            <span className="text-[8px] bg-red-600 text-white px-2 py-0.5 rounded font-mono uppercase tracking-widest font-black inline-block">
              ✊ SHARING TRUTH, UNMASKING FRAUD
            </span>
            <h3 className="text-lg font-black text-white uppercase italic">
              "We write our own stories, we record our own truth."
            </h3>
            <p className="text-[10px] text-slate-300">
              A crowd-sourced ground-zero wall to safely publish testimonies, local media evidence files, and high-impact audio dispatches, ensuring absolute truth is accessible.
            </p>
          </div>
        </div>

        <div className="md:col-span-4 bg-slate-50 border border-slate-200 rounded-3xl p-5 flex items-center gap-4 relative overflow-hidden">
          {/* Cartoon Character: Kabir the Voice */}
          <div className="shrink-0 w-16 h-16 bg-red-500/10 border border-red-200 rounded-2xl flex items-center justify-center p-1 relative">
            <svg className="w-14 h-14" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Head */}
              <circle cx="50" cy="40" r="21" fill="#fedcba" />
              {/* Spiky hair */}
              <path d="M29 35C29 25 35 15 50 15C65 15 71 25 71 35C71 35 68 28 50 28C32 28 29 35 29 35Z" fill="#2d3748" />
              {/* Face Details */}
              <circle cx="43" cy="38" r="2.5" fill="#1e293b" />
              <circle cx="57" cy="38" r="2.5" fill="#1e293b" />
              <path d="M45 47C45 47 47 51 50 51C53 51 55 47 55 47" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
              {/* Clothes */}
              <path d="M29 78C29 65 37 58 50 58C63 58 71 65 71 78V90H29V78Z" fill="#ea580c" />
              {/* Loudspeaker megaphone representation */}
              <path d="M64 45L78 35V65L64 55V45Z" fill="#ef4444" stroke="#1e293b" strokeWidth="1.5" />
              <rect x="58" y="45" width="6" height="6" rx="1.5" fill="#4a5568" />
            </svg>
          </div>

          <div className="space-y-1.5">
            <span className="text-[8px] font-mono font-bold text-orange-650 uppercase tracking-widest block">🗣️ KABIR • GROUND JOURNALIST</span>
            <p className="text-[10px] text-slate-600 leading-relaxed font-medium">
              "Aadab, my friend! Share your experience or upload a video evidence report. Together, we'll build an undeniable archive!"
            </p>
          </div>
        </div>
      </div>

      {/* Grid: Create story on left (or top), stories on right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Post Creation (Lg: 5 columns) */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm h-fit sticky top-24">
          <div className="flex items-center mb-4 text-indigo-600">
            <Sparkles className="w-4 h-4 mr-2" />
            <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-650">Share Your Story</h2>
          </div>

          <form onSubmit={handleSubmitPost} className="space-y-4">
            <div className="flex items-center space-x-2 bg-slate-100 border border-slate-200 rounded-xl p-1">
              <button
                type="button"
                onClick={() => setIsAnonymous(false)}
                className={`flex-1 flex items-center justify-center py-1.5 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all cursor-pointer ${
                  !isAnonymous ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <User className="w-3.5 h-3.5 mr-1" /> Publicly
              </button>
              <button
                type="button"
                onClick={() => setIsAnonymous(true)}
                className={`flex-1 flex items-center justify-center py-1.5 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all cursor-pointer ${
                  isAnonymous ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <EyeOff className="w-3.5 h-3.5 mr-1" /> Anonymously
              </button>
            </div>

            {!isAnonymous && (
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Full Name (e.g. Priyesh Patel)"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 focus:border-indigo-500 focus:outline-none text-slate-850"
                />
                <input
                  type="text"
                  placeholder="College Name (e.g. IIT Delhi)"
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 focus:border-indigo-500 focus:outline-none text-slate-850"
                />
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="City (e.g. Sikar)"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 focus:border-indigo-500 focus:outline-none text-slate-850"
              />
              <select
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 focus:border-indigo-500 focus:outline-none text-slate-750"
              >
                {statesOfIndia.map(s => <option key={s} className="bg-white text-slate-800" value={s}>{s}</option>)}
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-[9px] font-bold uppercase tracking-wider text-slate-500">Select Issues (Max 3)</label>
              <div className="flex flex-wrap gap-1.5">
                {availableTags.map(tag => {
                  const selected = tags.includes(tag);
                  return (
                    <button
                      type="button"
                      key={tag}
                      onClick={() => handleToggleTag(tag)}
                      className={`px-2.5 py-1 rounded-lg text-[9px] font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                        selected 
                          ? 'bg-indigo-50 border-indigo-500 text-indigo-700' 
                          : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center mb-1">
                <label className="block text-[9px] font-bold uppercase tracking-wider text-slate-500">
                  Testimony Content
                </label>
                <button
                  type="button"
                  onClick={toggleSpeechToText}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[9px] font-bold uppercase tracking-wider border transition-all duration-200 cursor-pointer ${
                    isListeningSpeech
                      ? 'bg-red-500 border-red-500 text-white animate-pulse font-bold'
                      : 'bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-100 font-semibold'
                  }`}
                  title="Speech to Text (Hands-free)"
                >
                  <Mic className="w-3 h-3" />
                  {isListeningSpeech ? 'Listening (Speak now)...' : 'Hands-free Voice Input'}
                </button>
              </div>
              <textarea
                placeholder="Describe your struggle with exams, PG landlords, delayed recruitments, daily travel, or academic stress..."
                rows={4}
                value={storyText}
                onChange={(e) => setStoryText(e.target.value)}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 focus:border-indigo-500 focus:outline-none resize-none text-slate-850"
              />
              {isListeningSpeech && (
                <p className="text-[9px] font-mono text-indigo-650 animate-pulse font-bold">
                  ● Real-time hands-free transcribing active. Speak clearly into your mic to write...
                </p>
              )}
            </div>

            {/* Drag & Drop File Upload Component */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center">
                <Paperclip className="w-3.5 h-3.5 mr-1 text-indigo-650 animate-bounce" />
                Upload Evidence Media (Optional)
              </span>

              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-5 text-center transition-all duration-200 cursor-pointer flex flex-col items-center justify-center space-y-2 select-none ${
                  isDragging 
                    ? 'border-indigo-600 bg-indigo-50/50 scale-[0.99]' 
                    : (attachedImageUrl || attachedVideoUrl)
                      ? 'border-emerald-500 bg-emerald-50/10'
                      : 'border-slate-200 bg-slate-50 hover:bg-slate-100/50 hover:border-slate-350'
                }`}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/*,video/*"
                  className="hidden"
                />

                {attachedImageUrl ? (
                  <div className="relative group w-full flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
                    <img
                      src={attachedImageUrl}
                      alt="Attachment Preview"
                      referrerPolicy="no-referrer"
                      className="max-h-36 rounded-lg object-contain border border-slate-200 shadow-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setAttachedImageUrl(null)}
                      className="mt-2 text-[9px] uppercase font-bold text-red-600 bg-red-55/90 border border-red-200 px-3 py-1 rounded-lg hover:bg-red-100 transition flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Remove Image
                    </button>
                  </div>
                ) : attachedVideoUrl ? (
                  <div className="relative group w-full flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
                    <video
                      src={attachedVideoUrl}
                      controls
                      className="max-h-36 rounded-lg border border-slate-200 shadow-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setAttachedVideoUrl(null)}
                      className="mt-2 text-[9px] uppercase font-bold text-red-600 bg-red-55/90 border border-red-200 px-3 py-1 rounded-lg hover:bg-red-100 transition flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Remove Video
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="p-2.5 bg-white rounded-full border border-slate-200 shadow-sm text-slate-550">
                      <Image className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">
                        Drag & drop file here or <span className="text-indigo-650 underline">browse</span>
                      </p>
                      <p className="text-[9px] text-slate-400 uppercase tracking-wider font-semibold mt-0.5">
                        Supports images or videos (JPEG, PNG, MP4, WebM)
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Micro-Recorder Voice Note Widget */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center">
                  <Volume2 className="w-3.5 h-3.5 mr-1 text-indigo-600" />
                  Attach Voice Note (Optional)
                </span>
                {audioUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      setAudioUrl(null);
                      setAudioBlob(null);
                      setRecordDuration(0);
                    }}
                    className="text-[9px] text-red-600 underline font-mono cursor-pointer"
                  >
                    Delete Note
                  </button>
                )}
              </div>

              <div className="flex items-center space-x-3">
                {!isRecording && !audioUrl && (
                  <button
                    type="button"
                    onClick={startRecording}
                    className="flex items-center px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest transition cursor-pointer shadow-sm"
                  >
                    <Mic className="w-3 h-3 mr-1" /> Record Mic
                  </button>
                )}

                {isRecording && (
                  <button
                    type="button"
                    onClick={stopRecording}
                    className="flex items-center px-3 py-1.5 bg-red-600 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest animate-pulse transition cursor-pointer"
                  >
                    <Square className="w-3 h-3 mr-1 fill-white" /> Stop ({recordDuration}s / 30s)
                  </button>
                )}

                {audioUrl && (
                  <div className="flex items-center space-x-2 bg-slate-100 py-1 px-2.5 border border-slate-200 rounded-lg w-full">
                    <span className="text-[10px] font-mono text-emerald-700 font-bold flex-1 flex items-center">
                      <Check className="w-3 h-3 mr-1" /> Voice Note Captured ({recordDuration}s)
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const playAud = new Audio(audioUrl);
                        playAud.play();
                      }}
                      className="text-xs bg-indigo-600 hover:bg-indigo-500 text-white font-bold p-1 rounded-lg cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-white" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-3 rounded-xl flex items-center justify-center uppercase tracking-widest transition-all cursor-pointer shadow-sm"
            >
              <Send className="w-3.5 h-3.5 mr-2" /> Publish Story
            </button>
          </form>
        </div>

        {/* Stories list (Lg: 7 columns) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Filtering */}
          <div className="flex items-center justify-between bg-white border border-slate-200 rounded-2xl p-3 shadow-sm">
            <span className="text-[10px] font-bold font-mono text-slate-500 flex items-center uppercase tracking-wider">
              <Filter className="w-3.5 h-3.5 mr-1.5 text-indigo-600" />
              Issue Focus:
            </span>
            <div className="flex flex-wrap gap-1 justify-end max-w-sm">
              {['All', ...availableTags].map(tag => (
                <button
                  key={tag}
                  onClick={() => setFilterTag(tag)}
                  className={`px-2.5 py-1 rounded-xl text-[10px] font-bold uppercase tracking-widest transition cursor-pointer ${
                    filterTag === tag 
                      ? 'bg-indigo-600 text-white' 
                      : 'bg-slate-50 text-slate-600 hover:text-slate-850 border border-slate-200'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Stories List */}
          <AnimatePresence mode="popLayout">
            {filteredPosts.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-slate-400 font-mono text-xs shadow-sm"
              >
                No stories published under this category yet. Be the first to add your voice!
              </motion.div>
            ) : (
              filteredPosts.map((post) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  key={post.id}
                  className="bg-white border border-slate-200 hover:border-indigo-500/30 rounded-2xl p-5 shadow-sm transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-sm tracking-wide text-slate-900">
                          {post.author}
                        </span>
                        {post.isAnonymous && (
                          <span className="text-[9px] bg-slate-100 border border-slate-200 text-slate-500 px-2 py-0.5 rounded-lg font-mono uppercase tracking-widest font-bold">
                            Anonymous
                          </span>
                        )}
                      </div>
                      <div className="flex items-center text-[11px] text-slate-500 space-x-1 mt-0.5 font-sans">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>
                          {post.college ? `${post.college}, ` : ''}{post.city} ({post.state})
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">
                      {new Date(post.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  <p className="text-slate-750 text-xs leading-relaxed font-sans mb-4 whitespace-pre-line italic">
                    "{post.text}"
                  </p>

                  {/* Inline Playback for recorded audio notes */}
                  {post.audioUrl && (
                    <div className="flex items-center bg-indigo-50/40 border border-indigo-100 p-3 rounded-xl mb-4 space-x-3">
                      <button
                        onClick={() => handleTogglePlayAudio(post)}
                        className="p-2.5 bg-indigo-600 text-white rounded-full hover:scale-105 transition cursor-pointer"
                      >
                        {playingPostId === post.id ? (
                          <Pause className="w-4 h-4 fill-white text-white" />
                        ) : (
                          <Play className="w-4 h-4 fill-white text-white" />
                        )}
                      </button>
                      <div>
                        <div className="text-[10px] font-bold uppercase text-indigo-700 flex items-center tracking-widest">
                          <Volume2 className="w-3 h-3 mr-1 animate-pulse" />
                          Listen to Voice Note
                        </div>
                        <div className="text-[9px] font-mono text-slate-500 uppercase font-semibold">
                          Duration: {post.audioDuration || 15}s | Recorded on ground-zero
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Render attached image */}
                  {post.attachedImageUrl && (
                    <div className="relative rounded-xl overflow-hidden border border-slate-100 mb-4 bg-slate-50 max-h-80 flex justify-center shadow-inner">
                      <img 
                        src={post.attachedImageUrl} 
                        alt="Evidence dispatch" 
                        referrerPolicy="no-referrer"
                        className="w-full object-contain max-h-80" 
                      />
                    </div>
                  )}

                  {/* Render attached video */}
                  {post.attachedVideoUrl && (
                    <div className="relative rounded-xl overflow-hidden border border-slate-100 mb-4 bg-slate-900 shadow-inner">
                      <video 
                        src={post.attachedVideoUrl} 
                        controls 
                        className="w-full max-h-80 focus:outline-none"
                      />
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1 mb-4">
                    {post.tags.map(t => (
                      <span key={t} className="text-[9px] bg-slate-100 border border-slate-200 text-slate-600 px-2.5 py-0.5 rounded-lg uppercase tracking-wider font-semibold">
                        #{t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleReact(post.id, 'upvotes')}
                        className="flex items-center space-x-1 px-2.5 py-1 border border-slate-200 bg-slate-50 text-slate-600 hover:text-indigo-600 font-mono text-[10px] transition rounded-lg cursor-pointer"
                      >
                        <span>🔺 UPVOTE</span>
                        <span className="text-indigo-650 font-bold ml-1">
                          {post.reactions.upvotes}
                        </span>
                      </button>

                      <button
                        onClick={() => handleReact(post.id, 'support')}
                        className="flex items-center space-x-1 px-2.5 py-1 border border-slate-200 bg-slate-50 text-slate-600 hover:text-emerald-600 font-mono text-[10px] transition rounded-lg cursor-pointer"
                      >
                        <span>✊ SOLIDARITY</span>
                        <span className="text-emerald-600 font-bold ml-1">
                          {post.reactions.support}
                        </span>
                      </button>

                      <button
                        onClick={() => handleReact(post.id, 'angry')}
                        className="flex items-center space-x-1 px-2.5 py-1 border border-slate-200 bg-slate-50 text-slate-600 hover:text-red-600 font-mono text-[10px] transition rounded-lg cursor-pointer"
                      >
                        <span>😡 OUTRAGED</span>
                        <span className="text-red-600 font-bold ml-1">
                          {post.reactions.angry}
                        </span>
                      </button>
                    </div>

                    <button
                      onClick={() => handleShareQuoteCard(post)}
                      className="flex items-center text-[10px] font-bold text-indigo-650 hover:text-indigo-800 uppercase tracking-widest cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5 mr-1" /> Export Card
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Quote Card Export Modal */}
      <AnimatePresence>
        {selectedQuotePost && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white border border-slate-200 rounded-2xl max-w-md w-full overflow-hidden shadow-xl"
            >
              <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                <span className="text-[10px] font-bold tracking-widest text-indigo-650 uppercase">Auto-Generated Quote Card</span>
                <button 
                  onClick={() => setSelectedQuotePost(null)}
                  className="text-slate-500 hover:text-slate-850 font-bold cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* CARD CONTAINER (That users can screenshot) */}
              <div className="p-8 bg-gradient-to-br from-indigo-600 to-indigo-900 text-white min-h-[300px] flex flex-col justify-between relative shadow-inner rounded-xl m-4">
                {/* Visual Accent/Watermark */}
                <div className="absolute top-4 right-4 font-black text-6xl text-white/5 select-none font-mono">
                  YUVA
                </div>
                
                <div>
                  <Volume2 className="w-8 h-8 opacity-40 mb-4 text-white" />
                  <p className="text-lg md:text-xl font-bold italic tracking-tight leading-snug font-sans drop-shadow-sm">
                    "{selectedQuotePost.text}"
                  </p>
                </div>

                <div className="mt-6 border-t border-white/20 pt-3">
                  <div className="font-bold text-sm uppercase tracking-wider">
                     {selectedQuotePost.author}
                  </div>
                  <div className="text-[10px] font-mono font-bold uppercase text-white/70 flex items-center mt-0.5">
                    <MapPin className="w-3.5 h-3.5 mr-1" />
                    {selectedQuotePost.college ? `${selectedQuotePost.college}, ` : ''}{selectedQuotePost.city}, {selectedQuotePost.state}
                  </div>
                </div>
              </div>

              <div className="p-4 bg-slate-50 border-t border-slate-100 flex flex-col space-y-2.5">
                <p className="text-[10px] text-slate-500 text-center font-mono">
                  💡 Take a screenshot on your phone to share this graphic card directly onto Instagram Stories or WhatsApp status!
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={copyShareText}
                    className="flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 font-bold text-xs uppercase tracking-widest cursor-pointer transition-all"
                  >
                    {copiedState ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4 text-indigo-600" />}
                    <span>{copiedState ? 'Copied' : 'Copy Text'}</span>
                  </button>
                  <a
                    href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                      `*Voice of India Gen Z:*\n"${selectedQuotePost.text}"\n\n— By ${selectedQuotePost.author} from ${selectedQuotePost.city}\n\nRead and add your story on *Yuva Shakti* Civic Movement: ${window.location.href}`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-widest text-center cursor-pointer transition-all"
                  >
                    <span>Share WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
