import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { Language, TranslationBundle } from '../constants/translations';
import { EcosystemSections } from './EcosystemSections';

interface RRHubModalProps {
  open: boolean;
  onClose: () => void;
  t: TranslationBundle;
  lang: Language;
  onHaptic?: () => void;
}

export const RRHubModal: React.FC<RRHubModalProps> = ({
  open,
  onClose,
  t,
  lang,
  onHaptic,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="RR Tech Labs Hub"
      data-testid="rr-hub-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-4"
      onClick={onClose}
    >
      <div
        className="rr-frosted relative max-h-[86vh] w-full max-w-lg overflow-y-auto rounded-2xl p-3 shadow-2xl sm:p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between gap-2 border-b border-white/10 pb-2">
          <div className="min-w-0">
            <h2 className="bg-gradient-to-r from-amber-300 via-pink-300 to-emerald-300 bg-clip-text text-base font-bold text-transparent sm:text-lg">
              RR Tech Labs Hub
            </h2>
            <p className="truncate text-[11px] text-slate-400">{t.hubSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeHub}
            data-testid="close-rr-hub"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition-colors hover:bg-white/10"
          >
            <X width={16} height={16} />
          </button>
        </div>

        <EcosystemSections t={t} lang={lang} compact showWhatsNew onHaptic={onHaptic} />
      </div>
    </div>
  );
};
