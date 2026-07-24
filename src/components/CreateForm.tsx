import React, { useState } from 'react';
import {
  Clock,
  Sparkles,
  BookOpen,
  Tag,
  Plus,
  X,
  ArrowRight,
  Send,
  Sliders,
  Layers,
  Feather,
} from 'lucide-react';
import { CATEGORIES, COMMON_ELEMENTS, COMMON_SOURCES } from '../lib/categories';
import { CategoryType, GenerateRequestPayload, PreacherProfile } from '../types';

interface CreateFormProps {
  initialCategory: CategoryType;
  profile: PreacherProfile;
  onSubmitGenerate: (payload: GenerateRequestPayload) => void;
  onCancel: () => void;
  isGenerating: boolean;
}

export const CreateForm: React.FC<CreateFormProps> = ({
  initialCategory,
  profile,
  onSubmitGenerate,
  onCancel,
  isGenerating,
}) => {
  const [category, setCategory] = useState<CategoryType>(initialCategory);
  const [title, setTitle] = useState('');
  const [durationMinutes, setDurationMinutes] = useState(15);
  const [selectedElements, setSelectedElements] = useState<string[]>([
    'آيات قرآنية بالتشكيل',
    'أحاديث صحيحة',
  ]);
  const [customElementInput, setCustomElementInput] = useState('');
  const [selectedSources, setSelectedSources] = useState<string[]>([
    'القرآن الكريم',
    'صحيح البخاري',
  ]);
  const [customSourceInput, setCustomSourceInput] = useState('');

  // Handle element chips
  const toggleElement = (item: string) => {
    if (selectedElements.includes(item)) {
      setSelectedElements(selectedElements.filter((e) => e !== item));
    } else {
      setSelectedElements([...selectedElements, item]);
    }
  };

  const addCustomElement = () => {
    const trimmed = customElementInput.trim();
    if (trimmed && !selectedElements.includes(trimmed)) {
      setSelectedElements([...selectedElements, trimmed]);
      setCustomElementInput('');
    }
  };

  // Handle source chips
  const toggleSource = (source: string) => {
    if (selectedSources.includes(source)) {
      setSelectedSources(selectedSources.filter((s) => s !== source));
    } else {
      setSelectedSources([...selectedSources, source]);
    }
  };

  const addCustomSource = () => {
    const trimmed = customSourceInput.trim();
    if (trimmed && !selectedSources.includes(trimmed)) {
      setSelectedSources([...selectedSources, trimmed]);
      setCustomSourceInput('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      alert('يرجى إدخال عنوان الخطبة أو موضوع المحتوى');
      return;
    }

    onSubmitGenerate({
      category,
      title: title.trim(),
      elements: selectedElements,
      durationMinutes,
      sources: selectedSources,
      preacherName: profile.name || 'الواعظ',
    });
  };

  const currentCategoryInfo = CATEGORIES.find((c) => c.id === category);

  return (
    <div className="max-w-3xl mx-auto space-y-5 pb-12 animate-fadeIn">
      {/* Back & Category Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={onCancel}
          className="flex items-center gap-1.5 text-xs font-medium text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
          <span>العودة للرئيسية</span>
        </button>

        <div className="text-xs text-stone-500 font-medium">
          قسم الإعداد والتأليف
        </div>
      </div>

      {/* Main Form Container */}
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm p-5 sm:p-7 space-y-6"
      >
        {/* Category Switcher Tabs */}
        <div>
          <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-2.5 flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-amber-600" />
            <span>نوع المحتوى المراد إعداده</span>
          </label>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 p-1 bg-stone-100 dark:bg-stone-800/80 rounded-xl">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`py-2 px-2 rounded-lg text-xs font-bold transition-all text-center truncate ${
                  category === cat.id
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
                }`}
              >
                {cat.nameAr}
              </button>
            ))}
          </div>
        </div>

        {/* Title Input */}
        <div>
          <label className="block text-xs font-bold text-stone-800 dark:text-stone-200 mb-1.5 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Feather className="w-4 h-4 text-amber-600" />
              <span>عنوان {currentCategoryInfo?.nameAr || 'المحتوى'} الأساسي *</span>
            </span>
            <span className="text-[11px] text-stone-400 font-normal">مطلوب</span>
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="مثال: بر الوالدين وأثره في بركة العمر والر رزق"
            required
            className="w-full px-3.5 py-2.5 bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700/80 rounded-xl text-stone-900 dark:text-stone-100 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all placeholder:text-stone-400"
          />
        </div>

        {/* Elements to Include (عناصر يرغب الواعظ بتضمينها) */}
        <div>
          <label className="block text-xs font-bold text-stone-800 dark:text-stone-200 mb-1.5 flex items-center gap-1.5">
            <Tag className="w-4 h-4 text-amber-600" />
            <span>عناصر يرغب الواعظ بتضمينها (اختياري)</span>
          </label>
          <p className="text-[11px] text-stone-500 dark:text-stone-400 mb-2">
            اختر أو أضف النقاط والفوائد التي ترغب في صياغتها داخل النص
          </p>

          <div className="flex flex-wrap gap-1.5 mb-2.5">
            {COMMON_ELEMENTS.map((elem) => {
              const isSelected = selectedElements.includes(elem);
              return (
                <button
                  type="button"
                  key={elem}
                  onClick={() => toggleElement(elem)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-all ${
                    isSelected
                      ? 'bg-amber-600/15 border-amber-600/50 text-amber-700 dark:text-amber-300'
                      : 'bg-stone-50 dark:bg-stone-800/40 border-stone-200 dark:border-stone-700/60 text-stone-600 dark:text-stone-400 hover:border-stone-300'
                  }`}
                >
                  {isSelected ? '✓ ' : '+ '}
                  {elem}
                </button>
              );
            })}
          </div>

          {/* Add custom element chip */}
          <div className="flex gap-2">
            <input
              type="text"
              value={customElementInput}
              onChange={(e) => setCustomElementInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addCustomElement();
                }
              }}
              placeholder="إضافة عنصر خاص آخر... (اضغط Enter)"
              className="flex-1 px-3 py-1.5 bg-stone-50 dark:bg-stone-800/40 border border-stone-200 dark:border-stone-700/60 rounded-lg text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500"
            />
            <button
              type="button"
              onClick={addCustomElement}
              className="px-3 py-1.5 bg-stone-800 dark:bg-stone-700 text-stone-100 rounded-lg text-xs font-medium hover:bg-stone-700"
            >
              إضافة
            </button>
          </div>
        </div>

        {/* Duration Slider (المدة الزمنية) */}
        <div className="bg-stone-50 dark:bg-stone-800/40 p-4 rounded-xl border border-stone-200/80 dark:border-stone-700/60 space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-stone-800 dark:text-stone-200 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-amber-600" />
              <span>المدة الزمنية المتوقعة للإلقاء</span>
            </label>
            <span className="text-xs font-bold bg-amber-600 text-white px-2.5 py-0.5 rounded-md shadow-2xs">
              {durationMinutes} دقيقة
            </span>
          </div>

          <input
            type="range"
            min={5}
            max={60}
            step={5}
            value={durationMinutes}
            onChange={(e) => setDurationMinutes(Number(e.target.value))}
            className="w-full accent-amber-600 h-1.5 bg-stone-200 dark:bg-stone-700 rounded-lg cursor-pointer"
          />

          <div className="flex items-center justify-between text-[10px] text-stone-400 font-medium px-0.5">
            <span>5 دقائق (مختصر)</span>
            <span>15 دقيقة (المعياري)</span>
            <span>30 دقيقة</span>
            <span>60 دقيقة (محاضرة)</span>
          </div>
        </div>

        {/* Required Sources (المصادر المطلوبة) */}
        <div>
          <label className="block text-xs font-bold text-stone-800 dark:text-stone-200 mb-1.5 flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-amber-600" />
            <span>المصادر والمراجع المطلوبة (اختياري)</span>
          </label>

          <div className="flex flex-wrap gap-1.5 mb-2.5">
            {COMMON_SOURCES.map((src) => {
              const isSelected = selectedSources.includes(src);
              return (
                <button
                  type="button"
                  key={src}
                  onClick={() => toggleSource(src)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-all ${
                    isSelected
                      ? 'bg-amber-600/15 border-amber-600/50 text-amber-700 dark:text-amber-300'
                      : 'bg-stone-50 dark:bg-stone-800/40 border-stone-200 dark:border-stone-700/60 text-stone-600 dark:text-stone-400 hover:border-stone-300'
                  }`}
                >
                  {isSelected ? '✓ ' : '+ '}
                  {src}
                </button>
              );
            })}
          </div>

          {/* Add custom source */}
          <div className="flex gap-2">
            <input
              type="text"
              value={customSourceInput}
              onChange={(e) => setCustomSourceInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addCustomSource();
                }
              }}
              placeholder="إضافة كتاب أو مصدر آخر..."
              className="flex-1 px-3 py-1.5 bg-stone-50 dark:bg-stone-800/40 border border-stone-200 dark:border-stone-700/60 rounded-lg text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500"
            />
            <button
              type="button"
              onClick={addCustomSource}
              className="px-3 py-1.5 bg-stone-800 dark:bg-stone-700 text-stone-100 rounded-lg text-xs font-medium hover:bg-stone-700"
            >
              إضافة
            </button>
          </div>
        </div>

        {/* Preacher Name Confirmation */}
        <div className="p-3 bg-stone-50 dark:bg-stone-800/50 rounded-xl border border-stone-200/80 dark:border-stone-700/60 flex items-center justify-between text-xs">
          <span className="text-stone-600 dark:text-stone-400 font-medium">
            اسم الواعظ المسجل في الهيدر:
          </span>
          <span className="font-bold text-stone-900 dark:text-stone-100">
            {profile.name || 'الشيخ الواعظ'}
          </span>
        </div>

        {/* Action Button: Generation */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isGenerating || !title.trim()}
            className="w-full py-3.5 px-4 bg-gradient-to-r from-amber-600 via-amber-700 to-amber-800 hover:from-amber-500 hover:to-amber-700 text-white rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 active:scale-[0.99] border border-amber-500/30"
          >
            {isGenerating ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>جاري إعداد وصياغة المحتوى والمعاينة...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>صياغة {currentCategoryInfo?.nameAr} والانتقال للمعاينة</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
