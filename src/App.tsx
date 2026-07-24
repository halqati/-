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

export default function App() {
  // State Initialization
  const [profile, setProfile] = useState<PreacherProfile>(getPreacherProfile());
  const [formatting, setFormatting] = useState<FormattingConfig>(getFormattingConfig());
  const [sermons, setSermons] = useState<SermonDocument[]>(getSermons());
  
  const [currentView, setCurrentView] = useState<'home' | 'create' | 'preview' | 'archive'>('home');
  const [activeCategory, setActiveCategory] = useState<CategoryType>('khutbah');
  const [activeDocument, setActiveDocument] = useState<SermonDocument | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Drawer and Modals State
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [isSyncModalOpen, setIsSyncModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);

  // Network Online Status
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [lastSync, setLastSync] = useState<string | null>(getLastSyncTime());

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

  // Handle Form Content Generation Request
  const handleSubmitGenerate = async (payload: GenerateRequestPayload) => {
    setIsGenerating(true);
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
        // Fallback offline generation if server call returns error or offline
        bodyText = generateOfflineFallbackText(payload);
        enhancedTitle = `تنسيق: ${payload.title}`;
      }

      const newDoc: SermonDocument = {
        id: `sermon_${Date.now()}`,
        category: payload.category,
        title: payload.title,
        enhancedTitle,
        preacherName: payload.preacherName || profile.name,
        durationMinutes: payload.durationMinutes,
        elementsIncluded: payload.elements,
        sourcesRequested: payload.sources,
        bodyText,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isFavorite: false,
        isSynced: false,
      };

      saveSermon(newDoc);
      const updatedList = getSermons();
      setSermons(updatedList);
      setActiveDocument(newDoc);
      setCurrentView('preview');
    } catch (err) {
      console.warn('Network issue during generation, using offline model:', err);
      const bodyText = generateOfflineFallbackText(payload);
      const newDoc: SermonDocument = {
        id: `sermon_${Date.now()}`,
        category: payload.category,
        title: payload.title,
        enhancedTitle: payload.title,
        preacherName: payload.preacherName || profile.name,
        durationMinutes: payload.durationMinutes,
        elementsIncluded: payload.elements,
        sourcesRequested: payload.sources,
        bodyText,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isFavorite: false,
        isSynced: false,
      };

      saveSermon(newDoc);
      setSermons(getSermons());
      setActiveDocument(newDoc);
      setCurrentView('preview');
    } finally {
      setIsGenerating(false);
    }
  };

  // Regeneration Handler inside Preview
  const handleRegenerateActiveDoc = async () => {
    if (!activeDocument) return;
    await handleSubmitGenerate({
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

  return (
    <div className="min-h-screen bg-stone-100 dark:bg-stone-950 text-stone-900 dark:text-stone-100 font-sans antialiased flex flex-col dir-rtl">
      {/* Top Navbar */}
      <TopNavbar
        onOpenDrawer={() => setIsDrawerOpen(true)}
        onNavigateHome={() => setCurrentView('home')}
        onNavigateArchive={() => setCurrentView('archive')}
        currentView={currentView}
        isOnline={isOnline}
        unsyncedCount={unsyncedCount}
      />

      {/* Sidebar Navigation Drawer */}
      <SidebarDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        profile={profile}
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
          />
        )}

        {currentView === 'create' && (
          <CreateForm
            initialCategory={activeCategory}
            profile={profile}
            onSubmitGenerate={handleSubmitGenerate}
            onCancel={() => setCurrentView('home')}
            isGenerating={isGenerating}
          />
        )}

        {currentView === 'preview' && activeDocument && (
          <A4PreviewPage
            document={activeDocument}
            profile={profile}
            formatting={formatting}
            onChangeFormatting={handleSaveFormatting}
            onUpdateDocumentText={handleUpdateDocumentText}
            onRegenerate={handleRegenerateActiveDoc}
            onBack={() => setCurrentView('home')}
            onSaveFavorite={() => handleToggleFavorite(activeDocument.id)}
          />
        )}

        {currentView === 'archive' && (
          <ArchiveView
            sermons={sermons}
            initialCategory={activeCategory}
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
      <EditProfileModal
        isOpen={isEditProfileOpen}
        onClose={() => setIsEditProfileOpen(false)}
        profile={profile}
        onSaveProfile={handleSaveProfile}
      />

      <SyncModal
        isOpen={isSyncModalOpen}
        onClose={() => setIsSyncModalOpen(false)}
        isOnline={isOnline}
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
      />
    </div>
  );
}

// Fallback offline text generator
function generateOfflineFallbackText(payload: GenerateRequestPayload): string {
  const preacher = payload.preacherName || 'الواعظ';
  const elements = payload.elements.join(' ، ');
  const sources = payload.sources.join(' ، ');

  return `المقدمة والحمدلة:
إِنَّ الْحَمْدَ لِلَّهِ، نَحْمَدُهُ وَنَسْتَعِينُهُ وَنَسْتَغْفِرُهُ، وَنَعُوذُ بِاللَّهِ مِنْ شُرُورِ أَنْفُسِنَا وَمِنْ سَيِّئَاتِ أَعْمَالِنَا، مَنْ يَهْدِهِ اللَّهُ فَلَا مُضِلَّ لَهُ، وَمَنْ يُضْلِلْ فَلَا هَادِيَ لَهُ، وَأَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ.

الصلب والمحاور الأساسية:
أَمَّا بَعْدُ، فَيَا أَيُّهَا الْمُسْلِمُونَ: أُوصِيكُمْ وَنَفْسِي بِتَقْوَى اللَّهِ تَعَالَى، فَإِنَّ تَقْوَى اللَّهِ خَيْرُ زَادٍ.

موضوعنا اليوم يتعلق بـ: "${payload.title}".
وقد أكدت المصادر والنصوص الشرعية من ${sources || 'الكتاب والسنة'} على أهمية هذا الأمر، حيث نأخذ من عناصر التوجيه:
${elements || 'التذكير بالتقوى وحسن الخُلق'}.

﴿يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ حَقَّ تُقَاتِهِ وَلَا تَمُوتُنَّ إِلَّا وَأَنتُم مُّسْلِمُونَ﴾ [آل عمران: 102].

عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللَّهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللَّهِ ﷺ: «الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ، وَفِي كُلٍّ خَيْرٌ» [رواه مسلم].

الخاتمة والدعاء:
اللَّهُمَّ اهْدِنَا فِيمَنْ هَدَيْتَ، وَعَافِنَا فِيمَنْ عَافَيْتَ، وَتَوَلَّنَا فِيمَنْ تَوَلَّيْتَ، وَبَارِكْ لَنَا فِيمَا أَعْطَيْتَ. اللَّهُمَّ اغْفِرْ لِلْمُسْلِمِينَ وَالْمُسْلِمَاتِ، الأَحْيَاءِ مِنْهُمْ وَالأَمْوَاتِ.
وَآخِرُ دَعْوَانَا أَنِ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ.`;
}
