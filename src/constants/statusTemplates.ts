import photoCafeWood from '../assets/images/status_cafe_wood_1798645738216.jpg';
import photoLeatherDesk from '../assets/images/status_leather_desk_1798645739259.jpg';
import photoMarigoldBokeh from '../assets/images/status_marigold_bokeh_1798645739498.jpg';
import photoWhiteMarble from '../assets/images/status_white_marble_1798645739348.jpg';
import photoBrushedGold from '../assets/status/status_brushed_gold.jpg';
import photoNightCity from '../assets/images/status_night_city_bokeh_1798645739379.jpg';
import photoLinenTexture from '../assets/status/status_linen_texture.jpg';
import photoEmeraldLeaf from '../assets/status/status_emerald_leaf.jpg';
import photoStudioConcrete from '../assets/status/status_studio_concrete.jpg';
import photoAmberSunset from '../assets/images/status_amber_sunset_1798645739537.jpg';

export interface StatusPhotoTemplate {
  id: string;
  name: string;
  nameHi: string;
  imageUrl: string;
  scrimTop: string;
  scrimBottom: string;
  textColor: string;
  accentColor: string;
  footerColor: string;
  isLight: boolean;
  frameStyle: 'editorial' | 'gold-hairline' | 'festive' | 'minimal' | 'corners' | 'double';
}

export const STATUS_TEMPLATES: StatusPhotoTemplate[] = [
  {
    id: 'cafe-wood',
    name: 'Warm Café Wood',
    nameHi: 'वॉर्म कैफ़े वुड',
    imageUrl: photoCafeWood,
    scrimTop: 'rgba(28, 16, 8, 0.34)',
    scrimBottom: 'rgba(18, 10, 4, 0.68)',
    textColor: '#fffbeb',
    accentColor: '#fbbf24',
    footerColor: '#fde68a',
    isLight: false,
    frameStyle: 'editorial',
  },
  {
    id: 'leather-desk',
    name: 'Dark Leather Desk',
    nameHi: 'डार्क लेदर डेस्क',
    imageUrl: photoLeatherDesk,
    scrimTop: 'rgba(12, 8, 5, 0.25)',
    scrimBottom: 'rgba(8, 5, 3, 0.58)',
    textColor: '#fef3c7',
    accentColor: '#f59e0b',
    footerColor: '#fde68a',
    isLight: false,
    frameStyle: 'gold-hairline',
  },
  {
    id: 'marigold-bokeh',
    name: 'Marigold Festive Bokeh',
    nameHi: 'गेंदा उत्सव बोकेह',
    imageUrl: photoMarigoldBokeh,
    scrimTop: 'rgba(38, 12, 2, 0.42)',
    scrimBottom: 'rgba(26, 6, 2, 0.78)',
    textColor: '#fffbeb',
    accentColor: '#fbbf24',
    footerColor: '#fed7aa',
    isLight: false,
    frameStyle: 'festive',
  },
  {
    id: 'white-marble',
    name: 'Sunlit White Marble',
    nameHi: 'सनलिट व्हाइट मार्बल',
    imageUrl: photoWhiteMarble,
    scrimTop: 'rgba(255, 255, 255, 0.26)',
    scrimBottom: 'rgba(248, 250, 252, 0.62)',
    textColor: '#0f172a',
    accentColor: '#b45309',
    footerColor: '#334155',
    isLight: true,
    frameStyle: 'minimal',
  },
  {
    id: 'brushed-gold',
    name: 'Brushed Gold Metal',
    nameHi: 'ब्रश्ड गोल्ड मेटल',
    imageUrl: photoBrushedGold,
    scrimTop: 'rgba(24, 16, 4, 0.25)',
    scrimBottom: 'rgba(14, 10, 2, 0.62)',
    textColor: '#fffbeb',
    accentColor: '#fcd34d',
    footerColor: '#fde68a',
    isLight: false,
    frameStyle: 'double',
  },
  {
    id: 'night-city',
    name: 'Night City Bokeh',
    nameHi: 'नाइट सिटी बोकेह',
    imageUrl: photoNightCity,
    scrimTop: 'rgba(4, 10, 24, 0.35)',
    scrimBottom: 'rgba(3, 8, 20, 0.7)',
    textColor: '#f8fafc',
    accentColor: '#38bdf8',
    footerColor: '#bae6fd',
    isLight: false,
    frameStyle: 'corners',
  },
  {
    id: 'linen-texture',
    name: 'Natural Linen Texture',
    nameHi: 'नेचुरल लिनन टेक्सचर',
    imageUrl: photoLinenTexture,
    scrimTop: 'rgba(250, 246, 240, 0.22)',
    scrimBottom: 'rgba(232, 224, 212, 0.56)',
    textColor: '#292524',
    accentColor: '#92400e',
    footerColor: '#57534e',
    isLight: true,
    frameStyle: 'editorial',
  },
  {
    id: 'emerald-leaf',
    name: 'Emerald Leaf Shadow',
    nameHi: 'एमरल्ड लीफ शैडो',
    imageUrl: photoEmeraldLeaf,
    scrimTop: 'rgba(2, 20, 14, 0.28)',
    scrimBottom: 'rgba(1, 14, 10, 0.62)',
    textColor: '#ecfdf5',
    accentColor: '#34d399',
    footerColor: '#a7f3d0',
    isLight: false,
    frameStyle: 'corners',
  },
  {
    id: 'studio-concrete',
    name: 'Studio Matte Concrete',
    nameHi: 'स्टूडियो मैट कंक्रीट',
    imageUrl: photoStudioConcrete,
    scrimTop: 'rgba(10, 12, 16, 0.28)',
    scrimBottom: 'rgba(6, 8, 12, 0.62)',
    textColor: '#f8fafc',
    accentColor: '#fbbf24',
    footerColor: '#cbd5e1',
    isLight: false,
    frameStyle: 'minimal',
  },
  {
    id: 'amber-sunset',
    name: 'Warm Amber Sunset',
    nameHi: 'वॉर्म एम्बर सनसेट',
    imageUrl: photoAmberSunset,
    scrimTop: 'rgba(30, 16, 24, 0.34)',
    scrimBottom: 'rgba(22, 10, 6, 0.72)',
    textColor: '#fffbeb',
    accentColor: '#fdba74',
    footerColor: '#fed7aa',
    isLight: false,
    frameStyle: 'gold-hairline',
  },
];

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = text.split('\n');
  const lines: string[] = [];

  for (const para of paragraphs) {
    if (!para.trim()) {
      lines.push('');
      continue;
    }
    const words = para.split(/\s+/);
    let current = words[0] ?? '';
    for (let i = 1; i < words.length; i++) {
      const candidate = `${current} ${words[i]}`;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        lines.push(current);
        current = words[i];
      }
    }
    lines.push(current);
  }
  return lines;
}

