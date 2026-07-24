import React, { useState } from 'react';
import {
  Clock,
  BookOpen,
  Tag,
  ArrowRight,
  ArrowLeft,
  Send,
  Layers,
  Feather,
} from 'lucide-react';
import { CATEGORIES, COMMON_ELEMENTS, COMMON_SOURCES } from '../lib/categories';
import { CategoryType, GenerateRequestPayload, PreacherProfile, FormattingConfig } from '../types';
import { getTranslation } from '../lib/translations';

interface CreateFormProps {
  initialCategory: CategoryType;
  profile: PreacherProfile;
  formatting: FormattingConfig;
  onSubmitGenerate: (payload: GenerateRequestPayload) => void;
  onCancel: () => void;
  isGenerating: boolean;
}

export const CreateForm: React.FC<CreateFormProps> = ({
  initialCategory,
  profile,
  formatting,
  onSubmitGenerate,
  onCancel,
  isGenerating,
}) => {
  const t = getTranslation(formatting.language);
  const isRTL = formatting.language === 'ar';
  const BackArrow = isRTL ? ArrowRight : ArrowLeft;

  const [category, setCategory] = useState<CategoryType>(initialCategory);
  const [title, setTitle] = useState('');
  const [durationMinutes, setDurationMinutes] = useState(15);
  const [selectedElements, setSelectedElements] = useState<string[]>([
    isRTL ? 'آيات قرآنية بالتشكيل' : 'Quranic Verses with Diacritics',
    isRTL ? 'أحاديث صحيحة' : 'Authentic Hadiths',
  ]);
  const [customElementInput, setCustomElementInput] = useState('');
  const [selectedSources, setSelectedSources] = useState<string[]>([
    isRTL ? 'القرآن الكريم' : 'Holy Quran',
    isRTL ? 'صحيح البخاري' : 'Sahih Al-Bukhari',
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
      alert(isRTL ? 'يرجى إدخال عنوان الموضوع أو الخطبة' : 'Please enter the topic title');
      return;
    }

    onSubmitGenerate({
      category,
      title: title.trim(),
      elements: selectedElements,
      durationMinutes,
      sources: selectedSources,
      preacherName: profile.name || (isRTL ? 'الواعظ' : 'Preacher'),
    });
  };

  const getCatName = (catId: CategoryType) => {
    switch (catId) {
      case 'khutbah':
        return t.khutbahName;
      case 'lecture':
        return t.lectureName;
      case 'exhortation':
        return t.exhortationName;
      case 'reflection':
        return t.reflectionName;
      case 'story':
        return t.storyName;
      default:
        return catId;
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5 pb-12 animate-fadeIn">
      {/* Back & Category Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={onCancel}
          className="flex items-center gap-1.5 text-xs font-medium text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
        >
          <BackArrow className="w-4 h-4" />
          <span>{t.backToHome}</span>
        </button>

        <div className="text-xs text-stone-500 dark:text-stone-400 font-medium">
          {t.createHeader}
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
            <span>{t.categories}</span>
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
                {getCatName(cat.id)}
              </button>
            ))}
          </div>
        </div>

        {/* Title Input */}
        <div>
          <label className="block text-xs font-bold text-stone-800 dark:text-stone-200 mb-1.5 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Feather className="w-4 h-4 text-amber-600" />
              <span>{t.titleLabel} ({getCatName(category)})</span>
            </span>
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={t.titlePlaceholder}
            required
            className="w-full px-3.5 py-2.5 bg-stone-50 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700/80 rounded-xl text-stone-900 dark:text-stone-100 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all placeholder:text-stone-400"
          />
        </div>

        {/* Elements to Include */}
        <div>
          <label className="block text-xs font-bold text-stone-800 dark:text-stone-200 mb-1.5 flex items-center gap-1.5">
            <Tag className="w-4 h-4 text-amber-600" />
            <span>{t.elementsLabel}</span>
          </label>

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
              placeholder={t.customElementPlaceholder}
              className="flex-1 px-3 py-1.5 bg-stone-50 dark:bg-stone-800/40 border border-stone-200 dark:border-stone-700/60 rounded-lg text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500"
            />
            <button
              type="button"
              onClick={addCustomElement}
              className="px-3 py-1.5 bg-stone-800 dark:bg-stone-700 text-stone-100 rounded-lg text-xs font-medium hover:bg-stone-700"
            >
              {t.addElementBtn}
            </button>
          </div>
        </div>

        {/* Duration Slider */}
        <div className="bg-stone-50 dark:bg-stone-800/40 p-4 rounded-xl border border-stone-200/80 dark:border-stone-700/60 space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-stone-800 dark:text-stone-200 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-amber-600" />
              <span>{t.durationLabel}</span>
            </label>
            <span className="text-xs font-bold bg-amber-600 text-white px-2.5 py-0.5 rounded-md shadow-2xs">
              {durationMinutes} {t.minutes}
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
            <span>5 {t.min}</span>
            <span>15 {t.min}</span>
            <span>30 {t.min}</span>
            <span>60 {t.min}</span>
          </div>
        </div>

        {/* Required Sources */}
        <div>
          <label className="block text-xs font-bold text-stone-800 dark:text-stone-200 mb-1.5 flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-amber-600" />
            <span>{t.sourcesLabel}</span>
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
              placeholder={t.sourcesLabel}
              className="flex-1 px-3 py-1.5 bg-stone-50 dark:bg-stone-800/40 border border-stone-200 dark:border-stone-700/60 rounded-lg text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500"
            />
            <button
              type="button"
              onClick={addCustomSource}
              className="px-3 py-1.5 bg-stone-800 dark:bg-stone-700 text-stone-100 rounded-lg text-xs font-medium hover:bg-stone-700"
            >
              {t.addElementBtn}
            </button>
          </div>
        </div>

        {/* Preacher Name Confirmation */}
        <div className="p-3 bg-stone-50 dark:bg-stone-800/50 rounded-xl border border-stone-200/80 dark:border-stone-700/60 flex items-center justify-between text-xs">
          <span className="text-stone-600 dark:text-stone-400 font-medium">
            {t.preacherNameLabel}
          </span>
          <span className="font-bold text-stone-900 dark:text-stone-100">
            {profile.name || t.preacherFullNamePlaceholder}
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
                <span>{t.generatingText}</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>{t.generateBtn}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
