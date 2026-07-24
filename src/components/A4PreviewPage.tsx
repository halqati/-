import React, { useState, useRef, useEffect } from 'react';
import {
  Feather,
  ArrowRight,
  ArrowLeft,
  Bookmark,
  Check,
  Search,
  Share2,
  Edit3,
  Sparkles,
  BookOpen,
  Layers,
  FileText,
} from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { SermonDocument, FormattingConfig, PreacherProfile } from '../types';
import { MiniToolbar } from './MiniToolbar';
import { getTranslation } from '../lib/translations';

interface A4PreviewPageProps {
  document: SermonDocument | null;
  profile: PreacherProfile;
  formatting: FormattingConfig;
  isGenerating: boolean;
  onChangeFormatting: (newConfig: FormattingConfig) => void;
  onUpdateDocumentText: (newText: string, newTitle?: string) => void;
  onRegenerate: () => void;
  onBack: () => void;
  onSaveFavorite: () => void;
}

export const A4PreviewPage: React.FC<A4PreviewPageProps> = ({
  document,
  profile,
  formatting,
  isGenerating,
  onChangeFormatting,
  onUpdateDocumentText,
  onRegenerate,
  onBack,
  onSaveFavorite,
}) => {
  const t = getTranslation(formatting.language);
  const isRTL = formatting.language === 'ar';
  const BackArrow = isRTL ? ArrowRight : ArrowLeft;

  const [isEditingText, setIsEditingText] = useState(false);
  const [editedBody, setEditedBody] = useState(document?.bodyText || '');
  const [editedTitle, setEditedTitle] = useState(document?.enhancedTitle || document?.title || '');
  const [isSearching, setIsSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isExportingPDF, setIsExportingPDF] = useState(false);
  const [copiedNotification, setCopiedNotification] = useState(false);

  // Generation loading stages simulation state
  const [generationStage, setGenerationStage] = useState(0);

  const stagesList = isRTL
    ? [
        'تحليل الموضوع والمدخلات...',
        'اختيار المصادر والنصوص الشرعية...',
        'تنظيم الأفكار والعناصر...',
        'إعداد وصياغة الموعظة...',
      ]
    : [
        'Analyzing topic and inputs...',
        'Selecting sources & Islamic texts...',
        'Organizing structure & key elements...',
        'Drafting & formatting sermon...',
      ];

  useEffect(() => {
    if (document) {
      setEditedBody(document.bodyText);
      setEditedTitle(document.enhancedTitle || document.title);
    }
  }, [document]);

  // Generation progress animation timer
  useEffect(() => {
    if (isGenerating) {
      setGenerationStage(0);
      const interval = setInterval(() => {
        setGenerationStage((prev) => (prev < stagesList.length - 1 ? prev + 1 : prev));
      }, 1200);
      return () => clearInterval(interval);
    }
  }, [isGenerating, stagesList.length]);

  const printAreaRef = useRef<HTMLDivElement>(null);

  const getFontFamilyClass = () => {
    switch (formatting.fontFamily) {
      case 'amiri':
        return 'font-amiri';
      case 'cairo':
        return 'font-cairo';
      case 'scheherazade':
        return 'font-scheherazade';
      case 'noto':
        return 'font-noto';
      case 'tajawal':
        return 'font-tajawal';
      default:
        return 'font-amiri';
    }
  };

  // Compact margins padding based on size selection
  const getMarginClass = () => {
    switch (formatting.marginSize) {
      case 'narrow':
        return 'p-4 sm:p-5';
      case 'wide':
        return 'p-8 sm:p-10';
      case 'normal':
      default:
        return 'p-6 sm:p-7';
    }
  };

  const handleSaveTextChanges = () => {
    onUpdateDocumentText(editedBody, editedTitle);
    setIsEditingText(false);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExportPDF = async () => {
    if (!printAreaRef.current) return;
    try {
      setIsExportingPDF(true);
      const container = printAreaRef.current;
      const pages = container.querySelectorAll('.a4-sheet');

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      for (let i = 0; i < pages.length; i++) {
        const pageEl = pages[i] as HTMLElement;
        const canvas = await html2canvas(pageEl, {
          scale: 2,
          useCORS: true,
          logging: false,
          backgroundColor: '#ffffff',
        });

        const imgData = canvas.toDataURL('image/jpeg', 0.95);
        if (i > 0) {
          pdf.addPage();
        }

        pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      }

      const fileName = `${document?.enhancedTitle || document?.title || 'Sermon'}.pdf`;
      pdf.save(fileName);
    } catch (err) {
      console.error('Error exporting PDF:', err);
      window.print();
    } finally {
      setIsExportingPDF(false);
    }
  };

  const handleCopyText = () => {
    if (!document) return;
    const fullText = `${document.enhancedTitle || document.title}\n\n${document.bodyText}`;
    navigator.clipboard.writeText(fullText);
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 2500);
  };

  // Split paragraphs into pages intelligently based on character limit per page (~1300 chars per A4 page)
  const currentText = isEditingText ? editedBody : document?.bodyText || '';
  const paragraphs = currentText.split('\n').filter((p) => p.trim() !== '');

  const paginateParagraphs = (items: string[], maxCharsPerPage = 1400) => {
    const pages: string[][] = [];
    let currentPage: string[] = [];
    let currentLength = 0;

    items.forEach((p) => {
      const pLen = p.length;
      if (currentLength + pLen > maxCharsPerPage && currentPage.length > 0) {
        pages.push(currentPage);
        currentPage = [p];
        currentLength = pLen;
      } else {
        currentPage.push(p);
        currentLength += pLen;
      }
    });

    if (currentPage.length > 0) {
      pages.push(currentPage);
    }

    return pages.length > 0 ? pages : [[]];
  };

  const documentPages = paginateParagraphs(paragraphs);

  const formattedDate = document
    ? new Date(document.createdAt).toLocaleDateString(
        formatting.language === 'ar' ? 'ar-SA' : 'en-US',
        {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }
      )
    : '';

  return (
    <div className="space-y-4 pb-16 animate-fadeIn">
      {/* Top Action Bar */}
      <div className="flex items-center justify-between no-print px-1">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-medium text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
        >
          <BackArrow className="w-4 h-4" />
          <span>{t.backToCategories}</span>
        </button>

        {document && !isGenerating && (
          <div className="flex items-center gap-2">
            <button
              onClick={onSaveFavorite}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                document.isFavorite
                  ? 'bg-amber-600/15 border-amber-600/40 text-amber-700 dark:text-amber-300'
                  : 'bg-stone-100 dark:bg-stone-800 border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700'
              }`}
              title={t.favorite}
            >
              <Bookmark className={`w-3.5 h-3.5 ${document.isFavorite ? 'fill-current' : ''}`} />
              <span>{document.isFavorite ? t.favorite : t.favorite}</span>
            </button>

            <button
              onClick={handleCopyText}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700 transition-colors"
              title={t.copyText}
            >
              {copiedNotification ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-emerald-600 dark:text-emerald-400">{t.copied}</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{t.copyText}</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Floating Compact Toolbar */}
      {!isGenerating && (
        <MiniToolbar
          formatting={formatting}
          onChangeFormatting={onChangeFormatting}
          isEditingText={isEditingText}
          onToggleEditMode={() => {
            if (isEditingText) {
              handleSaveTextChanges();
            } else {
              setIsEditingText(true);
            }
          }}
          isSearching={isSearching}
          onToggleSearch={() => setIsSearching(!isSearching)}
          onRegenerate={onRegenerate}
          onPrint={handlePrint}
          onExportPDF={handleExportPDF}
          isExportingPDF={isExportingPDF}
        />
      )}

      {/* In-Text Search Input Bar */}
      {isSearching && !isGenerating && (
        <div className="max-w-xl mx-auto p-3 bg-stone-900 text-stone-100 rounded-xl shadow-lg border border-stone-800 flex items-center gap-2 no-print">
          <Search className="w-4 h-4 text-amber-400 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.searchInText || 'ابحث في النص...'}
            className="flex-1 bg-stone-800 border border-stone-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
            autoFocus
          />
          <button
            onClick={() => setSearchQuery('')}
            className="text-xs text-stone-400 hover:text-white px-2 py-1"
          >
            مسح
          </button>
        </div>
      )}

      {/* Direct Text Editor Mode Banner */}
      {isEditingText && !isGenerating && (
        <div className="max-w-3xl mx-auto p-3 bg-amber-950/80 border border-amber-700/60 text-amber-200 rounded-xl flex items-center justify-between text-xs no-print">
          <div className="flex items-center gap-2">
            <Edit3 className="w-4 h-4 text-amber-400 shrink-0" />
            <span>وضع التعديل المباشر نشط. يمكنك التعديل والحفظ فوراً.</span>
          </div>
          <button
            onClick={handleSaveTextChanges}
            className="px-3 py-1 bg-amber-600 hover:bg-amber-500 text-white rounded-lg font-bold shadow-2xs"
          >
            حفظ التعديلات
          </button>
        </div>
      )}

      {/* Generation Progress Loading View (Shown right inside preview page) */}
      {isGenerating ? (
        <div className="flex flex-col items-center justify-center p-8 sm:p-12 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-xl max-w-2xl mx-auto my-8 space-y-6 text-center animate-fadeIn">
          {/* Animated Search Orb / Book Icon */}
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-amber-500/10 border-2 border-amber-500/30 flex items-center justify-center animate-pulse">
              <Sparkles className="w-10 h-10 text-amber-600 dark:text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
            </div>
            <div className="absolute -bottom-1 -end-1 w-8 h-8 rounded-lg bg-stone-900 text-amber-400 flex items-center justify-center border border-amber-500/40 shadow-md">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>

          <div className="space-y-1">
            <h2 className="text-base sm:text-lg font-bold text-stone-900 dark:text-stone-100">
              جاري صياغة الموعظة بواسطة خبير الوعظ
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              نعمل على إعداد نص بليغ ومحكم وفق المراجع الإسلامية
            </p>
          </div>

          {/* Progress Steps List */}
          <div className="w-full max-w-md space-y-2 pt-2">
            {stagesList.map((stg, idx) => {
              const isCompleted = idx < generationStage;
              const isCurrent = idx === generationStage;

              return (
                <div
                  key={idx}
                  className={`flex items-center gap-3 p-3 rounded-xl border text-xs font-bold transition-all ${
                    isCompleted
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-400'
                      : isCurrent
                      ? 'bg-amber-500/15 border-amber-500/40 text-amber-700 dark:text-amber-300 shadow-xs scale-[1.01]'
                      : 'bg-stone-50 dark:bg-stone-800/40 border-stone-200 dark:border-stone-800 text-stone-400 opacity-60'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-bold shrink-0 ${
                      isCompleted
                        ? 'bg-emerald-600 text-white'
                        : isCurrent
                        ? 'bg-amber-600 text-white animate-bounce'
                        : 'bg-stone-200 dark:bg-stone-700 text-stone-500'
                    }`}
                  >
                    {isCompleted ? '✓' : idx + 1}
                  </div>
                  <span className="flex-1 text-start">{stg}</span>
                  {isCurrent && (
                    <div className="w-3 h-3 border-2 border-amber-600 border-t-transparent rounded-full animate-spin shrink-0" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Real A4 Paper Sheets Container */
        <div
          ref={printAreaRef}
          className="flex flex-col items-center gap-6 p-2 sm:p-6 bg-stone-200/70 dark:bg-stone-950/90 rounded-2xl border border-stone-300/80 dark:border-stone-800/80 overflow-x-auto"
        >
          {documentPages.map((pageParagraphs, pageIndex) => (
            <div
              key={pageIndex}
              className={`a4-sheet bg-white text-stone-900 shadow-2xl border border-stone-300/90 dark:border-none flex flex-col justify-between transition-all ${getFontFamilyClass()} ${getMarginClass()}`}
              style={{
                width: '210mm',
                minHeight: '297mm',
                boxSizing: 'border-box',
              }}
            >
              {/* Compact Header (On Page 1 only) */}
              {pageIndex === 0 && (
                <div className="border-b border-amber-900/40 pb-2.5 mb-4">
                  <div className="flex items-center justify-between text-xs text-stone-700">
                    
                    {/* Preacher Info */}
                    <div className="text-start space-y-0.5">
                      <div className="font-bold text-stone-900 text-xs sm:text-sm">
                        {profile.name || (isRTL ? 'الواعظ' : 'Preacher')}
                      </div>
                      <div className="text-[10px] text-stone-500">
                        {profile.mosqueOrOrg || t.appName} • {formattedDate}
                      </div>
                    </div>

                    {/* Title */}
                    <div className="text-center px-2 flex-1 max-w-[55%]">
                      {isEditingText ? (
                        <input
                          type="text"
                          value={editedTitle}
                          onChange={(e) => setEditedTitle(e.target.value)}
                          className="w-full text-center font-bold text-stone-900 text-sm border-b border-amber-500 bg-amber-50/50 p-1 rounded focus:outline-none"
                        />
                      ) : (
                        <h1 className="font-bold text-stone-900 text-sm sm:text-base tracking-tight leading-snug">
                          {document?.enhancedTitle || document?.title}
                        </h1>
                      )}
                      {document && (
                        <div className="text-[9px] text-amber-800 font-bold mt-0.5">
                          {t.expectedDuration}: {document.durationMinutes} {t.minutes}
                        </div>
                      )}
                    </div>

                    {/* Emblem / Logo */}
                    <div className="flex items-center gap-1.5 text-end shrink-0">
                      <div className="w-7 h-7 rounded-lg bg-stone-900 text-amber-400 flex items-center justify-center font-bold text-xs shadow-2xs">
                        <Feather className="w-3.5 h-3.5" />
                      </div>
                      <div className="hidden sm:block text-end">
                        <span className="font-bold text-stone-900 block text-[10px]">{t.appName}</span>
                      </div>
                    </div>

                  </div>
                </div>
              )}

              {/* Page Content Body */}
              <div className="flex-1 space-y-3 text-justify leading-relaxed">
                {isEditingText && pageIndex === 0 ? (
                  <textarea
                    value={editedBody}
                    onChange={(e) => setEditedBody(e.target.value)}
                    className="w-full h-[220mm] p-3 bg-stone-50 border border-amber-300 rounded-xl text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-500 font-sans text-xs sm:text-sm leading-relaxed"
                    style={{
                      fontSize: `${formatting.fontSize}px`,
                      lineHeight: formatting.lineHeight,
                    }}
                  />
                ) : (
                  pageParagraphs.map((p, idx) => {
                    const isHeading =
                      p.startsWith('المقدمة') ||
                      p.startsWith('الخطبة الأولى') ||
                      p.startsWith('الخطبة الثانية') ||
                      p.startsWith('المحور') ||
                      p.startsWith('الخاتمة') ||
                      p.startsWith('جلسة الاستراحة') ||
                      p.startsWith('الدروس والعبر') ||
                      p.startsWith('Introduction') ||
                      p.startsWith('First Sermon') ||
                      p.startsWith('Second Sermon') ||
                      p.startsWith('Conclusion');

                    const isQuranVerse = (p.includes('﴿') && p.includes('﴾')) || p.includes('Quran');

                    // Search Highlight Helper
                    let displayContent: React.ReactNode = p;
                    if (searchQuery.trim() !== '') {
                      const parts = p.split(new RegExp(`(${searchQuery})`, 'gi'));
                      displayContent = parts.map((part, i) =>
                        part.toLowerCase() === searchQuery.toLowerCase() ? (
                          <mark key={i} className="bg-amber-300 text-stone-900 px-0.5 rounded font-bold">
                            {part}
                          </mark>
                        ) : (
                          part
                        )
                      );
                    }

                    if (isHeading) {
                      return (
                        <div
                          key={idx}
                          className="font-bold text-stone-950 border-s-3 border-amber-700 ps-2.5 py-0.5 my-2.5 bg-amber-50/50 rounded-e"
                          style={{
                            fontSize: `${formatting.fontSize + 1.5}px`,
                            lineHeight: formatting.lineHeight,
                          }}
                        >
                          {displayContent}
                        </div>
                      );
                    }

                    if (isQuranVerse) {
                      return (
                        <p
                          key={idx}
                          className="my-2.5 p-2.5 bg-stone-50/90 border-y border-amber-900/15 text-stone-900 font-medium text-center"
                          style={{
                            fontSize: `${formatting.fontSize + 1}px`,
                            lineHeight: formatting.lineHeight + 0.15,
                          }}
                        >
                          {displayContent}
                        </p>
                      );
                    }

                    return (
                      <p
                        key={idx}
                        className="text-stone-900 text-justify indent-3"
                        style={{
                          fontSize: `${formatting.fontSize}px`,
                          lineHeight: formatting.lineHeight,
                        }}
                      >
                        {displayContent}
                      </p>
                    );
                  })
                )}
              </div>

              {/* Footer Section */}
              <div className="pt-2 mt-4 border-t border-stone-200 text-[9px] text-stone-500 flex items-center justify-between">
                <div>
                  <span>{t.appName} — {t.appSub}</span>
                </div>
                <div className="font-bold text-stone-700">
                  {isRTL
                    ? `الصفحة ${pageIndex + 1} من ${documentPages.length}`
                    : `Page ${pageIndex + 1} of ${documentPages.length}`}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
