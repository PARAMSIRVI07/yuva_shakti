/**
 * Helper utility to draw the 'I [Name] stand with Sonam Wangchuk' text,
 * affiliation details, custom statement, and a unique solidarity ID badge
 * onto an HTML5 Canvas element for high-quality, shareable image generation.
 */

export interface SolidarityCardOptions {
  name: string;
  id: string;
  college: string;
  city: string;
  comment: string;
  theme: 'mountain' | 'satyagraha' | 'dark' | 'tricolor' | string;
}

/**
 * Draws the high-resolution solidarity poster elements onto the provided 2D rendering context.
 *
 * @param ctx The Canvas Rendering 2D Context
 * @param options Styling and participant credentials details
 */
export function drawSolidarityCard(
  ctx: CanvasRenderingContext2D,
  options: SolidarityCardOptions
): void {
  const { name, id, college, city, comment, theme } = options;

  // Enable high-quality image smoothing
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // 1. Draw Background Gradient based on theme
  const grad = ctx.createLinearGradient(0, 0, 1080, 1350);
  if (theme === 'mountain') {
    grad.addColorStop(0, '#0f172a'); // slate-900
    grad.addColorStop(0.5, '#020617'); // slate-950
    grad.addColorStop(1, '#0c4a6e'); // sky-900
  } else if (theme === 'satyagraha') {
    grad.addColorStop(0, '#ea580c'); // orange-600
    grad.addColorStop(0.5, '#9a3412'); // orange-800
    grad.addColorStop(1, '#451a03'); // orange-950
  } else if (theme === 'dark') {
    grad.addColorStop(0, '#000000');
    grad.addColorStop(0.5, '#171717'); // neutral-900
    grad.addColorStop(1, '#030303'); // neutral-950
  } else { // tricolor / emerald
    grad.addColorStop(0, '#2e1065'); // purple-950
    grad.addColorStop(0.5, '#022c22'); // emerald-950
    grad.addColorStop(1, '#064e3b'); // emerald-900
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1080, 1350);

  // 2. Draw glowing decorative radial light leaks (overlay)
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const radialGrad = ctx.createRadialGradient(1080, 0, 20, 1080, 0, 700);
  if (theme === 'mountain') {
    radialGrad.addColorStop(0, 'rgba(56, 189, 248, 0.25)'); // sky-400
    radialGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  } else if (theme === 'satyagraha') {
    radialGrad.addColorStop(0, 'rgba(251, 191, 36, 0.3)'); // amber-400
    radialGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  } else {
    radialGrad.addColorStop(0, 'rgba(219, 39, 119, 0.18)'); // pink-600
    radialGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  }
  ctx.fillStyle = radialGrad;
  ctx.fillRect(0, 0, 1080, 1350);
  ctx.restore();

  // 3. Draw elegant thick outer border line
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 14;
  ctx.strokeRect(40, 40, 1000, 1270);

  // Helper for rounded rectangles
  const drawRoundedRect = (x: number, y: number, w: number, h: number, r: number) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  };

  // Draw Movement Header badge on the left
  ctx.fillStyle = 'rgba(245, 158, 11, 0.15)'; // amber-500 with opacity
  ctx.strokeStyle = 'rgba(245, 158, 11, 0.4)';
  ctx.lineWidth = 2;
  drawRoundedRect(80, 90, 260, 48, 10);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#fbbf24'; // amber-400
  ctx.font = '900 12px "Courier New", monospace, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SOLIDARITY COALITION', 210, 119);

  // Top main brand slogan
  ctx.fillStyle = '#94a3b8'; // slate-400
  ctx.font = 'bold 15px "Courier New", monospace, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('#YUVASHAKTI DEMOCRATIC MOVEMENT', 80, 178);

  // Participant ID Card badge on the right
  ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  drawRoundedRect(740, 90, 260, 52, 26);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 16px "Courier New", monospace, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(id, 870, 122);

  // 4. Central Content: Participant Declaration
  ctx.fillStyle = '#fbbf24'; // amber-400
  ctx.font = 'bold 14px "Courier New", monospace, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('ADVOCACY DECLARATION', 80, 310);

  // "I, [Name]" text
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 48px "Inter", sans-serif';
  ctx.fillText('I, ' + (name || 'Verified Aspirant'), 80, 385);

  // STAND WITH SONAM WANGCHUK text
  const textGrad = ctx.createLinearGradient(80, 0, 980, 0);
  textGrad.addColorStop(0, '#f97316'); // orange-500
  textGrad.addColorStop(0.5, '#f43f5e'); // rose-500
  textGrad.addColorStop(1, '#fbbf24'); // amber-400
  ctx.fillStyle = textGrad;
  ctx.font = 'italic 900 60px "Inter", sans-serif';
  ctx.fillText('STAND WITH SONAM WANGCHUK', 80, 470);

  // Separator bar
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(80, 520);
  ctx.lineTo(1000, 520);
  ctx.stroke();

  // 5. Affiliation details
  ctx.fillStyle = '#94a3b8'; // slate-400
  ctx.font = '500 13px "Courier New", monospace';
  ctx.fillText('AFFILIATION & INSTITUTION', 80, 565);

  // Institution/College Title
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 22px "Inter", sans-serif';
  ctx.fillText(college || 'Student Union Member', 80, 605);

  // Location Info
  ctx.fillStyle = '#fbbf24'; // amber-400
  ctx.font = '700 16px "Inter", sans-serif';
  ctx.fillText('📍 ' + (city || 'India'), 80, 645);

  // Separator bar 2
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.beginPath();
  ctx.moveTo(80, 685);
  ctx.lineTo(1000, 685);
  ctx.stroke();

  // 6. Custom message box / quote
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  drawRoundedRect(80, 725, 920, 200, 24);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.stroke();

  // Draw support statement quote marks and wrapped text
  ctx.fillStyle = '#e2e8f0'; // slate-200
  ctx.font = 'italic 500 22px "Inter", sans-serif';
  ctx.textAlign = 'center';

  // Function to wrap text helper
  const wrapText = (
    context: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    maxWidth: number,
    lineHeight: number
  ) => {
    const words = text.split(' ');
    let line = '';
    let currentY = y;
    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = context.measureText(testLine);
      const testWidth = metrics.width;
      if (testWidth > maxWidth && n > 0) {
        context.fillText(line, x, currentY);
        line = words[n] + ' ';
        currentY += lineHeight;
      } else {
        line = testLine;
      }
    }
    context.fillText(line, x, currentY);
  };

  const quoteText = `"${comment || 'Together we demand systemic accountability, strict anti-leak enforcement, and safe basements.'}"`;
  wrapText(ctx, quoteText, 540, 810, 820, 36);

  // 7. Footer section
  ctx.textAlign = 'left';
  ctx.fillStyle = '#64748b'; // slate-500
  ctx.font = 'bold 12px "Courier New", monospace';
  ctx.fillText('OFFICIAL MOVEMENT CREDENTIAL', 80, 1145);

  ctx.fillStyle = '#f8fafc'; // slate-50
  ctx.font = '800 18px "Inter", sans-serif';
  ctx.fillText('✊ SECMOL & YUVASHAKTI COALITION', 80, 1180);

  // Satyagraha Stamp badge on bottom right
  ctx.fillStyle = 'rgba(244, 63, 94, 0.1)'; // rose-500/10
  ctx.strokeStyle = 'rgba(244, 63, 94, 0.3)';
  drawRoundedRect(720, 1125, 280, 65, 12);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#f43f5e'; // rose-500
  ctx.font = 'black 15px "Courier New", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('✊ SATYAGRAHA VERIFIED', 860, 1163);
}

/**
 * Creates a high-resolution solidarity poster from parameters and returns its PNG Data URL.
 *
 * @param options Styling and participant credentials details
 * @returns Base64 image data URL
 */
export function createSolidarityCardDataUrl(options: SolidarityCardOptions): string {
  // Create an offscreen high-resolution canvas
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not create offscreen canvas 2D rendering context');
  }

  // Draw the components using our shared helper function
  drawSolidarityCard(ctx, options);

  return canvas.toDataURL('image/png');
}
