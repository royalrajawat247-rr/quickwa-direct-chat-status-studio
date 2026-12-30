import React, { useMemo, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  ListChecks,
  MessageSquare,
  Phone,
  Trash2,
  X,
} from 'lucide-react';
import { COUNTRY_CODES } from '../constants/ecosystem';
import { QuickChipItem, TranslationBundle } from '../constants/translations';
import {
  buildWhatsAppUrl,
  cleanPhoneNumber,
  MultiQueueItem,
  parseMultiNumberQueue,
} from '../utils/whatsapp';
import { copyToClipboard } from '../utils/clipboard';
import { PeekabooMascot } from './PeekabooMascot';

export interface RecentChatEntry {
  id: string;
  countryCode: string;
  localDigits: string;
  fullPhone: string;
  message: string;
  timestamp: number;
}

interface DirectTabProps {
  t: TranslationBundle;
  recentNumbers: RecentChatEntry[];
  historyEnabled: boolean;
  customChips: QuickChipItem[];
  onAddCustomChip: (label: string, message: string) => void;
  onDeleteCustomChip: (id: string) => void;
  onRecordRecent: (entry: Omit<RecentChatEntry, 'id' | 'timestamp'>) => void;
  onClearRecent: () => void;
  onHaptic?: () => void;
}

