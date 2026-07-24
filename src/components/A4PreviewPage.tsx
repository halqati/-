import React, { useState, useRef } from 'react';
import {
  Feather,
  ArrowRight,
  Bookmark,
  Check,
  Search,
  RotateCw,
  Share2,
  FileCheck,
  Edit3,
} from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { SermonDocument, FormattingConfig, PreacherProfile } from '../types';
import { MiniToolbar } from './MiniToolbar';

interface A4PreviewPageProps {
  document: SermonDocument;
  profile: PreacherProfile;
  formatting: FormattingConfig;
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
  onChangeFormatting,
  onUpdateDocumentText,
  onRegenerate,
  onBack,
  onSaveFavorite,
}) => {
  const [isEditingText, setIsEditingText] = useState(false);
  const [editedBody, setEditedBody] = useState(document.bodyText);
  const [editedTitle, setEditedTitle] = useState(document.enhancedTitle || document.title);
  const [isSearching, setIsSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isExportingPDF, setIsExportingPDF] = useState(false);
  const [copiedNotification, setCopiedNotification] = useState(false);

  const printAreaRef = useRef<HTMLDivElement>(null);

  // Font family CSS class map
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

  // Margin CSS class map
  const getMarginClass = () => {
    switch (formatting.marginSize) {
      case 'narrow':
        return 'p-6 sm:p-8'; // ~15mm
      case 'wide':
        return 'p-12 sm:p-16'; // ~25mm
      case 'normal':
      default:
        return 'p-8 sm:p-12'; // ~20mm
    }
  };

  // Handle direct text editing submit
  const handleSaveTextChanges = () => {
    onUpdateDocumentText(editedBody, editedTitle);
    setIsEditingText(false);
  };

  // Direct print action using browser native print
  const handlePrint = () => {
    window.print();
  };

  // Client-side PDF download using jspdf + html2canvas
  const handleExportPDF = async () => {
    if (!printAreaRef.current) return;
    try {
      setIsExportingPDF(true);
      const element = printAreaRef.current;

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;

      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 0;

      pdf.addImage(
        imgData,
        'JPEG',
        imgX,
        imgY,
        imgWidth * ratio,
        imgHeight * ratio
      );

      const fileName = `${document.enhancedTitle || document.title || 'خطبة'}.pdf`;
      pdf.save(fileName);
    } catch (err) {
      console.error('Error exporting PDF:', err);
      // Fallback to window.print if html2canvas fails
      window.print();
    } finally {
      setIsExportingPDF(false);
    }
  };

  // Copy sermon text to clipboard
  const handleCopyText = () => {
    const fullText = `${document.enhancedTitle}\n\n${document.bodyText}`;
    navigator.clipboard.writeText(fullText);
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 2500);
  };

  // Divide text into paragraphs for clean rendering
  const paragraphs = (isEditingText ? editedBody : document.bodyText)
    .split('\n')
    .filter((p) => p.trim() !== '');

  const formattedDate = new Date(document.createdAt).toLocaleDateString(
    'ar-SA',
    {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }
  );

  return (
    <div className="space-y-4 pb-16 animate-fadeIn">
      {/* Top Action Bar */}
      <div className="flex items-center justify-between no-print px-1">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-medium text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-stone-100 transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
          <span>العودة للأقسام</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={onSaveFavorite}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              document.isFavorite
                ? 'bg-amber-600/15 border-amber-600/40 text-amber-700 dark:text-amber-300'
                : 'bg-stone-100 dark:bg-stone-800 border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-200'
            }`}
            title="حفظ في المفضلة"
          >
            <Bookmark className={`w-3.5 h-3.5 ${document.isFavorite ? 'fill-current' : ''}`} />
            <span>{document.isFavorite ? 'محفوظة' : 'حفظ'}</span>
          </button>

          <button
            onClick={handleCopyText}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-200 transition-colors"
            title="نسخ النص كامل"
          >
            {copiedNotification ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-600">تم النسخ</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" />
                <span>نسخ النص</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Floating / Docked Mini Toolbar */}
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

      {/* In-Text Search Input Bar */}
      {isSearching && (
        <div className="max-w-xl mx-auto p-3 bg-stone-900 text-stone-100 rounded-xl shadow-lg border border-stone-800 flex items-center gap-2 no-print">
          <Search className="w-4 h-4 text-amber-400 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث عن كلمة أو آية أو حديث داخل النص..."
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

      {/* Direct Text Editor Mode Bar */}
      {isEditingText && (
        <div className="max-w-3xl mx-auto p-3 bg-amber-950/80 border border-amber-700/60 text-amber-200 rounded-xl flex items-center justify-between text-xs no-print">
          <div className="flex items-center gap-2">
            <Edit3 className="w-4 h-4 text-amber-400 shrink-0" />
            <span>وضع التعديل المباشر نشط. يمكنك تعديل العنوان والنص بالكامل.</span>
          </div>
          <button
            onClick={handleSaveTextChanges}
            className="px-3 py-1 bg-amber-600 hover:bg-amber-500 text-white rounded-lg font-bold shadow-2xs"
          >
            حفظ التغييرات
          </button>
        </div>
      )}

      {/* Physical A4 Paper Page Container */}
      <div className="flex justify-center overflow-x-auto p-2 sm:p-4 bg-stone-200/60 dark:bg-stone-950/80 rounded-2xl border border-stone-300/60 dark:border-stone-800/80">
        <div
          ref={printAreaRef}
          className={`a4-page bg-white text-stone-900 shadow-xl border border-stone-300 dark:border-none flex flex-col justify-between transition-all ${getFontFamilyClass()} ${getMarginClass()}`}
          style={{
            width: '210mm',
            minHeight: '297mm',
            boxSizing: 'border-box',
          }}
        >
          {/* Header Section */}
          <div className="border-b-2 border-amber-900/80 pb-3 mb-6">
            <div className="flex items-center justify-between text-xs text-stone-700 font-medium">
              
              {/* Right (RTL): Preacher info & date */}
              <div className="text-right space-y-0.5">
                <div className="font-bold text-stone-900 text-sm">
                  {profile.name || 'فضيلة الواعظ'}
                </div>
                <div className="text-[11px] text-stone-500">
                  {profile.mosqueOrOrg || 'جامع معين الواعظ'} • {formattedDate}
                </div>
              </div>

              {/* Center: Enhanced Title */}
              <div className="text-center px-2 flex-1 max-w-[50%]">
                {isEditingText ? (
                  <input
                    type="text"
                    value={editedTitle}
                    onChange={(e) => setEditedTitle(e.target.value)}
                    className="w-full text-center font-bold text-stone-900 text-base border-b border-amber-500 bg-amber-50/50 p-1 rounded focus:outline-none"
                  />
                ) : (
                  <h1 className="font-bold text-stone-900 text-base sm:text-lg tracking-tight leading-snug">
                    {document.enhancedTitle || document.title}
                  </h1>
                )}
                <div className="text-[10px] text-amber-800/80 font-semibold mt-0.5">
                  المدة المتوقعة: {document.durationMinutes} دقيقة
                </div>
              </div>

              {/* Left: System Emblem / Logo */}
              <div className="flex items-center gap-1.5 text-left shrink-0">
                <div className="w-8 h-8 rounded-lg bg-stone-900 text-amber-400 flex items-center justify-center font-bold text-xs shadow-xs">
                  <Feather className="w-4 h-4" />
                </div>
                <div className="hidden sm:block text-left">
                  <span className="font-bold text-stone-900 block text-[11px]">مُعِين الواعِظ</span>
                  <span className="text-[9px] text-stone-500 block">Mueen Al-Wa'idh</span>
                </div>
              </div>

            </div>
          </div>

          {/* Document Content Body */}
          <div className="flex-1 space-y-4 text-justify leading-relaxed">
            {isEditingText ? (
              <textarea
                value={editedBody}
                onChange={(e) => setEditedBody(e.target.value)}
                className="w-full h-[200mm] p-4 bg-stone-50 border border-amber-300 rounded-xl text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-500 font-sans text-sm leading-relaxed"
                style={{
                  fontSize: `${formatting.fontSize}px`,
                  lineHeight: formatting.lineHeight,
                }}
              />
            ) : (
              paragraphs.map((p, idx) => {
                const isHeading =
                  p.startsWith('المقدمة') ||
                  p.startsWith('الخطبة الأولى') ||
                  p.startsWith('الخطبة الثانية') ||
                  p.startsWith('المحور') ||
                  p.startsWith('الخاتمة') ||
                  p.startsWith('جلسة الاستراحة') ||
                  p.startsWith('الدروس والعبر');

                const isQuranVerse = p.includes('﴿') && p.includes('﴾');

                // Search highlight helper
                let displayContent: React.ReactNode = p;
                if (searchQuery.trim() !== '') {
                  const parts = p.split(new RegExp(`(${searchQuery})`, 'gi'));
                  displayContent = parts.map((part, i) =>
                    part.toLowerCase() === searchQuery.toLowerCase() ? (
                      <mark key={i} className="bg-amber-300 text-stone-900 px-0.5 rounded">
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
                      className="font-bold text-stone-950 border-r-4 border-amber-700 pr-3 py-1 my-3 bg-amber-50/40 rounded-l"
                      style={{
                        fontSize: `${formatting.fontSize + 2}px`,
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
                      className="my-3 p-3 bg-stone-50/80 border-y border-amber-900/20 text-stone-900 font-medium text-center"
                      style={{
                        fontSize: `${formatting.fontSize + 1}px`,
                        lineHeight: formatting.lineHeight + 0.2,
                      }}
                    >
                      {displayContent}
                    </p>
                  );
                }

                return (
                  <p
                    key={idx}
                    className="text-stone-900 text-justify indent-4"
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
          <div className="pt-4 mt-6 border-t border-stone-300 text-[10px] text-stone-500 flex items-center justify-between">
            <div>
              <span>مُعِين الواعِظ — طُبِعَ ومُحِضَّر بوعاية وإحكام</span>
            </div>
            <div className="font-bold text-stone-700">
              الصفحة 1 من 1
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
