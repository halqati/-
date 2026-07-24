import React, { useState } from 'react';
import {
  Type,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Edit3,
  Search,
  RotateCw,
  Printer,
  Download,
  Check,
  AlignJustify,
  FileText,
  Sliders,
  ChevronDown,
} from 'lucide-react';
import { FontFamily, FormattingConfig, MarginSize } from '../types';

interface MiniToolbarProps {
  formatting: FormattingConfig;
  onChangeFormatting: (newConfig: FormattingConfig) => void;
  isEditingText: boolean;
  onToggleEditMode: () => void;
  isSearching: boolean;
  onToggleSearch: () => void;
  onRegenerate: () => void;
  onPrint: () => void;
  onExportPDF: () => void;
  isExportingPDF: boolean;
}

export const MiniToolbar: React.FC<MiniToolbarProps> = ({
  formatting,
  onChangeFormatting,
  isEditingText,
  onToggleEditMode,
  isSearching,
  onToggleSearch,
  onRegenerate,
  onPrint,
  onExportPDF,
  isExportingPDF,
}) => {
  const [showFontDropdown, setShowFontDropdown] = useState(false);
  const [showMarginsDropdown, setShowMarginsDropdown] = useState(false);

  const fontsList: { id: FontFamily; label: string }[] = [
    { id: 'amiri', label: 'خط الأميري (تقليدي)' },
    { id: 'cairo', label: 'خط القاهرة (حديث)' },
    { id: 'scheherazade', label: 'خط شهرزاد (نسخي)' },
    { id: 'noto', label: 'خط نوتو نسخ' },
    { id: 'tajawal', label: 'خط تجوال' },
  ];

  const handleFontChange = (font: FontFamily) => {
    onChangeFormatting({ ...formatting, fontFamily: font });
    setShowFontDropdown(false);
  };

  const handleMarginChange = (margin: MarginSize) => {
    onChangeFormatting({ ...formatting, marginSize: margin });
    setShowMarginsDropdown(false);
  };

  const updateFontSize = (delta: number) => {
    const newSize = Math.max(13, Math.min(26, formatting.fontSize + delta));
    onChangeFormatting({ ...formatting, fontSize: newSize });
  };

  const toggleLineHeight = () => {
    const heights = [1.6, 1.85, 2.1];
    const currentIndex = heights.indexOf(formatting.lineHeight);
    const nextHeight = heights[(currentIndex + 1) % heights.length];
    onChangeFormatting({ ...formatting, lineHeight: nextHeight });
  };

  return (
    <div className="sticky top-16 z-20 mx-auto max-w-2xl px-2 mb-4 animate-fadeIn no-print">
      <div className="bg-stone-900/95 text-stone-200 border border-stone-800 rounded-xl p-1.5 shadow-xl backdrop-blur-md flex items-center justify-between gap-1 overflow-x-auto scrollbar-none">
        
        {/* Font Selection Dropdown */}
        <div className="relative shrink-0">
          <button
            onClick={() => {
              setShowFontDropdown(!showFontDropdown);
              setShowMarginsDropdown(false);
            }}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs hover:bg-stone-800 hover:text-white transition-colors"
            title="تغيير الخط"
          >
            <Type className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-[11px] font-medium hidden sm:inline">
              {fontsList.find((f) => f.id === formatting.fontFamily)?.label.split(' ')[1]}
            </span>
            <ChevronDown className="w-3 h-3 text-stone-400" />
          </button>

          {showFontDropdown && (
            <div className="absolute top-full right-0 mt-2 w-44 bg-stone-900 border border-stone-800 rounded-xl shadow-xl py-1 z-50 text-xs">
              {fontsList.map((f) => (
                <button
                  key={f.id}
                  onClick={() => handleFontChange(f.id)}
                  className={`w-full text-right px-3 py-2 flex items-center justify-between hover:bg-stone-800 transition-colors ${
                    formatting.fontFamily === f.id ? 'text-amber-400 font-bold' : 'text-stone-300'
                  }`}
                >
                  <span>{f.label}</span>
                  {formatting.fontFamily === f.id && <Check className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="w-px h-5 bg-stone-800 shrink-0" />

        {/* Font Size Adjust */}
        <div className="flex items-center gap-0.5 shrink-0">
          <button
            onClick={() => updateFontSize(-1)}
            className="p-1.5 rounded-lg text-stone-300 hover:text-white hover:bg-stone-800 transition-colors"
            title="تصغير الخط"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="text-[11px] font-bold px-1 text-amber-400 min-w-5 text-center">
            {formatting.fontSize}
          </span>
          <button
            onClick={() => updateFontSize(1)}
            className="p-1.5 rounded-lg text-stone-300 hover:text-white hover:bg-stone-800 transition-colors"
            title="تكبير الخط"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="w-px h-5 bg-stone-800 shrink-0" />

        {/* Line Height Toggle */}
        <button
          onClick={toggleLineHeight}
          className="p-1.5 rounded-lg text-stone-300 hover:text-white hover:bg-stone-800 transition-colors shrink-0 flex items-center gap-1"
          title={`ارتفاع السطر (${formatting.lineHeight})`}
        >
          <AlignJustify className="w-3.5 h-3.5 text-stone-300" />
          <span className="text-[10px] font-medium hidden md:inline">{formatting.lineHeight}</span>
        </button>

        {/* Margins Dropdown */}
        <div className="relative shrink-0">
          <button
            onClick={() => {
              setShowMarginsDropdown(!showMarginsDropdown);
              setShowFontDropdown(false);
            }}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs hover:bg-stone-800 hover:text-white transition-colors"
            title="الهوامش"
          >
            <Maximize2 className="w-3.5 h-3.5 text-stone-300" />
            <span className="text-[11px] font-medium hidden sm:inline">الهوامش</span>
          </button>

          {showMarginsDropdown && (
            <div className="absolute top-full right-0 mt-2 w-32 bg-stone-900 border border-stone-800 rounded-xl shadow-xl py-1 z-50 text-xs">
              {(['narrow', 'normal', 'wide'] as MarginSize[]).map((m) => (
                <button
                  key={m}
                  onClick={() => handleMarginChange(m)}
                  className={`w-full text-right px-3 py-1.5 hover:bg-stone-800 transition-colors ${
                    formatting.marginSize === m ? 'text-amber-400 font-bold' : 'text-stone-300'
                  }`}
                >
                  {m === 'narrow' && 'ضيقة (15mm)'}
                  {m === 'normal' && 'معيارية (20mm)'}
                  {m === 'wide' && 'واسعة (25mm)'}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="w-px h-5 bg-stone-800 shrink-0" />

        {/* Text Search Button */}
        <button
          onClick={onToggleSearch}
          className={`p-1.5 rounded-lg transition-colors shrink-0 ${
            isSearching ? 'bg-amber-600 text-white' : 'text-stone-300 hover:text-white hover:bg-stone-800'
          }`}
          title="بحث داخل النص"
        >
          <Search className="w-3.5 h-3.5" />
        </button>

        {/* Edit Text Button */}
        <button
          onClick={onToggleEditMode}
          className={`p-1.5 rounded-lg transition-colors shrink-0 ${
            isEditingText ? 'bg-amber-600 text-white' : 'text-stone-300 hover:text-white hover:bg-stone-800'
          }`}
          title={isEditingText ? 'إنهاء التعديل' : 'تعديل النص المباشر'}
        >
          <Edit3 className="w-3.5 h-3.5" />
        </button>

        {/* Re-generate Button */}
        <button
          onClick={onRegenerate}
          className="p-1.5 rounded-lg text-stone-300 hover:text-amber-400 hover:bg-stone-800 transition-colors shrink-0"
          title="إعادة التوليد والصياغة"
        >
          <RotateCw className="w-3.5 h-3.5" />
        </button>

        <div className="w-px h-5 bg-stone-800 shrink-0" />

        {/* Print Button */}
        <button
          onClick={onPrint}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-white rounded-lg text-xs font-medium transition-all shrink-0"
          title="طباعة الورقة مباشرة"
        >
          <Printer className="w-3.5 h-3.5 text-amber-400" />
          <span className="hidden sm:inline">طباعة</span>
        </button>

        {/* Export PDF Button */}
        <button
          onClick={onExportPDF}
          disabled={isExportingPDF}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white rounded-lg text-xs font-bold shadow-xs transition-all shrink-0 border border-amber-500/30"
          title="تصدير ملف PDF جاهز"
        >
          <Download className="w-3.5 h-3.5" />
          <span>{isExportingPDF ? 'جاري...' : 'تصدير PDF'}</span>
        </button>

      </div>
    </div>
  );
};
