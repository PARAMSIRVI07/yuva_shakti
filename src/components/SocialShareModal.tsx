import React, { useState, useEffect, useRef } from 'react';
import { 
  X, Download, Copy, Check, Share2, Sparkles, Flame, 
  Users, Image as ImageIcon, CheckCircle, HelpCircle, RefreshCw 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SocialShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  campaignTitle: string;
  totalStands: number;
  platform: 'facebook' | 'instagram';
  isPetition?: boolean;
  petitionCreator?: string;
  petitionCategory?: string;
}

type AspectRatioType = 'story' | 'feed' | 'landscape';

const PROTEST_PHOTOS = [
  {
    id: 'satyagraha',
    label: 'Sonam Wangchuk Satyagraha',
    url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800',
    description: 'Sonam Wangchuk on his climate & youth Satyagraha fast'
  },
  {
    id: 'candle_march',
    label: 'Student Candle March',
    url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800',
    description: 'Aspirants holding candle vigils in unified solidarity'
  },
  {
    id: 'youth_resistance',
    label: 'Youth Resistance Coalition',
    url: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800',
    description: 'Active young leaders discussing policies and legal actions'
  }
];

export default function SocialShareModal({ 
  isOpen, 
  onClose, 
  campaignTitle, 
  totalStands, 
  platform,
  isPetition = false,
  petitionCreator = '',
  petitionCategory = ''
}: SocialShareModalProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState(PROTEST_PHOTOS[0]);
  const [aspectRatio, setAspectRatio] = useState<AspectRatioType>('story');
  const [customTitle, setCustomTitle] = useState(campaignTitle);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [useFallbackDesign, setUseFallbackDesign] = useState(false);
  const [exportFormat, setExportFormat] = useState<'png' | 'jpeg'>('png');

  // Sync custom title when modal opens or campaign title changes
  useEffect(() => {
    if (isOpen) {
      setCustomTitle(campaignTitle);
    }
  }, [isOpen, campaignTitle]);

  // Trigger redraw whenever dependencies change
  useEffect(() => {
    if (isOpen) {
      drawThumbnail();
    }
  }, [isOpen, selectedPhoto, aspectRatio, customTitle, totalStands, useFallbackDesign]);

  const drawThumbnail = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setIsGenerating(true);

    // Set dimensions based on selected aspect ratio
    // High DPI multipliers for crisp output
    let width = 1080;
    let height = 1920; // Story (9:16) default

    if (aspectRatio === 'feed') {
      width = 1080;
      height = 1080; // Square (1:1)
    } else if (aspectRatio === 'landscape') {
      width = 1200;
      height = 630; // Landscape / Open-Graph (1.91:1)
    }

    canvas.width = width;
    canvas.height = height;

    // Clear and draw base slate background
    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, width, height);

    // 1. Draw glowing background gradients
    const gradient = ctx.createRadialGradient(
      width / 2, height / 2, 10,
      width / 2, height / 2, Math.max(width, height)
    );
    gradient.addColorStop(0, '#111827');
    gradient.addColorStop(0.5, '#070a13');
    gradient.addColorStop(1, '#020408');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // 2. Try drawing the background photo
    const drawContentOverlay = () => {
      // Create dark screen gradient over photo
      ctx.fillStyle = 'rgba(2, 4, 8, 0.7)';
      ctx.fillRect(0, 0, width, height);

      // Add elegant Orange/Green Tricolor border lights at the very top/bottom
      // Top orange light
      const orangeGlow = ctx.createLinearGradient(0, 0, width, 0);
      orangeGlow.addColorStop(0, '#f97316');
      orangeGlow.addColorStop(0.5, '#ffedd5');
      orangeGlow.addColorStop(1, '#f97316');
      ctx.fillStyle = orangeGlow;
      ctx.fillRect(0, 0, width, Math.max(12, height * 0.008));

      // Bottom green light
      const greenGlow = ctx.createLinearGradient(0, 0, width, 0);
      greenGlow.addColorStop(0, '#10b981');
      greenGlow.addColorStop(0.5, '#d1fae5');
      greenGlow.addColorStop(1, '#10b981');
      ctx.fillStyle = greenGlow;
      ctx.fillRect(0, height - Math.max(12, height * 0.008), width, Math.max(12, height * 0.008));

      // Draw subtle tech grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.lineWidth = 1;
      const gridSize = width / 12;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw Branded Header Badge
      const padLeft = width * 0.08;
      const padRight = width * 0.92;
      const headerY = height * 0.08;

      // Draw "🚨 YUVA SHAKTI VERIFIED" Pill
      ctx.save();
      const pillText = "🚨 YUVA SHAKTI CITIZEN MOVEMENT";
      ctx.font = `900 ${Math.max(18, Math.round(width * 0.024))}px "Inter", sans-serif`;
      const pillWidth = ctx.measureText(pillText).width + 40;
      const pillHeight = Math.max(36, Math.round(height * 0.025));
      const pillX = padLeft;
      const pillY = headerY;

      // Rounded rect for pill background
      ctx.fillStyle = 'rgba(239, 68, 68, 0.15)';
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.4)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(pillX, pillY - pillHeight/2, pillWidth, pillHeight, pillHeight/2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f87171';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(pillText, pillX + 20, pillY);
      ctx.restore();

      // Hashtag watermark at top right
      ctx.save();
      ctx.fillStyle = '#f472b6';
      ctx.font = `900 italic ${Math.max(20, Math.round(width * 0.025))}px "Fira Code", monospace`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText("#YUVASHAKTI", padRight, headerY);
      ctx.restore();

      // Draw central graphic illustration if fallback or photo is subtle
      if (useFallbackDesign) {
        // Draw elegant vector Fist & Flames
        ctx.save();
        ctx.beginPath();
        ctx.arc(width / 2, height * 0.35, Math.min(width * 0.18, 120), 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(244, 114, 182, 0.1)';
        ctx.strokeStyle = 'rgba(244, 114, 182, 0.4)';
        ctx.lineWidth = 3;
        ctx.fill();
        ctx.stroke();

        // Draw an elegant inner star / flame emblem
        ctx.fillStyle = '#f472b6';
        ctx.font = `${Math.max(48, Math.round(width * 0.08))}px "Inter"`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText("✊", width / 2, height * 0.35);
        ctx.restore();
      }

      // Draw main content box in the lower third
      const boxY = height * 0.55;
      const boxHeight = height * 0.36;
      
      // Draw semitransparent container board for text to stand out
      ctx.save();
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(padLeft - 10, boxY, (width * 0.84) + 20, boxHeight, 32);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Draw Campaign Title inside Content Box
      ctx.save();
      ctx.fillStyle = '#ffffff';
      ctx.font = `900 italic ${Math.max(24, Math.round(width * 0.045))}px "Space Grotesk", "Inter", sans-serif`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';

      const titleX = padLeft + 20;
      let titleY = boxY + 30;
      const maxWidth = (width * 0.84) - 40;
      const lineHeight = Math.max(34, Math.round(width * 0.055));

      // Word Wrap implementation for Canvas
      const words = customTitle.toUpperCase().split(' ');
      let line = '';
      const lines = [];

      for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n] + ' ';
        const metrics = ctx.measureText(testLine);
        const testWidth = metrics.width;
        if (testWidth > maxWidth && n > 0) {
          lines.push(line);
          line = words[n] + ' ';
        } else {
          line = testLine;
        }
      }
      lines.push(line);

      // Limit lines if they exceed frame space, adding ellipsis
      const maxAllowedLines = aspectRatio === 'landscape' ? 2 : 4;
      const finalLines = lines.slice(0, maxAllowedLines);
      if (lines.length > maxAllowedLines) {
        finalLines[finalLines.length - 1] = finalLines[finalLines.length - 1].trim() + '...';
      }

      for (let i = 0; i < finalLines.length; i++) {
        ctx.fillText(finalLines[i], titleX, titleY);
        titleY += lineHeight;
      }
      ctx.restore();

      // Draw Co-leaders sub-label
      ctx.save();
      ctx.fillStyle = '#f97316';
      ctx.font = `800 ${Math.max(12, Math.round(width * 0.018))}px "Fira Code", monospace`;
      ctx.textAlign = 'left';
      const authorText = isPetition 
        ? `ORGANIZED BY REFORMERS: ${petitionCreator?.toUpperCase() || 'YUVA SHAKTI INITIATIVE'}`
        : "CO-LED BY REFORMERS SONAM WANGCHUK & ABHIJEET DIPKE";
      ctx.fillText(authorText, titleX, boxY + boxHeight - 110);
      ctx.restore();

      // Draw Campaign Support Stats line
      ctx.save();
      const statsY = boxY + boxHeight - 50;
      
      // Horizontal separator line
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(titleX, statsY - 15);
      ctx.lineTo(titleX + maxWidth, statsY - 15);
      ctx.stroke();

      // Left stats info
      ctx.fillStyle = '#94a3b8';
      ctx.font = `700 ${Math.max(12, Math.round(width * 0.018))}px "Inter", sans-serif`;
      ctx.textAlign = 'left';
      const labelTextLeft = isPetition
        ? "✊ SIGN THE CITIZEN DEMAND"
        : "✊ JOIN THE OFFICIAL SATYAGRAHA";
      ctx.fillText(labelTextLeft, titleX, statsY + 5);

      // Right stands count highlight
      ctx.fillStyle = '#ec4899';
      ctx.font = `900 ${Math.max(14, Math.round(width * 0.024))}px "Space Grotesk", sans-serif`;
      ctx.textAlign = 'right';
      const labelTextRight = isPetition
        ? `🗳️ ${totalStands.toLocaleString()} CITIZEN SIGNATURES`
        : `🗳️ ${totalStands.toLocaleString()} STANDING IN SOLIDARITY`;
      ctx.fillText(labelTextRight, titleX + maxWidth, statsY + 5);
      ctx.restore();

      // Draw QR/Call to Action footer
      ctx.save();
      ctx.fillStyle = '#64748b';
      ctx.font = `700 ${Math.max(11, Math.round(width * 0.016))}px "Fira Code", monospace`;
      ctx.textAlign = 'center';
      const footerText = isPetition
        ? "SCAN TO SIGN THE PETITION & VOICE YOUR DEMAND • YUVA-SHAKTI.ORG"
        : "SCAN TO CAST YOUR VOTE & SECURE OUR FUTURE • YUVA-SHAKTI.ORG";
      ctx.fillText(footerText, width / 2, height - 35);
      ctx.restore();

      setIsGenerating(false);
    };

    if (useFallbackDesign) {
      drawContentOverlay();
    } else {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        // Draw centered and scaled to cover background
        const imgRatio = img.width / img.height;
        const canvasRatio = width / height;
        let drawWidth = width;
        let drawHeight = height;
        let offsetX = 0;
        let offsetY = 0;

        if (imgRatio > canvasRatio) {
          drawWidth = height * imgRatio;
          offsetX = (width - drawWidth) / 2;
        } else {
          drawHeight = width / imgRatio;
          offsetY = (height - drawHeight) / 2;
        }

        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        setImageLoaded(true);
        drawContentOverlay();
      };
      
      img.onerror = () => {
        console.warn("Failed to load cross-origin image on canvas, defaulting to patriotic vector graphics.");
        setUseFallbackDesign(true);
      };

      img.src = selectedPhoto.url;
    }
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    try {
      const mimeType = exportFormat === 'png' ? 'image/png' : 'image/jpeg';
      const ext = exportFormat === 'png' ? 'png' : 'jpg';
      const dataUrl = canvas.toDataURL(mimeType, exportFormat === 'png' ? undefined : 0.9);
      const link = document.createElement('a');
      link.download = isPetition 
        ? `yuvashakti_petition_${aspectRatio}.${ext}`
        : `yuvashakti_campaign_${aspectRatio}.${ext}`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      alert("Due to standard browser security policies regarding cross-origin images, the card could not be directly downloaded. We have saved the formatted campaign text to your clipboard so you can still post easily!");
      handleCopyCaption();
    }
  };

  const handleCopyCaption = () => {
    const url = window.location.origin;
    const campaignText = isPetition
      ? `✊ I just signed the petition: "${customTitle}"! Over ${totalStands.toLocaleString()} citizen voices have already joined. We demand ${petitionCategory ? petitionCategory.toLowerCase() : 'education'} reforms! Sign the mandate here: ${url}`
      : `✊ I just stood in solidarity with Sonam Wangchuk and Abhijeet Dipke in the National Exam Integrity Crusade! Over ${totalStands.toLocaleString()} youth have already registered their support. We demand paper leak solutions and strict rent caps! Vote and voice your concern now at: ${url}`;
    
    navigator.clipboard.writeText(campaignText).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 3000);
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-hidden shadow-2xl flex flex-col">
        
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Share2 className="w-5 h-5 text-pink-500" />
            <div>
              <h2 className="text-sm font-black uppercase text-white font-mono tracking-wider flex items-center gap-1.5">
                Branded social story generator
                <span className="text-[9px] bg-pink-500/25 text-pink-400 border border-pink-500/30 px-2 py-0.5 rounded-full font-bold">
                  {platform.toUpperCase()}
                </span>
              </h2>
              <p className="text-[10px] text-slate-400">Generate a high-fidelity campaign poster instantly with live data</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-lg transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Main Content Container */}
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Left panel: Live Settings Form */}
          <div className="md:col-span-5 space-y-4 text-left">
            
            {/* Aspect Ratio Selector */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono uppercase font-black text-slate-400 flex items-center gap-1">
                📐 Aspect ratio format
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'story', label: 'Story (9:16)', desc: 'Instagram/FB' },
                  { id: 'feed', label: 'Square (1:1)', desc: 'Post/Feed' },
                  { id: 'landscape', label: 'Banner (16:9)', desc: 'Open-Graph' }
                ].map((aspect) => (
                  <button
                    key={aspect.id}
                    onClick={() => setAspectRatio(aspect.id as AspectRatioType)}
                    className={`p-2.5 rounded-xl border text-center transition flex flex-col items-center justify-center cursor-pointer ${
                      aspectRatio === aspect.id 
                        ? 'border-pink-500 bg-pink-500/10 text-white' 
                        : 'border-slate-800 hover:border-slate-700 bg-slate-950/45 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span className="text-[11px] font-bold font-mono">{aspect.label}</span>
                    <span className="text-[8px] opacity-70 mt-0.5">{aspect.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Photo Template Selector */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono uppercase font-black text-slate-400 flex items-center gap-1">
                <ImageIcon className="w-3.5 h-3.5" /> Featured protest photo
              </label>
              <div className="space-y-2">
                {PROTEST_PHOTOS.map((photo) => (
                  <button
                    key={photo.id}
                    disabled={useFallbackDesign}
                    onClick={() => setSelectedPhoto(photo)}
                    className={`w-full p-2.5 rounded-xl border text-left flex items-start gap-3 transition cursor-pointer ${
                      useFallbackDesign
                        ? 'opacity-50 border-slate-800 bg-slate-950/45 text-slate-500'
                        : selectedPhoto.id === photo.id 
                        ? 'border-pink-500 bg-pink-500/10 text-white' 
                        : 'border-slate-800 hover:border-slate-700 bg-slate-950/45 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <img 
                      src={photo.url} 
                      alt={photo.label} 
                      className="w-10 h-10 rounded-lg object-cover bg-slate-800 shrink-0"
                    />
                    <div>
                      <div className="text-[10px] font-extrabold uppercase font-mono">{photo.label}</div>
                      <div className="text-[8px] opacity-70 leading-normal mt-0.5">{photo.description}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Customizable Campaign Title Text */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono uppercase font-black text-slate-400 flex items-center gap-1">
                ✍️ custom title overlay
              </label>
              <textarea
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                maxLength={90}
                rows={3}
                placeholder="Adjust the headline to overlay on the story banner card"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-pink-500 transition resize-none leading-relaxed"
              />
              <div className="text-right text-[8px] text-slate-500 font-mono">
                {customTitle.length}/90 characters max
              </div>
            </div>

            {/* Export File Format (PNG vs JPEG) */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono uppercase font-black text-slate-400 flex items-center gap-1">
                💾 Export File Format
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'png', label: 'PNG (Lossless)', desc: 'High Quality' },
                  { id: 'jpeg', label: 'JPEG (Compressed)', desc: 'Smaller File' }
                ].map((fmt) => (
                  <button
                    key={fmt.id}
                    type="button"
                    onClick={() => setExportFormat(fmt.id as 'png' | 'jpeg')}
                    className={`p-2 rounded-xl border text-center transition flex flex-col items-center justify-center cursor-pointer ${
                      exportFormat === fmt.id 
                        ? 'border-pink-500 bg-pink-500/10 text-white' 
                        : 'border-slate-800 hover:border-slate-700 bg-slate-950/45 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span className="text-[10px] font-bold font-mono">{fmt.label}</span>
                    <span className="text-[8px] opacity-70 mt-0.5">{fmt.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Design Mode toggle (In case of strict CORS fallback) */}
            <div className="flex items-center justify-between p-2.5 bg-slate-950/50 border border-slate-850 rounded-xl">
              <div className="space-y-0.5">
                <div className="text-[9px] font-mono uppercase font-bold text-slate-400">Patriotic Vector Layout</div>
                <div className="text-[8px] text-slate-500 leading-normal">Use beautiful native graphic layout instead of photos</div>
              </div>
              <button
                onClick={() => setUseFallbackDesign(!useFallbackDesign)}
                className={`p-1.5 rounded-lg border text-[9px] font-mono uppercase font-bold transition flex items-center gap-1 cursor-pointer ${
                  useFallbackDesign 
                    ? 'bg-orange-500/20 border-orange-500 text-orange-400' 
                    : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
                }`}
              >
                <RefreshCw className="w-3 h-3" />
                {useFallbackDesign ? 'Enabled' : 'Disabled'}
              </button>
            </div>

          </div>

          {/* Right panel: High Fidelity Live Canvas Rendering Preview */}
          <div className="md:col-span-7 flex flex-col justify-between space-y-4">
            
            {/* Visual Canvas Sandbox */}
            <div className="flex-1 bg-slate-950 rounded-2xl p-4 border border-slate-850 flex items-center justify-center relative overflow-hidden min-h-[300px]">
              
              {/* Invisible hidden canvas which renders actual PNG asset */}
              <canvas 
                ref={canvasRef} 
                className="hidden" 
              />

              {/* Responsive Visual Mirror (Renders high-dpi data source in standard scale) */}
              <div className="relative max-w-full max-h-[380px] overflow-hidden rounded-xl shadow-lg border border-white/10 flex items-center justify-center">
                <img 
                  src={canvasRef.current ? canvasRef.current.toDataURL() : undefined} 
                  alt="Live share card preview" 
                  className={`object-contain max-h-[380px] transition-opacity duration-300 ${
                    isGenerating ? 'opacity-50' : 'opacity-100'
                  }`}
                  style={{
                    aspectRatio: aspectRatio === 'story' ? '9/16' : aspectRatio === 'feed' ? '1/1' : '1.91/1'
                  }}
                />

                {isGenerating && (
                  <div className="absolute inset-0 bg-slate-950/70 flex flex-col items-center justify-center gap-2 text-white">
                    <RefreshCw className="w-6 h-6 text-pink-500 animate-spin" />
                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-300 font-bold">Rendering Poster...</span>
                  </div>
                )}
              </div>

            </div>

            {/* Sharing / Download Action Buttons */}
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handleDownload}
                  className="py-3 bg-pink-600 hover:bg-pink-700 text-white rounded-xl text-xs font-mono font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition cursor-pointer shadow-lg shadow-pink-900/10"
                >
                  <Download className="w-4 h-4" />
                  Download Card
                </button>
                <button
                  onClick={handleCopyCaption}
                  className="py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-mono font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition cursor-pointer border border-slate-700"
                >
                  {isCopied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      Copied Sticker Link
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy Social Msg
                    </>
                  )}
                </button>
              </div>

              {/* IG/FB Story Helper Steps */}
              <div className="p-3 bg-slate-950/45 border border-slate-800/80 rounded-xl text-left space-y-2">
                <h4 className="text-[9px] font-mono text-pink-400 font-bold uppercase tracking-wider flex items-center gap-1">
                  💡 How to make an instant impact on {platform === 'instagram' ? 'Instagram' : 'Facebook'} Story:
                </h4>
                <ol className="text-[10px] text-slate-300 space-y-1 list-decimal pl-4 font-sans leading-relaxed">
                  <li>Click <strong>Download Card</strong> to save the generated image to your device.</li>
                  <li>Click <strong>Copy Social Msg</strong> to copy the ready-to-use campaign link & description.</li>
                  <li>Open {platform === 'instagram' ? 'Instagram' : 'Facebook'}, select your downloaded card, add a <strong>Link Sticker</strong> with: <code className="bg-slate-900 px-1 py-0.5 rounded text-pink-400 font-bold border border-slate-800">{window.location.origin}</code></li>
                  <li>Paste the text, post, and watch your friends stand in solidarity!</li>
                </ol>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
