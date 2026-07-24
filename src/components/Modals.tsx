import React, { useState } from 'react';
import {
  X,
  UserCheck,
  Cloud,
  Check,
  RefreshCw,
  Settings,
  Info,
  ShieldCheck,
  Smartphone,
  Feather,
  Printer,
  Sliders,
} from 'lucide-react';
import { PreacherProfile, FormattingConfig, FontFamily, MarginSize } from '../types';

/* --- Edit Profile Modal --- */
interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: PreacherProfile;
  onSaveProfile: (newProfile: PreacherProfile) => void;
}

export const EditProfileModal: React.FC<EditProfileModalProps> = ({
  isOpen,
  onClose,
  profile,
  onSaveProfile,
}) => {
  const [name, setName] = useState(profile.name);
  const [title, setTitle] = useState(profile.title);
  const [mosque, setMosque] = useState(profile.mosqueOrOrg || '');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      ...profile,
      name: name.trim() || 'الشيخ الواعظ',
      title: title.trim() || 'الواعظ والخطيب',
      mosqueOrOrg: mosque.trim(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-xs animate-fadeIn">
      <div className="bg-stone-900 text-stone-100 rounded-2xl border border-stone-800 p-5 sm:p-6 w-full max-w-md shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 left-4 p-1 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-amber-600/20 text-amber-400 border border-amber-600/30 flex items-center justify-center">
            <UserCheck className="w-4 h-4" />
          </div>
          <h2 className="font-bold text-base text-stone-100">بيانات حساب الواعظ</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-stone-300 font-bold mb-1">اللقب / الصفة العلمية</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="مثال: الشيخ / الاستاذ / الدكتور / الداعية"
              className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-stone-100 focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-stone-300 font-bold mb-1">اسم الواعظ الكامل *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="مثال: عبد الله بن محمد الشريف"
              required
              className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-stone-100 focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-stone-300 font-bold mb-1">الجامع / المسجد / المؤسسة</label>
            <input
              type="text"
              value={mosque}
              onChange={(e) => setMosque(e.target.value)}
              placeholder="مثال: جامع الرحمن الكبير"
              className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-stone-100 focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-stone-800 text-stone-300 rounded-xl hover:bg-stone-700 font-medium"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-xl font-bold shadow-md"
            >
              حفظ البيانات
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
  lastSyncTime: string | null;
  onTriggerSync: () => void;
  unsyncedCount: number;
}

export const SyncModal: React.FC<SyncModalProps> = ({
  isOpen,
  onClose,
  isOnline,
  lastSyncTime,
  onTriggerSync,
  unsyncedCount,
}) => {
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
      <div className="bg-stone-900 text-stone-100 rounded-2xl border border-stone-800 p-5 sm:p-6 w-full max-w-md shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 left-4 p-1 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-emerald-600/20 text-emerald-400 border border-emerald-600/30 flex items-center justify-center">
            <Cloud className="w-4 h-4" />
          </div>
          <h2 className="font-bold text-base text-stone-100">المزامنة والتخزين السحابي</h2>
        </div>

        <div className="space-y-4 text-xs">
          <div className="p-3 bg-stone-800/60 rounded-xl border border-stone-700/60 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-stone-400">حالة الاتصال:</span>
              <span className={`font-bold ${isOnline ? 'text-emerald-400' : 'text-stone-400'}`}>
                {isOnline ? 'متصل بالإنترنت' : 'غير متصل (محلي كامل)'}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-stone-400">العناصر المعلقة للمزامنة:</span>
              <span className="font-bold text-amber-400">{unsyncedCount} عناصر</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-stone-400">آخر مزامنة ناجحة:</span>
              <span className="text-stone-200">
                {lastSyncTime
                  ? new Date(lastSyncTime).toLocaleTimeString('ar-SA')
                  : 'تم الحفظ محلياً'}
              </span>
            </div>
          </div>

          <p className="text-stone-400 text-[11px] leading-relaxed">
            يعتمد النظام على آلية Offline First الموفرة للبيانات. يتم رفع التغييرات والإضافات الجديدة فقط تلقائياً مع السحابة دون إعادة تنزيل البيانات المسجلة محلياً.
          </p>

          <div className="pt-2 flex justify-end gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-stone-800 text-stone-300 rounded-xl hover:bg-stone-700 font-medium"
            >
              إغلاق
            </button>
            <button
              onClick={handleSyncNow}
              disabled={isSyncing}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold flex items-center gap-1.5 shadow-md"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'جاري المزامنة...' : 'مزامنة التعديلات الآن'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* --- Settings Modal --- */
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
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-xs animate-fadeIn">
      <div className="bg-stone-900 text-stone-100 rounded-2xl border border-stone-800 p-5 sm:p-6 w-full max-w-md shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 left-4 p-1 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-amber-600/20 text-amber-400 border border-amber-600/30 flex items-center justify-center">
            <Settings className="w-4 h-4" />
          </div>
          <h2 className="font-bold text-base text-stone-100">إعدادات الخط والطباعة والورق</h2>
        </div>

        <div className="space-y-4 text-xs">
          <div>
            <label className="block text-stone-300 font-bold mb-1">الخط الافتراضي للطباعة</label>
            <select
              value={formatting.fontFamily}
              onChange={(e) =>
                onChangeFormatting({ ...formatting, fontFamily: e.target.value as FontFamily })
              }
              className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-stone-100 focus:outline-none focus:border-amber-500"
            >
              <option value="amiri">خط الأميري التقليدي</option>
              <option value="cairo">خط القاهرة الحديث</option>
              <option value="scheherazade">خط شهرزاد النسخي</option>
              <option value="noto">خط نوتو نسخ العربي</option>
              <option value="tajawal">خط تجوال</option>
            </select>
          </div>

          <div>
            <label className="block text-stone-300 font-bold mb-1">حجم الورق الافتراضي</label>
            <div className="flex gap-2">
              {(['A4', 'Letter'] as const).map((paper) => (
                <button
                  key={paper}
                  type="button"
                  onClick={() => onChangeFormatting({ ...formatting, paperSize: paper })}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold border ${
                    formatting.paperSize === paper
                      ? 'bg-amber-600 text-white border-amber-600'
                      : 'bg-stone-800 text-stone-300 border-stone-700'
                  }`}
                >
                  مقاس {paper}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-xl font-bold"
            >
              حفظ وإغلاق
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
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-xs animate-fadeIn">
      <div className="bg-stone-900 text-stone-100 rounded-2xl border border-stone-800 p-5 sm:p-6 w-full max-w-md shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 left-4 p-1 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-amber-600/20 text-amber-400 border border-amber-600/30 flex items-center justify-center">
            <Feather className="w-4 h-4" />
          </div>
          <h2 className="font-bold text-base text-stone-100">نظام معين الواعظ</h2>
        </div>

        <div className="space-y-3 text-xs leading-relaxed text-stone-300">
          <p>
            <strong>معين الواعظ</strong> هو نظام احترافي متكامل مصمم خصيصاً للوعاظ والخطباء والدعاة لإعداد وصياغة الخطب، المحاضرات، المواعظ، والقصص الإسلامية.
          </p>

          <div className="p-3 bg-stone-800/60 rounded-xl space-y-1.5 border border-stone-700/60">
            <div className="flex items-center gap-2 text-amber-400 font-bold">
              <Smartphone className="w-3.5 h-3.5" />
              <span>Mobile First & Minimalism UI</span>
            </div>
            <p className="text-[11px] text-stone-400">
              واجهة بسيطة جداً وسريعة ومصممة للاستخدام بيد واحدة بسهولة على الهاتف الذكي.
            </p>

            <div className="flex items-center gap-2 text-emerald-400 font-bold pt-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Offline First System</span>
            </div>
            <p className="text-[11px] text-stone-400">
              جميع البيانات محفوظة محلياً وتعمل بدون إنترنت، مع مزامنة سحابية ذكية وموفرة عند الاتصال.
            </p>
          </div>

          <p className="text-[11px] text-stone-400 text-center pt-1">
            الإصدار 1.0 • معين الواعظ © 2026
          </p>

          <div className="pt-2 flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2 bg-stone-800 hover:bg-stone-700 text-stone-100 rounded-xl font-bold"
            >
              حسناً
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
