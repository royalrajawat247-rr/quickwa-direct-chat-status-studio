import React, { useEffect, useState } from 'react';
import { MessageCircle, Palette, Settings, Wrench } from 'lucide-react';
import { DirectTab, RecentChatEntry } from './components/DirectTab';
import { Header } from './components/Header';
import {
  BackgroundTheme,
  LiveBackground3D,
  THEME_ORDER,
} from './components/LiveBackground3D';
import { RRHubModal } from './components/RRHubModal';
import { SettingsTab } from './components/SettingsTab';
import { StatusTab } from './components/StatusTab';
import { ToolsTab } from './components/ToolsTab';
import { DOCK_ASSETS } from './constants/settingsAssets';
import { Language, QuickChipItem, TRANSLATIONS } from './constants/translations';
import { useOnlineStatus } from './hooks/usePWAInstall';
import { ContactGroup } from './utils/contactExport';

type AppTab = 'direct' | 'status' | 'tools' | 'settings';

const STORAGE_KEYS = {
  lang: 'quickwa_lang_v1',
  theme: 'quickwa_bg_theme_v2',
  haptics: 'quickwa_haptics_v1',
  historyEnabled: 'quickwa_history_enabled_v1',
  recent: 'quickwa_recent_numbers_v1',
  customChips: 'quickwa_custom_chips_v1',
  groups: 'quickwa_contact_groups_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('direct');
  const [hubOpen, setHubOpen] = useState(false);

  const [lang, setLang] = useState<Language>(() =>
    readStorage<Language>(STORAGE_KEYS.lang, 'en')
  );
  const [bgTheme, setBgTheme] = useState<BackgroundTheme>(() => {
    const saved = readStorage<BackgroundTheme>(STORAGE_KEYS.theme, 'chatring');
    return THEME_ORDER.includes(saved) ? saved : 'chatring';
  });
  const [hapticsEnabled, setHapticsEnabled] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.haptics, true)
  );
  const [historyEnabled, setHistoryEnabled] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.historyEnabled, true)
  );
  const [recentNumbers, setRecentNumbers] = useState<RecentChatEntry[]>(() =>
    readStorage<RecentChatEntry[]>(STORAGE_KEYS.recent, [])
  );
  const [customChips, setCustomChips] = useState<QuickChipItem[]>(() =>
    readStorage<QuickChipItem[]>(STORAGE_KEYS.customChips, [])
  );
  const [contactGroups, setContactGroups] = useState<ContactGroup[]>(() =>
    readStorage<ContactGroup[]>(STORAGE_KEYS.groups, [])
  );

  const isOnline = useOnlineStatus();
  const t = TRANSLATIONS[lang];

  const triggerHaptic = () => {
    if (!hapticsEnabled) return;
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(12);
      } catch {
        // ignore vibration errors
      }
    }
  };

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(lang));
    } catch {}
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(bgTheme));
    } catch {}
  }, [bgTheme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.haptics, JSON.stringify(hapticsEnabled));
    } catch {}
  }, [hapticsEnabled]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.historyEnabled, JSON.stringify(historyEnabled));
    } catch {}
  }, [historyEnabled]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.recent, JSON.stringify(recentNumbers));
    } catch {}
  }, [recentNumbers]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.customChips, JSON.stringify(customChips));
    } catch {}
  }, [customChips]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.groups, JSON.stringify(contactGroups));
    } catch {}
  }, [contactGroups]);

  const handleCycleTheme = () => {
    triggerHaptic();
    setBgTheme((prev) => {
      const idx = THEME_ORDER.indexOf(prev);
      return THEME_ORDER[(idx + 1) % THEME_ORDER.length];
    });
  };

  const handleRecordRecent = (entry: Omit<RecentChatEntry, 'id' | 'timestamp'>) => {
    if (!historyEnabled) return;
    setRecentNumbers((prev) => {
      const filtered = prev.filter((item) => item.fullPhone !== entry.fullPhone);
      const next: RecentChatEntry = {
        ...entry,
        id: `rec-${Date.now()}`,
        timestamp: Date.now(),
      };
      return [next, ...filtered].slice(0, 15);
    });
  };

  const handleAddCustomChip = (label: string, message: string) => {
    const nextChip: QuickChipItem = {
      id: `custom-${Date.now()}`,
      label,
      message,
      custom: true,
    };
    setCustomChips((prev) => [...prev, nextChip]);
  };

  const handleDeleteCustomChip = (id: string) => {
    triggerHaptic();
    setCustomChips((prev) => prev.filter((c) => c.id !== id));
  };

  const navItems: Array<{
    id: AppTab;
    label: string;
    icon: React.ReactNode;
    photo: string;
    glowClass: string;
  }> = [
    {
      id: 'direct',
      label: t.tabs.direct,
      icon: <MessageCircle width={16} height={16} />,
      photo: DOCK_ASSETS.direct,
      glowClass: 'bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.95)]',
    },
    {
      id: 'status',
      label: t.tabs.status,
      icon: <Palette width={16} height={16} />,
      photo: DOCK_ASSETS.status,
      glowClass: 'bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.95)]',
    },
    {
      id: 'tools',
      label: t.tabs.tools,
      icon: <Wrench width={16} height={16} />,
      photo: DOCK_ASSETS.tools,
      glowClass: 'bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.95)]',
    },
    {
      id: 'settings',
      label: t.tabs.settings,
      icon: <Settings width={16} height={16} />,
      photo: DOCK_ASSETS.settings,
      glowClass: 'bg-purple-400 shadow-[0_0_12px_rgba(192,132,252,0.95)]',
    },
  ];

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-black text-slate-100">
      <LiveBackground3D theme={bgTheme} />

      <div className="relative z-10 flex min-h-screen w-full flex-col">
        <Header
          t={t}
          lang={lang}
          onToggleLang={() => {
            triggerHaptic();
            setLang((prev) => (prev === 'en' ? 'hi' : 'en'));
          }}
          bgTheme={bgTheme}
          onCycleTheme={handleCycleTheme}
          onOpenHub={() => {
            triggerHaptic();
            setHubOpen(true);
          }}
        />

        {!isOnline && (
          <div className="mx-auto mt-2 w-full max-w-6xl px-3 sm:px-5">
            <div className="rounded-xl border border-emerald-500/35 bg-emerald-950/75 px-3 py-1.5 text-center text-xs font-medium text-emerald-200">
              {t.offlineNotice}
            </div>
          </div>
        )}

        {/* Desktop / Tablet Tab Bar */}
        <nav
          aria-label="Primary Tabs"
          className="mx-auto hidden w-full max-w-6xl px-5 pt-3 md:block"
        >
          <div className="rr-frosted inline-grid grid-cols-4 gap-1 rounded-2xl p-1">
            {navItems.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    triggerHaptic();
                    setActiveTab(tab.id);
                  }}
                  data-testid={`desktop-tab-${tab.id}`}
                  className={`inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-4 py-1.5 text-xs font-bold transition-transform duration-150 active:scale-95 ${
                    active
                      ? 'btn-3d btn-3d-emerald'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {tab.icon}
                    <span>{tab.label}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Main Scroll Content Area */}
        <main
          className={`mx-auto w-full max-w-6xl flex-1 px-3 pt-2.5 sm:px-5 sm:pt-3 ${
            activeTab === 'tools' ? 'pb-[96px] md:pb-6' : 'pb-[104px] md:pb-8'
          }`}
        >
          {activeTab === 'direct' && (
            <DirectTab
              t={t}
              recentNumbers={recentNumbers}
              historyEnabled={historyEnabled}
              customChips={customChips}
              onAddCustomChip={handleAddCustomChip}
              onDeleteCustomChip={handleDeleteCustomChip}
              onRecordRecent={handleRecordRecent}
              onClearRecent={() => setRecentNumbers([])}
              onHaptic={triggerHaptic}
            />
          )}
          {activeTab === 'status' && <StatusTab t={t} onHaptic={triggerHaptic} />}
          {activeTab === 'tools' && (
            <ToolsTab
              t={t}
              contactGroups={contactGroups}
              onChangeGroups={setContactGroups}
              onHaptic={triggerHaptic}
            />
          )}
          {activeTab === 'settings' && (
            <SettingsTab
              t={t}
              lang={lang}
              onSetLang={setLang}
              hapticsEnabled={hapticsEnabled}
              onToggleHaptics={() => setHapticsEnabled((prev) => !prev)}
              historyEnabled={historyEnabled}
              onToggleHistory={() => setHistoryEnabled((prev) => !prev)}
              onClearHistory={() => setRecentNumbers([])}
              recentCount={recentNumbers.length}
              onHaptic={triggerHaptic}
            />
          )}
        </main>

        {/* Mobile Curved Floating Dock Navigation with Real Photo Thumbnails */}
        <nav
          aria-label="Mobile Navigation"
          data-testid="mobile-curved-dock"
          className="pb-safe pointer-events-none fixed right-0 bottom-0 left-0 z-40 md:hidden"
        >
          <div className="pointer-events-auto mx-3 mb-2 grid grid-cols-4 items-center gap-1 rounded-[26px] border border-white/15 bg-black/75 px-2 py-1.5 shadow-2xl backdrop-blur-xl">
            {navItems.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    triggerHaptic();
                    setActiveTab(tab.id);
                  }}
                  data-testid={`mobile-tab-${tab.id}`}
                  className={`relative flex cursor-pointer flex-col items-center justify-center gap-1 rounded-[20px] py-1 text-[10px] font-bold transition-all duration-200 active:scale-95 ${
                    active
                      ? 'bg-white/10 text-white'
                      : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                  }`}
                >
                  <img
                    src={tab.photo}
                    alt={tab.label}
                    className={`h-9 w-9 shrink-0 rounded-xl object-cover transition-all duration-200 ${
                      active
                        ? 'scale-105 border border-white/45 shadow-lg'
                        : 'border border-white/12 opacity-80'
                    }`}
                  />
                  <span className="truncate leading-none">{tab.label}</span>
                  {/* Glowing curved active highlight pill */}
                  <span
                    aria-hidden="true"
                    className={`h-1 rounded-full transition-all duration-200 ${
                      active ? `w-6 opacity-100 ${tab.glowClass}` : 'w-0 opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </nav>

        <RRHubModal
          open={hubOpen}
          onClose={() => setHubOpen(false)}
          t={t}
          lang={lang}
          onHaptic={triggerHaptic}
        />
      </div>
    </div>
  );
}
