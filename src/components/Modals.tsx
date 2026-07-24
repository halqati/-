import React, { useState } from 'react';
import {
  X,
  UserCheck,
  Cloud,
  RefreshCw,
  Settings,
  ShieldCheck,
  Smartphone,
  Feather,
  Moon,
  Sun,
  Languages,
} from 'lucide-react';
import { PreacherProfile, FormattingConfig, FontFamily, ThemeMode, Language } from '../types';
import { getTranslation } from '../lib/translations';

/* --- Edit Profile Modal --- */
interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: PreacherProfile;
  language: Language;
  onSaveProfile: (newProfile: PreacherProfile) => void;
}

export const EditProfileModal: React.FC<EditProfileModalProps> = ({
  isOpen,
  onClose,
  profile,
  language,
  onSaveProfile,
}) => {
  const t = getTranslation(language);
  const [name, setName] = useState(profile.name);
  const [title, setTitle] = useState(profile.title);
  const [mosque, setMosque] = useState(profile.mosqueOrOrg || '');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      ...profile,
      name: name.trim() || t.preacherFullNamePlaceholder,
      title: title.trim() || t.titleOrRankPlaceholder,
      mosqueOrOrg: mosque.trim(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 sm:p-6 w-full max-w-md shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 start-4 p-1 text-stone-400 hover:text-stone-900 dark:hover:text-white rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-amber-600/20 text-amber-600 dark:text-amber-400 border border-amber-600/30 flex items-center justify-center">
            <UserCheck className="w-4 h-4" />
          </div>
          <h2 className="font-bold text-base text-stone-900 dark:text-stone-100">{t.editProfile}</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-stone-700 dark:text-stone-300 font-bold mb-1">{t.titleOrRankLabel}</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t.titleOrRankPlaceholder}
              className="w-full px-3 py-2 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-stone-700 dark:text-stone-300 font-bold mb-1">{t.preacherNameLabel} *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.preacherFullNamePlaceholder}
              required
              className="w-full px-3 py-2 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-stone-700 dark:text-stone-300 font-bold mb-1">{t.mosqueOrOrgLabel}</label>
            <input
              type="text"
              value={mosque}
              onChange={(e) => setMosque(e.target.value)}
              placeholder={t.mosqueOrOrgPlaceholder}
              className="w-full px-3 py-2 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 rounded-xl hover:bg-stone-200 dark:hover:bg-stone-700 font-medium"
            >
              {t.cancel}
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-xl font-bold shadow-md"
            >
              {t.saveChanges}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* --- Sync Modal --- */
interface SyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  isOnline: boolean;
  language: Language;
  lastSyncTime: string | null;
  onTriggerSync: () => void;
  unsyncedCount: number;
}

