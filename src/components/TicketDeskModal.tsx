import React, { useEffect, useState } from 'react';
import { Check, Mail, Save, X } from 'lucide-react';
import { SUPPORT_EMAIL } from '../constants/ecosystem';
import { SETTINGS_ASSETS } from '../constants/settingsAssets';

export type TicketIssueType =
  | 'Bug Report'
  | 'Feature Request'
  | 'Display / UI'
  | 'General Help';

export interface SavedTicket {
  id: string;
  issueType: TicketIssueType;
  subject: string;
  details: string;
  createdAt: number;
}

const TICKETS_STORAGE_KEY = 'quickwa_saved_tickets_v1';

const ISSUE_TYPES: TicketIssueType[] = [
  'Bug Report',
  'Feature Request',
  'Display / UI',
  'General Help',
];

function loadTickets(): SavedTicket[] {
  try {
    const raw = localStorage.getItem(TICKETS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

interface TicketDeskModalProps {
  open: boolean;
  onClose: () => void;
  onHaptic?: () => void;
}

export const TicketDeskModal: React.FC<TicketDeskModalProps> = ({
  open,
  onClose,
  onHaptic,
}) => {
  const [issueType, setIssueType] = useState<TicketIssueType>('Bug Report');
  const [subject, setSubject] = useState('');
  const [details, setDetails] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    if (!open) return;
    setSavedCount(loadTickets().length);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSaveTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !details.trim()) return;
    onHaptic?.();
    const existing = loadTickets();
    const next: SavedTicket[] = [
      {
        id: `tkt-${Date.now()}`,
        issueType,
        subject: subject.trim(),
        details: details.trim(),
        createdAt: Date.now(),
      },
      ...existing,
    ].slice(0, 20);
    try {
      localStorage.setItem(TICKETS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota
    }
    setSavedCount(next.length);
    setSavedNotice(true);
    setSubject('');
    setDetails('');
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  const mailtoSubject = encodeURIComponent(
    `[QuickWA ${issueType}] ${subject.trim() || 'Support Request'}`
  );
  const mailtoBody = encodeURIComponent(
    `Issue Type: ${issueType}\n\n${details.trim() || 'Please describe your issue here.'}`
  );
  const mailtoHref = `mailto:${SUPPORT_EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Instant Ticket Desk"
      data-testid="ticket-desk-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-4"
      onClick={onClose}
    >
      <div
        className="rr-frosted relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl p-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between gap-2.5 border-b border-white/10 pb-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <img
              src={SETTINGS_ASSETS.ticketDesk}
              alt="Instant Ticket Desk"
              className="h-11 w-11 shrink-0 rounded-xl border border-white/10 object-cover"
            />
            <div className="min-w-0">
              <h2 className="truncate bg-gradient-to-r from-amber-300 via-orange-300 to-rose-300 bg-clip-text text-base font-bold text-transparent">
                Instant Ticket Desk
              </h2>
              <p className="truncate text-[11px] text-slate-400">
                Save locally or email RR Tech Labs directly
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Ticket Desk"
            data-testid="close-ticket-desk"
            className="btn-3d btn-3d-glass flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/15"
          >
            <X width={16} height={16} className="relative z-10" />
          </button>
        </div>

        <form onSubmit={handleSaveTicket} className="space-y-3">
          {/* 2x2 Issue Type Pills */}
          <div>
            <p className="mb-1.5 text-[11px] font-semibold text-slate-300">Issue Type</p>
            <div className="grid grid-cols-2 gap-2">
              {ISSUE_TYPES.map((type) => {
                const active = issueType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => {
                      onHaptic?.();
                      setIssueType(type);
                    }}
                    data-testid={`ticket-type-${type.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                    className={`btn-3d min-h-[38px] cursor-pointer rounded-xl border px-2.5 text-xs font-bold ${
                      active
                        ? 'btn-3d-orange border-orange-300/60'
                        : 'btn-3d-glass border-white/15 text-slate-200'
                    }`}
                  >
                    <span className="relative z-10 truncate">{type}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Subject Input */}
          <div>
            <label
              htmlFor="ticket-subject-input"
              className="mb-1 block text-[11px] font-semibold text-slate-300"
            >
              Subject
            </label>
            <input
              id="ticket-subject-input"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Short summary of your issue or idea..."
              data-testid="ticket-subject-input"
              className="h-10 w-full rounded-xl border border-white/15 bg-black/60 px-3 text-xs text-slate-100 placeholder:text-slate-500 focus:border-orange-400 focus:outline-none"
            />
          </div>

          {/* Details Textarea */}
          <div>
            <label
              htmlFor="ticket-details-input"
              className="mb-1 block text-[11px] font-semibold text-slate-300"
            >
              Details
            </label>
            <textarea
              id="ticket-details-input"
              rows={3}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Explain steps to reproduce, device info, or feature request..."
              data-testid="ticket-details-input"
              className="w-full resize-y rounded-xl border border-white/15 bg-black/60 px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-orange-400 focus:outline-none"
            />
          </div>

          {savedNotice && (
            <div
              data-testid="ticket-saved-notice"
              className="flex items-center gap-2 rounded-xl border border-emerald-400/45 bg-emerald-500/15 px-3 py-2 text-xs font-semibold text-emerald-200"
            >
              <Check width={15} height={15} />
              <span>Ticket saved on this device ({savedCount} total).</span>
            </div>
          )}

          {/* Actions */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="submit"
              disabled={!subject.trim() || !details.trim()}
              data-testid="ticket-save-btn"
              className="btn-3d btn-3d-emerald inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-bold disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Save width={15} height={15} className="relative z-10" />
              <span className="relative z-10">Save Ticket</span>
            </button>
            <a
              href={mailtoHref}
              onClick={() => onHaptic?.()}
              data-testid="ticket-email-link"
              className="btn-3d btn-3d-orange inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-bold"
            >
              <Mail width={15} height={15} className="relative z-10" />
              <span className="relative z-10">Send via Email</span>
            </a>
          </div>

          {savedCount > 0 && (
            <p className="text-center font-mono-tabular text-[10px] text-slate-400">
              {savedCount} ticket{savedCount === 1 ? '' : 's'} saved locally in this browser
            </p>
          )}
        </form>
      </div>
    </div>
  );
};
