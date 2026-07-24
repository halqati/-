import React from 'react';
import { Sparkles, Edit3, ShieldAlert, AlertTriangle, CheckCircle, HeartHandshake } from 'lucide-react';
import { Language } from '../types';

export interface ValidationResult {
  status: 'valid' | 'unclear' | 'invalid_topic' | 'profane';
  message: string;
  suggestedTitles?: string[];
}

interface ValidationModalProps {
  isOpen: boolean;
  validation: ValidationResult | null;
  profanityCount: number;
  language: Language;
  onClose: () => void;
  onSelectSuggestedTitle: (title: string) => void;
}

export const ValidationModal: React.FC<ValidationModalProps> = ({
  isOpen,
  validation,
  profanityCount,
  language,
  onClose,
  onSelectSuggestedTitle,
}) => {
  if (!isOpen || !validation || validation.status === 'valid') return null;

  const isRTL = language !== 'en';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/75 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 rounded-2xl border border-stone-200 dark:border-stone-800 p-6 w-full max-w-lg shadow-2xl relative space-y-4 text-start">
        
        {/* Case 2: Unclear Title */}
        {validation.status === 'unclear' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0">
                <HeartHandshake className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <h3 className="font-bold text-sm sm:text-base">
                  السلام عليكم ورحمة الله وبركاته 🌿
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400">تحليل العنوان غير المكتمل</p>
              </div>
            </div>

            <div className="p-4 bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 rounded-xl space-y-2 text-xs leading-relaxed text-stone-800 dark:text-stone-200 font-medium">
              <p className="font-bold text-amber-900 dark:text-amber-200">حياك الله يا غالي،</p>
              <p>
                العنوان الذي أدخلته غير واضح بشكل كافٍ، ولتقديم موعظة أفضل وأكثر فائدة نحتاج إلى توضيح الفكرة الرئيسية للخطبة.
              </p>
              <p className="text-stone-600 dark:text-stone-400 pt-1">
                نرجو تعديل العنوان أو إضافة تفاصيل أكثر حتى يتم إعداد محتوى مناسب ومؤثر.
              </p>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-2.5 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-xl shadow-md text-xs flex items-center justify-center gap-2 transition-all"
              >
                <Edit3 className="w-4 h-4" />
                <span>تعديل العنوان</span>
              </button>
            </div>
          </div>
        )}

        {/* Case 3: Invalid Topic */}
        {validation.status === 'invalid_topic' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400">
              <div className="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400" />
              </div>
              <div>
                <h3 className="font-bold text-sm sm:text-base text-stone-900 dark:text-stone-100">
                  توجيه لتعديل الموضوع
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400">اختيار الفكرة المناسبة</p>
              </div>
            </div>

            <div className="p-4 bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700/80 rounded-xl space-y-2 text-xs leading-relaxed text-stone-800 dark:text-stone-200 font-medium">
              <p>
                يبدو أن هذا العنوان لا يناسب إعداد خطبة أو موعظة.
              </p>
              <p className="text-stone-600 dark:text-stone-400">
                ربما تقصد فكرة أخرى، يمكنك تعديل العنوان وسنساعدك في صياغته بشكل أفضل.
              </p>
            </div>

            {/* Suggestions if available */}
            {validation.suggestedTitles && validation.suggestedTitles.length > 0 && (
              <div className="space-y-2 pt-1">
                <p className="text-xs font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>عناوين إيمانية بديلة مقترحة (اضغط للاختيار):</span>
                </p>
                <div className="space-y-1.5">
                  {validation.suggestedTitles.map((st, idx) => (
                    <button
                      key={idx}
                      onClick={() => onSelectSuggestedTitle(st)}
                      className="w-full text-start p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 hover:border-amber-500 text-xs text-amber-900 dark:text-amber-200 font-bold transition-all flex items-center justify-between"
                    >
                      <span>{st}</span>
                      <CheckCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-2 flex justify-end">
              <button
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-2.5 bg-stone-900 dark:bg-stone-800 hover:bg-stone-800 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2"
              >
                <Edit3 className="w-4 h-4" />
                <span>تعديل العنوان</span>
              </button>
            </div>
          </div>
        )}

        {/* Case 4: Profane / Offensive language */}
        {validation.status === 'profane' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400">
              <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center shrink-0">
                <ShieldAlert className="w-5 h-5 text-rose-600 dark:text-rose-400" />
              </div>
              <div>
                <h3 className="font-bold text-sm sm:text-base text-rose-700 dark:text-rose-300">
                  تنبيه تربوي محترم
                </h3>
                <p className="text-xs text-stone-500">المحافظة على وقار الدعوة واللسان</p>
              </div>
            </div>

            <div className="p-4 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 rounded-xl space-y-2 text-xs leading-relaxed text-rose-900 dark:text-rose-200 font-medium">
              {profanityCount <= 1 ? (
                <>
                  <p className="font-bold text-sm">يا غالي،</p>
                  <p>
                    أنت تستخدم نظاماً مخصصاً للخير والدعوة، وهذه الكلمات لا تليق بمقام الواعظ.
                  </p>
                  <p className="text-rose-800 dark:text-rose-300">
                    نرجو المحافظة على حسن الكلام واستخدام النظام فيما ينفع الناس.
                  </p>
                </>
              ) : (
                <>
                  <p className="font-bold text-sm text-rose-700 dark:text-rose-300">تنبيه متكرر:</p>
                  <p>
                    نرجو عدم تكرار هذا الاستخدام، لأن المحافظة على جودة المحتوى واحترام النظام أمر مهم، وقد يتم تقييد الحساب عند استمرار المخالفات.
                  </p>
                </>
              )}
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-2.5 bg-rose-700 hover:bg-rose-600 text-white font-bold rounded-xl shadow-md text-xs flex items-center justify-center gap-2"
              >
                <Edit3 className="w-4 h-4" />
                <span>فهمت ذلك، تعديل العنوان</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
