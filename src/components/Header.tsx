import React from 'react';
import { BackgroundTheme, THEME_ORDER } from './LiveBackground3D';

export const Header: React.FC<{
  t: any;
  lang: string;
  onToggleLang: () => void;
  bgTheme: BackgroundTheme;
  onCycleTheme: () => void;
  onOpenHub: () => void;
}> = ({ t, lang, onToggleLang, bgTheme, onCycleTheme, onOpenHub }) => {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-white/10 bg-black/70 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-3 py-2 sm:px-5">
        {/* Top-left: Single merged button with sharp beveled metallic gold & neon-purple 3D RR emblem + pulsing 8px orange dot */}
        <button
          type="button"
          onClick={onOpenHub}
          aria-label={t.hubButtonAria}
          data-testid="rr-hub-trigger"
          className="group flex min-w-0 cursor-pointer items-center gap-2.5 rounded-xl px-1 py-0.5 text-left transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
        >
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-visible">
            <span className="rr-badge-3d flex h-full w-full items-center justify-center rounded-xl text-xs font-extrabold tracking-tight text-white">
              <span className="drop-shadow-md">RR</span>
            </span>
            <span className="pointer-events-none absolute -top-0.5 -right-0.5 flex h-2 w-2 overflow-visible">
              <span
                className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-80"
                style={{ backgroundColor: '#FF6B00' }}
              />
              <span
                className="relative inline-flex h-2 w-2 rounded-full"
                style={{ backgroundColor: '#FF6B00' }}
              />
            </span>
          </span>

          <span className="min-w-0">
            <span className="font-display block truncate bg-gradient-to-r from-emerald-300 via-sky-200 to-amber-300 bg-clip-text text-[17px] leading-tight font-bold tracking-tight text-transparent sm:text-[19px]">
              {t.appName}
              <span className="hidden font-semibold sm:inline">{t.appTagline}</span>
            </span>
            <span className="block truncate text-[11px] font-medium text-slate-400">
              {t.appSubtitle}
            </span>
          </span>
        </button>

        {/* Top-right: Language toggle + glossy spherical multi-color 3D theme orb cycling 9 live themes */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleLang}
            data-testid="lang-toggle"
            className="btn-3d btn-3d-glass inline-flex min-h-[36px] cursor-pointer items-center justify-center whitespace-nowrap rounded-xl border border-white/15 px-3 py-1 text-xs font-bold"
          >
            <span className="relative z-10">{lang === 'en' ? 'EN / हिंदी' : 'हिंदी / EN'}</span>
          </button>

          <button
            type="button"
            onClick={onCycleTheme}
            aria-label={t.themeOrbAria}
            title={`Theme ${THEME_ORDER.indexOf(bgTheme) + 1} / 9`}
            data-testid="theme-orb"
            style={{
              background:
                bgTheme === 'chatring'
                  ? 'radial-gradient(circle at 30% 28%, #ffffff 0%, #34d399 26%, #0284c7 64%, #7e22ce 100%)'
                  : bgTheme === 'galaxy'
                  ? 'radial-gradient(circle at 30% 28%, #ffffff 0%, #c084fc 28%, #4f46e5 65%, #f59e0b 100%)'
                  : bgTheme === 'leaves'
                  ? 'radial-gradient(circle at 30% 28%, #ffffff 0%, #34d399 30%, #059669 65%, #f59e0b 100%)'
                  : bgTheme === 'cube'
                  ? 'radial-gradient(circle at 30% 28%, #ffffff 0%, #38bdf8 28%, #10b981 65%, #a855f7 100%)'
                  : bgTheme === 'cybergrid'
                  ? 'radial-gradient(circle at 30% 28%, #ffffff 0%, #22d3ee 28%, #6366f1 64%, #ec4899 100%)'
                  : bgTheme === 'stardust'
                  ? 'radial-gradient(circle at 30% 28%, #ffffff 0%, #fbbf24 30%, #b45309 65%, #451a03 100%)'
                  : bgTheme === 'aurora'
                  ? 'radial-gradient(circle at 30% 28%, #ffffff 0%, #34d399 28%, #0284c7 65%, #0f172a 100%)'
                  : bgTheme === 'hologram'
                  ? 'radial-gradient(circle at 30% 28%, #ffffff 0%, #38bdf8 30%, #a855f7 65%, #0f172a 100%)'
                  : 'radial-gradient(circle at 30% 28%, #ffffff 0%, #cbd5e1 30%, #475569 65%, #020617 100%)',
            }}
            className="relative h-9 w-9 shrink-0 cursor-pointer rounded-full border border-white/25 shadow-lg shadow-emerald-500/20 transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1 left-1.5 h-2.5 w-3.5 rounded-full bg-white/45 blur-[0.5px]"
            />
          </button>
        </div>
      </div>
    </header>
  );
};
