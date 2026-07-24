import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  User,
  Cloud,
  Settings,
  Archive,
  Info,
  LogOut,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Smartphone,
  Feather,
  Moon,
  Sun,
  Languages,
} from 'lucide-react';
import { PreacherProfile, FormattingConfig } from '../types';
import { getTranslation } from '../lib/translations';

interface SidebarDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  profile: PreacherProfile;
  formatting: FormattingConfig;
  onChangeFormatting: (newConfig: FormattingConfig) => void;
  onOpenEditProfile: () => void;
  onOpenSyncModal: () => void;
  onOpenSettingsModal: () => void;
  onOpenAboutModal: () => void;
  onNavigateArchive: () => void;
  onNavigateHome: () => void;
  onResetData: () => void;
}

export const SidebarDrawer: React.FC<SidebarDrawerProps> = ({
  isOpen,
  onClose,
  profile,
  formatting,
  onChangeFormatting,
  onOpenEditProfile,
  onOpenSyncModal,
  onOpenSettingsModal,
  onOpenAboutModal,
  onNavigateArchive,
  onNavigateHome,
  onResetData,
}) => {
  const t = getTranslation(formatting.language);
  const isRTL = formatting.language === 'ar';
  const ChevronIcon = isRTL ? ChevronLeft : ChevronRight;

  const handleToggleTheme = () => {
    onChangeFormatting({
      ...formatting,
      theme: formatting.theme === 'dark' ? 'light' : 'dark',
    });
  };

  const handleToggleLanguage = () => {
    onChangeFormatting({
      ...formatting,
      language: formatting.language === 'ar' ? 'en' : 'ar',
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-stone-950/60 backdrop-blur-xs z-40 transition-opacity"
          />

          {/* Slide Drawer Panel */}
          <motion.div
            initial={{ x: isRTL ? '100%' : '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: isRTL ? '100%' : '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className={`fixed top-0 bottom-0 ${
              isRTL ? 'right-0 border-l' : 'left-0 border-r'
            } w-80 max-w-[85vw] bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 z-50 flex flex-col shadow-2xl border-stone-200 dark:border-stone-800 transition-colors`}
          >
            {/* Drawer Header */}
            <div className="p-4 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-md bg-amber-600/20 text-amber-600 dark:text-amber-400 border border-amber-600/30 flex items-center justify-center">
                  <Feather className="w-4 h-4" />
                </div>
                <span className="font-bold text-sm text-stone-900 dark:text-stone-200">
                  {t.appName}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-lg transition-colors"
                title={t.close}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Preacher Profile Card */}
            <div className="p-4 mx-3 my-3 bg-stone-100 dark:bg-stone-800/60 rounded-xl border border-stone-200 dark:border-stone-700/60 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-600 to-amber-800 text-white flex items-center justify-center font-bold text-lg shadow-md shrink-0 border border-amber-500/30">
                  {profile.name ? profile.name.charAt(0) : 'W'}
                </div>
                <div className="overflow-hidden">
                  <div className="text-xs text-amber-700 dark:text-amber-400 font-medium">
                    {profile.title || t.titleOrRankPlaceholder}
                  </div>
                  <h3 className="font-bold text-stone-900 dark:text-stone-100 text-sm truncate">
                    {profile.name || t.preacherFullNamePlaceholder}
                  </h3>
                  {profile.mosqueOrOrg && (
                    <p className="text-[11px] text-stone-500 dark:text-stone-400 truncate mt-0.5">
                      {profile.mosqueOrOrg}
                    </p>
                  )}
                </div>
              </div>

              <button
                onClick={() => {
                  onClose();
                  onOpenEditProfile();
                }}
                className="mt-3 w-full py-1.5 px-3 bg-white dark:bg-stone-700/60 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-colors border border-stone-200 dark:border-stone-600/50 shadow-2xs"
              >
                <User className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span>{t.editProfile}</span>
              </button>
            </div>

            {/* Menu Links & Settings Toggles */}
            <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
              
              <button
                onClick={() => {
                  onClose();
                  onNavigateHome();
                }}
                className="w-full flex items-center justify-between p-2.5 rounded-lg text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-amber-700 dark:hover:text-amber-300 transition-colors text-xs font-medium"
              >
                <div className="flex items-center gap-2.5">
                  <Feather className="w-4 h-4 text-stone-500 dark:text-stone-400" />
                  <span>{t.home}</span>
                </div>
                <ChevronIcon className="w-3.5 h-3.5 text-stone-400 dark:text-stone-500" />
              </button>

              <button
                onClick={() => {
                  onClose();
                  onNavigateArchive();
                }}
                className="w-full flex items-center justify-between p-2.5 rounded-lg text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-amber-700 dark:hover:text-amber-300 transition-colors text-xs font-medium"
              >
                <div className="flex items-center gap-2.5">
                  <Archive className="w-4 h-4 text-stone-500 dark:text-stone-400" />
                  <span>{t.archive}</span>
                </div>
                <ChevronIcon className="w-3.5 h-3.5 text-stone-400 dark:text-stone-500" />
              </button>

              <button
                onClick={() => {
                  onClose();
                  onOpenSyncModal();
                }}
                className="w-full flex items-center justify-between p-2.5 rounded-lg text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-amber-700 dark:hover:text-amber-300 transition-colors text-xs font-medium"
              >
                <div className="flex items-center gap-2.5">
                  <Cloud className="w-4 h-4 text-stone-500 dark:text-stone-400" />
                  <span>{t.syncCloud}</span>
                </div>
                <span className="text-[10px] bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800/60 px-1.5 py-0.5 rounded font-bold">
                  Offline First
                </span>
              </button>

              <button
                onClick={() => {
                  onClose();
                  onOpenSettingsModal();
                }}
                className="w-full flex items-center justify-between p-2.5 rounded-lg text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-amber-700 dark:hover:text-amber-300 transition-colors text-xs font-medium"
              >
                <div className="flex items-center gap-2.5">
                  <Settings className="w-4 h-4 text-stone-500 dark:text-stone-400" />
                  <span>{t.settingsAndTheme}</span>
                </div>
                <ChevronIcon className="w-3.5 h-3.5 text-stone-400 dark:text-stone-500" />
              </button>

              <div className="my-2 border-t border-stone-200 dark:border-stone-800/80" />

              {/* Theme & Language Quick Control Bar inside Drawer */}
              <div className="p-2.5 bg-stone-50 dark:bg-stone-800/50 rounded-xl space-y-2 border border-stone-200 dark:border-stone-700/60">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-stone-700 dark:text-stone-300 flex items-center gap-2">
                    {formatting.theme === 'dark' ? (
                      <Moon className="w-4 h-4 text-amber-400" />
                    ) : (
                      <Sun className="w-4 h-4 text-amber-600" />
                    )}
                    <span>{t.appTheme}</span>
                  </span>
                  <button
                    onClick={handleToggleTheme}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-amber-600 text-white shadow-2xs hover:bg-amber-500 transition-colors"
                  >
                    {formatting.theme === 'dark' ? t.darkMode : t.lightMode}
                  </button>
                </div>

                <div className="flex items-center justify-between text-xs pt-1 border-t border-stone-200 dark:border-stone-700/50">
                  <span className="font-bold text-stone-700 dark:text-stone-300 flex items-center gap-2">
                    <Languages className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    <span>{t.appLanguage}</span>
                  </span>
                  <button
                    onClick={handleToggleLanguage}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-stone-200 dark:bg-stone-700 text-stone-800 dark:text-stone-100 hover:bg-stone-300 dark:hover:bg-stone-600 transition-colors border border-stone-300 dark:border-stone-600"
                  >
                    {formatting.language === 'ar' ? 'العربية' : 'English'}
                  </button>
                </div>
              </div>

              <button
                onClick={() => {
                  onClose();
                  onOpenAboutModal();
                }}
                className="w-full flex items-center justify-between p-2.5 rounded-lg text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-stone-900 dark:hover:text-stone-100 transition-colors text-xs font-medium"
              >
                <div className="flex items-center gap-2.5">
                  <Info className="w-4 h-4 text-stone-400" />
                  <span>{t.aboutApp}</span>
                </div>
                <ChevronIcon className="w-3.5 h-3.5 text-stone-400 dark:text-stone-500" />
              </button>

              <button
                onClick={() => {
                  if (
                    window.confirm(
                      formatting.language === 'en'
                        ? 'Are you sure you want to reset local data?'
                        : 'هل أنت أصلح الرغبة في إتاحة إعادة تهيئة البيانات المحلية؟ لن تفقد المحفوظات الحالية.'
                    )
                  ) {
                    onResetData();
                    onClose();
                  }
                }}
                className="w-full flex items-center justify-between p-2.5 rounded-lg text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors text-xs font-medium mt-4"
              >
                <div className="flex items-center gap-2.5">
                  <LogOut className="w-4 h-4" />
                  <span>{t.resetData}</span>
                </div>
              </button>
            </div>

            {/* Footer Features Info */}
            <div className="p-3 border-t border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950/40 text-[11px] text-stone-500 dark:text-stone-400 flex items-center justify-between">
              <div className="flex items-center gap-1 text-stone-500 dark:text-stone-400">
                <Smartphone className="w-3.5 h-3.5 text-amber-600 dark:text-amber-500" />
                <span>Mobile First</span>
              </div>
              <div className="flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Offline First</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
