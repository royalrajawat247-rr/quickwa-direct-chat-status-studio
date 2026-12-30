import React, { useEffect, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileSpreadsheet,
  FolderPlus,
  Megaphone,
  Plus,
  QrCode,
  SkipForward,
  Sparkles,
  Trash2,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { COUNTRY_CODES } from '../constants/ecosystem';
import { TranslationBundle } from '../constants/translations';
import {
  CONTACT_TAGS,
  ContactGroup,
  ContactTag,
  generateContactsCsv,
  generateContactsVcard,
  sanitizeFileSlug,
} from '../utils/contactExport';
import {
  buildWaMeUrl,
  buildWhatsAppUrl,
  cleanBulkMessageSpacing,
  cleanPhoneNumber,
  parseWhatsAppPreview,
} from '../utils/whatsapp';
import { copyToClipboard } from '../utils/clipboard';

interface ToolsTabProps {
  t: TranslationBundle;
  contactGroups: ContactGroup[];
  onChangeGroups: (next: ContactGroup[]) => void;
  onHaptic?: () => void;
}

export const ToolsTab: React.FC<ToolsTabProps> = ({
  t,
  contactGroups,
  onChangeGroups,
  onHaptic,
}) => {
  // 1. Instant wa.me Link & Scannable QR Code Generator
  const [qrTitle, setQrTitle] = useState('RR Tech Labs');
  const [qrCountry, setQrCountry] = useState('+91');
  const [qrRawPhone, setQrRawPhone] = useState('');
  const [qrMessage, setQrMessage] = useState('Hello! I scanned your WhatsApp QR.');
  const [waMeCopied, setWaMeCopied] = useState(false);
  const qrCardCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const cleanedQr = useMemo(
    () => cleanPhoneNumber(qrRawPhone, qrCountry),
    [qrRawPhone, qrCountry]
  );

  const qrApiLink = useMemo(() => {
    if (!cleanedQr.isValid) return '';
    return buildWhatsAppUrl(cleanedQr.fullPhone, qrMessage);
  }, [cleanedQr.isValid, cleanedQr.fullPhone, qrMessage]);

  const waMeLink = useMemo(() => {
    if (!cleanedQr.isValid) return '';
    return buildWaMeUrl(cleanedQr.fullPhone, qrMessage);
  }, [cleanedQr.isValid, cleanedQr.fullPhone, qrMessage]);

  useEffect(() => {
    const canvas = qrCardCanvasRef.current;
    if (!canvas || !waMeLink) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cancelled = false;

    const renderQrCard = async () => {
      const W = 640;
      const H = 820;
      canvas.width = W;
      canvas.height = H;

      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, '#070b14');
      grad.addColorStop(1, '#11162c');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = 'rgba(16, 185, 129, 0.55)';
      ctx.lineWidth = 4;
      ctx.strokeRect(20, 20, W - 40, H - 40);

      ctx.fillStyle = '#f8fafc';
      ctx.textAlign = 'center';
      ctx.font = '700 34px "Outfit", "Plus Jakarta Sans", sans-serif';
      ctx.fillText((qrTitle.trim() || 'WhatsApp Direct').slice(0, 28), W / 2, 92);

      const boxSize = 420;
      const boxX = (W - boxSize) / 2;
      const boxY = 140;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(boxX, boxY, boxSize, boxSize, 24);
      ctx.fill();

      const offscreen = document.createElement('canvas');
      await QRCode.toCanvas(offscreen, waMeLink, {
        width: 376,
        margin: 1,
        color: { dark: '#090d1a', light: '#ffffff' },
      });
      if (cancelled) return;

      ctx.drawImage(offscreen, boxX + 22, boxY + 22);

      ctx.fillStyle = '#34d399';
      ctx.font = '600 28px "JetBrains Mono", monospace';
      ctx.fillText(`+${cleanedQr.fullPhone}`, W / 2, 635);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('Scan to chat instantly on WhatsApp', W / 2, 692);
      ctx.fillStyle = '#64748b';
      ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('QuickWA · RR Tech Labs', W / 2, 756);
    };

    renderQrCard().catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [waMeLink, qrTitle, cleanedQr.fullPhone]);

  const handleCopyWaMe = async () => {
    if (!waMeLink) return;
    onHaptic?.();
    const ok = await copyToClipboard(waMeLink);
    if (ok) {
      setWaMeCopied(true);
      window.setTimeout(() => setWaMeCopied(false), 2000);
    }
  };

  const handleDownloadQrCard = () => {
    onHaptic?.();
    const canvas = qrCardCanvasRef.current;
    if (!canvas || !waMeLink) return;
    const link = document.createElement('a');
    link.download = `quickwa-qr-${sanitizeFileSlug(qrTitle)}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  // 2. Bulk Message Formatter
  const [formatterText, setFormatterText] = useState(
    '*Special Update*\n\nHello! _Weekend offers_ are now live.\nOld price ~₹999~ → Now *₹699*.\nUse code `QUICKWA` at checkout.'
  );
  const [formatterCopied, setFormatterCopied] = useState(false);
  const formatterTextareaRef = useRef<HTMLTextAreaElement | null>(null);

  const previewSegments = useMemo(
    () => parseWhatsAppPreview(formatterText),
    [formatterText]
  );

  const applyWrapToken = (token: string) => {
    onHaptic?.();
    const el = formatterTextareaRef.current;
    if (!el) return;
    const start = el.selectionStart ?? 0;
    const end = el.selectionEnd ?? 0;
    const selected = formatterText.slice(start, end) || 'text';
    const next =
      formatterText.slice(0, start) +
      `${token}${selected}${token}` +
      formatterText.slice(end);
    setFormatterText(next);
    window.requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + token.length, start + token.length + selected.length);
    });
  };

  const handleCleanSpacing = () => {
    onHaptic?.();
    setFormatterText((prev) => cleanBulkMessageSpacing(prev));
  };

  const handleCopyFormatted = async () => {
    if (!formatterText.trim()) return;
    onHaptic?.();
    const ok = await copyToClipboard(formatterText);
    if (ok) {
      setFormatterCopied(true);
      window.setTimeout(() => setFormatterCopied(false), 2000);
    }
  };

  // 3. Contact Groups + CSV / vCard + 1-Tap Sequential Bulk Broadcast
  const [newGroupName, setNewGroupName] = useState('');
  const [newGroupMsg, setNewGroupMsg] = useState('');
  const [draftContacts, setDraftContacts] = useState<
    Record<
      string,
      { name: string; countryCode: string; rawPhone: string; message: string; tag: ContactTag | '' }
    >
  >({});
  const [groupTagFilters, setGroupTagFilters] = useState<Record<string, ContactTag | 'All'>>({});
  const [activeBroadcast, setActiveBroadcast] = useState<{
    groupId: string;
    index: number;
    sentIds: string[];
  } | null>(null);

  const TAG_BADGE_CLASSES: Record<ContactTag, string> = {
    Clients: 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25',
    Family: 'border-amber-400/45 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25',
    Work: 'border-sky-400/45 bg-sky-500/15 text-sky-200 hover:bg-sky-500/25',
  };

  const handleCreateGroup = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newGroupName.trim();
    if (!trimmed) return;
    onHaptic?.();
    const created: ContactGroup = {
      id: `grp-${Date.now()}`,
      name: trimmed,
      defaultMessage: newGroupMsg.trim(),
      contacts: [],
      createdAt: Date.now(),
    };
    onChangeGroups([created, ...contactGroups]);
    setNewGroupName('');
    setNewGroupMsg('');
  };

  const handleDeleteGroup = (groupId: string) => {
    onHaptic?.();
    if (activeBroadcast?.groupId === groupId) setActiveBroadcast(null);
    onChangeGroups(contactGroups.filter((g) => g.id !== groupId));
  };

  const getDraft = (groupId: string) =>
    draftContacts[groupId] || {
      name: '',
      countryCode: '+91',
      rawPhone: '',
      message: '',
      tag: '' as ContactTag | '',
    };

  const updateDraft = (
    groupId: string,
    patch: Partial<{
      name: string;
      countryCode: string;
      rawPhone: string;
      message: string;
      tag: ContactTag | '';
    }>
  ) => {
    const current = getDraft(groupId);
    setDraftContacts((prev) => ({
      ...prev,
      [groupId]: { ...current, ...patch },
    }));
  };

  const handleAddContact = (groupId: string) => {
    const draft = getDraft(groupId);
    const cleaned = cleanPhoneNumber(draft.rawPhone, draft.countryCode);
    if (!cleaned.isValid) return;
    onHaptic?.();

    const nextGroups = contactGroups.map((group) => {
      if (group.id !== groupId) return group;
      return {
        ...group,
        contacts: [
          ...group.contacts,
          {
            id: `cnt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            name: draft.name.trim() || `+${cleaned.fullPhone}`,
            countryCode: draft.countryCode,
            rawPhone: cleaned.localDigits,
            cleanPhone: cleaned.fullPhone,
            message: draft.message.trim(),
            ...(draft.tag ? { tag: draft.tag } : {}),
          },
        ],
      };
    });

    onChangeGroups(nextGroups);
    setDraftContacts((prev) => ({
      ...prev,
      [groupId]: {
        name: '',
        countryCode: draft.countryCode,
        rawPhone: '',
        message: '',
        tag: draft.tag,
      },
    }));
  };

  const handleCycleContactTag = (groupId: string, contactId: string) => {
    onHaptic?.();
    const cycle: Array<ContactTag | undefined> = ['Clients', 'Family', 'Work', undefined];
    onChangeGroups(
      contactGroups.map((group) => {
        if (group.id !== groupId) return group;
        return {
          ...group,
          contacts: group.contacts.map((c) => {
            if (c.id !== contactId) return c;
            const currentIdx = cycle.indexOf(c.tag);
            const nextTag = cycle[(currentIdx + 1) % cycle.length];
            if (!nextTag) {
              const { tag: _removed, ...rest } = c;
              void _removed;
              return rest;
            }
            return { ...c, tag: nextTag };
          }),
        };
      })
    );
  };

  const handleDeleteContact = (groupId: string, contactId: string) => {
    onChangeGroups(
      contactGroups.map((group) =>
        group.id === groupId
          ? { ...group, contacts: group.contacts.filter((c) => c.id !== contactId) }
          : group
      )
    );
  };

  const downloadBlob = (content: string, mime: string, filename: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleExportCsv = (group: ContactGroup) => {
    onHaptic?.();
    const csv = generateContactsCsv(group);
    downloadBlob(csv, 'text/csv;charset=utf-8;', `${sanitizeFileSlug(group.name)}.csv`);
  };

  const handleExportVcard = (group: ContactGroup) => {
    onHaptic?.();
    const vcf = generateContactsVcard(group);
    downloadBlob(vcf, 'text/vcard;charset=utf-8;', `${sanitizeFileSlug(group.name)}.vcf`);
  };

  const startBroadcast = (groupId: string) => {
    onHaptic?.();
    setActiveBroadcast({ groupId, index: 0, sentIds: [] });
  };

  const advanceBroadcast = (sentContactId?: string) => {
    onHaptic?.();
    setActiveBroadcast((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        index: prev.index + 1,
        sentIds: sentContactId ? [...prev.sentIds, sentContactId] : prev.sentIds,
      };
    });
  };

  return (
    <div className="space-y-3 pb-[62px]">
      <div className="rr-frosted rounded-2xl p-3">
        <h2 className="bg-gradient-to-r from-emerald-300 via-sky-300 to-purple-300 bg-clip-text text-[17px] font-bold tracking-tight text-transparent sm:text-[19px]">
          {t.tools.heading}
        </h2>
        <p className="mt-0.5 text-xs text-slate-400">{t.tools.subheading}</p>
      </div>

      {/* Top Row: Instant wa.me & QR Generator + Bulk Message Formatter */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        <section className="rr-frosted rounded-2xl p-3 sm:p-3.5 lg:col-span-6">
          <h3 className="flex items-center gap-1.5 bg-gradient-to-r from-emerald-300 to-sky-300 bg-clip-text text-sm font-bold text-transparent">
            <QrCode width={16} height={16} className="text-emerald-400" />
            <span>{t.tools.qrHeading}</span>
          </h3>
          <p className="mt-0.5 text-xs text-slate-400">{t.tools.qrSubheading}</p>

          <div className="mt-2.5 space-y-2">
            <div>
              <label htmlFor="qr-title-input" className="mb-1 block text-[11px] font-semibold text-slate-300">
                {t.tools.qrTitleLabel}
              </label>
              <input
                id="qr-title-input"
                type="text"
                value={qrTitle}
                onChange={(e) => setQrTitle(e.target.value)}
                placeholder={t.tools.qrTitlePlaceholder}
                className="h-9 w-full rounded-xl border border-white/15 bg-black/50 px-3 text-[13px] text-slate-100 focus:border-emerald-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-12 gap-2">
              <div className="col-span-4">
                <label htmlFor="qr-country" className="mb-1 block text-[11px] font-semibold text-slate-300">
                  {t.direct.countryLabel}
                </label>
                <select
                  id="qr-country"
                  value={qrCountry}
                  onChange={(e) => setQrCountry(e.target.value)}
                  className="h-9 w-full rounded-xl border border-white/15 bg-black/50 px-2 text-xs font-medium text-slate-100"
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.code} value={c.code} className="bg-slate-950">
                      {c.code}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-span-8">
                <label htmlFor="qr-phone" className="mb-1 block text-[11px] font-semibold text-slate-300">
                  {t.tools.qrPhoneLabel}
                </label>
                <input
                  id="qr-phone"
                  type="tel"
                  value={qrRawPhone}
                  onChange={(e) => setQrRawPhone(e.target.value)}
                  placeholder={t.tools.qrPhonePlaceholder}
                  data-testid="qr-phone-input"
                  className="font-mono-tabular h-9 w-full rounded-xl border border-white/15 bg-black/50 px-3 text-[13px] text-slate-100 focus:border-emerald-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="qr-msg" className="mb-1 block text-[11px] font-semibold text-slate-300">
                {t.tools.qrMessageLabel}
              </label>
              <input
                id="qr-msg"
                type="text"
                value={qrMessage}
                onChange={(e) => setQrMessage(e.target.value)}
                placeholder={t.tools.qrMessagePlaceholder}
                className="h-9 w-full rounded-xl border border-white/15 bg-black/50 px-3 text-[13px] text-slate-100 focus:border-emerald-400 focus:outline-none"
              />
            </div>
          </div>

          {waMeLink ? (
            <div className="mt-3 space-y-2.5">
              <div className="rounded-xl border border-white/15 bg-black/50 p-2.5">
                <div className="mb-0.5 text-[10px] font-semibold text-slate-400">
                  {t.tools.waMeLabel}
                </div>
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono-tabular min-w-0 truncate text-xs text-emerald-300">
                    {waMeLink}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyWaMe}
                    className="inline-flex min-h-[30px] shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-white/15 bg-white/10 px-2.5 text-[11px] font-bold text-slate-100 hover:bg-white/20"
                  >
                    {waMeCopied ? <Check width={16} height={16} /> : <Copy width={16} height={16} />}
                    <span>{waMeCopied ? t.direct.copied : t.tools.copyUrl}</span>
                  </button>
                </div>
                <p className="font-mono-tabular mt-1 truncate text-[10px] text-slate-500">
                  {qrApiLink}
                </p>
              </div>

              <div className="flex flex-col items-center gap-2">
                <canvas
                  ref={qrCardCanvasRef}
                  data-testid="qr-card-canvas"
                  className="h-auto w-full max-w-[190px] rounded-xl border border-white/15 shadow-lg"
                />
                <button
                  type="button"
                  onClick={handleDownloadQrCard}
                  data-testid="download-qr-card"
                  className="btn-3d btn-3d-emerald inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-bold"
                >
                  <Download width={16} height={16} className="relative z-10" />
                  <span className="relative z-10">{t.tools.downloadQrCard}</span>
                </button>
              </div>
            </div>
          ) : (
            <p className="mt-3 rounded-xl border border-white/10 bg-black/45 p-3 text-center text-xs text-slate-400">
              {t.tools.qrEmptyHint}
            </p>
          )}
        </section>

        {/* Bulk Message Formatter */}
        <section className="rr-frosted flex flex-col rounded-2xl p-3 sm:p-3.5 lg:col-span-6">
          <h3 className="flex items-center gap-1.5 bg-gradient-to-r from-amber-300 to-pink-300 bg-clip-text text-sm font-bold text-transparent">
            <Sparkles width={16} height={16} className="text-amber-400" />
            <span>{t.tools.formatterHeading}</span>
          </h3>
          <p className="mt-0.5 text-xs text-slate-400">{t.tools.formatterSubheading}</p>

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => applyWrapToken('*')}
              className="min-h-[32px] cursor-pointer rounded-lg border border-white/15 bg-black/50 px-2.5 text-xs font-bold text-slate-100 hover:border-emerald-400/60"
            >
              {t.tools.boldBtn}
            </button>
            <button
              type="button"
              onClick={() => applyWrapToken('_')}
              className="min-h-[32px] cursor-pointer rounded-lg border border-white/15 bg-black/50 px-2.5 text-xs italic text-slate-100 hover:border-emerald-400/60"
            >
              {t.tools.italicBtn}
            </button>
            <button
              type="button"
              onClick={() => applyWrapToken('~')}
              className="min-h-[32px] cursor-pointer rounded-lg border border-white/15 bg-black/50 px-2.5 text-xs line-through text-slate-100 hover:border-emerald-400/60"
            >
              {t.tools.strikeBtn}
            </button>
            <button
              type="button"
              onClick={() => applyWrapToken('`')}
              className="font-mono-tabular min-h-[32px] cursor-pointer rounded-lg border border-white/15 bg-black/50 px-2.5 text-xs text-slate-100 hover:border-emerald-400/60"
            >
              {t.tools.monoBtn}
            </button>
            <button
              type="button"
              onClick={handleCleanSpacing}
              className="min-h-[32px] cursor-pointer rounded-lg border border-amber-400/40 bg-amber-500/15 px-2.5 text-xs font-semibold text-amber-200 hover:bg-amber-500/25"
            >
              {t.tools.cleanBreaksBtn}
            </button>
          </div>

          <div className="mt-2">
            <label htmlFor="bulk-formatter-input" className="mb-1 block text-[11px] font-semibold text-slate-300">
              {t.tools.formatterInputLabel}
            </label>
            <textarea
              id="bulk-formatter-input"
              ref={formatterTextareaRef}
              rows={3}
              value={formatterText}
              onChange={(e) => setFormatterText(e.target.value)}
              placeholder={t.tools.formatterPlaceholder}
              data-testid="bulk-formatter-input"
              className="w-full resize-y rounded-xl border border-white/15 bg-black/50 px-3 py-2 text-[13px] text-slate-100 focus:border-emerald-400 focus:outline-none"
            />
          </div>

          <div className="mt-2.5 flex-1">
            <div className="mb-1 text-[11px] font-semibold text-slate-300">
              {t.tools.formatterPreviewLabel}
            </div>
            <div
              data-testid="bulk-formatter-preview"
              className="min-h-[78px] rounded-xl border border-emerald-500/25 bg-[#0a2620]/75 p-2.5 text-[13px] leading-relaxed text-slate-100"
            >
              {previewSegments.map((seg, idx) => {
                if (seg.type === 'br') return <br key={idx} />;
                if (seg.type === 'bold') return <strong key={idx}>{seg.content}</strong>;
                if (seg.type === 'italic') return <em key={idx}>{seg.content}</em>;
                if (seg.type === 'strike') return <del key={idx}>{seg.content}</del>;
                if (seg.type === 'mono') {
                  return (
                    <code
                      key={idx}
                      className="font-mono-tabular rounded bg-black/40 px-1 py-0.5 text-xs text-emerald-200"
                    >
                      {seg.content}
                    </code>
                  );
                }
                return <React.Fragment key={idx}>{seg.content}</React.Fragment>;
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyFormatted}
            className="btn-3d btn-3d-glass mt-2.5 inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 px-3 py-2 text-xs font-bold"
          >
            {formatterCopied ? (
              <>
                <Check width={16} height={16} className="text-emerald-400" />
                <span className="text-emerald-300">{t.direct.copied}</span>
              </>
            ) : (
              <>
                <Copy width={16} height={16} />
                <span>{t.tools.copyFormatted}</span>
              </>
            )}
          </button>
        </section>
      </div>

      {/* Contact Groups + 1-Tap Sequential Bulk Broadcast + CSV / vCard Export */}
      <section className="rr-frosted rounded-2xl p-3 sm:p-3.5">
        <h3 className="flex items-center gap-1.5 bg-gradient-to-r from-emerald-300 via-amber-300 to-pink-300 bg-clip-text text-sm font-bold text-transparent">
          <Users width={16} height={16} className="text-emerald-400" />
          <span>{t.tools.groupsHeading}</span>
        </h3>
        <p className="mt-0.5 text-xs text-slate-400">{t.tools.groupsSubheading}</p>

        <form
          onSubmit={handleCreateGroup}
          className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-12"
        >
          <input
            type="text"
            value={newGroupName}
            onChange={(e) => setNewGroupName(e.target.value)}
            placeholder={t.tools.newGroupNamePlaceholder}
            data-testid="new-group-name-input"
            className="h-9 rounded-xl border border-white/15 bg-black/50 px-3 text-xs text-slate-100 focus:border-emerald-400 focus:outline-none sm:col-span-4"
          />
          <input
            type="text"
            value={newGroupMsg}
            onChange={(e) => setNewGroupMsg(e.target.value)}
            placeholder={t.tools.newGroupMsgPlaceholder}
            data-testid="new-group-msg-input"
            className="h-9 rounded-xl border border-white/15 bg-black/50 px-3 text-xs text-slate-100 focus:border-emerald-400 focus:outline-none sm:col-span-5"
          />
          <button
            type="submit"
            disabled={!newGroupName.trim()}
            data-testid="create-group-btn"
            className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-bold sm:col-span-3 ${
              newGroupName.trim()
                ? 'btn-3d btn-3d-emerald cursor-pointer'
                : 'cursor-not-allowed border border-white/15 bg-white/5 text-slate-400'
            }`}
          >
            <FolderPlus width={16} height={16} className="relative z-10" />
            <span className="relative z-10">{t.tools.createGroupBtn}</span>
          </button>
        </form>

        {contactGroups.length === 0 ? (
          <div className="mt-3 rounded-xl border border-white/10 bg-black/45 p-3.5 text-center text-xs text-slate-400">
            {t.tools.noGroups}
          </div>
        ) : (
          <div className="mt-3 space-y-2.5" data-testid="contact-groups-list">
            {contactGroups.map((group) => {
              const draft = getDraft(group.id);
              const cleanedDraft = cleanPhoneNumber(draft.rawPhone, draft.countryCode);
              const isBroadcasting = activeBroadcast?.groupId === group.id;
              const currentIndex = isBroadcasting ? activeBroadcast.index : 0;
              const currentContact =
                isBroadcasting && currentIndex < group.contacts.length
                  ? group.contacts[currentIndex]
                  : null;
              const broadcastComplete =
                isBroadcasting &&
                group.contacts.length > 0 &&
                currentIndex >= group.contacts.length;

              return (
                <div
                  key={group.id}
                  className="rounded-xl border border-white/15 bg-black/45 p-2.5 sm:p-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="truncate text-xs font-bold text-slate-100 sm:text-sm">
                          {group.name}
                        </h4>
                        <span className="font-mono-tabular text-[11px] text-slate-400">
                          · {group.contacts.length} {t.tools.contactsCount}
                        </span>
                      </div>
                      {group.defaultMessage && (
                        <p className="mt-0.5 truncate text-[11px] text-slate-400">
                          {group.defaultMessage}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        disabled={group.contacts.length === 0}
                        onClick={() => startBroadcast(group.id)}
                        data-testid={`bulk-broadcast-btn-${group.id}`}
                        className="btn-3d btn-3d-amber inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-lg px-2.5 text-[11px] font-bold disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Megaphone width={16} height={16} className="relative z-10 h-3.5 w-3.5" />
                        <span className="relative z-10">{t.tools.bulkBroadcastBtn}</span>
                      </button>
                      <button
                        type="button"
                        disabled={group.contacts.length === 0}
                        onClick={() => handleExportCsv(group)}
                        data-testid={`export-csv-${group.id}`}
                        className="inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-2 text-[11px] font-semibold text-emerald-200 hover:bg-emerald-500/25 disabled:opacity-40"
                      >
                        <FileSpreadsheet width={16} height={16} className="h-3 w-3" />
                        <span>{t.tools.exportCsv}</span>
                      </button>
                      <button
                        type="button"
                        disabled={group.contacts.length === 0}
                        onClick={() => handleExportVcard(group)}
                        data-testid={`export-vcard-${group.id}`}
                        className="inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-lg border border-sky-400/40 bg-sky-500/15 px-2 text-[11px] font-semibold text-sky-200 hover:bg-sky-500/25 disabled:opacity-40"
                      >
                        <UserPlus width={16} height={16} className="h-3 w-3" />
                        <span>{t.tools.exportVcard}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteGroup(group.id)}
                        aria-label={`${t.tools.deleteGroup} ${group.name}`}
                        className="inline-flex min-h-[32px] cursor-pointer items-center justify-center rounded-lg border border-rose-500/35 bg-rose-500/10 px-2 text-rose-300 hover:bg-rose-500/20"
                      >
                        <Trash2 width={16} height={16} className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Active Sequential Bulk Broadcast Bar */}
                  {isBroadcasting && (
                    <div
                      data-testid="sequential-broadcast-panel"
                      className="mt-2.5 rounded-xl border border-amber-400/45 bg-amber-500/10 p-2.5"
                    >
                      <div className="mb-1.5 flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-amber-200">
                          {t.tools.broadcastHeader} · {Math.min(currentIndex + 1, group.contacts.length)} / {group.contacts.length}
                        </span>
                        <button
                          type="button"
                          onClick={() => setActiveBroadcast(null)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-white/15 bg-black/50 px-2 py-0.5 text-[11px] font-semibold text-slate-200"
                        >
                          <X width={16} height={16} className="h-3 w-3" />
                          <span>{t.tools.broadcastStop}</span>
                        </button>
                      </div>

                      {broadcastComplete ? (
                        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                          <Check width={16} height={16} />
                          <span>{t.tools.broadcastDone}</span>
                        </div>
                      ) : currentContact ? (
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-bold text-white">
                              {currentContact.name}{' '}
                              <span className="font-mono-tabular text-emerald-300">
                                +{currentContact.cleanPhone}
                              </span>
                            </div>
                            <p className="truncate text-[11px] text-slate-300">
                              {currentContact.message || group.defaultMessage || '—'}
                            </p>
                          </div>
                          <div className="flex shrink-0 items-center gap-1.5">
                            <a
                              href={"https://" + "api.whatsapp.com/send?phone=" + currentContact.cleanPhone + "&text=" + encodeURIComponent(currentContact.message || group.defaultMessage || '')}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => advanceBroadcast(currentContact.id)}
                              data-testid="broadcast-send-next-link"
                              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-emerald-500 px-3 text-xs font-bold text-slate-950 hover:bg-emerald-400"
                            >
                              <ExternalLink width={16} height={16} className="h-3.5 w-3.5" />
                              <span>
                                {t.tools.broadcastSendNext} ({currentIndex + 1}/{group.contacts.length})
                              </span>
                            </a>
                            <button
                              type="button"
                              onClick={() => advanceBroadcast()}
                              className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-white/15 bg-black/50 px-2.5 text-xs font-semibold text-slate-200"
                            >
                              <SkipForward width={16} height={16} className="h-3.5 w-3.5" />
                              <span>{t.tools.broadcastSkip}</span>
                            </button>
                          </div>
                        </div>
                      ) : null}
                    </div>
                  )}

                  {/* Add Contact Row (with Tag selector) */}
                  <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-12">
                    <input
                      type="text"
                      value={draft.name}
                      onChange={(e) => updateDraft(group.id, { name: e.target.value })}
                      placeholder={t.tools.contactNamePlaceholder}
                      data-testid={`group-contact-name-${group.id}`}
                      className="h-9 rounded-lg border border-white/15 bg-black/60 px-2.5 text-xs text-slate-100 sm:col-span-2"
                    />
                    <div className="flex gap-1.5 sm:col-span-4">
                      <select
                        value={draft.countryCode}
                        onChange={(e) => updateDraft(group.id, { countryCode: e.target.value })}
                        className="h-9 w-20 shrink-0 rounded-lg border border-white/15 bg-black/60 px-1.5 text-xs text-slate-100"
                      >
                        {COUNTRY_CODES.map((c) => (
                          <option key={c.code} value={c.code} className="bg-slate-950">
                            {c.code}
                          </option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        value={draft.rawPhone}
                        onChange={(e) => updateDraft(group.id, { rawPhone: e.target.value })}
                        placeholder={t.tools.contactPhonePlaceholder}
                        data-testid={`group-contact-phone-${group.id}`}
                        className="font-mono-tabular h-9 min-w-0 flex-1 rounded-lg border border-white/15 bg-black/60 px-2.5 text-xs text-slate-100"
                      />
                    </div>
                    <input
                      type="text"
                      value={draft.message}
                      onChange={(e) => updateDraft(group.id, { message: e.target.value })}
                      placeholder={t.tools.contactMsgPlaceholder}
                      className="h-9 rounded-lg border border-white/15 bg-black/60 px-2.5 text-xs text-slate-100 sm:col-span-2"
                    />
                    <select
                      aria-label="Contact tag"
                      value={draft.tag}
                      onChange={(e) =>
                        updateDraft(group.id, { tag: e.target.value as ContactTag | '' })
                      }
                      data-testid={`group-contact-tag-${group.id}`}
                      className="h-9 rounded-lg border border-white/15 bg-black/60 px-2 text-xs font-medium text-slate-100 sm:col-span-2"
                    >
                      <option value="" className="bg-slate-950">
                        No Tag
                      </option>
                      {CONTACT_TAGS.map((tag) => (
                        <option key={tag} value={tag} className="bg-slate-950">
                          {tag}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      disabled={!cleanedDraft.isValid}
                      onClick={() => handleAddContact(group.id)}
                      data-testid={`group-add-contact-${group.id}`}
                      className={`inline-flex min-h-[36px] items-center justify-center gap-1 rounded-lg px-2.5 text-xs font-bold sm:col-span-2 ${
                        cleanedDraft.isValid
                          ? 'btn-3d btn-3d-emerald cursor-pointer'
                          : 'cursor-not-allowed border border-white/15 bg-white/5 text-slate-400'
                      }`}
                    >
                      <Plus width={16} height={16} className="relative z-10 h-3.5 w-3.5" />
                      <span className="relative z-10">{t.tools.addContactBtn}</span>
                    </button>
                  </div>

                  {/* Tag Filter Bar */}
                  {group.contacts.length > 0 && (() => {
                    const activeFilter = groupTagFilters[group.id] || 'All';
                    const filterOptions: Array<ContactTag | 'All'> = ['All', ...CONTACT_TAGS];
                    return (
                      <div
                        className="mt-2.5 flex flex-wrap items-center gap-1.5"
                        data-testid={`group-tag-filters-${group.id}`}
                      >
                        {filterOptions.map((opt) => {
                          const count =
                            opt === 'All'
                              ? group.contacts.length
                              : group.contacts.filter((c) => c.tag === opt).length;
                          const selected = activeFilter === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => {
                                onHaptic?.();
                                setGroupTagFilters((prev) => ({ ...prev, [group.id]: opt }));
                              }}
                              data-testid={`group-tag-filter-${group.id}-${opt}`}
                              className={`cursor-pointer rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                                selected
                                  ? opt === 'Clients'
                                    ? 'border-emerald-400/70 bg-emerald-500/25 text-emerald-100'
                                    : opt === 'Family'
                                    ? 'border-amber-400/70 bg-amber-500/25 text-amber-100'
                                    : opt === 'Work'
                                    ? 'border-sky-400/70 bg-sky-500/25 text-sky-100'
                                    : 'border-white/40 bg-white/15 text-white'
                                  : 'border-white/10 bg-black/40 text-slate-400 hover:border-white/25 hover:text-slate-200'
                              }`}
                            >
                              {opt} ({count})
                            </button>
                          );
                        })}
                      </div>
                    );
                  })()}

                  {/* Group Members */}
                  {group.contacts.length === 0 ? (
                    <p className="mt-2 text-xs text-slate-500">
                      {t.tools.noContactsInGroup}
                    </p>
                  ) : (() => {
                    const activeFilter = groupTagFilters[group.id] || 'All';
                    const visibleContacts =
                      activeFilter === 'All'
                        ? group.contacts
                        : group.contacts.filter((c) => c.tag === activeFilter);
                    if (visibleContacts.length === 0) {
                      return (
                        <p className="mt-2 text-xs text-slate-500">
                          No contacts tagged as {activeFilter}.
                        </p>
                      );
                    }
                    return (
                      <ul className="mt-2 space-y-1.5" data-testid={`group-members-${group.id}`}>
                        {visibleContacts.map((c) => {
                          const effectiveMsg = c.message || group.defaultMessage || '';
                          const wasSent = activeBroadcast?.sentIds.includes(c.id);
                          return (
                            <li
                              key={c.id}
                              className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5"
                            >
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-2 text-xs">
                                  <span className="font-semibold text-slate-100">{c.name}</span>
                                  <span className="font-mono-tabular text-emerald-300">
                                    +{c.cleanPhone}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => handleCycleContactTag(group.id, c.id)}
                                    title="Tap to change tag"
                                    data-testid={`contact-tag-badge-${c.id}`}
                                    className={`cursor-pointer rounded-full border px-2 py-0.5 text-[10px] font-bold transition-colors ${
                                      c.tag
                                        ? TAG_BADGE_CLASSES[c.tag]
                                        : 'border-white/15 bg-white/5 text-slate-400 hover:border-white/30 hover:text-slate-200'
                                    }`}
                                  >
                                    {c.tag || '+ Tag'}
                                  </button>
                                  {wasSent && (
                                    <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-400">
                                      <Check width={16} height={16} className="h-3 w-3" />
                                    </span>
                                  )}
                                </div>
                                {effectiveMsg && (
                                  <p className="truncate text-[11px] text-slate-400">
                                    {effectiveMsg}
                                  </p>
                                )}
                              </div>
                              <div className="flex shrink-0 items-center gap-1.5">
                                <a
                                  href={"https://" + "api.whatsapp.com/send?phone=" + c.cleanPhone + "&text=" + encodeURIComponent(effectiveMsg)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex min-h-[30px] items-center gap-1 rounded-md bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-300 hover:bg-emerald-500/30"
                                >
                                  <ExternalLink width={16} height={16} className="h-3 w-3" />
                                  <span>{t.tools.openChat}</span>
                                </a>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteContact(group.id, c.id)}
                                  aria-label={`Remove ${c.name}`}
                                  className="inline-flex min-h-[30px] cursor-pointer items-center justify-center rounded-md px-1.5 text-slate-400 hover:bg-rose-500/15 hover:text-rose-300"
                                >
                                  <Trash2 width={16} height={16} className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    );
                  })()}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Blank centered 300x250 sandboxed srcDoc iframe container at the very bottom */}
      <div className="flex flex-col items-center">
        <iframe
          title="Sponsored"
          sandbox="allow-scripts"
          srcDoc="<!doctype html><html><body style='margin:0;background:transparent;'></body></html>"
          data-testid="adsterra-slot"
          style={{
            width: '300px',
            height: '250px',
            border: 0,
            display: 'block',
            margin: '10px auto 4px auto',
          }}
          className="rr-frosted-subtle rounded-xl"
        />
        <p className="text-center text-[11px] font-medium text-slate-400">
          {t.tools.sponsoredLabel}
        </p>
      </div>
    </div>
  );
};