function drawFrameOverlay(
  ctx: CanvasRenderingContext2D,
  tpl: StatusPhotoTemplate,
  W: number,
  H: number
) {
  ctx.save();
  ctx.strokeStyle = tpl.accentColor;

  if (tpl.frameStyle === 'gold-hairline') {
    ctx.globalAlpha = 0.62;
    ctx.lineWidth = 4;
    ctx.strokeRect(56, 56, W - 112, H - 112);
    ctx.globalAlpha = 0.25;
    ctx.lineWidth = 2;
    ctx.strokeRect(76, 76, W - 152, H - 152);
  } else if (tpl.frameStyle === 'double') {
    ctx.globalAlpha = 0.72;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(48, 48, W - 96, H - 96, 36);
    ctx.stroke();
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(72, 72, W - 144, H - 144, 24);
    ctx.stroke();
  } else if (tpl.frameStyle === 'corners') {
    ctx.globalAlpha = 0.85;
    ctx.lineWidth = 7;
    const m = 64;
    const len = 96;
    ctx.beginPath();
    ctx.moveTo(m, m + len); ctx.lineTo(m, m); ctx.lineTo(m + len, m);
    ctx.moveTo(W - m - len, m); ctx.lineTo(W - m, m); ctx.lineTo(W - m, m + len);
    ctx.moveTo(m, H - m - len); ctx.lineTo(m, H - m); ctx.lineTo(m + len, H - m);
    ctx.moveTo(W - m - len, H - m); ctx.lineTo(W - m, H - m); ctx.lineTo(W - m, H - m - len);
    ctx.stroke();
  } else if (tpl.frameStyle === 'festive') {
    ctx.globalAlpha = 0.72;
    ctx.lineWidth = 4;
    ctx.strokeRect(58, 58, W - 116, H - 116);
    ctx.fillStyle = tpl.accentColor;
    const corners = [
      [58, 58], [W - 58, 58], [58, H - 58], [W - 58, H - 58],
    ];
    for (const [cx, cy] of corners) {
      ctx.beginPath();
      ctx.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (tpl.frameStyle === 'editorial') {
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(96, 150); ctx.lineTo(W - 96, 150);
    ctx.moveTo(96, H - 220); ctx.lineTo(W - 96, H - 220);
    ctx.stroke();
  } else {
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 120, 220); ctx.lineTo(W / 2 + 120, 220);
    ctx.stroke();
  }

  ctx.restore();
}

export function renderPhotoStatusCard(
  ctx: CanvasRenderingContext2D,
  tpl: StatusPhotoTemplate,
  bgImage: HTMLImageElement | null,
  quoteText: string,
  footerText: string,
  isHindi: boolean
) {
  const W = 1080;
  const H = 1920;

  // 1. Background photography (cover-fit)
  if (bgImage && bgImage.complete && bgImage.naturalWidth > 0) {
    const imgRatio = bgImage.naturalWidth / bgImage.naturalHeight;
    const canvasRatio = W / H;
    let dw = W;
    let dh = H;
    let dx = 0;
    let dy = 0;
    if (imgRatio > canvasRatio) {
      dw = H * imgRatio;
      dx = (W - dw) / 2;
    } else {
      dh = W / imgRatio;
      dy = (H - dh) / 2;
    }
    ctx.drawImage(bgImage, dx, dy, dw, dh);
  } else {
    ctx.fillStyle = tpl.isLight ? '#ede8e0' : '#12100e';
    ctx.fillRect(0, 0, W, H);
  }

  // 2. Measured contrast scrim for guaranteed text legibility
  const scrim = ctx.createLinearGradient(0, 0, 0, H);
  scrim.addColorStop(0, tpl.scrimTop);
  scrim.addColorStop(0.5, tpl.isLight ? 'rgba(255,255,255,0.42)' : 'rgba(6,6,8,0.48)');
  scrim.addColorStop(1, tpl.scrimBottom);
  ctx.fillStyle = scrim;
  ctx.fillRect(0, 0, W, H);

  // 3. Soft center frosted glass card behind quote on dark/light photos
  ctx.save();
  ctx.fillStyle = tpl.isLight ? 'rgba(255, 255, 255, 0.54)' : 'rgba(8, 8, 12, 0.42)';
  ctx.strokeStyle = tpl.isLight ? 'rgba(15, 23, 42, 0.16)' : 'rgba(255, 255, 255, 0.2)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(96, 540, W - 192, 820, 44);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // 4. Frame geometry overlay
  drawFrameOverlay(ctx, tpl, W, H);

  // 5. Accent quote mark above text
  ctx.save();
  ctx.fillStyle = tpl.accentColor;
  ctx.textAlign = 'center';
  ctx.font = '700 132px Georgia, serif';
  ctx.globalAlpha = 0.85;
  ctx.fillText('“', W / 2, 680);
  ctx.restore();

  // 6. Quote / Offer Text
  const displayQuote =
    quoteText.trim() ||
    (isHindi ? 'आज का विशेष ऑफ़र!' : 'Your Message Here');

  ctx.save();
  ctx.fillStyle = tpl.textColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 62px "Outfit", "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif';
  if (!tpl.isLight) {
    ctx.shadowColor = 'rgba(0,0,0,0.45)';
    ctx.shadowBlur = 18;
  }

  const lines = wrapTextLines(ctx, displayQuote, W - 300);
  const lineHeight = 88;
  const maxLines = 6;
  const shown = lines.slice(0, maxLines);
  const startY = 980 - ((shown.length - 1) * lineHeight) / 2;

  shown.forEach((line, idx) => {
    ctx.fillText(line, W / 2, startY + idx * lineHeight);
  });
  ctx.restore();

  // 7. Decorative divider under quote
  ctx.save();
  ctx.fillStyle = tpl.accentColor;
  ctx.beginPath();
  ctx.roundRect(W / 2 - 72, 1264, 144, 6, 3);
  ctx.fill();
  ctx.restore();

  // 8. Sender / Shop Footer
  const footer = footerText.trim();
  if (footer) {
    ctx.save();
    ctx.fillStyle = tpl.footerColor;
    ctx.textAlign = 'center';
    ctx.font = '600 38px "Plus Jakarta Sans", "Noto Sans Devanagari", sans-serif';
    ctx.fillText(footer.slice(0, 48), W / 2, 1740);
    ctx.restore();
  }

  // 9. Quiet subtle brand stamp at bottom
  ctx.save();
  ctx.fillStyle = tpl.footerColor;
  ctx.globalAlpha = 0.65;
  ctx.textAlign = 'center';
  ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('QuickWA Studio • RR Tech Labs', W / 2, 1815);
  ctx.restore();
}
