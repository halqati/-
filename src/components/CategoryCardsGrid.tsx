import React from 'react';
import {
  BookOpenText,
  GraduationCap,
  HeartHandshake,
  Sparkles,
  History,
  Archive,
  Plus,
  ArrowLeft,
  ArrowRight,
  FileText,
  Feather,
} from 'lucide-react';
import { CATEGORIES } from '../lib/categories';
import { CategoryType, SermonDocument, PreacherProfile, FormattingConfig } from '../types';
import { getTranslation } from '../lib/translations';

interface CategoryCardsGridProps {
  onSelectCategory: (category: CategoryType) => void;
  onOpenArchive: (category?: CategoryType) => void;
  sermons: SermonDocument[];
  profile: PreacherProfile;
  formatting: FormattingConfig;
}

export const CategoryCardsGrid: React.FC<CategoryCardsGridProps> = ({
  onSelectCategory,
  onOpenArchive,
  sermons,
  profile,
  formatting,
}) => {
  const t = getTranslation(formatting.language);
  const isRTL = formatting.language === 'ar';
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  // Helper to map category names and descriptions
  const getCategoryTranslation = (catId: CategoryType) => {
    switch (catId) {
      case 'khutbah':
        return { name: t.khutbahName, desc: t.khutbahDesc };
      case 'lecture':
        return { name: t.lectureName, desc: t.lectureDesc };
      case 'exhortation':
        return { name: t.exhortationName, desc: t.exhortationDesc };
      case 'reflection':
        return { name: t.reflectionName, desc: t.reflectionDesc };
      case 'story':
        return { name: t.storyName, desc: t.storyDesc };
      default:
        return { name: catId, desc: '' };
    }
  };

  const getIcon = (name: string) => {
    switch (name) {
      case 'BookOpenText':
        return <BookOpenText className="w-5 h-5" />;
      case 'GraduationCap':
        return <GraduationCap className="w-5 h-5" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-5 h-5" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5" />;
      case 'History':
        return <History className="w-5 h-5" />;
      default:
        return <FileText className="w-5 h-5" />;
    }
  };

  const getCategoryCount = (catId: CategoryType) => {
    return sermons.filter((s) => s.category === catId).length;
  };

  const totalSavedCount = sermons.length;
  const recentSermons = [...sermons]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 3);

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* Welcome & Quick Action Header */}
      <div className="bg-gradient-to-r from-stone-900 via-stone-850 to-stone-900 text-stone-100 rounded-2xl p-5 shadow-lg border border-stone-800 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-medium mb-2">
              <Feather className="w-3.5 h-3.5" />
              <span>{t.welcomeTitle}, {profile.name || 'فضيلة الواعظ'}</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-stone-100 tracking-tight">
              {t.appName}
            </h1>
            <p className="text-xs sm:text-sm text-stone-400 mt-1 max-w-xl leading-relaxed">
              {t.welcomeSub}
            </p>
          </div>

          <button
            onClick={() => onSelectCategory('khutbah')}
            className="self-start md:self-center px-4 py-2.5 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-medium text-xs rounded-xl shadow-md flex items-center gap-2 transition-all active:scale-95 shrink-0 border border-amber-500/30"
          >
            <Plus className="w-4 h-4" />
            <span>{t.createNewContent} ({t.khutbahName})</span>
          </button>
        </div>
      </div>

      {/* Main Category Cards Grid */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className="text-sm font-bold text-stone-800 dark:text-stone-200 flex items-center gap-2">
            <span>{t.categories}</span>
          </h2>
          <span className="text-xs text-stone-500 dark:text-stone-400 font-medium">
            {t.welcomeSub}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {CATEGORIES.map((cat) => {
            const count = getCategoryCount(cat.id);
            const { name, desc } = getCategoryTranslation(cat.id);
            return (
              <div
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className="group relative bg-white dark:bg-stone-900 rounded-xl p-4 border border-stone-200 dark:border-stone-800 shadow-xs hover:shadow-md hover:border-amber-500/50 dark:hover:border-amber-500/50 cursor-pointer transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="w-10 h-10 rounded-lg bg-stone-100 dark:bg-stone-800 text-amber-700 dark:text-amber-400 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition-colors border border-stone-200/80 dark:border-stone-700/80">
                      {getIcon(cat.iconName)}
                    </div>
                    <span className="text-[11px] font-medium text-stone-500 dark:text-stone-400 bg-stone-100 dark:bg-stone-800/80 px-2 py-0.5 rounded-full border border-stone-200 dark:border-stone-700/60">
                      {count} {t.items}
                    </span>
                  </div>

                  <h3 className="font-bold text-stone-900 dark:text-stone-100 text-base group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
                    {name}
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 line-clamp-2 leading-relaxed">
                    {desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between text-xs font-medium text-amber-700 dark:text-amber-400 group-hover:translate-x-0.5 transition-transform">
                  <span>{t.createNewContent}</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}

          {/* 6th Dedicated Card: Archives */}
          <div
            onClick={() => onOpenArchive()}
            className="group bg-gradient-to-br from-stone-900 to-stone-950 text-stone-100 rounded-xl p-4 border border-stone-800 shadow-xs hover:shadow-md hover:border-amber-500/50 cursor-pointer transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <div className="w-10 h-10 rounded-lg bg-amber-600/20 text-amber-400 flex items-center justify-center border border-amber-500/30 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                  <Archive className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-medium text-amber-300 bg-amber-950/80 border border-amber-800/60 px-2 py-0.5 rounded-full">
                  {totalSavedCount} {t.items}
                </span>
              </div>

              <h3 className="font-bold text-stone-100 text-base group-hover:text-amber-300 transition-colors">
                {t.archive}
              </h3>
              <p className="text-xs text-stone-400 mt-1 leading-relaxed">
                {t.aboutDescription}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-stone-800/80 flex items-center justify-between text-xs font-medium text-amber-400 group-hover:translate-x-0.5 transition-transform">
              <span>{t.allArchives}</span>
              <ArrowIcon className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Created Items Bar */}
      {recentSermons.length > 0 && (
        <div className="bg-white dark:bg-stone-900 rounded-xl p-4 border border-stone-200 dark:border-stone-800 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold text-stone-800 dark:text-stone-200 flex items-center gap-1.5">
              <History className="w-4 h-4 text-amber-600" />
              <span>{t.recentArchives}</span>
            </h3>
            <button
              onClick={() => onOpenArchive()}
              className="text-xs text-amber-700 dark:text-amber-400 hover:underline font-medium"
            >
              {t.allArchives}
            </button>
          </div>

          <div className="space-y-2">
            {recentSermons.map((item) => {
              const catTrans = getCategoryTranslation(item.category);
              return (
                <div
                  key={item.id}
                  onClick={() => onOpenArchive(item.category)}
                  className="p-2.5 rounded-lg bg-stone-50 dark:bg-stone-800/50 hover:bg-stone-100 dark:hover:bg-stone-800 border border-stone-200/60 dark:border-stone-700/50 flex items-center justify-between cursor-pointer transition-colors"
                >
                  <div className="overflow-hidden">
                    <div className="font-bold text-xs text-stone-900 dark:text-stone-100 truncate">
                      {item.enhancedTitle || item.title}
                    </div>
                    <div className="text-[11px] text-stone-500 dark:text-stone-400 flex items-center gap-2 mt-0.5">
                      <span>{catTrans.name}</span>
                      <span>•</span>
                      <span>{item.durationMinutes} {t.minutes}</span>
                      <span>•</span>
                      <span>{new Date(item.createdAt).toLocaleDateString(formatting.language === 'ar' ? 'ar-SA' : 'en-US')}</span>
                    </div>
                  </div>
                  <ArrowIcon className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
