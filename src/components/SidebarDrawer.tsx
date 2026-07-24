import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  UserCheck,
  User,
  Cloud,
  Settings,
  Archive,
  Info,
  LogOut,
  ChevronLeft,
  ShieldCheck,
  Smartphone,
  Feather,
} from 'lucide-react';
import { PreacherProfile } from '../types';

interface SidebarDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  profile: PreacherProfile;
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
  onOpenEditProfile,
  onOpenSyncModal,
  onOpenSettingsModal,
  onOpenAboutModal,
  onNavigateArchive,
  onNavigateHome,
  onResetData,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Dark Overlay Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-stone-950/60 backdrop-blur-xs z-40 transition-opacity"
          />

          {/* Right Slide Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-stone-900 text-stone-100 z-50 flex flex-col shadow-2xl border-l border-stone-800"
          >
            {/* Drawer Header */}
            <div className="p-4 border-b border-stone-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-md bg-amber-600/20 text-amber-400 border border-amber-600/30 flex items-center justify-center">
                  <Feather className="w-4 h-4" />
                </div>
                <span className="font-bold text-sm text-stone-200">
                  معين الواعظ
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 text-stone-400 hover:text-stone-100 hover:bg-stone-800 rounded-lg transition-colors"
                title="إغلاق"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Preacher Profile Card */}
            <div className="p-4 mx-3 my-3 bg-stone-800/60 rounded-xl border border-stone-700/60 shadow-inner">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-600 to-amber-800 text-white flex items-center justify-center font-bold text-lg shadow-md shrink-0 border border-amber-500/30">
                  {profile.name ? profile.name.charAt(0) : 'و'}
                </div>
                <div className="overflow-hidden">
                  <div className="text-xs text-amber-400 font-medium">
                    {profile.title || 'الواعظ والخطيب'}
                  </div>
                  <h3 className="font-bold text-stone-100 text-sm truncate">
                    {profile.name || 'الشيخ الواعظ'}
                  </h3>
                  {profile.mosqueOrOrg && (
                    <p className="text-[11px] text-stone-400 truncate mt-0.5">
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
                className="mt-3 w-full py-1.5 px-3 bg-stone-700/60 hover:bg-stone-700 text-stone-200 hover:text-white rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-colors border border-stone-600/50"
              >
                <User className="w-3.5 h-3.5 text-amber-400" />
                <span>تعديل الحساب</span>
              </button>
            </div>

            {/* Menu Links */}
            <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
              
              <button
                onClick={() => {
                  onClose();
                  onNavigateHome();
                }}
                className="w-full flex items-center justify-between p-2.5 rounded-lg text-stone-200 hover:bg-stone-800 hover:text-amber-300 transition-colors text-xs font-medium"
              >
                <div className="flex items-center gap-2.5">
                  <Feather className="w-4 h-4 text-stone-400" />
                  <span>الصفحة الرئيسية</span>
                </div>
                <ChevronLeft className="w-3.5 h-3.5 text-stone-500" />
              </button>

              <button
                onClick={() => {
                  onClose();
                  onNavigateArchive();
                }}
                className="w-full flex items-center justify-between p-2.5 rounded-lg text-stone-200 hover:bg-stone-800 hover:text-amber-300 transition-colors text-xs font-medium"
              >
                <div className="flex items-center gap-2.5">
                  <Archive className="w-4 h-4 text-stone-400" />
                  <span>المحفوظات والأرشيف</span>
                </div>
                <ChevronLeft className="w-3.5 h-3.5 text-stone-500" />
              </button>

              <button
                onClick={() => {
                  onClose();
                  onOpenSyncModal();
                }}
                className="w-full flex items-center justify-between p-2.5 rounded-lg text-stone-200 hover:bg-stone-800 hover:text-amber-300 transition-colors text-xs font-medium"
              >
                <div className="flex items-center gap-2.5">
                  <Cloud className="w-4 h-4 text-stone-400" />
                  <span>المزامنة السحابية</span>
                </div>
                <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-800/60 px-1.5 py-0.5 rounded">
                  تلقائي
                </span>
              </button>

              <button
                onClick={() => {
                  onClose();
                  onOpenSettingsModal();
                }}
                className="w-full flex items-center justify-between p-2.5 rounded-lg text-stone-200 hover:bg-stone-800 hover:text-amber-300 transition-colors text-xs font-medium"
              >
                <div className="flex items-center gap-2.5">
                  <Settings className="w-4 h-4 text-stone-400" />
                  <span>إعدادات الخط والطباعة</span>
                </div>
                <ChevronLeft className="w-3.5 h-3.5 text-stone-500" />
              </button>

              <div className="my-2 border-t border-stone-800/80" />

              <button
                onClick={() => {
                  onClose();
                  onOpenAboutModal();
                }}
                className="w-full flex items-center justify-between p-2.5 rounded-lg text-stone-300 hover:bg-stone-800 hover:text-stone-100 transition-colors text-xs font-medium"
              >
                <div className="flex items-center gap-2.5">
                  <Info className="w-4 h-4 text-stone-400" />
                  <span>حول معين الواعظ</span>
                </div>
                <ChevronLeft className="w-3.5 h-3.5 text-stone-500" />
              </button>

              <button
                onClick={() => {
                  if (
                    window.confirm(
                      'هل أنت أصلح الرغبة في إتاحة إعادة تهيئة البيانات المحلية؟ لن تفقد المحفوظات الحالية.'
                    )
                  ) {
                    onResetData();
                    onClose();
                  }
                }}
                className="w-full flex items-center justify-between p-2.5 rounded-lg text-rose-400 hover:bg-rose-950/40 hover:text-rose-300 transition-colors text-xs font-medium mt-4"
              >
                <div className="flex items-center gap-2.5">
                  <LogOut className="w-4 h-4" />
                  <span>إعادة تهيئة النظام</span>
                </div>
              </button>
            </div>

            {/* Footer Features Info */}
            <div className="p-3 border-t border-stone-800 bg-stone-950/40 text-[11px] text-stone-400 flex items-center justify-between">
              <div className="flex items-center gap-1 text-stone-400">
                <Smartphone className="w-3.5 h-3.5 text-amber-500" />
                <span>Mobile First</span>
              </div>
              <div className="flex items-center gap-1 text-emerald-400 font-medium">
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
