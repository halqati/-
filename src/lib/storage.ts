import { SermonDocument, PreacherProfile, FormattingConfig, CategoryType } from '../types';

const STORAGE_KEYS = {
  PREACHER_PROFILE: 'mueen_preacher_profile',
  SERMONS: 'mueen_sermons_archive',
  FORMATTING_CONFIG: 'mueen_formatting_config',
  CLOUD_SYNC_STATUS: 'mueen_last_sync_timestamp',
};

// Default Preacher Profile
export const DEFAULT_PREACHER_PROFILE: PreacherProfile = {
  id: 'preacher_local_master',
  name: 'الشيخ عبد الله بن محمد',
  title: 'الواعظ والخطيب',
  mosqueOrOrg: 'جامع الرحمن الكبير',
  avatarUrl: '',
  isCloudSynced: false,
};

// Default Formatting Configuration
export const DEFAULT_FORMATTING: FormattingConfig = {
  fontFamily: 'amiri',
  fontSize: 17,
  lineHeight: 1.85,
  marginSize: 'normal',
  paperSize: 'A4',
  theme: 'dark',
  language: 'ar',
};

// Initial Sample Sermons if archive is totally empty
export const SAMPLE_SERMONS: SermonDocument[] = [
  {
    id: 'sample_khutbah_1',
    category: 'khutbah',
    title: 'بر الوالدين وأثره في بركة العمر',
    enhancedTitle: 'جَنَّةُ الْوَالِدَيْنِ: طَاعَةٌ وَبِرٌّ وَوَفَاءٌ',
    preacherName: 'الشيخ عبد الله بن محمد',
    durationMinutes: 15,
    elementsIncluded: ['آيات البر', 'بر الوالدين بعد وفاتهما', 'ثمار البر في الدنيا والآخرة'],
    sourcesRequested: ['القرآن الكريم', 'صحيح البخاري', 'صحيح مسلم'],
    bodyText: `المقدمة والحمدلة:
إِنَّ الْحَمْدَ لِلَّهِ، نَحْمَدُهُ وَنَسْتَعِينُهُ وَنَسْتَغْفِرُهُ، وَنَعُوذُ بِاللَّهِ مِنْ شُرُورِ أَنْفُسِنَا وَمِنْ سَيِّئَاتِ أَعْمَالِنَا، مَنْ يَهْدِهِ اللَّهُ فَلَا مُضِلَّ لَهُ، وَمَنْ يُضْلِلْ فَلَا هَادِيَ لَهُ، وَأَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ.

الخطبة الأولى:
أَمَّا بَعْدُ، فَيَا أَيُّهَا الْمُسْلِمُونَ: أُوصِيكُمْ وَنَفْسِي بِتَقْوَى اللَّهِ تَعَالَى؛ فَإِنَّ تَقْوَى اللَّهِ خَيْرُ زَادٍ لِلْمَعَادِ.

عِبَادَ اللَّهِ: إِنَّ مِنْ أَعْظَمِ الْحُقُوقِ بَعْدَ حَقِّ اللَّهِ تَعَالَى وَحَقِّ رَسُولِهِ ﷺ، حَقُّ الْوَالِدَيْنِ. فَقَدْ قَرَنَ اللَّهُ جَلَّ وَعَلَا حَقَّهُمَا بِحَقِّهِ فِي مَوَاضِعَ كَثِيرَةٍ مِنْ كِتَابِهِ الْكَرِيمِ، فَقَالَ سُبْحَانَهُ:
﴿وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا ۚ إِمَّا يَبْلُغَنَّ عِندَكَ الْكِبَرَ أَحَدُهُمَا أَوْ كِلَاهُمَا فَلَا تَقُل لَّهُمَا أُفٍّ وَلَا تَنْهَرْهُمَا وَقُل لَّهُمَا قَوْلًا كَرِيمًا﴾ [الإسراء: 23].

تَأَمَّلُوا يَا رَعَاكُمُ اللَّهُ، كَيْفَ نَهَى اللَّهُ عَنْ أَدْنَى كَلِمَةٍ تُؤْذِي الْوَالِدَيْنِ، وَهِيَ كَلِمَةُ "أُفٍّ"، فَكَيْفَ بِمَنْ يَرْفَعُ صَوْتَهُ، أَوْ يُقَطِّعُ رَحِمَهُ، أَوْ يُفَضِّلُ زَوْجَتَهُ أَوْ صَدِيقَهُ عَلَيْهِمَا؟

وَعَنْ عَبْدِ اللَّهِ بْنِ مَسْعُودٍ رَضِيَ اللَّهُ عَنْهُ قَالَ: سَأَلْتُ النَّبِيَّ ﷺ: أَيُّ الْأَعْمَالِ أَحَبُّ إِلَى اللَّهِ؟ قَالَ: «الصَّلَاةُ عَلَى وَقْتِهَا»، قُلْتُ: ثُمَّ أَيٌّ؟ قَالَ: «ثُمَّ بِرُّ الْوَالِدَيْنِ»، قُلْتُ: ثُمَّ أَيٌّ؟ قَالَ: «ثُمَّ الْجِهَادُ فِي سَبِيلِ اللَّهِ» [متفق عليه].

جلسة الاستراحة:
أَقُولُ قَوْلِي هَذَا وَأَسْتَغْفِرُ اللَّهَ لِي وَلَكُمْ مِنْ كُلِّ ذَنْبٍ، فَاسْتَغْفِرُوهُ إِنَّهُ هُوَ الْغَفُورُ الرَّحِيمُ.

الخطبة الثانية:
الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى أَشْرَفِ الْأَنْبِيَاءِ وَالْمُرْسَلِينَ، نَبِيِّنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ.

أَمَّا بَعْدُ: فَاعْلَمُوا أَنَّ الْبِرَّ لَا يَنْتَهِي بِمَوْتِ الْوَالِدَيْنِ، بَلْ يَمْتَدُّ بِالدُّعَاءِ لَهُمَا، وَالصَّدَقَةِ عَنْهُمَا، وَإِنْفَاذِ عَهْدِهِمَا، وَصِلَةِ الرَّحِمِ الَّتِي لَا تُوصَلُ إِلَّا بِهِمَا، وَإِكْرَامِ صَدِيقِهِمَا.

الخاتمة والدعاء:
اللَّهُمَّ اغْفِرْ لِوَالِدِينَا، وَارْحَمْهُمْ كَمَا رَبَّوْنَا صِغَارًا. اللَّهُمَّ مَنْ كَانَ مِنْهُمْ حَيًّا فَمَتِّعْهُ بِالصِّحَّةِ وَالْعَافِيَةِ عَلَى طَاعَتِكَ، وَمَنْ كَانَ مِنْهُمْ مَيِّتًا فَأَنْزِلْ عَلَى قَبْرِهِ الضِّيَاءَ وَالنُّورَ، وَالْفُسْحَةَ وَالسُّرُورَ.

عِبَادَ اللَّهِ: ﴿إِنَّ اللَّهَ يَأْمُرُ بِالْعَدْلِ وَالْإِحْسَانِ وَإِيتَاءِ ذِي الْقُرْبَىٰ وَيَنْهَىٰ عَنِ الْفَحْشَاءِ وَالْمُنكَرِ وَالْبَغْيِ ۚ يَعِظُكُمْ لَعَلَّكُمْ تَذَكَّرُونَ﴾، فَاذْكُرُوا اللَّهَ الْعَظِيمَ يَذْكُرْكُمْ، وَاشْكُرُوهُ عَلَى نِعَمِهِ يَزِدْكُمْ، وَلَذِكرُ اللَّهِ أَكْبَرُ، وَاللَّهُ يَعْلَمُ مَا تَصْنَعُونَ.`,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    isFavorite: true,
    isSynced: true,
  },
  {
    id: 'sample_lecture_1',
    category: 'lecture',
    title: 'منهج الدعوة في السيرة النبوية',
    enhancedTitle: 'مَنَاهِجُ الدَّعْوَةِ فِي السِّيرَةِ النَّبَوِيَّةِ: الْحِكْمَةُ وَالْمَوْعِظَةُ الْحَسَنَةُ',
    preacherName: 'الشيخ عبد الله بن محمد',
    durationMinutes: 30,
    elementsIncluded: ['الحكمة والموعظة', 'الرفق بالمدعوين', 'الصبر على الأذى'],
    sourcesRequested: ['كتب السيرة النبوية', 'القرآن الكريم'],
    bodyText: `المقدمة والافتتاح:
بسم الله الرحمن الرحيم، الحمد لله الذي أرسل رسوله بالهدى ودين الحق ليظهره على الدين كله وكفى بالله شهيداً.

أهمية السيرة النبوية في الدعوة:
إن دراسة السيرة النبوية ليست مجرد قراءة للحوادث التاريخية، بل هي المنهج العلمي والتربوي الحقيقي لكل داعية وواعظ يبتغي وجه الله.

المحور الأول: الدعوة بالحكمة والموعظة الحسنة
قال الله تعالى: ﴿ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ ۖ وَجَادِلْهُم بِالَّتِي هِيَ أَحْسَنُ﴾ [النحل: 125].
الحكمة تتطلب وضع الشيء في موضعه، ومعرفة أحوال المخاطَبين.

المحور الثاني: الرفق بالناس والتيسير عليهم
عَنْ أَنَسِ بْنِ مَالِكٍ رَضِيَ اللَّهُ عَنْهُ، عَنِ النَّبِيِّ ﷺ قَالَ: «يَسِّرُوا وَلَا تُعَسِّرُوا، وَبَشِّرُوا وَلَا تُنَفِّرُوا» [متفق عليه].

الخاتمة والتوصيات:
على الواعظ والداعية التأسي بأخلاق النبي ﷺ في الصبر والرفق والرحمة بجميع الخلق.`,
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    isFavorite: false,
    isSynced: true,
  },
  {
    id: 'sample_story_1',
    category: 'story',
    title: 'قصة أصحاب الكهف والعبر المأخوذة منها',
    enhancedTitle: 'فِتْيَةُ الإِيمَانِ: قِصَّةُ أَصْحَابِ الْكَهْفِ وَعِبَرُ الثَّبَاتِ',
    preacherName: 'الشيخ عبد الله بن محمد',
    durationMinutes: 10,
    elementsIncluded: ['ثبات الشباب على الدين', 'الفرار بالدين', 'قدرة الله في البعث'],
    sourcesRequested: ['سورة الكهف', 'كتب التفسير'],
    bodyText: `توطئة القصة:
ضرب الله لنا في القرآن الكريم أروع الأمثال في الثبات على العقيدة رغم تسلط الطغيان.

أحداث القصة:
فتية شباب آمنوا بربهم في مجتمع يمارس الشرك والإجبار، أعلنوا التوحيد:
﴿إِذْ أَوَى الْفِتْيَةُ إِلَى الْكَهْفِ فَقَالُوا رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا﴾ [الكهف: 10].

الدروس والعبر المستفادة:
1. أن الشباب هم أسرع الناس استجابة للحق والثبات عليه.
2. أهمية الصحبة الصالحة ولجوء المؤمن لربه عند الملمّات.
3. قدرة الله عز وجل المطلقة على نصر عباده وحفظهم.`,
    createdAt: new Date(Date.now() - 86400000 * 8).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 8).toISOString(),
    isFavorite: true,
    isSynced: true,
  }
];