export const SyncModal: React.FC<SyncModalProps> = ({
  isOpen,
  onClose,
  isOnline,
  language,
  lastSyncTime,
  onTriggerSync,
  unsyncedCount,
}) => {
  const t = getTranslation(language);
  const [isSyncing, setIsSyncing] = useState(false);

  if (!isOpen) return null;

  const handleSyncNow = () => {
    setIsSyncing(true);
    setTimeout(() => {
      onTriggerSync();
      setIsSyncing(false);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 sm:p-6 w-full max-w-md shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 start-4 p-1 text-stone-400 hover:text-stone-900 dark:hover:text-white rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-emerald-600/20 text-emerald-600 dark:text-emerald-400 border border-emerald-600/30 flex items-center justify-center">
            <Cloud className="w-4 h-4" />
          </div>
          <h2 className="font-bold text-base text-stone-900 dark:text-stone-100">{t.syncCloud}</h2>
        </div>

        <div className="space-y-4 text-xs">
          <div className="p-3 bg-stone-50 dark:bg-stone-800/60 rounded-xl border border-stone-200 dark:border-stone-700/60 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-stone-500 dark:text-stone-400">{t.onlineStatus}:</span>
              <span className={`font-bold ${isOnline ? 'text-emerald-600 dark:text-emerald-400' : 'text-stone-500'}`}>
                {isOnline ? t.online : t.offline}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-stone-500 dark:text-stone-400">{t.unsyncedItems}:</span>
              <span className="font-bold text-amber-600 dark:text-amber-400">{unsyncedCount}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-stone-500 dark:text-stone-400">{t.lastSyncTime}:</span>
              <span className="text-stone-800 dark:text-stone-200">
                {lastSyncTime
                  ? new Date(lastSyncTime).toLocaleTimeString(language === 'ar' ? 'ar-SA' : 'en-US')
                  : t.savedLocally}
              </span>
            </div>
          </div>

          <p className="text-stone-500 dark:text-stone-400 text-[11px] leading-relaxed">
            {t.offlineFirstNotice}
          </p>

          <div className="pt-2 flex justify-end gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 rounded-xl hover:bg-stone-200 dark:hover:bg-stone-700 font-medium"
            >
              {t.close}
            </button>
            <button
              onClick={handleSyncNow}
              disabled={isSyncing}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold flex items-center gap-1.5 shadow-md"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? t.syncing : t.syncNow}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* --- Settings Modal (Includes Theme and Language Controls) --- */
interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  formatting: FormattingConfig;
  onChangeFormatting: (newConfig: FormattingConfig) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  formatting,
  onChangeFormatting,
}) => {
  const t = getTranslation(formatting.language);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 sm:p-6 w-full max-w-md shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 start-4 p-1 text-stone-400 hover:text-stone-900 dark:hover:text-white rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-amber-600/20 text-amber-600 dark:text-amber-400 border border-amber-600/30 flex items-center justify-center">
            <Settings className="w-4 h-4" />
          </div>
          <h2 className="font-bold text-base text-stone-900 dark:text-stone-100">{t.settingsAndTheme}</h2>
        </div>

        <div className="space-y-4 text-xs">
          {/* Theme Selector */}
          <div>
            <label className="block text-stone-700 dark:text-stone-300 font-bold mb-1.5 flex items-center gap-1.5">
              {formatting.theme === 'dark' ? <Moon className="w-4 h-4 text-amber-400" /> : <Sun className="w-4 h-4 text-amber-600" />}
              <span>{t.appTheme}</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onChangeFormatting({ ...formatting, theme: 'light' })}
                className={`py-2 px-3 rounded-xl font-bold flex items-center justify-center gap-2 border transition-all ${
                  formatting.theme === 'light'
                    ? 'bg-amber-600 text-white border-amber-600 shadow-xs'
                    : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-700'
                }`}
              >
                <Sun className="w-4 h-4" />
                <span>{t.lightMode}</span>
              </button>

              <button
                type="button"
                onClick={() => onChangeFormatting({ ...formatting, theme: 'dark' })}
                className={`py-2 px-3 rounded-xl font-bold flex items-center justify-center gap-2 border transition-all ${
                  formatting.theme === 'dark'
                    ? 'bg-amber-600 text-white border-amber-600 shadow-xs'
                    : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-700'
                }`}
              >
                <Moon className="w-4 h-4" />
                <span>{t.darkMode}</span>
              </button>
            </div>
          </div>

          {/* Language Selector */}
          <div>
            <label className="block text-stone-700 dark:text-stone-300 font-bold mb-1.5 flex items-center gap-1.5">
              <Languages className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>{t.appLanguage}</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onChangeFormatting({ ...formatting, language: 'ar' })}
                className={`py-2 px-3 rounded-xl font-bold border transition-all ${
                  formatting.language === 'ar'
                    ? 'bg-amber-600 text-white border-amber-600 shadow-xs'
                    : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-700'
                }`}
              >
                العربية
              </button>

              <button
                type="button"
                onClick={() => onChangeFormatting({ ...formatting, language: 'en' })}
                className={`py-2 px-3 rounded-xl font-bold border transition-all ${
                  formatting.language === 'en'
                    ? 'bg-amber-600 text-white border-amber-600 shadow-xs'
                    : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-700'
                }`}
              >
                English
              </button>
            </div>
          </div>

          {/* Font Family */}
          <div>
            <label className="block text-stone-700 dark:text-stone-300 font-bold mb-1">{t.fontFamily}</label>
            <select
              value={formatting.fontFamily}
              onChange={(e) =>
                onChangeFormatting({ ...formatting, fontFamily: e.target.value as FontFamily })
              }
              className="w-full px-3 py-2 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500"
            >
              <option value="amiri">خط الأميري التقليدي (Amiri)</option>
              <option value="cairo">خط القاهرة الحديث (Cairo)</option>
              <option value="scheherazade">خط شهرزاد النسخي (Scheherazade)</option>
              <option value="noto">خط نوتو نسخ (Noto Naskh)</option>
              <option value="tajawal">خط تجوال (Tajawal)</option>
            </select>
          </div>

          {/* Paper Size */}
          <div>
            <label className="block text-stone-700 dark:text-stone-300 font-bold mb-1">{t.paperSize}</label>
            <div className="flex gap-2">
              {(['A4', 'Letter'] as const).map((paper) => (
                <button
                  key={paper}
                  type="button"
                  onClick={() => onChangeFormatting({ ...formatting, paperSize: paper })}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                    formatting.paperSize === paper
                      ? 'bg-amber-600 text-white border-amber-600'
                      : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-700'
                  }`}
                >
                  {paper}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-xl font-bold shadow-md"
            >
              {t.saveChanges}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* --- About Modal --- */
interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose, language }) => {
  const t = getTranslation(language);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 rounded-2xl border border-stone-200 dark:border-stone-800 p-5 sm:p-6 w-full max-w-md shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 start-4 p-1 text-stone-400 hover:text-stone-900 dark:hover:text-white rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-amber-600/20 text-amber-600 dark:text-amber-400 border border-amber-600/30 flex items-center justify-center">
            <Feather className="w-4 h-4" />
          </div>
          <h2 className="font-bold text-base text-stone-900 dark:text-stone-100">{t.appName}</h2>
        </div>

        <div className="space-y-3 text-xs leading-relaxed text-stone-700 dark:text-stone-300">
          <p>
            {t.aboutDescription}
          </p>

          <div className="p-3 bg-stone-50 dark:bg-stone-800/60 rounded-xl space-y-1.5 border border-stone-200 dark:border-stone-700/60">
            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold">
              <Smartphone className="w-3.5 h-3.5" />
              <span>Mobile First & Minimalism UI</span>
            </div>
            <p className="text-[11px] text-stone-500 dark:text-stone-400">
              {t.appSub}
            </p>

            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold pt-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Offline First System</span>
            </div>
            <p className="text-[11px] text-stone-500 dark:text-stone-400">
              {t.offlineFirstNotice}
            </p>
          </div>

          <p className="text-[11px] text-stone-400 text-center pt-1">
            {t.appName} © 2026
          </p>

          <div className="pt-2 flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2 bg-stone-900 dark:bg-stone-800 hover:bg-stone-800 text-stone-100 rounded-xl font-bold"
            >
              {t.close}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
