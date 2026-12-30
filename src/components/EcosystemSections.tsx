import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Mail } from 'lucide-react';
import {
  LIVE_ECOSYSTEM_APPS,
  OFFICIAL_LINKS,
  SOON_ECOSYSTEM_APPS,
  SUPPORT_EMAIL,
} from '../constants/ecosystem';
import { SETTINGS_ASSETS } from '../constants/settingsAssets';
import { Language, TranslationBundle } from '../constants/translations';
import { copyToClipboard } from '../utils/clipboard';

export const BrandInstagramLogo: React.FC<{ className?: string }> = ({ className = 'w-11 h-11' }) => (
  <span
    className={`flex shrink-0 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] shadow-md ${className}`}
  >
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="#ffffff" stroke="none" />
    </svg>
  </span>
);

export const BrandTelegramLogo: React.FC<{ className?: string }> = ({ className = 'w-11 h-11' }) => (
  <span
    className={`flex shrink-0 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-tr from-[#0077b5] via-[#0088cc] to-[#38bdf8] shadow-md ${className}`}
  >
    <svg width="20" height="20" viewBox="0 0 24 24" fill="#ffffff">
      <path d="M21.8 4.4L2.9 11.7c-1.3.5-1.3 1.3-.2 1.6l4.8 1.5 1.8 5.6c.2.6.1.9.8.9.5 0 .8-.2 1.1-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.3-1.5zM9.2 14.3l8.9-5.6c.4-.3.8-.1.5.2l-7.2 6.5-.3 3.1-1.9-4.2z" />
    </svg>
  </span>
);

export const BrandWhatsAppLogo: React.FC<{ className?: string }> = ({ className = 'w-11 h-11' }) => (
  <span
    className={`flex shrink-0 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-tr from-[#15803d] via-[#22c55e] to-[#4ade80] shadow-md ${className}`}
  >
    <svg width="20" height="20" viewBox="0 0 24 24" fill="#ffffff">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-2-1.2 7.4 7.4 0 0 1-1.4-1.7c-.1-.2 0-.4.1-.5l.4-.4.2-.4a.4.4 0 0 0 0-.4l-.8-1.8c-.2-.4-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.8 2 4.7 4.7 0 0 0 1 2.5 10.6 10.6 0 0 0 4.1 3.6c.6.2 1 .4 1.4.5a3.3 3.3 0 0 0 1.5.1 2.4 2.4 0 0 0 1.6-1.1 2 2 0 0 0 .1-1.1c-.1-.1-.2-.2-.5-.3z" />
    </svg>
  </span>
);

interface EcosystemSectionsProps {
  t: TranslationBundle;
  lang: Language;
  compact?: boolean;
  showWhatsNew?: boolean;
  onHaptic?: () => void;
  onOpenTicketDesk?: () => void;
}

export const OfficialSocialChannelsCard: React.FC<{ onHaptic?: () => void }> = ({ onHaptic }) => (
  <section className="rr-frosted rounded-2xl p-3 sm:p-4" data-testid="official-social-card">
    <h3 className="mb-2.5 bg-gradient-to-r from-sky-300 via-pink-300 to-emerald-300 bg-clip-text text-sm font-bold text-transparent">
      Official Social Channels
    </h3>
    <div className="space-y-2">
      {/* Website */}
      <a
        href={OFFICIAL_LINKS.website}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onHaptic?.()}
        data-testid="social-link-website"
        className="flex min-h-[58px] w-full items-center justify-between gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-2.5 py-2 transition-colors hover:border-sky-400/45 hover:bg-white/[0.07]"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <img
            src={SETTINGS_ASSETS.socialWebsite}
            alt="RR Tech Labs Website"
            className="h-11 w-11 shrink-0 rounded-xl border border-white/10 object-cover"
          />
          <div className="min-w-0">
            <div className="truncate text-xs font-bold text-slate-100">Website</div>
            <div className="truncate text-[11px] text-slate-400">RR Tech Labs Official Site</div>
          </div>
        </div>
        <span className="btn-3d btn-3d-sky shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-bold">
          <span className="relative z-10">Open ↗</span>
        </span>
      </a>

      {/* Instagram */}
      <a
        href={OFFICIAL_LINKS.instagram}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onHaptic?.()}
        data-testid="social-link-instagram"
        className="flex min-h-[58px] w-full items-center justify-between gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-2.5 py-2 transition-colors hover:border-pink-400/45 hover:bg-white/[0.07]"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <BrandInstagramLogo className="h-11 w-11" />
          <div className="min-w-0">
            <div className="truncate text-xs font-bold text-slate-100">Instagram</div>
            <div className="truncate text-[11px] text-slate-400">@rrtech_labs_official</div>
          </div>
        </div>
        <span className="btn-3d btn-3d-insta shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-bold">
          <span className="relative z-10">Follow ↗</span>
        </span>
      </a>

      {/* Telegram Channel */}
      <a
        href={OFFICIAL_LINKS.telegram}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onHaptic?.()}
        data-testid="social-link-telegram"
        className="flex min-h-[58px] w-full items-center justify-between gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-2.5 py-2 transition-colors hover:border-sky-400/45 hover:bg-white/[0.07]"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <BrandTelegramLogo className="h-11 w-11" />
          <div className="min-w-0">
            <div className="truncate text-xs font-bold text-slate-100">Telegram Channel</div>
            <div className="truncate text-[11px] text-slate-400">@rrtechlabs_official</div>
          </div>
        </div>
        <span className="btn-3d btn-3d-sky shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-bold">
          <span className="relative z-10">Join ↗</span>
        </span>
      </a>

      {/* WhatsApp Channel */}
      <a
        href={OFFICIAL_LINKS.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onHaptic?.()}
        data-testid="social-link-whatsapp"
        className="flex min-h-[58px] w-full items-center justify-between gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-2.5 py-2 transition-colors hover:border-emerald-400/45 hover:bg-white/[0.07]"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <BrandWhatsAppLogo className="h-11 w-11" />
          <div className="min-w-0">
            <div className="truncate text-xs font-bold text-slate-100">WhatsApp Channel</div>
            <div className="truncate text-[11px] text-slate-400">RR Tech Labs Updates</div>
          </div>
        </div>
        <span className="btn-3d btn-3d-whatsapp shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-bold">
          <span className="relative z-10">Join ↗</span>
        </span>
      </a>
    </div>
  </section>
);