// Profile Helper Methods
export function getPreacherProfile(): PreacherProfile {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.PREACHER_PROFILE);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error('Error reading profile from localStorage', e);
  }
  savePreacherProfile(DEFAULT_PREACHER_PROFILE);
  return DEFAULT_PREACHER_PROFILE;
}

export function savePreacherProfile(profile: PreacherProfile): void {
  try {
    localStorage.setItem(STORAGE_KEYS.PREACHER_PROFILE, JSON.stringify(profile));
  } catch (e) {
    console.error('Error saving profile to localStorage', e);
  }
}

// Formatting Config Helper Methods
export function getFormattingConfig(): FormattingConfig {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.FORMATTING_CONFIG);
    if (data) {
      const parsed = JSON.parse(data);
      return {
        ...DEFAULT_FORMATTING,
        ...parsed,
      };
    }
  } catch (e) {
    console.error('Error reading formatting config', e);
  }
  saveFormattingConfig(DEFAULT_FORMATTING);
  return DEFAULT_FORMATTING;
}

export function saveFormattingConfig(config: FormattingConfig): void {
  try {
    localStorage.setItem(STORAGE_KEYS.FORMATTING_CONFIG, JSON.stringify(config));
  } catch (e) {
    console.error('Error saving formatting config', e);
  }
}

