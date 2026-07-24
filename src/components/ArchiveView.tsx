import React, { useState } from 'react';
import {
  Archive,
  Search,
  Trash2,
  Eye,
  Clock,
  Calendar,
  Layers,
  Bookmark,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import { CATEGORIES } from '../lib/categories';
import { CategoryType, SermonDocument, FormattingConfig } from '../types';
import { getTranslation } from '../lib/translations';

interface ArchiveViewProps {
  sermons: SermonDocument[];
  initialCategory?: CategoryType;
  formatting: FormattingConfig;
  onOpenSermon: (sermon: SermonDocument) => void;
  onDeleteSermon: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onBackHome: () => void;
}

export const ArchiveView: React.FC<ArchiveViewProps> = ({
  sermons,
  initialCategory,
  formatting,
  onOpenSermon,
  onDeleteSermon,
  onToggleFavorite,
  onBackHome,
}) => {
  const t = getTranslation(formatting.language);
  const isRTL = formatting.language === 'ar';
  const BackArrow = isRTL ? ArrowRight : ArrowLeft;

  const [selectedCategory, setSelectedCategory] = useState<CategoryType | 'all'>(
    initialCategory || 'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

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

  const filteredSermons = sermons.filter((item) => {
    if (selectedCategory !== 'all' && item.category !== selectedCategory) {
      return false;
    }
    if (showFavoritesOnly && !item.isFavorite) {
      return false;
    }
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchTitle = (item.enhancedTitle || item.title).toLowerCase().includes(q);
      const matchBody = item.bodyText.toLowerCase().includes(q);
      return matchTitle || matchBody;
    }
    return true;
  });

  return (
    <div className="max-w-4xl mx-auto space-y-5 pb-16 animate-fadeIn">
      {/* Header & Back Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBackHome}
          className="flex items-center gap-1.5 text-xs font-medium text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
        >
          <BackArrow className="w-4 h-4" />
          <span>{t.backToHome}</span>
        </button>

        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-amber-600/20 text-amber-500 border border-amber-600/30 flex items-center justify-center">
            <Archive className="w-4 h-4" />
          </div>
          <h1 className="text-base font-bold text-stone-900 dark:text-stone-100">
            {t.archive}
          </h1>
        </div>
      </div>

      {/* Category Tabs & Search */}
      <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-3 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-stone-700 dark:text-stone-300 flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-amber-600" />
            <span>{t.categories}:</span>
          </span>

          <button
            onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
              showFavoritesOnly
                ? 'bg-amber-600 text-white border-amber-600'
                : 'bg-stone-100 dark:bg-stone-800 border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-400 hover:bg-stone-200'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>{t.favoritesOnly}</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-6 gap-1.5 bg-stone-100 dark:bg-stone-800/80 p-1 rounded-xl">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`py-2 px-2 rounded-lg text-xs font-bold transition-all text-center truncate ${
              selectedCategory === 'all'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
            }`}
          >
            {t.allArchives} ({sermons.length})
          </button>

          {CATEGORIES.map((cat) => {
            const catCount = sermons.filter((s) => s.category === cat.id).length;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`py-2 px-2 rounded-lg text-xs font-bold transition-all text-center truncate ${
                  selectedCategory === cat.id
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
                }`}
              >
                {getCatName(cat.id)} ({catCount})
              </button>
            );
          })}
        </div>

        {/* Search Input Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-stone-400 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.searchArchives}
            className="w-full ps-9 pe-4 py-2 bg-stone-50 dark:bg-stone-800/50 border border-stone-200 dark:border-stone-700/80 rounded-xl text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      {/* Sermons List */}
      <div className="space-y-2.5">
        {filteredSermons.length === 0 ? (
          <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-8 text-center space-y-2">
            <Archive className="w-8 h-8 text-stone-400 mx-auto" />
            <h3 className="font-bold text-stone-700 dark:text-stone-300 text-sm">
              {t.noArchivesFound}
            </h3>
          </div>
        ) : (
          filteredSermons.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-stone-900 rounded-xl border border-stone-200 dark:border-stone-800 p-4 shadow-xs hover:border-amber-500/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1 overflow-hidden">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30 shrink-0">
                    {getCatName(item.category)}
                  </span>
                  <h3 className="font-bold text-stone-900 dark:text-stone-100 text-sm truncate">
                    {item.enhancedTitle || item.title}
                  </h3>
                </div>

                <div className="text-[11px] text-stone-500 dark:text-stone-400 flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-stone-400" />
                    <span>{item.durationMinutes} {t.minutes}</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-stone-400" />
                    <span>{new Date(item.createdAt).toLocaleDateString(formatting.language === 'ar' ? 'ar-SA' : 'en-US')}</span>
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
                <button
                  onClick={() => onToggleFavorite(item.id)}
                  className={`p-2 rounded-lg border transition-colors ${
                    item.isFavorite
                      ? 'bg-amber-600/15 border-amber-600/40 text-amber-600'
                      : 'bg-stone-100 dark:bg-stone-800 border-stone-200 dark:border-stone-700 text-stone-400 hover:text-stone-700'
                  }`}
                  title={t.favorite}
                >
                  <Bookmark className={`w-3.5 h-3.5 ${item.isFavorite ? 'fill-current' : ''}`} />
                </button>

                <button
                  onClick={() => onOpenSermon(item)}
                  className="px-3 py-1.5 bg-stone-900 dark:bg-stone-800 hover:bg-stone-800 text-stone-100 rounded-lg text-xs font-medium flex items-center gap-1 transition-colors border border-stone-700"
                >
                  <Eye className="w-3.5 h-3.5 text-amber-400" />
                  <span>{t.previewAndPrint}</span>
                </button>

                <button
                  onClick={() => {
                    if (window.confirm(isRTL ? 'هل أنت أصلح الرغبة في حذف هذا المحتوى من المحفوظات؟' : 'Are you sure you want to delete this item?')) {
                      onDeleteSermon(item.id);
                    }
                  }}
                  className="p-2 rounded-lg text-rose-500 hover:bg-rose-950/40 border border-transparent hover:border-rose-800 transition-colors"
                  title={t.delete}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