export const DirectTab: React.FC<DirectTabProps> = ({
  t,
  recentNumbers,
  historyEnabled,
  customChips,
  onAddCustomChip,
  onDeleteCustomChip,
  onRecordRecent,
  onClearRecent,
  onHaptic,
}) => {
  const [countryCode, setCountryCode] = useState('+91');
  const [rawPhone, setRawPhone] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [phoneHover, setPhoneHover] = useState(false);
  const [phoneFocus, setPhoneFocus] = useState(false);
  const [msgHover, setMsgHover] = useState(false);
  const [msgFocus, setMsgFocus] = useState(false);

  // Custom chip editor state
  const [showAddChip, setShowAddChip] = useState(false);
  const [chipLabel, setChipLabel] = useState('');
  const [chipMsg, setChipMsg] = useState('');

  // Multi-number quick queue state
  const [queueInput, setQueueInput] = useState('');
  const [queueItems, setQueueItems] = useState<MultiQueueItem[]>([]);

  const cleaned = useMemo(
    () => cleanPhoneNumber(rawPhone, countryCode),
    [rawPhone, countryCode]
  );

  const whatsappHref = useMemo(() => {
    if (!cleaned.isValid) return '';
    return buildWhatsAppUrl(cleaned.fullPhone, message);
  }, [cleaned.isValid, cleaned.fullPhone, message]);

  const allChips = useMemo(
    () => [...t.direct.chips, ...customChips],
    [t.direct.chips, customChips]
  );

  const handleSaveIfValid = () => {
    if (!cleaned.isValid) return;
    onRecordRecent({
      countryCode,
      localDigits: cleaned.localDigits,
      fullPhone: cleaned.fullPhone,
      message,
    });
  };

  const handleCopyLinkAndText = async () => {
    if (!cleaned.isValid) return;
    onHaptic?.();
    const payload = message.trim()
      ? `${whatsappHref}\n\n${message.trim()}`
      : whatsappHref;
    handleSaveIfValid();
    const ok = await copyToClipboard(payload);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleLoadRecent = (item: RecentChatEntry) => {
    onHaptic?.();
    setCountryCode(item.countryCode);
    setRawPhone(item.localDigits);
    setMessage(item.message);
  };

  const handleSaveCustomChip = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chipLabel.trim() || !chipMsg.trim()) return;
    onHaptic?.();
    onAddCustomChip(chipLabel.trim(), chipMsg.trim());
    setChipLabel('');
    setChipMsg('');
    setShowAddChip(false);
  };

  const handleLoadQueue = () => {
    onHaptic?.();
    const parsed = parseMultiNumberQueue(queueInput, countryCode);
    setQueueItems(parsed);
  };

  const handleMarkQueueSent = (id: string) => {
    onHaptic?.();
    setQueueItems((prev) =>
      prev.map((q) => (q.id === id ? { ...q, sent: true } : q))
    );
  };

  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
      {/* Left: Direct Chat Hero Card */}
      <div className="lg:col-span-7">
        <section className="rr-frosted relative h-full rounded-2xl p-3 sm:p-4">
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <h2 className="bg-gradient-to-r from-emerald-300 via-sky-200 to-amber-300 bg-clip-text text-[17px] font-bold tracking-tight text-transparent sm:text-[19px]">
                {t.direct.heading}
              </h2>
              <p className="mt-0.5 text-xs text-slate-300">
                {t.direct.subheading}
              </p>
            </div>
            <span className="shrink-0 whitespace-nowrap rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
              Zero OTP
            </span>
          </div>

          {/* Country Code + Phone Input */}
          <div className="grid grid-cols-12 gap-2">
            <div className="col-span-4">
              <label
                htmlFor="direct-country-code"
                className="mb-1 block text-[11px] font-semibold text-slate-300"
              >
                {t.direct.countryLabel}
              </label>
              <div className="mt-5">
                <select
                  id="direct-country-code"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="h-10 w-full rounded-xl border border-white/15 bg-black/55 px-2 text-xs font-medium text-slate-100 focus:border-emerald-400 focus:outline-none sm:text-[13px]"
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.code} value={c.code} className="bg-slate-950">
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="col-span-8">
              <label
                htmlFor="direct-phone-input"
                className="mb-1 block text-[11px] font-semibold text-slate-300"
              >
                {t.direct.phoneLabel}
              </label>
              <div
                className="relative mt-5 overflow-visible"
                onMouseEnter={() => setPhoneHover(true)}
                onMouseLeave={() => setPhoneHover(false)}
              >
                <PeekabooMascot
                  staggerDelay="0s"
                  testId="peekaboo-mascot-phone"
                  isHovered={phoneHover}
                  isFocused={phoneFocus}
                />
                <div className="relative z-10 flex items-center">
                  <Phone
                    width={16}
                    height={16}
                    className="pointer-events-none absolute left-2.5 z-10 text-slate-400"
                  />
                  <input
                    id="direct-phone-input"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={rawPhone}
                    onFocus={() => setPhoneFocus(true)}
                    onBlur={() => setPhoneFocus(false)}
                    onChange={(e) => setRawPhone(e.target.value)}
                    placeholder={t.direct.phonePlaceholder}
                    data-testid="direct-phone-input"
                    className="font-mono-tabular relative z-10 h-10 w-full rounded-xl border border-white/15 bg-black/55 pr-3 pl-8 text-[13px] text-slate-100 placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Live Cleaned Preview */}
          <div className="mt-1.5 min-h-[18px] text-[11px]">
            {rawPhone.trim().length > 0 ? (
              cleaned.isValid ? (
                <div className="flex flex-wrap items-center gap-1.5 text-emerald-300">
                  <span>{t.direct.cleanedPreview}:</span>
                  <span
                    data-testid="cleaned-phone-preview"
                    className="font-mono-tabular font-bold"
                  >
                    +{cleaned.fullPhone}
                  </span>
                </div>
              ) : (
                <p className="text-amber-300/90">{t.direct.invalidHint}</p>
              )
            ) : (
              <p className="text-slate-400">{t.direct.invalidHint}</p>
            )}
          </div>

          {/* Message Box */}
          <div className="mt-2.5">
            <label
              htmlFor="direct-message-input"
              className="mb-1 block text-[11px] font-semibold text-slate-300"
            >
              {t.direct.messageLabel}
            </label>
            <div
              className="relative mt-5 overflow-visible"
              onMouseEnter={() => setMsgHover(true)}
              onMouseLeave={() => setMsgHover(false)}
            >
              <PeekabooMascot
                staggerDelay="-4.3s"
                testId="peekaboo-mascot-message"
                isHovered={msgHover}
                isFocused={msgFocus}
              />
              <textarea
                id="direct-message-input"
                rows={2}
                value={message}
                onFocus={() => setMsgFocus(true)}
                onBlur={() => setMsgFocus(false)}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.direct.messagePlaceholder}
                data-testid="direct-message-input"
                className="relative z-10 w-full resize-y rounded-xl border border-white/15 bg-black/55 px-3 py-2 text-[13px] text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Editable Quick Message Templates */}
          <div className="mt-2.5">
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <p className="text-[11px] font-semibold text-slate-300">
                {t.direct.chipsTitle}
              </p>
              <button
                type="button"
                onClick={() => setShowAddChip((v) => !v)}
                data-testid="toggle-add-chip-btn"
                className="btn-3d btn-3d-amber inline-flex min-h-[28px] cursor-pointer items-center gap-1 rounded-lg px-2.5 py-0.5 text-[11px] font-bold"
              >
                <span className="relative z-10">{t.direct.addChipBtn}</span>
              </button>
            </div>

            {showAddChip && (
              <form
                onSubmit={handleSaveCustomChip}
                className="mb-2 grid grid-cols-1 gap-1.5 rounded-xl border border-white/15 bg-black/55 p-2 sm:grid-cols-12"
              >
                <input
                  type="text"
                  value={chipLabel}
                  onChange={(e) => setChipLabel(e.target.value)}
                  placeholder={t.direct.chipTitlePlaceholder}
                  data-testid="custom-chip-label-input"
                  className="h-8 rounded-lg border border-white/15 bg-black/60 px-2.5 text-xs text-slate-100 sm:col-span-4"
                />
                <input
                  type="text"
                  value={chipMsg}
                  onChange={(e) => setChipMsg(e.target.value)}
                  placeholder={t.direct.chipMsgPlaceholder}
                  data-testid="custom-chip-msg-input"
                  className="h-8 rounded-lg border border-white/15 bg-black/60 px-2.5 text-xs text-slate-100 sm:col-span-6"
                />
                <button
                  type="submit"
                  disabled={!chipLabel.trim() || !chipMsg.trim()}
                  data-testid="save-custom-chip-btn"
                  className="btn-3d btn-3d-emerald h-8 cursor-pointer rounded-lg px-2.5 text-xs font-bold disabled:opacity-40 sm:col-span-2"
                >
                  <span className="relative z-10">{t.direct.saveChipBtn}</span>
                </button>
              </form>
            )}

            <div className="flex flex-wrap gap-1.5">
              {allChips.map((chip) => {
                const isSelected = message === chip.message;
                return (
                  <div
                    key={chip.id}
                    className={`inline-flex items-center rounded-xl border transition-all duration-150 ${
                      isSelected
                        ? 'border-emerald-400/75 bg-emerald-500/20 text-emerald-200 shadow-sm'
                        : 'border-white/15 bg-white/[0.05] text-slate-200 hover:border-white/30'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onHaptic?.();
                        setMessage(chip.message);
                      }}
                      className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 px-2.5 py-1 text-xs font-medium transition-transform duration-150 active:scale-95"
                    >
                      <MessageSquare width={16} height={16} className="h-3 w-3 shrink-0" />
                      <span>{chip.label}</span>
                    </button>
                    {chip.custom && (
                      <button
                        type="button"
                        aria-label={`Delete ${chip.label}`}
                        onClick={() => onDeleteCustomChip(chip.id)}
                        className="mr-1 flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-slate-400 transition-transform duration-150 hover:bg-rose-500/20 hover:text-rose-300 active:scale-95"
                      >
                        <X width={16} height={16} className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Primary Native <a> Action + Copy Link — 3D Glossy Tactile Buttons */}
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            {cleaned.isValid ? (
              <a
                href={"https://" + "api.whatsapp.com/send?phone=" + cleaned.fullPhone + "&text=" + encodeURIComponent(message)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  onHaptic?.();
                  handleSaveIfValid();
                }}
                data-testid="launch-whatsapp-link"
                className="btn-3d btn-3d-emerald inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-[13px] font-bold"
              >
                <ExternalLink width={16} height={16} className="relative z-10" />
                <span className="relative z-10">{t.direct.openWhatsApp}</span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                data-testid="launch-whatsapp-disabled"
                className="btn-3d btn-3d-glass inline-flex min-h-[44px] flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-white/15 px-4 py-2 text-[13px] font-semibold text-slate-300/80"
              >
                <ExternalLink width={16} height={16} className="relative z-10" />
                <span className="relative z-10">{t.direct.enterValidFirst}</span>
              </button>
            )}

            <button
              type="button"
              disabled={!cleaned.isValid}
              onClick={handleCopyLinkAndText}
              data-testid="copy-link-text-btn"
              className="btn-3d btn-3d-glass inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-white/15 px-4 py-2 text-[13px] font-bold disabled:cursor-not-allowed disabled:opacity-50"
            >
              {copied ? (
                <>
                  <Check width={16} height={16} className="relative z-10 text-emerald-400" />
                  <span className="relative z-10 text-emerald-300">{t.direct.copied}</span>
                </>
              ) : (
                <>
                  <Copy width={16} height={16} className="relative z-10" />
                  <span className="relative z-10">{t.direct.copyLinkText}</span>
                </>
              )}
            </button>
          </div>
        </section>
      </div>

      {/* Right Column: Recent Numbers + Multi-Number Quick Queue */}
      <div className="space-y-3 lg:col-span-5">
        <section className="rr-frosted rounded-2xl p-3 sm:p-3.5">
          <div className="mb-2 flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-1.5 bg-gradient-to-r from-amber-300 to-emerald-300 bg-clip-text text-sm font-bold text-transparent">
              <Clock width={16} height={16} className="text-amber-400" />
              <span>{t.direct.recentTitle}</span>
            </h3>
            {recentNumbers.length > 0 && (
              <button
                type="button"
                onClick={onClearRecent}
                data-testid="clear-recent-btn"
                className="btn-3d btn-3d-rose inline-flex min-h-[30px] cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-0.5 text-[11px] font-bold"
              >
                <Trash2 width={16} height={16} className="relative z-10 h-3 w-3" />
                <span className="relative z-10">{t.direct.clearRecent}</span>
              </button>
            )}
          </div>

          {!historyEnabled && (
            <p className="mb-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-2.5 py-1.5 text-[11px] text-amber-200">
              {t.direct.historyDisabled}
            </p>
          )}

          {recentNumbers.length === 0 ? (
            <div className="rounded-xl border border-white/10 bg-black/40 p-3 text-center text-xs text-slate-400">
              {t.direct.noRecent}
            </div>
          ) : (
            <ul className="space-y-1.5" data-testid="recent-numbers-list">
              {recentNumbers.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-2.5 py-2"
                >
                  <div className="min-w-0 flex-1">
                    <div className="font-mono-tabular truncate text-xs font-bold text-slate-100">
                      +{item.fullPhone}
                    </div>
                    {item.message && (
                      <p className="truncate text-[11px] text-slate-400">{item.message}</p>
                    )}
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleLoadRecent(item)}
                      className="btn-3d btn-3d-glass min-h-[30px] cursor-pointer rounded-lg border border-white/15 px-2.5 text-[11px] font-semibold"
                    >
                      <span className="relative z-10">{t.direct.reuse}</span>
                    </button>
                    <a
                      href={"https://" + "api.whatsapp.com/send?phone=" + item.fullPhone + "&text=" + encodeURIComponent(item.message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-3d btn-3d-emerald inline-flex min-h-[30px] items-center gap-1 rounded-lg px-2.5 text-[11px] font-bold"
                    >
                      <ExternalLink width={16} height={16} className="relative z-10 h-3 w-3" />
                      <span className="relative z-10">{t.direct.openAgain}</span>
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Multi-Number Quick Queue */}
        <section className="rr-frosted rounded-2xl p-3 sm:p-3.5">
          <div className="mb-2 flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-1.5 bg-gradient-to-r from-sky-300 to-purple-300 bg-clip-text text-sm font-bold text-transparent">
              <ListChecks width={16} height={16} className="text-sky-400" />
              <span>{t.direct.queueTitle}</span>
            </h3>
            {queueItems.length > 0 && (
              <button
                type="button"
                onClick={() => setQueueItems([])}
                className="btn-3d btn-3d-glass min-h-[28px] cursor-pointer rounded-lg border border-white/15 px-2.5 text-[11px] font-semibold"
              >
                <span className="relative z-10">{t.direct.clearQueueBtn}</span>
              </button>
            )}
          </div>

          <div className="flex gap-1.5">
            <textarea
              rows={2}
              value={queueInput}
              onChange={(e) => setQueueInput(e.target.value)}
              placeholder={t.direct.queuePlaceholder}
              data-testid="multi-queue-input"
              className="font-mono-tabular min-w-0 flex-1 resize-none rounded-xl border border-white/15 bg-black/55 px-2.5 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
            />
            <button
              type="button"
              onClick={handleLoadQueue}
              disabled={!queueInput.trim()}
              data-testid="load-queue-btn"
              className="btn-3d btn-3d-sky shrink-0 cursor-pointer rounded-xl px-3.5 text-xs font-bold disabled:opacity-45"
            >
              <span className="relative z-10">{t.direct.loadQueueBtn}</span>
            </button>
          </div>

          {queueItems.length === 0 ? (
            <p className="mt-2 text-[11px] text-slate-400">{t.direct.queueEmpty}</p>
          ) : (
            <ul className="mt-2 space-y-1.5" data-testid="multi-queue-list">
              {queueItems.map((q, idx) => (
                <li
                  key={q.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/45 px-2.5 py-1.5"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                        q.sent
                          ? 'bg-emerald-500 text-slate-950'
                          : 'border border-white/20 text-slate-300'
                      }`}
                    >
                      {q.sent ? <Check width={16} height={16} className="h-3 w-3" /> : idx + 1}
                    </span>
                    <span className="font-mono-tabular truncate text-xs font-semibold text-slate-100">
                      +{q.fullPhone}
                    </span>
                  </div>
                  <a
                    href={"https://" + "api.whatsapp.com/send?phone=" + q.fullPhone + "&text=" + encodeURIComponent(message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleMarkQueueSent(q.id)}
                    className="btn-3d btn-3d-emerald inline-flex min-h-[30px] shrink-0 items-center gap-1 rounded-lg px-2.5 text-[11px] font-bold"
                  >
                    <ExternalLink width={16} height={16} className="relative z-10 h-3 w-3" />
                    <span className="relative z-10">{t.direct.queueSendBtn}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
};