export const SupportDeskCard: React.FC<{
  lang: Language;
  onHaptic?: () => void;
  onOpenTicketDesk?: () => void;
}> = ({ lang, onHaptic, onOpenTicketDesk }) => {
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = async () => {
    onHaptic?.();
    const ok = await copyToClipboard(SUPPORT_EMAIL);
    if (ok) {
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    }
  };

  return (
    <section className="rr-frosted rounded-2xl p-3 sm:p-4" data-testid="support-card">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <img
              src={SETTINGS_ASSETS.supportDesk}
              alt="RR Tech Labs 24/7 Support"
              className="h-11 w-11 shrink-0 rounded-xl border border-white/10 object-cover"
            />
            <div className="min-w-0">
              <h3 className="truncate text-xs font-bold text-slate-100 sm:text-sm">
                RR Tech Labs • 24/7 Support
              </h3>
              <p className="truncate text-[11px] text-slate-400">Help &amp; Complaint Desk</p>
            </div>
          </div>
          <span
            data-testid="support-active-badge"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-emerald-400/45 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>{lang === 'hi' ? 'सक्रिय' : 'Active'}</span>
          </span>
        </div>

        {/* Email Bar */}
        <div className="rounded-xl border border-white/10 bg-black/50 px-3 py-2">
          <p className="font-mono-tabular whitespace-nowrap text-[12.5px] font-semibold text-emerald-300">
            {SUPPORT_EMAIL}
          </p>
        </div>

        {/* Copy Email + Glowing Amber-Orange Send Email */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleCopyEmail}
            data-testid="copy-support-email"
            className="btn-3d btn-3d-glass inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-white/15 px-3 py-1.5 text-xs font-bold"
          >
            {emailCopied ? (
              <Check width={15} height={15} className="relative z-10 text-emerald-400" />
            ) : (
              <Copy width={15} height={15} className="relative z-10" />
            )}
            <span className="relative z-10">{emailCopied ? 'Copied!' : 'Copy Email'}</span>
          </button>
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            onClick={() => onHaptic?.()}
            className="btn-3d btn-3d-orange inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-bold"
          >
            <Mail width={15} height={15} className="relative z-10" />
            <span className="relative z-10">Send Email</span>
          </a>
        </div>

        {/* Instant Ticket Desk Row */}
        {onOpenTicketDesk && (
          <div className="flex items-center justify-between gap-2.5 rounded-xl border border-orange-400/30 bg-orange-500/10 p-2.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <img
                src={SETTINGS_ASSETS.ticketDesk}
                alt="Instant Ticket Desk"
                className="h-11 w-11 shrink-0 rounded-xl border border-white/10 object-cover"
              />
              <div className="min-w-0">
                <div className="truncate text-xs font-bold text-orange-100">
                  Instant Ticket Desk
                </div>
                <p className="truncate text-[11px] text-orange-200/80">
                  Report bugs or suggest features
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onHaptic?.();
                onOpenTicketDesk();
              }}
              data-testid="open-ticket-desk-btn"
              className="btn-3d btn-3d-amber shrink-0 cursor-pointer whitespace-nowrap rounded-xl px-3 py-2 text-[11px] font-bold"
            >
              <span className="relative z-10">Report Issue</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export const AppSuiteCard: React.FC<{
  t: TranslationBundle;
  lang: Language;
  onHaptic?: () => void;
}> = ({ t, lang, onHaptic }) => (
  <section className="rr-frosted rounded-2xl p-3 sm:p-4" data-testid="app-suite-card">
    <div className="mb-2.5 flex items-center justify-between gap-2">
      <h3 className="bg-gradient-to-r from-emerald-300 via-sky-200 to-amber-300 bg-clip-text text-sm font-bold text-transparent">
        {t.settings.suiteTitle}
      </h3>
      <span className="shrink-0 whitespace-nowrap rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
        {t.settings.suiteBadge}
      </span>
    </div>

    <div className="space-y-2">
      {LIVE_ECOSYSTEM_APPS.map((app) => {
        const title = lang === 'hi' ? app.nameHi : app.name;
        const sub = lang === 'hi' ? app.subtitleHi : app.subtitle;
        return (
          <a
            key={app.id}
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onHaptic?.()}
            className="flex min-h-[60px] w-full items-center justify-between gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-2.5 py-2 transition-colors hover:border-emerald-400/45 hover:bg-white/[0.07]"
          >
            <div className="flex min-w-0 flex-1 items-center gap-2.5">
              <img
                src={app.iconUrl}
                alt={title}
                className="h-11 w-11 shrink-0 rounded-xl border border-white/10 object-cover"
              />
              <div className="min-w-0">
                <div className="truncate text-xs font-bold text-slate-100 sm:text-[13px]">
                  {title}
                </div>
                <p className="truncate text-[11px] text-slate-400">{sub}</p>
              </div>
            </div>
            <span className="btn-3d btn-3d-emerald inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold">
              <span className="relative z-10">{t.settings.livePill}</span>
              <ExternalLink width={13} height={13} className="relative z-10" />
            </span>
          </a>
        );
      })}

      <div className="space-y-2 pt-1">
        {SOON_ECOSYSTEM_APPS.map((app) => {
          const title = lang === 'hi' ? app.nameHi : app.name;
          const sub = lang === 'hi' ? app.subtitleHi : app.subtitle;
          return (
            <div
              key={app.id}
              data-testid={`soon-app-${app.id}`}
              className="flex min-h-[60px] w-full items-center justify-between gap-2.5 rounded-xl border border-white/10 bg-black/45 px-2.5 py-2"
            >
              <div className="flex min-w-0 flex-1 items-center gap-2.5">
                <img
                  src={app.iconUrl}
                  alt={title}
                  className="h-11 w-11 shrink-0 rounded-xl border border-white/10 object-cover"
                />
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold text-slate-200 sm:text-[13px]">
                    {title}
                  </div>
                  <p className="truncate text-[11px] text-slate-400">{sub}</p>
                </div>
              </div>
              <span className="shrink-0 whitespace-nowrap rounded-full border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-[10px] font-semibold text-slate-300">
                {t.settings.soonPill}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export const EcosystemSections: React.FC<EcosystemSectionsProps> = ({
  t,
  lang,
  showWhatsNew = false,
  onHaptic,
  onOpenTicketDesk,
}) => (
  <div className="space-y-3">
    {showWhatsNew && (
      <section className="rr-frosted rounded-2xl p-3" data-testid="whats-new-card">
        <h3 className="mb-1.5 bg-gradient-to-r from-amber-300 via-emerald-300 to-sky-300 bg-clip-text text-sm font-bold text-transparent">
          {lang === 'hi' ? 'QuickWA में नया क्या है' : "What's New in QuickWA"}
        </h3>
        <p className="text-[11px] leading-relaxed text-slate-300">
          {lang === 'hi' ? (
            <>
              • 9 लाइव AMOLED 3D बैकग्राउंड सीन (थीम ऑर्ब से बदलें)<br />
              • 10 रियल फ़ोटो 9:16 स्टेटस टेम्पलेट्स और स्मूथ स्वाइप कैरोसेल<br />
              • 512×512 स्टिकर क्रिएटर में रोटेशन और स्केल प्रीव्यू टॉगल<br />
              • नए 3D ग्लास-बॉट मैस्कॉट और ग्लॉसी 3D टैक्टाइल बटन
            </>
          ) : (
            <>
              • 9 live AMOLED 3D background scenes with spherical theme orb<br />
              • 10 photography-backed 9:16 status templates with swipe carousel<br />
              • 512×512 sticker creator with smooth rotation &amp; scale preview toggle<br />
              • Cute 3D mini glass-bot mascots &amp; glossy tactile 3D buttons
            </>
          )}
        </p>
      </section>
    )}
    <OfficialSocialChannelsCard onHaptic={onHaptic} />
    <SupportDeskCard lang={lang} onHaptic={onHaptic} onOpenTicketDesk={onOpenTicketDesk} />
    <AppSuiteCard t={t} lang={lang} onHaptic={onHaptic} />
  </div>
);
