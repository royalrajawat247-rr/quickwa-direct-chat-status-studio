import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Image as ImageIcon,
  Layers,
  Play,
  RotateCcw,
  RotateCw,
  Sparkles,
  Square,
  Upload,
} from 'lucide-react';
import {
  renderPhotoStatusCard,
  STATUS_TEMPLATES,
} from '../constants/statusTemplates';
import { TranslationBundle } from '../constants/translations';

interface StatusTabProps {
  t: TranslationBundle;
  onHaptic?: () => void;
}

type StatusMode = 'card' | 'sticker';
type StickerShape = 'circle' | 'rounded';

const STICKER_BORDER_SWATCHES = [
  '#ffffff',
  '#10b981',
  '#fbbf24',
  '#f43f5e',
  '#38bdf8',
  '#0f172a',
];

export const StatusTab: React.FC<StatusTabProps> = ({ t, onHaptic }) => {
  const isHindi = t.tabs.status === 'स्टेटस';
  const [mode, setMode] = useState<StatusMode>('card');

  // 10 swipeable photography-backed status templates
  const [templateIndex, setTemplateIndex] = useState(0);
  const currentTemplate = STATUS_TEMPLATES[templateIndex];
  const [quoteText, setQuoteText] = useState(
    'Flat 20% Off Today Only!\nWalk in or message directly on WhatsApp.'
  );
  const [footerText, setFooterText] = useState('RR Tech Labs · Open 10 AM – 8 PM');
  const exportCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const loadedPhotosRef = useRef<Record<string, HTMLImageElement>>({});
  const touchStartXRef = useRef<number | null>(null);

  // Preload all 10 photo assets for instant 1080x1920 PNG export
  useEffect(() => {
    STATUS_TEMPLATES.forEach((tpl) => {
      if (loadedPhotosRef.current[tpl.id]) return;
      const img = new Image();
      img.decoding = 'async';
      img.src = tpl.imageUrl;
      loadedPhotosRef.current[tpl.id] = img;
    });
  }, []);

  // 512x512 Sticker Creator state
  const [stickerSrc, setStickerSrc] = useState<string | null>(null);
  const [stickerShape, setStickerShape] = useState<StickerShape>('circle');
  const [borderColor, setBorderColor] = useState('#ffffff');
  const [borderWidth, setBorderWidth] = useState(14);
  const [stickerZoom, setStickerZoom] = useState(1);
  const [stickerRotation, setStickerRotation] = useState(0);
  const [previewMotion, setPreviewMotion] = useState(false);
  const stickerCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const loadedStickerImgRef = useRef<HTMLImageElement | null>(null);

  const handlePrevTemplate = () => {
    onHaptic?.();
    setTemplateIndex((prev) => (prev - 1 + STATUS_TEMPLATES.length) % STATUS_TEMPLATES.length);
  };

  const handleNextTemplate = () => {
    onHaptic?.();
    setTemplateIndex((prev) => (prev + 1) % STATUS_TEMPLATES.length);
  };

  const handlePreviewTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handlePreviewTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) > 36) {
      if (deltaX < 0) handleNextTemplate();
      else handlePrevTemplate();
    }
  };

  // Export active photo template at full 1080x1920 PNG
  const handleDownloadCard = async () => {
    onHaptic?.();
    const canvas = exportCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 1080;
    canvas.height = 1920;

    let bgImg = loadedPhotosRef.current[currentTemplate.id] ?? null;
    if (!bgImg || !bgImg.complete || bgImg.naturalWidth === 0) {
      bgImg = await new Promise<HTMLImageElement>((resolve) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => resolve(img);
        img.src = currentTemplate.imageUrl;
      });
      loadedPhotosRef.current[currentTemplate.id] = bgImg;
    }

    renderPhotoStatusCard(ctx, currentTemplate, bgImg, quoteText, footerText, isHindi);
    const link = document.createElement('a');
    link.download = `quickwa-status-${currentTemplate.id}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  // Render 512x512 Sticker PNG
  const drawStickerCanvas = () => {
    const canvas = stickerCanvasRef.current;
    const img = loadedStickerImgRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const S = 512;
    canvas.width = S;
    canvas.height = S;
    ctx.clearRect(0, 0, S, S);
    if (!img) return;

    const pad = Math.max(12, borderWidth + 8);
    const innerSize = S - pad * 2;
    const radius = stickerShape === 'circle' ? innerSize / 2 : 92;

    const buildPath = (inset: number) => {
      const x = pad + inset;
      const y = pad + inset;
      const w = innerSize - inset * 2;
      const h = innerSize - inset * 2;
      const r = Math.max(0, radius - inset);
      ctx.beginPath();
      if (stickerShape === 'circle') {
        ctx.arc(S / 2, S / 2, w / 2, 0, Math.PI * 2);
      } else {
        ctx.roundRect(x, y, w, h, r);
      }
      ctx.closePath();
    };

    ctx.save();
    buildPath(0);
    ctx.clip();

    const imgRatio = img.width / img.height;
    let drawW = innerSize * stickerZoom;
    let drawH = innerSize * stickerZoom;
    if (imgRatio > 1) drawW = drawH * imgRatio;
    else drawH = drawW / imgRatio;

    ctx.translate(S / 2, S / 2);
    ctx.rotate((stickerRotation * Math.PI) / 180);
    ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.restore();

    if (borderWidth > 0) {
      ctx.save();
      buildPath(0);
      ctx.lineWidth = borderWidth;
      ctx.strokeStyle = borderColor;
      ctx.stroke();
      ctx.restore();
    }
  };

  useEffect(() => {
    if (mode === 'sticker') drawStickerCanvas();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, stickerSrc, stickerShape, borderColor, borderWidth, stickerZoom, stickerRotation]);

  useEffect(() => {
    return () => {
      if (stickerSrc) URL.revokeObjectURL(stickerSrc);
    };
  }, [stickerSrc]);

  const handleStickerUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (stickerSrc) URL.revokeObjectURL(stickerSrc);
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      loadedStickerImgRef.current = img;
      setStickerSrc(objectUrl);
      drawStickerCanvas();
    };
    img.src = objectUrl;
  };

  const handleDownloadSticker = () => {
    onHaptic?.();
    const canvas = stickerCanvasRef.current;
    if (!canvas || !loadedStickerImgRef.current) return;
    const link = document.createElement('a');
    link.download = `quickwa-sticker-${stickerShape}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="space-y-3">
      {/* Offscreen 1080x1920 export canvas */}
      <canvas ref={exportCanvasRef} className="hidden" aria-hidden="true" />

      {/* Header + 3D Glossy 2-column sub-tab pills */}
      <div className="rr-frosted rounded-2xl p-3">
        <div className="mb-2.5">
          <h2 className="bg-gradient-to-r from-amber-300 via-emerald-300 to-sky-300 bg-clip-text text-[17px] font-bold tracking-tight text-transparent sm:text-[19px]">
            {t.status.heading}
          </h2>
          <p className="mt-0.5 text-xs text-slate-400">
            {isHindi
              ? '10 रियल फ़ोटो 1080×1920 स्टेटस कार्ड और 512×512 पारदर्शी स्टिकर।'
              : '10 realistic photography 1080×1920 status cards & 512×512 stickers.'}
          </p>
        </div>

        <div className="grid w-full grid-cols-2 gap-1.5 rounded-xl border border-white/10 bg-black/55 p-1">
          <button
            type="button"
            onClick={() => {
              onHaptic?.();
              setMode('card');
            }}
            data-testid="status-mode-card"
            className={`btn-3d inline-flex min-w-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-2 text-[11px] font-bold sm:text-xs ${
              mode === 'card'
                ? 'btn-3d-emerald'
                : 'btn-3d-glass border border-white/10 text-slate-200'
            }`}
          >
            <Layers width={16} height={16} className="relative z-10 h-3.5 w-3.5 shrink-0" />
            <span className="relative z-10 truncate">{t.status.modeCard}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onHaptic?.();
              setMode('sticker');
            }}
            data-testid="status-mode-sticker"
            className={`btn-3d inline-flex min-w-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-2 text-[11px] font-bold sm:text-xs ${
              mode === 'sticker'
                ? 'btn-3d-amber'
                : 'btn-3d-glass border border-white/10 text-slate-200'
            }`}
          >
            <Sparkles width={16} height={16} className="relative z-10 h-3.5 w-3.5 shrink-0" />
            <span className="relative z-10 truncate">{t.status.modeSticker}</span>
          </button>
        </div>
      </div>

      {mode === 'card' ? (
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
          <section className="rr-frosted rounded-2xl p-3 sm:p-3.5 lg:col-span-7">
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="text-[11px] font-semibold text-slate-300">
                {isHindi ? '10 रियल फ़ोटो टेम्पलेट्स' : '10 Photo Templates'}
              </p>
              <span className="font-mono-tabular rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                {templateIndex + 1} / {STATUS_TEMPLATES.length}
              </span>
            </div>

            {/* Real photo thumbnail theme pills */}
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-2">
              {STATUS_TEMPLATES.map((tpl, idx) => {
                const active = idx === templateIndex;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => {
                      onHaptic?.();
                      setTemplateIndex(idx);
                    }}
                    data-testid={`status-tpl-${tpl.id}`}
                    className={`btn-3d flex min-h-[42px] min-w-0 cursor-pointer items-center gap-2 rounded-xl border px-2 py-1.5 text-left text-[11px] font-bold ${
                      active
                        ? 'border-emerald-400 bg-emerald-500/20 text-white shadow-[0_0_12px_rgba(52,211,153,0.28)]'
                        : 'btn-3d-glass border-white/15 text-slate-200 hover:border-white/30'
                    }`}
                  >
                    <img
                      src={tpl.imageUrl}
                      alt={tpl.name}
                      className="relative z-10 h-7 w-7 shrink-0 rounded-lg border border-white/25 object-cover"
                    />
                    <span className="relative z-10 truncate">
                      {idx + 1}. {isHindi ? tpl.nameHi : tpl.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-3">
              <label
                htmlFor="status-quote-input"
                className="mb-1 block text-[11px] font-semibold text-slate-300"
              >
                {t.status.quoteLabel}
              </label>
              <textarea
                id="status-quote-input"
                rows={3}
                value={quoteText}
                onChange={(e) => setQuoteText(e.target.value)}
                placeholder={t.status.quotePlaceholder}
                data-testid="status-quote-input"
                className="w-full resize-y rounded-xl border border-white/15 bg-black/55 px-3 py-2 text-[13px] text-slate-100 placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
              />
            </div>

            <div className="mt-2.5">
              <label
                htmlFor="status-footer-input"
                className="mb-1 block text-[11px] font-semibold text-slate-300"
              >
                {t.status.footerLabel}
              </label>
              <input
                id="status-footer-input"
                type="text"
                value={footerText}
                onChange={(e) => setFooterText(e.target.value)}
                placeholder={t.status.footerPlaceholder}
                className="h-10 w-full rounded-xl border border-white/15 bg-black/55 px-3 text-[13px] text-slate-100 placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={handleDownloadCard}
              data-testid="download-status-png"
              className="btn-3d btn-3d-emerald mt-3 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2 text-[13px] font-bold"
            >
              <Download width={16} height={16} className="relative z-10" />
              <span className="relative z-10">{t.status.downloadPng}</span>
            </button>
          </section>

          {/* HD 9:16 Portrait Smooth Horizontal Swipe Carousel */}
          <section className="rr-frosted flex flex-col items-center justify-center rounded-2xl p-3 sm:p-3.5 lg:col-span-5">
            <div className="mb-2 flex w-full items-center justify-between gap-2 text-[11px] text-slate-400">
              <span>{t.status.exportSpec}</span>
              <span
                data-testid="status-template-counter"
                className="font-mono-tabular rounded-full border border-white/15 bg-black/60 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300"
              >
                {templateIndex + 1} / {STATUS_TEMPLATES.length}
              </span>
            </div>

            <div
              onTouchStart={handlePreviewTouchStart}
              onTouchEnd={handlePreviewTouchEnd}
              className="relative flex w-full items-center justify-center px-10 py-1"
            >
              {/* Left Arrow */}
              <button
                type="button"
                onClick={handlePrevTemplate}
                aria-label="Previous template"
                data-testid="status-prev-btn"
                className="btn-3d btn-3d-glass absolute left-0 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/30 text-white backdrop-blur-md"
              >
                <ChevronLeft width={20} height={20} strokeWidth={2.5} className="relative z-10" />
              </button>

              {/* Smooth Sliding 9:16 Viewport */}
              <div className="w-full max-w-[234px] overflow-hidden rounded-2xl border border-white/20 bg-black shadow-2xl">
                <div
                  data-testid="status-carousel-track"
                  className="flex transition-transform duration-300 ease-out"
                  style={{ transform: `translateX(-${templateIndex * 100}%)` }}
                >
                  {STATUS_TEMPLATES.map((tpl) => (
                    <div
                      key={tpl.id}
                      className="relative aspect-[9/16] w-full shrink-0 overflow-hidden select-none"
                    >
                      <img
                        src={tpl.imageUrl}
                        alt={tpl.name}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background: `linear-gradient(to bottom, ${tpl.scrimTop}, ${
                            tpl.isLight ? 'rgba(255,255,255,0.42)' : 'rgba(6,6,8,0.48)'
                          }, ${tpl.scrimBottom})`,
                        }}
                      />
                      {/* Subtle Frame Decoration */}
                      <div
                        className="pointer-events-none absolute inset-3 rounded-xl"
                        style={{
                          border: `1px solid ${tpl.accentColor}`,
                          opacity: 0.55,
                        }}
                      />
                      {/* Center Frosted Quote Panel */}
                      <div className="absolute inset-x-4 top-1/2 flex -translate-y-1/2 flex-col items-center justify-center rounded-2xl px-3 py-5 text-center backdrop-blur-[2px]"
                        style={{
                          backgroundColor: tpl.isLight ? 'rgba(255,255,255,0.56)' : 'rgba(8,8,12,0.44)',
                          border: tpl.isLight ? '1px solid rgba(15,23,42,0.16)' : '1px solid rgba(255,255,255,0.2)',
                        }}
                      >
                        <span
                          className="mb-0.5 font-serif text-3xl leading-none font-bold"
                          style={{ color: tpl.accentColor }}
                        >
                          “
                        </span>
                        <p
                          className="whitespace-pre-line text-[12px] leading-snug font-bold"
                          style={{ color: tpl.textColor }}
                        >
                          {quoteText.trim() || (isHindi ? 'आज का विशेष ऑफ़र!' : 'Your Message Here')}
                        </p>
                        <span
                          className="mt-2.5 h-1 w-8 rounded-full"
                          style={{ backgroundColor: tpl.accentColor }}
                        />
                      </div>

                      {/* Bottom Footer */}
                      <div className="absolute inset-x-3 bottom-4 text-center">
                        <p
                          className="truncate text-[9px] font-semibold"
                          style={{ color: tpl.footerColor }}
                        >
                          {footerText.trim() || 'QuickWA Studio • RR Tech Labs'}
                        </p>
                        <p
                          className="mt-0.5 text-[7px] opacity-65"
                          style={{ color: tpl.footerColor }}
                        >
                          QuickWA Studio • RR Tech Labs
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Arrow */}
              <button
                type="button"
                onClick={handleNextTemplate}
                aria-label="Next template"
                data-testid="status-next-btn"
                className="btn-3d btn-3d-glass absolute right-0 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/30 text-white backdrop-blur-md"
              >
                <ChevronRight width={20} height={20} strokeWidth={2.5} className="relative z-10" />
              </button>
            </div>

            {/* 1 / 10 Indicator Dots */}
            <div className="mt-2.5 flex items-center justify-center gap-1.5" data-testid="status-carousel-dots">
              {STATUS_TEMPLATES.map((tpl, idx) => (
                <button
                  key={tpl.id}
                  type="button"
                  aria-label={`Select ${tpl.name}`}
                  onClick={() => {
                    onHaptic?.();
                    setTemplateIndex(idx);
                  }}
                  className={`h-2 cursor-pointer rounded-full transition-all duration-200 ${
                    idx === templateIndex
                      ? 'w-5 bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)]'
                      : 'w-2 bg-white/25 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>

            <p className="mt-2 text-center text-[11px] font-semibold text-slate-200">
              {isHindi ? currentTemplate.nameHi : currentTemplate.name}
            </p>
            <p className="font-mono-tabular text-[10px] text-slate-500">1080 × 1920 PNG</p>
          </section>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
          <section className="rr-frosted rounded-2xl p-3 sm:p-3.5 lg:col-span-7">
            <h3 className="bg-gradient-to-r from-amber-300 to-pink-300 bg-clip-text text-sm font-bold text-transparent">
              {t.status.stickerHeading}
            </h3>
            <p className="mt-0.5 text-xs text-slate-400">{t.status.stickerSubheading}</p>

            <div className="mt-2.5">
              <label className="btn-3d btn-3d-glass inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-emerald-400/60 bg-emerald-500/10 px-3 py-2 text-xs font-bold text-emerald-200">
                <Upload width={16} height={16} className="relative z-10" />
                <span className="relative z-10">{stickerSrc ? t.status.changeImage : t.status.uploadImage}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleStickerUpload}
                  data-testid="sticker-file-input"
                  className="sr-only"
                />
              </label>
            </div>

            <div className="mt-3">
              <p className="mb-1.5 text-[11px] font-semibold text-slate-300">
                {t.status.shapeLabel}
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setStickerShape('circle')}
                  className={`btn-3d min-h-[38px] cursor-pointer rounded-xl border px-3 text-xs font-bold ${
                    stickerShape === 'circle'
                      ? 'btn-3d-amber border-amber-300/60'
                      : 'btn-3d-glass border-white/15 text-slate-200'
                  }`}
                >
                  <span className="relative z-10">{t.status.shapeCircle}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStickerShape('rounded')}
                  className={`btn-3d min-h-[38px] cursor-pointer rounded-xl border px-3 text-xs font-bold ${
                    stickerShape === 'rounded'
                      ? 'btn-3d-amber border-amber-300/60'
                      : 'btn-3d-glass border-white/15 text-slate-200'
                  }`}
                >
                  <span className="relative z-10">{t.status.shapeRounded}</span>
                </button>
              </div>
            </div>

            <div className="mt-3">
              <p className="mb-1.5 text-[11px] font-semibold text-slate-300">
                {t.status.borderColorLabel}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {STICKER_BORDER_SWATCHES.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    aria-label={`Border ${hex}`}
                    onClick={() => setBorderColor(hex)}
                    className={`h-8 w-8 cursor-pointer rounded-full border-2 transition-transform active:scale-95 ${
                      borderColor.toLowerCase() === hex
                        ? 'scale-110 border-emerald-400'
                        : 'border-slate-600'
                    }`}
                    style={{ backgroundColor: hex }}
                  />
                ))}
                <label className="flex h-8 cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-black/55 px-2 text-[11px] text-slate-300">
                  <input
                    type="color"
                    value={borderColor}
                    onChange={(e) => setBorderColor(e.target.value)}
                    className="h-4 w-4 cursor-pointer border-0 bg-transparent p-0"
                  />
                  <span className="font-mono-tabular uppercase">{borderColor}</span>
                </label>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <div className="mb-1 flex justify-between text-[11px] text-slate-300">
                  <span>{t.status.borderWidthLabel}</span>
                  <span className="font-mono-tabular">{borderWidth}px</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={28}
                  value={borderWidth}
                  onChange={(e) => setBorderWidth(Number(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </div>
              <div>
                <div className="mb-1 flex justify-between text-[11px] text-slate-300">
                  <span>{t.status.zoomLabel}</span>
                  <span className="font-mono-tabular">{stickerZoom.toFixed(2)}×</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={2.5}
                  step={0.05}
                  value={stickerZoom}
                  onChange={(e) => setStickerZoom(Number(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </div>
            </div>

            {/* Interactive Rotation Control */}
            <div className="mt-3 rounded-xl border border-white/10 bg-black/40 p-2.5">
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-slate-300">
                  {isHindi ? 'घुमाव (Rotation)' : 'Rotation Angle'}
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="font-mono-tabular text-[11px] font-bold text-sky-300">
                    {stickerRotation}°
                  </span>
                  <button
                    type="button"
                    aria-label="Rotate -90"
                    onClick={() => {
                      onHaptic?.();
                      setStickerRotation((r) => ((r - 90 + 180) % 360) - 180);
                    }}
                    className="btn-3d btn-3d-glass flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-white/15"
                  >
                    <RotateCcw width={14} height={14} className="relative z-10" />
                  </button>
                  <button
                    type="button"
                    aria-label="Rotate +90"
                    onClick={() => {
                      onHaptic?.();
                      setStickerRotation((r) => ((r + 90 + 180) % 360) - 180);
                    }}
                    className="btn-3d btn-3d-glass flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-white/15"
                  >
                    <RotateCw width={14} height={14} className="relative z-10" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onHaptic?.();
                      setStickerRotation(0);
                      setStickerZoom(1);
                    }}
                    className="btn-3d btn-3d-glass cursor-pointer rounded-lg border border-white/15 px-2 py-1 text-[10px] font-bold"
                  >
                    <span className="relative z-10">{isHindi ? 'रीसेट' : 'Reset'}</span>
                  </button>
                </div>
              </div>
              <input
                type="range"
                min={-180}
                max={180}
                step={1}
                value={stickerRotation}
                onChange={(e) => setStickerRotation(Number(e.target.value))}
                data-testid="sticker-rotation-slider"
                className="w-full accent-sky-400"
              />
            </div>

            <button
              type="button"
              disabled={!stickerSrc}
              onClick={handleDownloadSticker}
              data-testid="download-sticker-png"
              className="btn-3d btn-3d-amber mt-3 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2 text-[13px] font-bold disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Download width={16} height={16} className="relative z-10" />
              <span className="relative z-10">{t.status.downloadSticker}</span>
            </button>
          </section>

          <section className="rr-frosted flex flex-col items-center justify-center rounded-2xl p-3 sm:p-3.5 lg:col-span-5">
            <div className="mb-2 flex w-full items-center justify-between gap-2 text-[11px] text-slate-400">
              <span>WhatsApp Sticker</span>
              <span className="font-mono-tabular">512 × 512 PNG</span>
            </div>

            <div className="sticker-checkerboard relative flex aspect-square w-full max-w-[240px] items-center justify-center overflow-hidden rounded-2xl border border-white/15">
              <div
                data-testid="sticker-motion-wrapper"
                className={`flex h-full w-full items-center justify-center transition-transform duration-300 ${
                  previewMotion ? 'sticker-live-preview-anim' : ''
                }`}
              >
                <canvas
                  ref={stickerCanvasRef}
                  data-testid="sticker-preview-canvas"
                  className={`h-full w-full ${stickerSrc ? 'block' : 'hidden'}`}
                />
              </div>
              {!stickerSrc && (
                <div className="flex flex-col items-center gap-2 px-4 text-center text-xs text-slate-300">
                  <ImageIcon width={16} height={16} className="h-6 w-6 text-slate-400" />
                  <p>{t.status.noStickerYet}</p>
                </div>
              )}
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={previewMotion}
              onClick={() => {
                onHaptic?.();
                setPreviewMotion((prev) => !prev);
              }}
              data-testid="sticker-motion-toggle"
              className={`btn-3d mt-3 inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold ${
                previewMotion
                  ? 'btn-3d-sky border-sky-300/60'
                  : 'btn-3d-glass border-white/15 text-slate-200'
              }`}
            >
              {previewMotion ? (
                <Square width={12} height={12} className="relative z-10 fill-current" />
              ) : (
                <Play width={12} height={12} className="relative z-10 fill-current" />
              )}
              <span className="relative z-10">
                {isHindi
                  ? previewMotion
                    ? 'प्रीव्यू एनीमेशन बंद करें'
                    : 'रोटेशन और स्केल प्रीव्यू'
                  : previewMotion
                  ? 'Stop Rotate & Scale Preview'
                  : 'Rotate & Scale Preview'}
              </span>
            </button>

            <p className="mt-2 text-center text-[11px] text-slate-400">
              {t.status.stickerHint}
            </p>
          </section>
        </div>
      )}
    </div>
  );
};
