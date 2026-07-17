import React, { useState, useRef, useEffect } from 'react';
import { 
  Download, Image as ImageIcon, Sparkles, RefreshCw, Eye, Move, Check, 
  Settings, Award, Flame, Shield, Heart, Plus, Trash2, Sliders, ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../lib/LanguageContext';

export interface LogoOptions {
  theme: 'cyberpunk' | 'satyagraha' | 'obsidian' | 'tricolor';
  iconStyle: 'stag' | 'tiger' | 'torch' | 'fist';
  title: string;
  subtitle: string;
  tagline: string;
  frameType: 'none' | 'ring' | 'hex' | 'badge';
  userPhotoUrl: string | null;
  photoScale: number;
  photoX: number;
  photoY: number;
  badgeText: string;
  showWatermark: boolean;
  glowEffect: boolean;
}

export default function LogoGeneratorComponent() {
  const { t, language } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Default logo generator options
  const [options, setOptions] = useState<LogoOptions>({
    theme: 'cyberpunk',
    iconStyle: 'stag',
    title: 'YUVASHAKTI',
    subtitle: language === 'hi' ? 'युवा अखंडता गठबंधन • भारत' : 'YOUTH INTEGRITY COALITION',
    tagline: '#REFORMS_NOW',
    frameType: 'ring',
    userPhotoUrl: null,
    photoScale: 1.0,
    photoX: 0,
    photoY: 0,
    badgeText: '🇮🇳 SATYAGRAHI',
    showWatermark: true,
    glowEffect: true
  });

  const [activeTab, setActiveTab] = useState<'brand' | 'photo' | 'presets'>('brand');
  const [downloading, setDownloading] = useState(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);
  const [photoLoaded, setPhotoLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Track user uploaded image
  const userImgRef = useRef<HTMLImageElement | null>(null);

  // Preset designs
  const presets = [
    {
      name: 'Cyberpunk Activist',
      theme: 'cyberpunk' as const,
      iconStyle: 'stag' as const,
      title: 'YUVASHAKTI',
      subtitle: 'INTEGRITY COALITION',
      tagline: '#DEMAND_SYSTEMIC_REFORMS',
      frameType: 'ring' as const,
      badgeText: '⚡ ACTIVE FRONT'
    },
    {
      name: 'Satyagraha Flame',
      theme: 'satyagraha' as const,
      iconStyle: 'torch' as const,
      title: 'YUVASHAKTI',
      subtitle: 'PEACEFUL SATYAGRAHA 2026',
      tagline: '#TRUTH_AND_INTEGRITY',
      frameType: 'badge' as const,
      badgeText: '✊ SATYAGRAHI'
    },
    {
      name: 'Obsidian Gold Edition',
      theme: 'obsidian' as const,
      iconStyle: 'fist' as const,
      title: 'YUVASHAKTI',
      subtitle: 'DEMOCRATIC YOUTH POWER',
      tagline: '#ACCOUNTABILITY_NOW',
      frameType: 'hex' as const,
      badgeText: '⭐ GOLD MEMBER'
    },
    {
      name: 'Tricolor Solidarity',
      theme: 'tricolor' as const,
      iconStyle: 'tiger' as const,
      title: 'YUVASHAKTI',
      subtitle: 'STUDENT ALLIANCE OF INDIA',
      tagline: '#STAND_WITH_STUDENTS',
      frameType: 'ring' as const,
      badgeText: '🇮🇳 JAI HIND'
    }
  ];

  const handleApplyPreset = (p: typeof presets[0]) => {
    setOptions(prev => ({
      ...prev,
      theme: p.theme,
      iconStyle: p.iconStyle,
      title: p.title,
      subtitle: p.subtitle,
      tagline: p.tagline,
      frameType: p.frameType,
      badgeText: p.badgeText
    }));
  };

  // Handle Photo Upload
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const img = new Image();
          img.onload = () => {
            setPhotoLoaded(true);
            setOptions(prev => ({
              ...prev,
              userPhotoUrl: event.target!.result as string,
              photoScale: 1.0,
              photoX: 0,
              photoY: 0
            }));
          };
          img.src = event.target.result as string;
          userImgRef.current = img;
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    setOptions(prev => ({ ...prev, userPhotoUrl: null }));
    userImgRef.current = null;
    setPhotoLoaded(false);
  };

  // Canvas Drawing Logic
  const drawLogoToCanvas = (ctx: CanvasRenderingContext2D, size: number) => {
    const scale = size / 500; // Native canvas template is 500x500

    ctx.clearRect(0, 0, size, size);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // 1. Draw Background Gradient
    const bgGrad = ctx.createLinearGradient(0, 0, size, size);
    if (options.theme === 'cyberpunk') {
      bgGrad.addColorStop(0, '#0f172a'); // slate-900
      bgGrad.addColorStop(0.5, '#020617'); // slate-950
      bgGrad.addColorStop(1, '#1e1b4b'); // indigo-950
    } else if (options.theme === 'satyagraha') {
      bgGrad.addColorStop(0, '#451a03'); // orange-950
      bgGrad.addColorStop(0.5, '#1e0c02'); // extremely dark orange-black
      bgGrad.addColorStop(1, '#2d0f02'); 
    } else if (options.theme === 'obsidian') {
      bgGrad.addColorStop(0, '#0a0a0a'); // pure deep black
      bgGrad.addColorStop(0.5, '#171717'); // neutral-900
      bgGrad.addColorStop(1, '#050505');
    } else { // tricolor
      bgGrad.addColorStop(0, '#022c22'); // emerald-950
      bgGrad.addColorStop(0.5, '#020617'); 
      bgGrad.addColorStop(1, '#451a03'); // orange-950 base
    }

    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, size, size);

    // 2. Draw Decorative Glowing Overlay if active
    if (options.glowEffect) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const radial = ctx.createRadialGradient(size / 2, size / 2, 20 * scale, size / 2, size / 2, 240 * scale);
      if (options.theme === 'cyberpunk') {
        radial.addColorStop(0, 'rgba(236, 72, 153, 0.25)'); // pink-500
        radial.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else if (options.theme === 'satyagraha') {
        radial.addColorStop(0, 'rgba(249, 115, 22, 0.28)'); // orange-500
        radial.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else if (options.theme === 'obsidian') {
        radial.addColorStop(0, 'rgba(212, 163, 89, 0.15)'); // rich gold
        radial.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else { // tricolor
        radial.addColorStop(0, 'rgba(16, 185, 129, 0.2)'); // emerald
        radial.addColorStop(1, 'rgba(0, 0, 0, 0)');
      }
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, size, size);
      ctx.restore();
    }

    // 3. Render User Uploaded Photo inside a premium circle if provided
    if (options.userPhotoUrl && userImgRef.current) {
      ctx.save();
      
      // Create round clipping area for avatar
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, 140 * scale, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();

      // Render photo with scaling & translate offset
      const img = userImgRef.current;
      const aspect = img.width / img.height;
      
      let drawW = size * 0.7 * options.photoScale;
      let drawH = (size * 0.7 * options.photoScale) / aspect;

      const drawX = (size / 2) - (drawW / 2) + (options.photoX * scale);
      const drawY = (size / 2) - (drawH / 2) + (options.photoY * scale);

      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      ctx.restore();

      // Soft vignette layer over the clipped photo to blend edges nicely
      ctx.save();
      const vignette = ctx.createRadialGradient(size / 2, size / 2, 80 * scale, size / 2, size / 2, 142 * scale);
      vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vignette.addColorStop(0.8, 'rgba(0,0,0,0.25)');
      vignette.addColorStop(1, 'rgba(0, 0, 0, 0.75)');
      ctx.fillStyle = vignette;
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, 140 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 4. Draw Frames/Shapes
    ctx.lineWidth = 4 * scale;
    if (options.frameType === 'ring') {
      const gradStroke = ctx.createLinearGradient(0, 0, size, size);
      if (options.theme === 'cyberpunk') {
        gradStroke.addColorStop(0, '#ec4899');
        gradStroke.addColorStop(1, '#6366f1');
      } else if (options.theme === 'satyagraha') {
        gradStroke.addColorStop(0, '#f97316');
        gradStroke.addColorStop(1, '#f43f5e');
      } else if (options.theme === 'obsidian') {
        gradStroke.addColorStop(0, '#fbbf24');
        gradStroke.addColorStop(1, '#78350f');
      } else { // tricolor
        gradStroke.addColorStop(0, '#f97316'); // Saffron
        gradStroke.addColorStop(0.5, '#ffffff'); // White
        gradStroke.addColorStop(1, '#10b981'); // Green
      }
      ctx.strokeStyle = gradStroke;
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, 160 * scale, 0, Math.PI * 2);
      ctx.stroke();

      // Delicate dashed secondary inner ring
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.lineWidth = 1 * scale;
      ctx.setLineDash([6 * scale, 4 * scale]);
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, 150 * scale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]); // reset
    } else if (options.frameType === 'hex') {
      ctx.strokeStyle = options.theme === 'obsidian' ? '#d4af37' : '#f43f5e';
      ctx.lineWidth = 3.5 * scale;
      const drawHex = (cx: number, cy: number, r: number) => {
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const angle = (Math.PI / 3) * i - Math.PI / 6;
          const x = cx + r * Math.cos(angle);
          const y = cy + r * Math.sin(angle);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      };
      drawHex(size / 2, size / 2, 168 * scale);
    } else if (options.frameType === 'badge') {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.lineWidth = 1 * scale;
      ctx.strokeRect(30 * scale, 30 * scale, size - 60 * scale, size - 60 * scale);
      
      // Double outer frame line
      ctx.strokeStyle = options.theme === 'satyagraha' ? '#ea580c' : '#a855f7';
      ctx.lineWidth = 3 * scale;
      ctx.strokeRect(40 * scale, 40 * scale, size - 80 * scale, size - 80 * scale);
    }

    // 5. Draw Icon inside the badge (only if user photo is not present or set as floating emblem)
    if (!options.userPhotoUrl) {
      ctx.save();
      ctx.translate(size / 2, size / 2 - 25 * scale);

      if (options.iconStyle === 'stag') {
        // Draw elegant stylized Stag matching Navbar style using Canvas primitives
        ctx.fillStyle = options.theme === 'cyberpunk' ? '#ec4899' : '#f59e0b';
        // Antlers
        ctx.beginPath();
        ctx.moveTo(-10 * scale, -45 * scale);
        ctx.lineTo(-25 * scale, -70 * scale);
        ctx.lineTo(-15 * scale, -73 * scale);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = options.theme === 'cyberpunk' ? '#db2777' : '#ea580c';
        ctx.beginPath();
        ctx.moveTo(10 * scale, -43 * scale);
        ctx.lineTo(25 * scale, -68 * scale);
        ctx.lineTo(17 * scale, -71 * scale);
        ctx.closePath();
        ctx.fill();

        // Ear
        ctx.fillStyle = '#f472b6';
        ctx.beginPath();
        ctx.moveTo(-15 * scale, -40 * scale);
        ctx.lineTo(-28 * scale, -48 * scale);
        ctx.lineTo(-18 * scale, -35 * scale);
        ctx.closePath();
        ctx.fill();

        // Face Main
        const faceGrad = ctx.createLinearGradient(-30 * scale, -30 * scale, 30 * scale, 30 * scale);
        faceGrad.addColorStop(0, '#f59e0b');
        faceGrad.addColorStop(1, '#f97316');
        ctx.fillStyle = faceGrad;
        ctx.beginPath();
        ctx.moveTo(-10 * scale, -45 * scale);
        ctx.lineTo(10 * scale, -43 * scale);
        ctx.lineTo(20 * scale, -20 * scale);
        ctx.lineTo(-15 * scale, -28 * scale);
        ctx.closePath();
        ctx.fill();

        // Neck
        ctx.fillStyle = '#06b6d4';
        ctx.beginPath();
        ctx.moveTo(-15 * scale, -28 * scale);
        ctx.lineTo(20 * scale, -20 * scale);
        ctx.lineTo(35 * scale, 10 * scale);
        ctx.lineTo(0, 25 * scale);
        ctx.closePath();
        ctx.fill();

        // Body
        ctx.fillStyle = '#6366f1';
        ctx.beginPath();
        ctx.moveTo(0, 25 * scale);
        ctx.lineTo(35 * scale, 10 * scale);
        ctx.lineTo(70 * scale, 25 * scale);
        ctx.lineTo(50 * scale, 55 * scale);
        ctx.closePath();
        ctx.fill();

      } else if (options.iconStyle === 'fist') {
        // Draw Solid fist of solidarity
        ctx.fillStyle = options.theme === 'obsidian' ? '#d4af37' : '#ef4444';
        
        // Base wrist
        ctx.fillRect(-25 * scale, 20 * scale, 50 * scale, 40 * scale);

        // Main fist circular body
        ctx.beginPath();
        ctx.arc(0, -10 * scale, 32 * scale, 0, Math.PI * 2);
        ctx.fill();

        // Knuckles line accents
        ctx.strokeStyle = 'rgba(255,255,255,0.2)';
        ctx.lineWidth = 3 * scale;
        ctx.beginPath();
        ctx.moveTo(-20 * scale, -22 * scale);
        ctx.lineTo(-20 * scale, -4 * scale);
        ctx.moveTo(-7 * scale, -25 * scale);
        ctx.lineTo(-7 * scale, -2 * scale);
        ctx.moveTo(7 * scale, -25 * scale);
        ctx.lineTo(7 * scale, -2 * scale);
        ctx.moveTo(20 * scale, -22 * scale);
        ctx.lineTo(20 * scale, -4 * scale);
        ctx.stroke();

        // Thumb wrapped
        ctx.fillStyle = options.theme === 'obsidian' ? '#f59e0b' : '#b91c1c';
        ctx.beginPath();
        ctx.arc(-18 * scale, 5 * scale, 10 * scale, 0, Math.PI * 2);
        ctx.fill();

      } else if (options.iconStyle === 'torch') {
        // Glowing Torch of Satyagraha
        // Handle
        const handleGrad = ctx.createLinearGradient(-10 * scale, 0, 10 * scale, 0);
        handleGrad.addColorStop(0, '#4b5563');
        handleGrad.addColorStop(1, '#1f2937');
        ctx.fillStyle = handleGrad;
        ctx.fillRect(-8 * scale, 10 * scale, 16 * scale, 65 * scale);

        // Guard/cup
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.moveTo(-24 * scale, 10 * scale);
        ctx.lineTo(24 * scale, 10 * scale);
        ctx.lineTo(12 * scale, 25 * scale);
        ctx.lineTo(-12 * scale, 25 * scale);
        ctx.closePath();
        ctx.fill();

        // Vibrant Flame
        const flameGrad = ctx.createLinearGradient(0, -50 * scale, 0, 10 * scale);
        flameGrad.addColorStop(0, '#f43f5e'); // hot rose
        flameGrad.addColorStop(0.5, '#f97316'); // bright orange
        flameGrad.addColorStop(1, '#fbbf24'); // golden yellow
        ctx.fillStyle = flameGrad;
        
        ctx.beginPath();
        ctx.moveTo(0, -55 * scale); // top flame tip
        ctx.bezierCurveTo(25 * scale, -30 * scale, 28 * scale, -5 * scale, 0, 10 * scale);
        ctx.bezierCurveTo(-28 * scale, -5 * scale, -25 * scale, -30 * scale, 0, -55 * scale);
        ctx.closePath();
        ctx.fill();

        // Inner glowing core
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(0, -35 * scale);
        ctx.bezierCurveTo(12 * scale, -20 * scale, 12 * scale, -5 * scale, 0, 5 * scale);
        ctx.bezierCurveTo(-12 * scale, -5 * scale, -12 * scale, -20 * scale, 0, -35 * scale);
        ctx.closePath();
        ctx.fill();

      } else { // tiger style
        // Sleek abstract charging low-poly wild beast head
        ctx.fillStyle = '#ea580c';
        ctx.beginPath();
        ctx.moveTo(0, -45 * scale);
        ctx.lineTo(35 * scale, -20 * scale);
        ctx.lineTo(25 * scale, 10 * scale);
        ctx.lineTo(0, 30 * scale);
        ctx.lineTo(-25 * scale, 10 * scale);
        ctx.lineTo(-35 * scale, -20 * scale);
        ctx.closePath();
        ctx.fill();

        // Stripes
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.moveTo(-25 * scale, -15 * scale);
        ctx.lineTo(-5 * scale, -8 * scale);
        ctx.lineTo(-22 * scale, -3 * scale);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(25 * scale, -15 * scale);
        ctx.lineTo(5 * scale, -8 * scale);
        ctx.lineTo(22 * scale, -3 * scale);
        ctx.closePath();
        ctx.fill();

        // Crown
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.moveTo(-15 * scale, -45 * scale);
        ctx.lineTo(0, -58 * scale);
        ctx.lineTo(15 * scale, -45 * scale);
        ctx.closePath();
        ctx.fill();
      }

      ctx.restore();
    }

    // 6. Draw Text Layout (Centered on bottom)
    ctx.textAlign = 'center';
    
    // Custom Badge Text frame at the top inside circular arc or header line
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    ctx.strokeStyle = 'rgba(255,255,255,0.15)';
    ctx.lineWidth = 1 * scale;
    
    // Draw top curved banner badge
    const badgeW = 160 * scale;
    const badgeH = 26 * scale;
    const badgeY = 60 * scale;
    
    ctx.beginPath();
    ctx.roundRect((size/2) - (badgeW/2), badgeY, badgeW, badgeH, 13 * scale);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = options.theme === 'obsidian' ? '#fbbf24' : '#ffffff';
    ctx.font = `900 ${10 * scale}px "JetBrains Mono", monospace`;
    ctx.fillText(options.badgeText, size / 2, badgeY + 17 * scale);

    // Main Brand Title - Big & Bold
    const titleY = size - 90 * scale;
    ctx.font = `900 ${32 * scale}px "Inter", sans-serif`;
    
    // Gradient text for title
    const textGrad = ctx.createLinearGradient((size/2) - 120*scale, 0, (size/2) + 120*scale, 0);
    if (options.theme === 'cyberpunk') {
      textGrad.addColorStop(0, '#f43f5e');
      textGrad.addColorStop(0.5, '#ffffff');
      textGrad.addColorStop(1, '#6366f1');
    } else if (options.theme === 'satyagraha') {
      textGrad.addColorStop(0, '#f97316');
      textGrad.addColorStop(0.5, '#fbbf24');
      textGrad.addColorStop(1, '#ea580c');
    } else if (options.theme === 'obsidian') {
      textGrad.addColorStop(0, '#d4af37');
      textGrad.addColorStop(1, '#ffffff');
    } else { // tricolor
      textGrad.addColorStop(0, '#f97316'); // Saffron
      textGrad.addColorStop(0.5, '#ffffff'); // White
      textGrad.addColorStop(1, '#10b981'); // Green
    }

    ctx.fillStyle = textGrad;
    ctx.fillText(options.title, size / 2, titleY);

    // Underline Bar accent
    ctx.fillStyle = options.theme === 'cyberpunk' ? '#ec4899' : '#f59e0b';
    ctx.fillRect((size / 2) - 60 * scale, titleY + 6 * scale, 120 * scale, 3 * scale);

    // Subtitle
    ctx.fillStyle = '#94a3b8'; // slate-400
    ctx.font = `bold ${11 * scale}px "JetBrains Mono", monospace`;
    ctx.fillText(options.subtitle.toUpperCase(), size / 2, titleY + 24 * scale);

    // Bottom campaign hashtag badge
    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.fillRect(0, size - 40 * scale, size, 40 * scale);

    ctx.fillStyle = options.theme === 'cyberpunk' ? '#38bdf8' : '#fbbf24';
    ctx.font = `800 ${11 * scale}px "JetBrains Mono", monospace`;
    ctx.fillText(options.tagline, size / 2, size - 16 * scale);

    // 7. Security stamp / movement watermark
    if (options.showWatermark) {
      ctx.textAlign = 'left';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
      ctx.font = `bold ${7 * scale}px "JetBrains Mono", monospace`;
      ctx.fillText('✊ YUVASHAKTI VERIFIED COALITION', 16 * scale, 20 * scale);

      ctx.textAlign = 'right';
      ctx.fillText('SECURE BRAND KIT', size - 16 * scale, 20 * scale);
    }
  };

  // Live Sync Canvas with React options
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        drawLogoToCanvas(ctx, 350); // Preview size 350px
      }
    }
  }, [options, photoLoaded]);

  // High Resolution Downloader (1080x1080px square)
  const handleDownloadHighRes = () => {
    setDownloading(true);
    setTimeout(() => {
      try {
        const offscreenCanvas = document.createElement('canvas');
        offscreenCanvas.width = 1080;
        offscreenCanvas.height = 1080;
        const ctx = offscreenCanvas.getContext('2d');
        if (ctx) {
          drawLogoToCanvas(ctx, 1080);
          const url = offscreenCanvas.toDataURL('image/png');
          const link = document.createElement('a');
          link.download = `yuvashakti_official_logo_${options.theme}.png`;
          link.href = url;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }
      } catch (e) {
        console.error('Failed to export logo:', e);
      } finally {
        setDownloading(false);
      }
    }, 600);
  };

  // Avatar reposition/dragging helpers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!options.userPhotoUrl) return;
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragStart || !options.userPhotoUrl) return;
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    setOptions(prev => ({
      ...prev,
      photoX: prev.photoX + dx,
      photoY: prev.photoY + dy
    }));
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUpOrLeave = () => {
    setDragStart(null);
  };

  return (
    <div className="bg-white rounded-[2rem] border border-slate-100 p-6 sm:p-8 md:p-10 shadow-2xl space-y-10 text-slate-800 max-w-6xl mx-auto">
      
      {/* Dynamic Introduction Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-slate-100">
        <div className="space-y-2 text-left">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black font-mono tracking-widest text-[#ec4899] bg-pink-50 border border-pink-200 uppercase">
            ⚡ official brand utility
          </span>
          <h2 className="text-3xl font-black uppercase tracking-tight text-slate-900 font-display">
            {language === 'hi' ? 'युवाशक्ति ब्रांड और प्रोफाइल लोगो किट' : 'YuvaShakti Brand Profile & Logo Kit'}
          </h2>
          <p className="text-xs text-slate-500 max-w-2xl font-sans leading-relaxed">
            {language === 'hi'
              ? 'अपना खुद का आधिकारिक युवाशक्ति प्रोफाइल चित्र या सोशल मीडिया अवतार डिजाइन और कस्टमाइज़ करें। अपनी फोटो अपलोड करें, एक थीम चुनें और एक सत्यापित सदस्य क्रेडेंशियल डाउनलोड करें!'
              : 'Design and customize your own official YuvaShakti campaign avatar or social media profile logo. Upload your photo, select a custom style theme, tweak typography, and download your verified student member frame!'}
          </p>
        </div>

        {/* Quick info tag */}
        <div className="shrink-0 font-mono text-[9px] uppercase font-bold tracking-widest px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl flex items-center gap-2 text-slate-600">
          <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin" style={{ animationDuration: '6s' }} />
          <span>1080px export resolution</span>
        </div>
      </div>

      {/* Main interactive grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left column: Live interactive canvas visualizer */}
        <div className="lg:col-span-5 flex flex-col items-center space-y-6">
          <div className="text-center w-full">
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block mb-2 font-bold">
              🖥️ live high-fidelity canvas preview
            </span>
          </div>

          {/* Canvas Box */}
          <div 
            className="relative rounded-[2rem] overflow-hidden p-3 bg-slate-950 border-4 border-slate-900 shadow-2xl cursor-grab active:cursor-grabbing transition-transform duration-300 hover:scale-[1.01]"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
              setIsHovered(false);
              handleMouseUpOrLeave();
            }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUpOrLeave}
          >
            {/* Real HTML5 Canvas */}
            <canvas 
              ref={canvasRef} 
              width={350} 
              height={350}
              className="rounded-2xl max-w-full aspect-square bg-slate-900"
            />

            {/* Instruction Overlay if user photo is loaded */}
            {options.userPhotoUrl && isHovered && (
              <div className="absolute inset-x-0 bottom-4 flex justify-center pointer-events-none">
                <span className="px-3 py-1.5 bg-black/80 backdrop-blur-md border border-white/10 rounded-full text-[9px] font-mono text-white flex items-center gap-1.5 shadow-lg">
                  <Move className="w-3 h-3 text-amber-400 animate-pulse" />
                  drag on canvas to reposition photo
                </span>
              </div>
            )}
          </div>

          {/* Quick tips label */}
          <p className="text-[10.5px] font-mono text-slate-400 max-w-xs text-center leading-relaxed">
            💡 <strong>Reposition tip:</strong> Scroll/drag directly inside the square image to align your face within the verified frame!
          </p>

          {/* Fast presets drawer */}
          <div className="w-full bg-slate-50 border border-slate-200/60 rounded-3xl p-5 space-y-3.5 text-left">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-extrabold uppercase tracking-widest text-slate-500">
                ⭐ quick preset styles
              </span>
              <Award className="w-3.5 h-3.5 text-amber-500" />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {presets.map((p) => {
                const isActive = options.theme === p.theme && options.iconStyle === p.iconStyle;
                return (
                  <button
                    key={p.name}
                    onClick={() => handleApplyPreset(p)}
                    className={`p-3 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                      isActive 
                        ? 'bg-black text-white border-black shadow-lg scale-95' 
                        : 'bg-white hover:bg-slate-150 border-slate-200 text-slate-800'
                    }`}
                  >
                    <p className="text-[11px] font-extrabold truncate">{p.name}</p>
                    <p className={`text-[9px] font-mono mt-0.5 ${isActive ? 'text-amber-400' : 'text-slate-400'}`}>
                      {p.theme.toUpperCase()} • {p.iconStyle.toUpperCase()}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right column: Interactive configuration tools */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Menu controllers tabs */}
          <div className="flex border-b border-slate-100 p-1 bg-slate-50 rounded-2xl">
            {[
              { id: 'brand', label: '1. Brand Theme & Icon', icon: Shield },
              { id: 'photo', label: '2. Personal Photo Frame', icon: ImageIcon },
              { id: 'presets', label: '3. Typography Labels', icon: Sliders }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 py-3 px-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-white text-black shadow-sm border border-slate-200/50'
                    : 'text-slate-500 hover:text-black'
                }`}
              >
                <tab.icon className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="bg-slate-50/50 rounded-3xl border border-slate-100 p-6 min-h-[350px]">
            <AnimatePresence mode="wait">
              {activeTab === 'brand' && (
                <motion.div
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  className="space-y-6 text-left"
                >
                  {/* Select Theme Gradient */}
                  <div className="space-y-3">
                    <label className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 block">
                      Choose Campaign Gradient Theme
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[
                        { id: 'cyberpunk', label: 'Cyberpunk Pink', colors: 'from-pink-500 to-indigo-600', text: 'Vibrant neon vibe' },
                        { id: 'satyagraha', label: 'Satyagraha Orange', colors: 'from-orange-500 to-red-700', text: 'Resistance spirit' },
                        { id: 'obsidian', label: 'Obsidian Gold', colors: 'from-neutral-800 to-amber-600', text: 'Premium dark metal' },
                        { id: 'tricolor', label: 'Solidarity Tricolor', colors: 'from-orange-500 via-white to-emerald-600', text: 'Proud Indian style' }
                      ].map((t) => (
                        <button
                          key={t.id}
                          onClick={() => setOptions(prev => ({ ...prev, theme: t.id as any }))}
                          className={`p-3.5 rounded-2xl border text-left transition-all ${
                            options.theme === t.id 
                              ? 'bg-white border-black ring-2 ring-black/10 shadow-md' 
                              : 'bg-white hover:bg-slate-100 border-slate-200'
                          }`}
                        >
                          <div className={`w-full h-3.5 rounded-md bg-gradient-to-r ${t.colors} mb-2 border border-slate-100`} />
                          <p className="text-[11px] font-black truncate">{t.label}</p>
                          <p className="text-[9px] text-slate-400 line-clamp-1 mt-0.5">{t.text}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Select Central Emblem (Only visible if photo is empty) */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 block">
                        Central Emblem Icon
                      </label>
                      {options.userPhotoUrl && (
                        <span className="text-[9px] font-mono text-amber-500 font-bold bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200 uppercase animate-pulse">
                          ⚠️ Photo frame is active (hides central emblem)
                        </span>
                      )}
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[
                        { id: 'stag', label: 'Faceted Stag', desc: 'Symbol of integrity', icon: '🦌' },
                        { id: 'torch', label: 'Satyagraha Torch', desc: 'Light of truth', icon: '🔥' },
                        { id: 'fist', label: 'Unity Fist', desc: 'Student solidarity', icon: '✊' },
                        { id: 'tiger', label: 'Indian Tiger', desc: 'Sovereign youth', icon: '🐯' }
                      ].map((ic) => (
                        <button
                          key={ic.id}
                          onClick={() => setOptions(prev => ({ ...prev, iconStyle: ic.id as any }))}
                          className={`p-3 rounded-2xl border text-center transition-all ${
                            options.iconStyle === ic.id 
                              ? 'bg-black text-white border-black shadow-lg scale-95' 
                              : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-800'
                          } ${options.userPhotoUrl ? 'opacity-50 cursor-not-allowed' : ''}`}
                          disabled={!!options.userPhotoUrl}
                        >
                          <span className="text-2xl block mb-1.5">{ic.icon}</span>
                          <p className="text-[11px] font-extrabold truncate">{ic.label}</p>
                          <p className="text-[9px] text-slate-400 truncate mt-0.5">{ic.desc}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Outer Frame Frame geometry */}
                  <div className="space-y-3">
                    <label className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 block">
                      Frame Geometry border
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[
                        { id: 'none', label: 'Borderless', desc: 'Minimal look' },
                        { id: 'ring', label: 'Solid Ring', desc: 'Elegant circle' },
                        { id: 'hex', label: 'Hexagon Badge', desc: 'Sharp edges' },
                        { id: 'badge', label: 'Square Emblem', desc: 'Classic double line' }
                      ].map((f) => (
                        <button
                          key={f.id}
                          onClick={() => setOptions(prev => ({ ...prev, frameType: f.id as any }))}
                          className={`p-3 rounded-2xl border text-left transition-all ${
                            options.frameType === f.id 
                              ? 'bg-white border-black ring-1 ring-black/10 shadow-sm' 
                              : 'bg-white hover:bg-slate-100 border-slate-200'
                          }`}
                        >
                          <p className="text-[11px] font-black truncate">{f.label}</p>
                          <p className="text-[9px] text-slate-400 truncate mt-0.5">{f.desc}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'photo' && (
                <motion.div
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  className="space-y-6 text-left"
                >
                  <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4 flex items-start gap-3">
                    <span className="text-xl">✊</span>
                    <div className="space-y-1.5">
                      <p className="text-xs font-black text-amber-800 uppercase tracking-wide">
                        Create Your Personalized Activist Avatar
                      </p>
                      <p className="text-[11px] text-amber-700 leading-relaxed font-sans font-light">
                        Upload your personal profile portrait below! It will automatically clip into the center of the YuvaShakti brand badge, allowing you to create a high-contrast activist framework supporting the movement.
                      </p>
                    </div>
                  </div>

                  {/* File Upload zone */}
                  <div className="space-y-3">
                    <label className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 block">
                      Upload your image
                    </label>
                    <div className="flex flex-wrap items-center gap-3">
                      <input 
                        type="file" 
                        ref={fileInputRef}
                        onChange={handlePhotoUpload}
                        accept="image/*"
                        className="hidden"
                      />
                      
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="px-5 py-3 bg-black hover:bg-slate-900 text-white font-mono font-bold text-[10px] uppercase tracking-widest rounded-xl transition-all cursor-pointer flex items-center gap-2 shadow-md shadow-slate-950/10"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        {options.userPhotoUrl ? 'Change Portrait Photo' : 'Upload Portrait Photo'}
                      </button>

                      {options.userPhotoUrl && (
                        <button
                          onClick={removePhoto}
                          className="px-4 py-3 bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 font-mono font-bold text-[10px] uppercase tracking-widest rounded-xl transition-all cursor-pointer flex items-center gap-2"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Clear Photo
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Photo manipulation parameters (Only visible if photo present) */}
                  <AnimatePresence>
                    {options.userPhotoUrl && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-4 border-t border-slate-100 pt-4"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          
                          {/* Scale slider */}
                          <div className="space-y-2">
                            <div className="flex justify-between text-[10px] font-mono text-slate-400">
                              <span>ZOOM LEVEL SCALE</span>
                              <span className="font-bold text-black">{options.photoScale.toFixed(2)}x</span>
                            </div>
                            <input 
                              type="range"
                              min="0.5"
                              max="2.5"
                              step="0.05"
                              value={options.photoScale}
                              onChange={(e) => setOptions(prev => ({ ...prev, photoScale: parseFloat(e.target.value) }))}
                              className="w-full accent-black h-1 bg-slate-200 rounded-lg cursor-pointer"
                            />
                          </div>

                          {/* Horizontal offset */}
                          <div className="space-y-2">
                            <div className="flex justify-between text-[10px] font-mono text-slate-400">
                              <span>HORIZONTAL OFFSET</span>
                              <span className="font-bold text-black">{options.photoX}px</span>
                            </div>
                            <input 
                              type="range"
                              min="-150"
                              max="150"
                              step="1"
                              value={options.photoX}
                              onChange={(e) => setOptions(prev => ({ ...prev, photoX: parseInt(e.target.value, 10) }))}
                              className="w-full accent-black h-1 bg-slate-200 rounded-lg cursor-pointer"
                            />
                          </div>

                          {/* Vertical offset */}
                          <div className="space-y-2">
                            <div className="flex justify-between text-[10px] font-mono text-slate-400">
                              <span>VERTICAL OFFSET</span>
                              <span className="font-bold text-black">{options.photoY}px</span>
                            </div>
                            <input 
                              type="range"
                              min="-150"
                              max="150"
                              step="1"
                              value={options.photoY}
                              onChange={(e) => setOptions(prev => ({ ...prev, photoY: parseInt(e.target.value, 10) }))}
                              className="w-full accent-black h-1 bg-slate-200 rounded-lg cursor-pointer"
                            />
                          </div>

                          {/* Quick Alignment Reset */}
                          <div className="flex items-end">
                            <button
                              onClick={() => setOptions(prev => ({ ...prev, photoScale: 1.0, photoX: 0, photoY: 0 }))}
                              className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-mono font-bold text-[9px] uppercase tracking-widest rounded-lg transition-all flex items-center justify-center gap-1.5"
                            >
                              <RefreshCw className="w-3 h-3" />
                              Reset Alignment to Center
                            </button>
                          </div>

                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </motion.div>
              )}

              {activeTab === 'presets' && (
                <motion.div
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  className="space-y-4 text-left"
                >
                  <label className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 block mb-2">
                    Custom Typography and Badges
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Title Text input */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] text-slate-400 font-mono font-semibold">Primary Brand Header</span>
                      <input 
                        type="text" 
                        maxLength={18}
                        value={options.title}
                        onChange={(e) => setOptions(prev => ({ ...prev, title: e.target.value }))}
                        className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:border-black outline-none font-bold uppercase text-xs"
                      />
                    </div>

                    {/* Subtitle Text Input */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] text-slate-400 font-mono font-semibold">Verification Subtitle</span>
                      <input 
                        type="text" 
                        maxLength={32}
                        value={options.subtitle}
                        onChange={(e) => setOptions(prev => ({ ...prev, subtitle: e.target.value }))}
                        className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:border-black outline-none font-medium text-xs"
                      />
                    </div>

                    {/* Tagline / Hashtag Input */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] text-slate-400 font-mono font-semibold">Campaign Hashtag sticker</span>
                      <input 
                        type="text" 
                        maxLength={28}
                        value={options.tagline}
                        onChange={(e) => setOptions(prev => ({ ...prev, tagline: e.target.value }))}
                        className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:border-black outline-none font-mono text-xs"
                      />
                    </div>

                    {/* Top Arc Badge text */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] text-slate-400 font-mono font-semibold">Status Badge text</span>
                      <input 
                        type="text" 
                        maxLength={16}
                        value={options.badgeText}
                        onChange={(e) => setOptions(prev => ({ ...prev, badgeText: e.target.value }))}
                        className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:border-black outline-none font-bold text-xs"
                      />
                    </div>
                  </div>

                  {/* Watermark and Glow toggles */}
                  <div className="flex flex-wrap gap-6 pt-4 border-t border-slate-100">
                    <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold">
                      <input 
                        type="checkbox"
                        checked={options.showWatermark}
                        onChange={(e) => setOptions(prev => ({ ...prev, showWatermark: e.target.checked }))}
                        className="w-4 h-4 accent-black rounded border-slate-300"
                      />
                      <span>Show Official Security Stamp</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold">
                      <input 
                        type="checkbox"
                        checked={options.glowEffect}
                        onChange={(e) => setOptions(prev => ({ ...prev, glowEffect: e.target.checked }))}
                        className="w-4 h-4 accent-black rounded border-slate-300"
                      />
                      <span>Enable Premium Radial Glow overlay</span>
                    </label>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Action Row: Re-roll and Export Button */}
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={handleDownloadHighRes}
              disabled={downloading}
              className="flex-1 py-4 bg-black hover:bg-slate-900 text-white font-mono font-black text-xs uppercase tracking-widest rounded-2xl transition-all active:scale-[0.98] shadow-xl shadow-slate-950/15 cursor-pointer flex items-center justify-center gap-2 border border-white/5 disabled:opacity-50"
            >
              {downloading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Rerendering High-Res 1080px Canvas...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  Download Social Logo Profile (PNG)
                </>
              )}
            </button>
          </div>

        </div>

      </div>

      {/* Campaign guidelines footer bar */}
      <div className="border-t border-slate-100 pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 font-mono">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Verified Secure: PNG export is compiled entirely client-side for offline privacy.</span>
        </div>
        <div className="flex gap-4 mt-2 sm:mt-0">
          <span>✊ #YUVASHAKTI</span>
          <span>🎓 INTEGRITY MOVEMENT</span>
        </div>
      </div>

    </div>
  );
}
