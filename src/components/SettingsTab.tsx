import React, { useState } from 'react';
import { Check, Download, Share2, Trash2 } from 'lucide-react';
import { OFFICIAL_LINKS } from '../constants/ecosystem';
import { SETTINGS_ASSETS } from '../constants/settingsAssets';
import { Language, TranslationBundle } from '../constants/translations';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { copyToClipboard } from '../utils/clipboard';
import {
  AppSuiteCard,
  OfficialSocialChannelsCard,
  SupportDeskCard,
} from './EcosystemSections';
import { GoldBannerStars } from './GoldBannerStars';
import { TicketDeskModal } from './TicketDeskModal';

interface SettingsTabProps {
  t: TranslationBundle;
  lang: Language;
  onSetLang: (next: Language) => void;
  hapticsEnabled: boolean;
  onToggleHaptics: () => void;
  historyEnabled: boolean;
  onToggleHistory: () => void;
  onClearHistory: () => void;
  recentCount: number;
  onHaptic?: () => void;
}

type LegalAccordionId =
  | 'faq'
  | 'privacy'
  | 'terms'
  | 'disclaimer'
  | 'datasafety'
  | 'about';

export const SettingsTab: React.FC<SettingsTabProps> = ({
  t,
  lang,
  onSetLang,
  hapticsEnabled,
  onToggleHaptics,
  historyEnabled,
  onToggleHistory,
  onClearHistory,
  recentCount,
  onHaptic,
}) => {
  const { isInstallable, isInstalled, install } = usePWAInstall();
  const [clearedNotice, setClearedNotice] = useState(false);
  const [allDataCleared, setAllDataCleared] = useState(false);
  const [installTipOpen, setInstallTipOpen] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [ticketOpen, setTicketOpen] = useState(false);
  const [openLegal, setOpenLegal] = useState<LegalAccordionId | null>(null);

  const toggleLegal = (id: LegalAccordionId) => {
    onHaptic?.();
    setOpenLegal((prev) => (prev === id ? null : id));
  };

  const handleClear = () => {
    onHaptic?.();
    onClearHistory();
    setClearedNotice(true);
    window.setTimeout(() => setClearedNotice(false), 2000);
  };

  const handleClearAllLocalData = (e: React.MouseEvent) => {
    e.stopPropagation();
    onHaptic?.();
    onClearHistory();
    try {
      localStorage.removeItem('quickwa_saved_tickets_v1');
      localStorage.removeItem('quickwa_custom_chips_v1');
      localStorage.removeItem('quickwa_contact_groups_v1');
    } catch {
      // ignore storage errors
    }
    setAllDataCleared(true);
    window.setTimeout(() => setAllDataCleared(false), 2500);
  };

  const handleInstallClick = async () => {
    onHaptic?.();
    if (isInstallable) {
      await install();
    } else {
      setInstallTipOpen((prev) => !prev);
    }
  };

  const handleShareApp = async () => {
    onHaptic?.();
    const shareUrl = window.location.origin;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'QuickWA: Direct Chat & Status Studio',
          text: '100% offline-first WhatsApp utility by RR Tech Labs',
          url: shareUrl,
        });
        return;
      } catch {
        // Fall through to clipboard copy
      }
    }
    const ok = await copyToClipboard(shareUrl);
    if (ok) {
      setShareCopied(true);
      window.setTimeout(() => setShareCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-3 pb-4">
      {/* 1) Compact QuickWA Pro Engine • 100% Offline Ready card with live orbiting star canvas */}
      <section
        className="gold-shimmer-card relative overflow-hidden rounded-2xl p-3.5"
        data-testid="settings-pro-engine-card"
      >
        <GoldBannerStars />
        <div className="relative z-10">
          <div className="flex items-center justify-between gap-2.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <img
                src={SETTINGS_ASSETS.enginePro}
                alt="QuickWA Pro Engine"
                className="h-11 w-11 shrink-0 rounded-xl border border-amber-200/35 object-cover shadow-md"
              />
              <div className="min-w-0">
                <h3 className="truncate bg-gradient-to-r from-amber-200 via-amber-100 to-yellow-300 bg-clip-text text-[13px] font-bold text-transparent sm:text-sm">
                  {t.settings.engineBannerTitle}
                </h3>
                <p className="mt-0.5 line-clamp-1 text-[11px] text-amber-100/85">
                  Direct chat, HD status studio, stickers &amp; wa.me tools offline on your device.
                </p>
              </div>
            </div>
            <span className="hidden shrink-0 whitespace-nowrap rounded-full border border-amber-300/45 bg-amber-400/20 px-2.5 py-0.5 text-[10px] font-bold text-amber-200 sm:inline-block">
              by RR Tech Labs
            </span>
          </div>

          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <div className="flex min-w-0 items-center gap-2 rounded-xl border border-amber-300/30 bg-black/45 p-1.5">
              <img
                src={SETTINGS_ASSETS.featDirectChat}
                alt="Zero OTP Direct Chat"
                className="h-9 w-9 shrink-0 rounded-lg border border-white/10 object-cover"
              />
              <div className="min-w-0">
                <div className="truncate text-[11px] font-bold leading-tight text-amber-100">
                  Zero OTP Chat
                </div>
                <div className="truncate text-[10px] text-amber-200/75">Instant unsaved</div>
              </div>
            </div>

            <div className="flex min-w-0 items-center gap-2 rounded-xl border border-amber-300/30 bg-black/45 p-1.5">
              <img
                src={SETTINGS_ASSETS.featStatusCards}
                alt="12 HD Status Cards"
                className="h-9 w-9 shrink-0 rounded-lg border border-white/10 object-cover"
              />
              <div className="min-w-0">
                <div className="truncate text-[11px] font-bold leading-tight text-amber-100">
                  HD Status Cards
                </div>
                <div className="truncate text-[10px] text-amber-200/75">1080×1920 PNG</div>
              </div>
            </div>

            <div className="flex min-w-0 items-center gap-2 rounded-xl border border-amber-300/30 bg-black/45 p-1.5">
              <img
                src={SETTINGS_ASSETS.featStickerMaker}
                alt="512x512 Sticker Maker"
                className="h-9 w-9 shrink-0 rounded-lg border border-white/10 object-cover"
              />
              <div className="min-w-0">
                <div className="truncate text-[11px] font-bold leading-tight text-amber-100">
                  Sticker Maker
                </div>
                <div className="truncate text-[10px] text-amber-200/75">512×512 PNG</div>
              </div>
            </div>

            <div className="flex min-w-0 items-center gap-2 rounded-xl border border-amber-300/30 bg-black/45 p-1.5">
              <img
                src={SETTINGS_ASSETS.featCsvGroups}
                alt="CSV / vCard Groups"
                className="h-9 w-9 shrink-0 rounded-lg border border-white/10 object-cover"
              />
              <div className="min-w-0">
                <div className="truncate text-[11px] font-bold leading-tight text-amber-100">
                  CSV / vCard
                </div>
                <div className="truncate text-[10px] text-amber-200/75">Bulk &amp; tags</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2) App Controls Box — uniform full-width & equal-height rows */}
      <section className="rr-frosted space-y-2 rounded-2xl p-3 sm:p-4" data-testid="settings-app-controls">
        <h3 className="bg-gradient-to-r from-sky-300 via-emerald-300 to-amber-300 bg-clip-text text-sm font-bold text-transparent">
          App Controls
        </h3>

        {/* App Language */}
        <div
          data-testid="control-row-language"
          className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/45 px-3.5 py-3"
        >
          <div className="flex min-w-0 items-center gap-3">
            <img
              src={SETTINGS_ASSETS.ctrlLanguage}
              alt="App Language"
              className="h-11 w-11 shrink-0 rounded-xl border border-white/10 object-cover"
            />
            <div className="min-w-0">
              <h4 className="truncate text-xs font-bold text-slate-100 sm:text-[13px]">
                {t.settings.langTitle}
              </h4>
              <p className="truncate text-[11px] text-slate-400">{t.settings.langDesc}</p>
            </div>
          </div>
          <div className="inline-grid shrink-0 grid-cols-2 gap-1 rounded-full border border-white/15 bg-black/75 p-1 shadow-inner">
            <button
              type="button"
              onClick={() => {
                onHaptic?.();
                onSetLang('en');
              }}
              data-testid="settings-lang-en"
              className={`min-h-[30px] cursor-pointer rounded-full px-3 text-[11px] font-bold transition-transform duration-150 active:scale-95 ${
                lang === 'en' ? 'btn-3d btn-3d-emerald' : 'bg-transparent text-slate-300'
              }`}
            >
              <span className="relative z-10">EN</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onHaptic?.();
                onSetLang('hi');
              }}
              data-testid="settings-lang-hi"
              className={`min-h-[30px] cursor-pointer rounded-full px-3 text-[11px] font-bold transition-transform duration-150 active:scale-95 ${
                lang === 'hi' ? 'btn-3d btn-3d-amber' : 'bg-transparent text-slate-300'
              }`}
            >
              <span className="relative z-10">हिंदी</span>
            </button>
          </div>
        </div>

        {/* Haptic Feedback */}
        <div
          data-testid="control-row-haptics"
          className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/45 px-3.5 py-3"
        >
          <div className="flex min-w-0 items-center gap-3">
            <img
              src={SETTINGS_ASSETS.ctrlHaptics}
              alt="Haptic Feedback"
              className="h-11 w-11 shrink-0 rounded-xl border border-white/10 object-cover"
            />
            <div className="min-w-0">
              <h4 className="truncate text-xs font-bold text-slate-100 sm:text-[13px]">
                {t.settings.hapticsTitle}
              </h4>
              <p className="truncate text-[11px] text-slate-400">{t.settings.hapticsDesc}</p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={hapticsEnabled}
            onClick={onToggleHaptics}
            data-testid="toggle-haptics-btn"
            className={`relative flex h-7 w-[54px] shrink-0 cursor-pointer items-center rounded-full border p-0.5 shadow-inner transition-colors duration-200 ${
              hapticsEnabled
                ? 'border-purple-400/60 bg-purple-500/30'
                : 'border-white/15 bg-black/75'
            }`}
          >
            <span
              className={`inline-block h-5 w-5 rounded-full bg-gradient-to-b from-white to-slate-200 shadow-md transition-transform duration-200 ${
                hapticsEnabled ? 'translate-x-[26px]' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Recent Numbers History */}
        <div
          data-testid="control-row-history"
          className="flex w-full items-center justify-between gap-2.5 rounded-xl border border-white/10 bg-black/45 px-3.5 py-3"
        >
          <div className="flex min-w-0 items-center gap-3">
            <img
              src={SETTINGS_ASSETS.ctrlHistory}
              alt="Recent Numbers History"
              className="h-11 w-11 shrink-0 rounded-xl border border-white/10 object-cover"
            />
            <div className="min-w-0">
              <h4 className="truncate text-xs font-bold text-slate-100 sm:text-[13px]">
                {lang === 'hi' ? t.settings.historyTitle : 'Recent History'}
              </h4>
              <p className="truncate text-[11px] text-slate-400">
                {clearedNotice ? t.settings.historyCleared : `${recentCount} saved`} · Auto-log
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={handleClear}
              disabled={recentCount === 0}
              data-testid="settings-clear-history-btn"
              title={t.settings.clearHistoryBtn}
              aria-label={t.settings.clearHistoryBtn}
              className="btn-3d btn-3d-rose inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border disabled:opacity-45"
            >
              <Trash2 width={13} height={13} className="relative z-10" />
            </button>
            <button
              type="button"
              role="switch"
              aria-checked={historyEnabled}
              onClick={() => {
                onHaptic?.();
                onToggleHistory();
              }}
              data-testid="toggle-history-btn"
              className={`relative flex h-7 w-[54px] shrink-0 cursor-pointer items-center rounded-full border p-0.5 shadow-inner transition-colors duration-200 ${
                historyEnabled
                  ? 'border-emerald-400/60 bg-emerald-500/30'
                  : 'border-white/15 bg-black/75'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 rounded-full bg-gradient-to-b from-white to-slate-200 shadow-md transition-transform duration-200 ${
                  historyEnabled ? 'translate-x-[26px]' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* 1-Tap Offline App Install */}
        <div
          data-testid="control-row-install"
          className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/45 px-3.5 py-3"
        >
          <div className="flex min-w-0 items-center gap-3">
            <img
              src={SETTINGS_ASSETS.ctrlInstall}
              alt="1-Tap Offline App Install"
              className="h-11 w-11 shrink-0 rounded-xl border border-white/10 object-cover"
            />
            <div className="min-w-0">
              <h4 className="truncate text-xs font-bold text-slate-100 sm:text-[13px]">
                {t.settings.pwaTitle}
              </h4>
              <p className="truncate text-[11px] text-slate-400">{t.settings.pwaDesc}</p>
            </div>
          </div>
          <span className="shrink-0 whitespace-nowrap rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1 text-[10px] font-bold text-emerald-200">
            {isInstalled ? 'Installed' : 'Ready'}
          </span>
        </div>

        {/* Uniform side-by-side equal-height action row */}
        <div className="grid grid-cols-2 gap-2.5 pt-0.5">
          {isInstalled ? (
            <div className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 text-xs font-bold text-emerald-200">
              <Check width={15} height={15} />
              <span className="truncate">{t.settings.pwaInstalled}</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleInstallClick}
              data-testid="pwa-install-pill"
              className="btn-3d btn-3d-emerald inline-flex h-10 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 text-xs font-bold"
            >
              <Download width={15} height={15} className="relative z-10 shrink-0" />
              <span className="relative z-10 truncate">{t.settings.pwaInstallBtn}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleShareApp}
            data-testid="share-app-btn"
            className="btn-3d btn-3d-glass inline-flex h-10 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/15 px-3 text-xs font-bold"
          >
            {shareCopied ? (
              <Check width={15} height={15} className="relative z-10 shrink-0 text-emerald-400" />
            ) : (
              <Share2 width={15} height={15} className="relative z-10 shrink-0" />
            )}
            <span className="relative z-10 truncate">
              {shareCopied ? t.settings.shareAppCopied : t.settings.shareAppBtn}
            </span>
          </button>
        </div>

        {installTipOpen && !isInstalled && (
          <p
            data-testid="pwa-tip-toast"
            className="rounded-xl border border-amber-400/35 bg-amber-500/10 px-3 py-2 text-[11px] leading-relaxed text-amber-200"
          >
            {t.settings.pwaTipToast}
          </p>
        )}
      </section>

      {/* 3) Official Social Channels card */}
      <OfficialSocialChannelsCard onHaptic={onHaptic} />

      {/* 4) RR Tech Labs • 24/7 Support card */}
      <SupportDeskCard
        lang={lang}
        onHaptic={onHaptic}
        onOpenTicketDesk={() => setTicketOpen(true)}
      />

      {/* 5) RR Tech Labs App Suite */}
      <AppSuiteCard t={t} lang={lang} onHaptic={onHaptic} />

      {/* 6) Legal & Company Accordions (all 6 with unique ES-imported thumbnails) */}
      <section className="rr-frosted space-y-2 rounded-2xl p-3 sm:p-4" data-testid="legal-company-section">
        <h3 className="mb-1 bg-gradient-to-r from-amber-300 via-sky-200 to-emerald-300 bg-clip-text text-sm font-bold text-transparent">
          Legal &amp; Company
        </h3>

        {/* Quick Offline FAQ */}
        <div className="rounded-xl border border-white/10 bg-black/45">
          <button
            type="button"
            onClick={() => toggleLegal('faq')}
            aria-expanded={openLegal === 'faq'}
            className="flex w-full cursor-pointer items-center justify-between gap-2.5 p-2.5 text-left"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <img
                src={SETTINGS_ASSETS.legalFaq}
                alt="Quick Offline FAQ"
                className="h-11 w-11 shrink-0 rounded-xl border border-white/10 object-cover"
              />
              <span className="truncate text-xs font-bold text-slate-100">Quick Offline FAQ</span>
            </div>
            <span
              aria-hidden="true"
              className={`mr-1 inline-block h-2.5 w-2.5 shrink-0 border-r-2 border-b-2 border-slate-400 transition-transform duration-150 ${
                openLegal === 'faq' ? '-rotate-135 translate-y-0.5' : 'rotate-45 -translate-y-0.5'
              }`}
            />
          </button>
          {openLegal === 'faq' && (
            <div className="space-y-2 border-t border-white/10 px-3 py-2.5 text-[11px] leading-relaxed text-slate-300">
              {t.settings.faqs.map((item) => (
                <div key={item.q}>
                  <p className="font-semibold text-slate-100">{item.q}</p>
                  <p className="text-slate-400">{item.a}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Privacy Policy */}
        <div className="rounded-xl border border-white/10 bg-black/45">
          <button
            type="button"
            onClick={() => toggleLegal('privacy')}
            aria-expanded={openLegal === 'privacy'}
            className="flex w-full cursor-pointer items-center justify-between gap-2.5 p-2.5 text-left"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <img
                src={SETTINGS_ASSETS.legalPrivacy}
                alt="Privacy Policy"
                className="h-11 w-11 shrink-0 rounded-xl border border-white/10 object-cover"
              />
              <span className="truncate text-xs font-bold text-slate-100">Privacy Policy</span>
            </div>
            <span
              aria-hidden="true"
              className={`mr-1 inline-block h-2.5 w-2.5 shrink-0 border-r-2 border-b-2 border-slate-400 transition-transform duration-150 ${
                openLegal === 'privacy' ? '-rotate-135 translate-y-0.5' : 'rotate-45 -translate-y-0.5'
              }`}
            />
          </button>
          {openLegal === 'privacy' && (
            <p className="border-t border-white/10 px-3 py-2.5 text-[11px] leading-relaxed text-slate-300">
              QuickWA operates 100% client-side with zero OTP, zero account login, zero analytics trackers, and zero cloud uploads. Your phone numbers, custom chips, contact groups, status drafts, and saved support tickets remain exclusively inside your own device localStorage.
            </p>
          )}
        </div>

        {/* Terms & Conditions */}
        <div className="rounded-xl border border-white/10 bg-black/45">
          <button
            type="button"
            onClick={() => toggleLegal('terms')}
            aria-expanded={openLegal === 'terms'}
            className="flex w-full cursor-pointer items-center justify-between gap-2.5 p-2.5 text-left"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <img
                src={SETTINGS_ASSETS.legalTerms}
                alt="Terms & Conditions"
                className="h-11 w-11 shrink-0 rounded-xl border border-white/10 object-cover"
              />
              <span className="truncate text-xs font-bold text-slate-100">Terms &amp; Conditions</span>
            </div>
            <span
              aria-hidden="true"
              className={`mr-1 inline-block h-2.5 w-2.5 shrink-0 border-r-2 border-b-2 border-slate-400 transition-transform duration-150 ${
                openLegal === 'terms' ? '-rotate-135 translate-y-0.5' : 'rotate-45 -translate-y-0.5'
              }`}
            />
          </button>
          {openLegal === 'terms' && (
            <p className="border-t border-white/10 px-3 py-2.5 text-[11px] leading-relaxed text-slate-300">
              QuickWA is provided as a free offline-first utility by RR Tech Labs. Users are solely responsible for complying with local messaging laws and WhatsApp terms of service when initiating chats or sequential broadcasts.
            </p>
          )}
        </div>

        {/* Disclaimer */}
        <div className="rounded-xl border border-white/10 bg-black/45">
          <button
            type="button"
            onClick={() => toggleLegal('disclaimer')}
            aria-expanded={openLegal === 'disclaimer'}
            className="flex w-full cursor-pointer items-center justify-between gap-2.5 p-2.5 text-left"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <img
                src={SETTINGS_ASSETS.legalDisclaimer}
                alt="Disclaimer"
                className="h-11 w-11 shrink-0 rounded-xl border border-white/10 object-cover"
              />
              <span className="truncate text-xs font-bold text-slate-100">Disclaimer</span>
            </div>
            <span
              aria-hidden="true"
              className={`mr-1 inline-block h-2.5 w-2.5 shrink-0 border-r-2 border-b-2 border-slate-400 transition-transform duration-150 ${
                openLegal === 'disclaimer' ? '-rotate-135 translate-y-0.5' : 'rotate-45 -translate-y-0.5'
              }`}
            />
          </button>
          {openLegal === 'disclaimer' && (
            <p className="border-t border-white/10 px-3 py-2.5 text-[11px] leading-relaxed text-slate-300">
              QuickWA is an independent utility developed by RR Tech Labs and is not affiliated with, endorsed by, or sponsored by WhatsApp LLC or Meta Platforms, Inc. All trademarks belong to their respective owners.
            </p>
          )}
        </div>

        {/* Data Safety & Clear Local Data */}
        <div className="rounded-xl border border-white/10 bg-black/45">
          <button
            type="button"
            onClick={() => toggleLegal('datasafety')}
            aria-expanded={openLegal === 'datasafety'}
            className="flex w-full cursor-pointer items-center justify-between gap-2.5 p-2.5 text-left"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <img
                src={SETTINGS_ASSETS.legalDataSafety}
                alt="Data Safety & Clear Local Data"
                className="h-11 w-11 shrink-0 rounded-xl border border-white/10 object-cover"
              />
              <span className="truncate text-xs font-bold text-slate-100">
                Data Safety &amp; Clear Local Data
              </span>
            </div>
            <span
              aria-hidden="true"
              className={`mr-1 inline-block h-2.5 w-2.5 shrink-0 border-r-2 border-b-2 border-slate-400 transition-transform duration-150 ${
                openLegal === 'datasafety' ? '-rotate-135 translate-y-0.5' : 'rotate-45 -translate-y-0.5'
              }`}
            />
          </button>
          {openLegal === 'datasafety' && (
            <div className="space-y-2 border-t border-white/10 px-3 py-2.5 text-[11px] leading-relaxed text-slate-300">
              <p>
                Nothing is ever transmitted off your phone by QuickWA. You can wipe all locally saved history, custom chips, contact groups, and draft tickets at any time.
              </p>
              <button
                type="button"
                onClick={handleClearAllLocalData}
                className="btn-3d btn-3d-rose inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-xl border px-3 text-[11px] font-bold"
              >
                <Trash2 width={14} height={14} className="relative z-10" />
                <span className="relative z-10">
                  {allDataCleared ? 'Local Data Cleared!' : 'Clear All Local Data'}
                </span>
              </button>
            </div>
          )}
        </div>

        {/* About RR Tech Labs (with all 4 real external link pills + stopPropagation) */}
        <div className="rounded-xl border border-white/10 bg-black/45">
          <button
            type="button"
            onClick={() => toggleLegal('about')}
            aria-expanded={openLegal === 'about'}
            data-testid="accordion-about-rr"
            className="flex w-full cursor-pointer items-center justify-between gap-2.5 p-2.5 text-left"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <img
                src={SETTINGS_ASSETS.legalAbout}
                alt="About RR Tech Labs"
                className="h-11 w-11 shrink-0 rounded-xl border border-white/10 object-cover"
              />
              <span className="truncate text-xs font-bold text-slate-100">
                About RR Tech Labs
              </span>
            </div>
            <span
              aria-hidden="true"
              className={`mr-1 inline-block h-2.5 w-2.5 shrink-0 border-r-2 border-b-2 border-slate-400 transition-transform duration-150 ${
                openLegal === 'about' ? '-rotate-135 translate-y-0.5' : 'rotate-45 -translate-y-0.5'
              }`}
            />
          </button>
          {openLegal === 'about' && (
            <div className="space-y-2.5 border-t border-white/10 px-3 py-2.5 text-[11px] leading-relaxed text-slate-300">
              <p>
                RR Tech Labs builds fast, privacy-first, offline-capable web utilities crafted for everyday business, creators, and personal productivity across India and worldwide.
              </p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={OFFICIAL_LINKS.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="btn-3d btn-3d-sky inline-flex min-h-[34px] items-center rounded-full px-3 text-[11px] font-bold"
                >
                  <span className="relative z-10">Website ↗</span>
                </a>
                <a
                  href={OFFICIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="btn-3d btn-3d-insta inline-flex min-h-[34px] items-center rounded-full px-3 text-[11px] font-bold"
                >
                  <span className="relative z-10">Instagram ↗</span>
                </a>
                <a
                  href={OFFICIAL_LINKS.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="btn-3d btn-3d-sky inline-flex min-h-[34px] items-center rounded-full px-3 text-[11px] font-bold"
                >
                  <span className="relative z-10">Telegram ↗</span>
                </a>
                <a
                  href={OFFICIAL_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="btn-3d btn-3d-whatsapp inline-flex min-h-[34px] items-center rounded-full px-3 text-[11px] font-bold"
                >
                  <span className="relative z-10">WhatsApp Channel ↗</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      <TicketDeskModal
        open={ticketOpen}
        onClose={() => setTicketOpen(false)}
        onHaptic={onHaptic}
      />
    </div>
  );
};