// Sermons Storage Helper Methods
export function getSermons(): SermonDocument[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.SERMONS);
    if (data) {
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Error reading sermons archive', e);
  }
  // Initialize with samples
  saveAllSermons(SAMPLE_SERMONS);
  return SAMPLE_SERMONS;
}

export function saveAllSermons(sermons: SermonDocument[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.SERMONS, JSON.stringify(sermons));
  } catch (e) {
    console.error('Error saving sermons archive', e);
  }
}

export function getSermonsByCategory(category: CategoryType): SermonDocument[] {
  const all = getSermons();
  return all.filter((item) => item.category === category);
}

export function saveSermon(sermon: SermonDocument): void {
  const all = getSermons();
  const index = all.findIndex((item) => item.id === sermon.id);
  
  const updatedSermon = {
    ...sermon,
    updatedAt: new Date().toISOString(),
    isSynced: false, // Mark as pending local update for cloud sync
  };

  if (index >= 0) {
    all[index] = updatedSermon;
  } else {
    all.unshift(updatedSermon);
  }
  saveAllSermons(all);
}

export function deleteSermon(id: string): void {
  const all = getSermons();
  const filtered = all.filter((item) => item.id !== id);
  saveAllSermons(filtered);
}

export function toggleFavoriteSermon(id: string): SermonDocument | null {
  const all = getSermons();
  const index = all.findIndex((item) => item.id === id);
  if (index >= 0) {
    all[index].isFavorite = !all[index].isFavorite;
    saveAllSermons(all);
    return all[index];
  }
  return null;
}

// Sync metadata
export function getLastSyncTime(): string | null {
  return localStorage.getItem(STORAGE_KEYS.CLOUD_SYNC_STATUS);
}

export function setLastSyncTime(): void {
  localStorage.setItem(STORAGE_KEYS.CLOUD_SYNC_STATUS, new Date().toISOString());
  // Mark all local items as synced
  const all = getSermons();
  const syncedAll = all.map((s) => ({ ...s, isSynced: true }));
  saveAllSermons(syncedAll);
}
