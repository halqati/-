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
  ChevronDown,
} from 'lucide-react';
import { FontFamily, FormattingConfig, MarginSize } from '../types';
import { getTranslation } from '../lib/translations';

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
  const t = getTranslation(formatting.language);
  const [showFontDropdown, setShowFontDropdown] = useState(false);
  const [showMarginsDropdown, setShowMarginsDropdown] = useState(false);

  const fontsList: { id: FontFamily; label: string }[] = [
    { id: 'amiri', label: 'Amiri / الأميري' },
    { id: 'cairo', label: 'Cairo / القاهرة' },
    { id: 'scheherazade', label: 'Scheherazade / شهرزاد' },
    { id: 'noto', label: 'Noto Naskh / نوتو' },
    { id: 'tajawal', label: 'Tajawal / تجوال' },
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
    const newSize = Math.max(12, Math.min(24, formatting.fontSize + delta));
    onChangeFormatting({ ...formatting, fontSize: newSize });
  };

  const toggleLineHeight = () => {
    const heights = [1.5, 1.8, 2.1];
    const currentIndex = heights.indexOf(formatting.lineHeight);
    const nextHeight = heights[(currentIndex + 1) % heights.length];
    onChangeFormatting({ ...formatting, lineHeight: nextHeight });
  };

  return (
    <div className="sticky top-14 z-30 mx-auto max-w-fit px-2 mb-3 animate-fadeIn no-print">
      <div className="bg-stone-900/90 text-stone-200 border border-stone-800 rounded-2xl px-2 py-1 shadow-xl backdrop-blur-md flex items-center justify-center gap-1 sm:gap-1.5 overflow-x-auto scrollbar-none">
        
        {/* Font Selection Dropdown */}
        <div className="relative shrink-0">
          <button
            onClick={() => {
              setShowFontDropdown(!showFontDropdown);
              setShowMarginsDropdown(false);
            }}
            className="p-1.5 rounded-lg text-stone-300 hover:bg-stone-800 hover:text-amber-400 transition-colors flex items-center gap-0.5"
            title={t.fontFamily}
          >
            <Type className="w-3.5 h-3.5 text-amber-400" />
            <ChevronDown className="w-2.5 h-2.5 text-stone-400" />
          </button>

          {showFontDropdown && (
            <div className="absolute top-full start-0 mt-2 w-44 bg-stone-900 border border-stone-800 rounded-xl shadow-xl py-1 z-50 text-xs">
              {fontsList.map((f) => (
                <button
                  key={f.id}
                  onClick={() => handleFontChange(f.id)}
                  className={`w-full text-start px-3 py-2 flex items-center justify-between hover:bg-stone-800 transition-colors ${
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

        <div className="w-px h-4 bg-stone-800 shrink-0" />

        {/* Font Size Adjust */}
        <div className="flex items-center gap-0.5 shrink-0">
          <button
            onClick={() => updateFontSize(-1)}
            className="p-1.5 rounded-lg text-stone-300 hover:text-white hover:bg-stone-800 transition-colors"
            title="تصغير الخط"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="text-[11px] font-bold text-amber-400 px-0.5 min-w-[18px] text-center">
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

        <div className="w-px h-4 bg-stone-800 shrink-0" />

        {/* Line Height Toggle */}
        <button
          onClick={toggleLineHeight}
          className="p-1.5 rounded-lg text-stone-300 hover:text-amber-400 hover:bg-stone-800 transition-colors shrink-0"
          title={`${t.lineHeight} (${formatting.lineHeight})`}
        >
          <AlignJustify className="w-3.5 h-3.5" />
        </button>

        {/* Margins Dropdown */}
        <div className="relative shrink-0">
          <button
            onClick={() => {
              setShowMarginsDropdown(!showMarginsDropdown);
              setShowFontDropdown(false);
            }}
            className="p-1.5 rounded-lg text-stone-300 hover:bg-stone-800 hover:text-white transition-colors"
            title={t.margins}
          >
            <Maximize2 className="w-3.5 h-3.5 text-stone-300" />
          </button>

          {showMarginsDropdown && (
            <div className="absolute top-full start-0 mt-2 w-36 bg-stone-900 border border-stone-800 rounded-xl shadow-xl py-1 z-50 text-xs">
              {(['narrow', 'normal', 'wide'] as MarginSize[]).map((m) => (
                <button
                  key={m}
                  onClick={() => handleMarginChange(m)}
                  className={`w-full text-start px-3 py-1.5 hover:bg-stone-800 transition-colors ${
                    formatting.marginSize === m ? 'text-amber-400 font-bold' : 'text-stone-300'
                  }`}
                >
                  {m === 'narrow' && t.marginNarrow}
                  {m === 'normal' && t.marginNormal}
                  {m === 'wide' && t.marginWide}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="w-px h-4 bg-stone-800 shrink-0" />

        {/* Text Search Button */}
        <button
          onClick={onToggleSearch}
          className={`p-1.5 rounded-lg transition-colors shrink-0 ${
            isSearching ? 'bg-amber-600 text-white' : 'text-stone-300 hover:text-white hover:bg-stone-800'
          }`}
          title={t.search}
        >
          <Search className="w-3.5 h-3.5" />
        </button>

        {/* Edit Text Button */}
        <button
          onClick={onToggleEditMode}
          className={`p-1.5 rounded-lg transition-colors shrink-0 ${
            isEditingText ? 'bg-amber-600 text-white' : 'text-stone-300 hover:text-white hover:bg-stone-800'
          }`}
          title={t.editMode}
        >
          <Edit3 className="w-3.5 h-3.5" />
        </button>

        {/* Re-generate Button */}
        <button
          onClick={onRegenerate}
          className="p-1.5 rounded-lg text-stone-300 hover:text-amber-400 hover:bg-stone-800 transition-colors shrink-0"
          title={t.regenerate}
        >
          <RotateCw className="w-3.5 h-3.5" />
        </button>

        <div className="w-px h-4 bg-stone-800 shrink-0" />

        {/* Export PDF Button */}
        <button
          onClick={onExportPDF}
          disabled={isExportingPDF}
          className="p-1.5 rounded-lg text-amber-400 hover:bg-amber-600 hover:text-white transition-all shrink-0"
          title={t.exportPdf}
        >
          <Download className="w-3.5 h-3.5" />
        </button>

        {/* Print Button */}
        <button
          onClick={onPrint}
          className="p-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white transition-all shrink-0 shadow-2xs"
          title={t.print}
        >
          <Printer className="w-3.5 h-3.5" />
        </button>

      </div>
    </div>
  );
};
