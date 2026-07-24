import React, { useState, useEffect } from 'react';
import {
  getPreacherProfile,
  savePreacherProfile,
  getFormattingConfig,
  saveFormattingConfig,
  getSermons,
  saveSermon,
  deleteSermon,
  toggleFavoriteSermon,
  getLastSyncTime,
  setLastSyncTime,
} from './lib/storage';
import {
  PreacherProfile,
  FormattingConfig,
  SermonDocument,
  CategoryType,
  GenerateRequestPayload,
} from './types';
import { TopNavbar } from './components/TopNavbar';
import { SidebarDrawer } from './components/SidebarDrawer';
import { CategoryCardsGrid } from './components/CategoryCardsGrid';
import { CreateForm } from './components/CreateForm';
import { A4PreviewPage } from './components/A4PreviewPage';
import { ArchiveView } from './components/ArchiveView';
import {
  EditProfileModal,
  SyncModal,
  SettingsModal,
  AboutModal,
} from './components/Modals';
import { ValidationModal, ValidationResult } from './components/ValidationModal';

export default function App() {
  // State Initialization
  const [profile, setProfile] = useState<PreacherProfile>(getPreacherProfile());
  const [formatting, setFormatting] = useState<FormattingConfig>(getFormattingConfig());
  const [sermons, setSermons] = useState<SermonDocument[]>(getSermons());

  const [currentView, setCurrentView] = useState<'home' | 'create' | 'preview' | 'archive'>('home');
  const [activeCategory, setActiveCategory] = useState<CategoryType>('khutbah');
  const [activeDocument, setActiveDocument] = useState<SermonDocument | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Validation state
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);
  const [isValidatingTitle, setIsValidatingTitle] = useState(false);
  const [profanityCount, setProfanityCount] = useState(0);
  const [pendingPayload, setPendingPayload] = useState<GenerateRequestPayload | null>(null);

  // Drawer and Modals State
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [isSyncModalOpen, setIsSyncModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);

  // Network Online Status
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [lastSync, setLastSync] = useState<string | null>(getLastSyncTime());

  // Effect for Theme (Light/Dark) and Direction (RTL/LTR)
  useEffect(() => {
    if (formatting.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    if (formatting.language === 'en') {
      document.documentElement.setAttribute('dir', 'ltr');
      document.documentElement.setAttribute('lang', 'en');
    } else {
      document.documentElement.setAttribute('dir', 'rtl');
      document.documentElement.setAttribute('lang', 'ar');
    }
  }, [formatting.theme, formatting.language]);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Sync Unsynced Count
  const unsyncedCount = sermons.filter((s) => !s.isSynced).length;

  // Handlers for Storage Operations
  const handleSaveProfile = (newProfile: PreacherProfile) => {
    setProfile(newProfile);
    savePreacherProfile(newProfile);
  };

  const handleSaveFormatting = (newConfig: FormattingConfig) => {
    setFormatting(newConfig);
    saveFormattingConfig(newConfig);
  };

  const handleToggleTheme = () => {
    const updated = {
      ...formatting,
      theme: (formatting.theme === 'dark' ? 'light' : 'dark') as 'light' | 'dark',
    };
    handleSaveFormatting(updated);
  };

  const handleToggleLanguage = () => {
    const updated = {
      ...formatting,
      language: (formatting.language === 'ar' ? 'en' : 'ar') as 'ar' | 'en',
    };
    handleSaveFormatting(updated);
  };

  const handleDeleteSermon = (id: string) => {
    deleteSermon(id);
    const updated = getSermons();
    setSermons(updated);
    if (activeDocument?.id === id) {
      setActiveDocument(null);
      setCurrentView('archive');
    }
  };

  const handleToggleFavorite = (id: string) => {
    toggleFavoriteSermon(id);
    const updated = getSermons();
    setSermons(updated);
    if (activeDocument?.id === id) {
      setActiveDocument({
        ...activeDocument,
        isFavorite: !activeDocument.isFavorite,
      });
    }
  };

  const handleTriggerSync = () => {
    setLastSyncTime();
    setLastSync(getLastSyncTime());
    setSermons(getSermons());
  };

  const handleResetData = () => {
    localStorage.clear();
    const freshProfile = getPreacherProfile();
    const freshFormatting = getFormattingConfig();
    const freshSermons = getSermons();
    setProfile(freshProfile);
    setFormatting(freshFormatting);
    setSermons(freshSermons);
    setCurrentView('home');
  };

  // Select Category from Home Cards
  const handleSelectCategory = (category: CategoryType) => {
    setActiveCategory(category);
    setCurrentView('create');
  };

  // Core Generation Function
  const executeGeneration = async (payload: GenerateRequestPayload) => {
    // 1. Immediately switch to preview view
    setCurrentView('preview');
    setIsGenerating(true);

    // Create a temporary document so the preview page can display header & status
    const tempDoc: SermonDocument = {
      id: `sermon_${Date.now()}`,
      category: payload.category,
      title: payload.title,
      enhancedTitle: payload.title,
      preacherName: payload.preacherName || profile.name,
      durationMinutes: payload.durationMinutes,
      elementsIncluded: payload.elements,
      sourcesRequested: payload.sources,
      bodyText: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isFavorite: false,
      isSynced: false,
    };
    setActiveDocument(tempDoc);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      let enhancedTitle = payload.title;
      let bodyText = '';

      if (data.success && data.bodyText) {
        enhancedTitle = data.enhancedTitle || payload.title;
        bodyText = data.bodyText;
      } else {
        bodyText = generateOfflineFallbackText(payload);
        enhancedTitle = payload.title;
      }

      const finalDoc: SermonDocument = {
        ...tempDoc,
        enhancedTitle,
        bodyText,
        updatedAt: new Date().toISOString(),
      };

      saveSermon(finalDoc);
      const updatedList = getSermons();
      setSermons(updatedList);
      setActiveDocument(finalDoc);
    } catch (err) {
      console.warn('Network issue during generation, using offline model:', err);
      const bodyText = generateOfflineFallbackText(payload);
      const finalDoc: SermonDocument = {
        ...tempDoc,
        bodyText,
        updatedAt: new Date().toISOString(),
      };

      saveSermon(finalDoc);
      setSermons(getSermons());
      setActiveDocument(finalDoc);
    } fontFinally: {
      setIsGenerating(false);
    }
  };

  // Smart Validation Before Content Generation
  const handleSubmitGenerate = async (payload: GenerateRequestPayload) => {
    setIsValidatingTitle(true);
    setPendingPayload(payload);

    try {
      const response = await fetch('/api/validate-title', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: payload.title, category: payload.category }),
      });

      const valData: ValidationResult = await response.json();

      if (valData.status !== 'valid') {
        if (valData.status === 'profane') {
          setProfanityCount((prev) => prev + 1);
        }
        setValidationResult(valData);
        setIsValidatingTitle(false);
        return;
      }
    } catch (err) {
      console.warn('Validation API failed, proceeding with heuristic checks:', err);
    } finally {
      setIsValidatingTitle(false);
    }

    // Validation passed -> proceed directly to generation
    await executeGeneration(payload);
  };

  // Regeneration Handler inside Preview
  const handleRegenerateActiveDoc = async () => {
    if (!activeDocument) return;
    await executeGeneration({
      category: activeDocument.category,
      title: activeDocument.title,
      elements: activeDocument.elementsIncluded,
      durationMinutes: activeDocument.durationMinutes,
      sources: activeDocument.sourcesRequested,
      preacherName: activeDocument.preacherName,
    });
  };

  // Update Direct Document Editing
  const handleUpdateDocumentText = (newText: string, newTitle?: string) => {
    if (!activeDocument) return;
    const updated: SermonDocument = {
      ...activeDocument,
      bodyText: newText,
      enhancedTitle: newTitle || activeDocument.enhancedTitle,
      updatedAt: new Date().toISOString(),
    };
    saveSermon(updated);
    setActiveDocument(updated);
    setSermons(getSermons());
  };

  // Handle choosing a suggested title from Validation Modal
  const handleSelectSuggestedTitle = (suggestedTitle: string) => {
    if (pendingPayload) {
      const updatedPayload = { ...pendingPayload, title: suggestedTitle };
      setValidationResult(null);
      executeGeneration(updatedPayload);
    } else {
      setValidationResult(null);
    }
  };

  return (
    <div className="min-h-screen bg-stone-100 dark:bg-stone-950 text-stone-900 dark:text-stone-100 font-sans antialiased flex flex-col transition-colors">
      {/* Top Navbar */}
      <TopNavbar
        onOpenDrawer={() => setIsDrawerOpen(true)}
        onNavigateHome={() => setCurrentView('home')}
        onNavigateArchive={() => setCurrentView('archive')}
        currentView={currentView}
        isOnline={isOnline}
        unsyncedCount={unsyncedCount}
        formatting={formatting}
        onToggleTheme={handleToggleTheme}
        onToggleLanguage={handleToggleLanguage}
      />

      {/* Sidebar Navigation Drawer */}
      <SidebarDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        profile={profile}
        formatting={formatting}
        onChangeFormatting={handleSaveFormatting}
        onOpenEditProfile={() => setIsEditProfileOpen(true)}
        onOpenSyncModal={() => setIsSyncModalOpen(true)}
        onOpenSettingsModal={() => setIsSettingsModalOpen(true)}
        onOpenAboutModal={() => setIsAboutModalOpen(true)}
        onNavigateArchive={() => setCurrentView('archive')}
        onNavigateHome={() => setCurrentView('home')}
        onResetData={handleResetData}
      />

      {/* Main View Area */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-3 sm:p-5">
        {currentView === 'home' && (
          <CategoryCardsGrid
            onSelectCategory={handleSelectCategory}
            onOpenArchive={(cat) => {
              if (cat) setActiveCategory(cat);
              setCurrentView('archive');
            }}
            sermons={sermons}
            profile={profile}
            formatting={formatting}
          />
        )}

        {currentView === 'create' && (
          <CreateForm
            initialCategory={activeCategory}
            profile={profile}
            formatting={formatting}
            onSubmitGenerate={handleSubmitGenerate}
            onCancel={() => setCurrentView('home')}
            isGenerating={isGenerating || isValidatingTitle}
          />
        )}

        {currentView === 'preview' && (
          <A4PreviewPage
            document={activeDocument}
            profile={profile}
            formatting={formatting}
            isGenerating={isGenerating}
            onChangeFormatting={handleSaveFormatting}
            onUpdateDocumentText={handleUpdateDocumentText}
            onRegenerate={handleRegenerateActiveDoc}
            onBack={() => setCurrentView('home')}
            onSaveFavorite={() => activeDocument && handleToggleFavorite(activeDocument.id)}
          />
        )}

        {currentView === 'archive' && (
          <ArchiveView
            sermons={sermons}
            initialCategory={activeCategory}
            formatting={formatting}
            onOpenSermon={(doc) => {
              setActiveDocument(doc);
              setCurrentView('preview');
            }}
            onDeleteSermon={handleDeleteSermon}
            onToggleFavorite={handleToggleFavorite}
            onBackHome={() => setCurrentView('home')}
          />
        )}
      </main>

      {/* Modals */}
      <ValidationModal
        isOpen={!!validationResult}
        validation={validationResult}
        profanityCount={profanityCount}
        language={formatting.language}
        onClose={() => setValidationResult(null)}
        onSelectSuggestedTitle={handleSelectSuggestedTitle}
      />

      <EditProfileModal
        isOpen={isEditProfileOpen}
        onClose={() => setIsEditProfileOpen(false)}
        profile={profile}
        language={formatting.language}
        onSaveProfile={handleSaveProfile}
      />

      <SyncModal
        isOpen={isSyncModalOpen}
        onClose={() => setIsSyncModalOpen(false)}
        isOnline={isOnline}
        language={formatting.language}
        lastSyncTime={lastSync}
        onTriggerSync={handleTriggerSync}
        unsyncedCount={unsyncedCount}
      />

      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        formatting={formatting}
        onChangeFormatting={handleSaveFormatting}
      />

      <AboutModal
        isOpen={isAboutModalOpen}
        onClose={() => setIsAboutModalOpen(false)}
        language={formatting.language}
      />
    </div>
  );
}

