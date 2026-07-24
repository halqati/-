import React from 'react';
import { Menu, Wifi, WifiOff, Feather, Archive } from 'lucide-react';

interface TopNavbarProps {
  onOpenDrawer: () => void;
  onNavigateHome: () => void;
  onNavigateArchive: () => void;
  currentView: string;
  isOnline: boolean;
  unsyncedCount: number;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({
  onOpenDrawer,
  onNavigateHome,
  onNavigateArchive,
  currentView,
  isOnline,
  unsyncedCount,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-stone-900/95 text-stone-100 backdrop-blur-md border-b border-stone-800 shadow-sm transition-all">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        
        {/* Right side (RTL): Drawer trigger button & Brand */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenDrawer}
            className="p-2 rounded-lg text-stone-300 hover:text-white hover:bg-stone-800 active:scale-95 transition-all"
            title="القائمة الجانبية"
            aria-label="القائمة الجانبية"
          >
            <Menu className="w-5 h-5" />
          </button>

          <button
            onClick={onNavigateHome}
            className="flex items-center gap-2 group text-right focus:outline-none"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-600 to-amber-700 flex items-center justify-center text-amber-100 shadow-inner group-hover:scale-105 transition-transform">
              <Feather className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-base tracking-wide text-amber-50 group-hover:text-amber-300 transition-colors block leading-none">
                مُعِين الواعِظ
              </span>
              <span className="text-[10px] text-stone-400 font-medium block mt-0.5">
                إعداد وتنسيق المحتوى الإسلامي
              </span>
            </div>
          </button>
        </div>

        {/* Left side (RTL): Actions & Online/Sync Status */}
        <div className="flex items-center gap-2">
          {/* Quick Archive Button */}
          <button
            onClick={onNavigateArchive}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all ${
              currentView === 'archive'
                ? 'bg-amber-600/20 text-amber-300 border border-amber-600/40'
                : 'text-stone-300 hover:bg-stone-800 hover:text-white'
            }`}
            title="المحفوظات"
          >
            <Archive className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">المحفوظات</span>
          </button>

          {/* Offline/Online Sync Pill */}
          <div
            className={`flex items-center gap-1.5 px-2 py-1 rounded-full text-[11px] font-medium border ${
              isOnline
                ? unsyncedCount > 0
                  ? 'bg-amber-950/50 border-amber-700/50 text-amber-300'
                  : 'bg-emerald-950/50 border-emerald-700/50 text-emerald-300'
                : 'bg-stone-800 border-stone-700 text-stone-400'
            }`}
            title={
              isOnline
                ? unsyncedCount > 0
                  ? `جاري حفظ ${unsyncedCount} عناصر غير متزامنة`
                  : 'متصل - البيانات محفوظة ومزامنة'
                : 'يعمل محلياً (بدون إنترنت)'
            }
          >
            {isOnline ? (
              <Wifi className="w-3 h-3 text-emerald-400" />
            ) : (
              <WifiOff className="w-3 h-3 text-stone-400" />
            )}
            <span className="hidden md:inline">
              {isOnline ? (unsyncedCount > 0 ? 'مزامنة معلقة' : 'متصل') : 'محلي'}
            </span>
          </div>
        </div>

      </div>
    </header>
  );
};
