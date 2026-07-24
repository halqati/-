import React from 'react';
import { Menu, Wifi, WifiOff, Feather, Archive, Moon, Sun, Languages } from 'lucide-react';
import { FormattingConfig } from '../types';
import { getTranslation } from '../lib/translations';

interface TopNavbarProps {
  onOpenDrawer: () => void;
  onNavigateHome: () => void;
  onNavigateArchive: () => void;
  currentView: string;
  isOnline: boolean;
  unsyncedCount: number;
  formatting: FormattingConfig;
  onToggleTheme: () => void;
  onToggleLanguage: () => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({
  onOpenDrawer,
  onNavigateHome,
  onNavigateArchive,
  currentView,
  isOnline,
  unsyncedCount,
  formatting,
  onToggleTheme,
  onToggleLanguage,
}) => {
  const t = getTranslation(formatting.language);

  return (
    <header className="sticky top-0 z-30 bg-white/95 dark:bg-stone-900/95 text-stone-900 dark:text-stone-100 backdrop-blur-md border-b border-stone-200 dark:border-stone-800 shadow-xs transition-colors">
      <div className="max-w-5xl mx-auto px-3 sm:px-4 h-14 flex items-center justify-between">
        
        {/* Start side: Drawer trigger button & Brand */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={onOpenDrawer}
            className="p-2 rounded-lg text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-stone-800 active:scale-95 transition-all"
            title={t.categories}
            aria-label={t.categories}
          >
            <Menu className="w-5 h-5" />
          </button>

          <button
            onClick={onNavigateHome}
            className="flex items-center gap-2 group text-start focus:outline-none"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-600 to-amber-700 flex items-center justify-center text-amber-100 shadow-inner group-hover:scale-105 transition-transform shrink-0">
              <Feather className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-sm sm:text-base tracking-wide text-amber-700 dark:text-amber-300 group-hover:text-amber-600 dark:group-hover:text-amber-200 transition-colors block leading-none">
                {t.appName}
              </span>
              <span className="text-[10px] text-stone-500 dark:text-stone-400 font-medium block mt-0.5">
                {t.appSub}
              </span>
            </div>
          </button>
        </div>

        {/* End side: Theme, Language, Archive & Sync status */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Quick Theme Toggle */}
          <button
            onClick={onToggleTheme}
            className="p-1.5 rounded-lg text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
            title={formatting.theme === 'dark' ? t.lightMode : t.darkMode}
          >
            {formatting.theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-stone-600" />
            )}
          </button>

          {/* Quick Language Toggle */}
          <button
            onClick={onToggleLanguage}
            className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold text-stone-700 dark:text-stone-300 bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 transition-colors border border-stone-200 dark:border-stone-700"
            title={t.language}
          >
            <Languages className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span className="uppercase text-[11px]">{formatting.language === 'ar' ? 'EN' : 'عربي'}</span>
          </button>

          {/* Quick Archive Button */}
          <button
            onClick={onNavigateArchive}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
              currentView === 'archive'
                ? 'bg-amber-600/20 text-amber-700 dark:text-amber-300 border border-amber-600/40'
                : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
            }`}
            title={t.archive}
          >
            <Archive className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span className="hidden sm:inline">{t.archive}</span>
          </button>

          {/* Offline/Online Sync Pill */}
          <div
            className={`flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-medium border ${
              isOnline
                ? unsyncedCount > 0
                  ? 'bg-amber-100 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700/50 text-amber-800 dark:text-amber-300'
                  : 'bg-emerald-100 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700/50 text-emerald-800 dark:text-emerald-300'
                : 'bg-stone-200 dark:bg-stone-800 border-stone-300 dark:border-stone-700 text-stone-600 dark:text-stone-400'
            }`}
          >
            {isOnline ? (
              <Wifi className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <WifiOff className="w-3 h-3 text-stone-500 dark:text-stone-400" />
            )}
            <span className="hidden md:inline">
              {isOnline ? (unsyncedCount > 0 ? t.unsynced : t.online) : t.offline}
            </span>
          </div>
        </div>

      </div>
    </header>
  );
};