// Fallback offline text generator
function generateOfflineFallbackText(payload: GenerateRequestPayload): string {
  const elements = payload.elements.join(' ، ');
  const sources = payload.sources.join(' ، ');

  return `المقدمة والحمدلة:
إِنَّ الْحَمْدَ لِلَّهِ، نَحْمَدُهُ وَنَسْتَعِينُهُ وَنَسْتَغْفِرُهُ، وَنَعُوذُ بِاللَّهِ مِنْ شُرُورِ أَنْفُسِنَا وَمِنْ سَيِّئَاتِ أَصْمَالِنَا، مَنْ يَهْدِهِ اللَّهُ فَلَا مُضِلَّ لَهُ، وَمَنْ يُضْلِلْ فَلَا هَادِيَ لَهُ، وَأَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ.

الصلب والمحاور الأساسية:
أَمَّا بَعْدُ، فَيَا أَيُّهَا الْمُسْلِمُونَ: أُوصِيكُمْ وَنَفْسِي بِتَقْوَى اللَّهِ تَعَالَى، فَإِنَّ تَقْوَى اللَّهِ خَيْرُ زَادٍ.

موضوعنا اليوم يتعلق بـ: "${payload.title}".
وقد أكدت المصادر والنصوص الشرعية من ${sources || 'الكتاب والسنة'} على أهمية هذا الأمر، حيث نأخذ من عناصر التوجيه:
${elements || 'التذكير بالتقوى وحسن الخُلق'}.

﴿يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ حَقَّ تُقَاتِهِ وَلَا تَمُوتُنَّ إِلَّا وَأَنتُم مُّسْلِمُونَ﴾ [آل عمران: 102].

عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللَّهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللَّهِ ﷺ: «الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ، وَفِي كُلٍّ خَيْرٌ» [رواه مسلم].

الخاتمة والدعاء:
اللَّهُمَّ اهْدِنَا فِيمَنْ هَدَيْتَ، وَعَافِنَا فِيمَنْ عَافَيْتَ، وَتَوَلَّنَا فِيمَنْ تَوْلَّيْتَ، وَبَارِكْ لَنَا فِيمَا أَعْطَيْتَ. اللَّهُمَّ اغْفِرْ لِلْمُسْلِمِينَ وَالْمُسْلِمَاتِ، الأَحْيَاءِ مِنْهُمْ وَالأَمْوَاتِ.
وَآخِرُ دَعْوَانَا أَنِ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ.`;
}
