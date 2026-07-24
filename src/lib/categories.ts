import { CategoryInfo, CategoryType } from '../types';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'khutbah',
    nameAr: 'الخطب',
    shortDesc: 'إعداد خطب الجمعة والأعياد بهيكل منسق ومقسّم',
    iconName: 'BookOpenText',
    colorTheme: 'emerald',
    badge: 'الجمعة والأعياد',
  },
  {
    id: 'lecture',
    nameAr: 'المحاضرات',
    shortDesc: 'محاضرات علمية وتربوية ذات محاور وأدلة تفصيلية',
    iconName: 'GraduationCap',
    colorTheme: 'amber',
    badge: 'العلمية والتربوية',
  },
  {
    id: 'exhortation',
    nameAr: 'المواعظ',
    shortDesc: 'مواعظ رقاق إيمانية تشد القلوب وتجدد الإيمان',
    iconName: 'HeartHandshake',
    colorTheme: 'teal',
    badge: 'الرقائق والوعظ',
  },
  {
    id: 'reflection',
    nameAr: 'الخواطر',
    shortDesc: 'خواطر سريعة ومختصرة للدروس اليومية والجلسات',
    iconName: 'Sparkles',
    colorTheme: 'indigo',
    badge: 'كلمات وخواطر',
  },
  {
    id: 'story',
    nameAr: 'القصص',
    shortDesc: 'قصص إسلامية ونبوية مع استخراج الدروس والعبر',
    iconName: 'History',
    colorTheme: 'rose',
    badge: 'العبر والدروس',
  },
];

export const COMMON_ELEMENTS = [
  'بر الوالدين',
  'آيات قرآنية بالتشكيل',
  'أحاديث صحيحة',
  'قصص الصحابة والأنصار',
  'فوائد وأحكام فقهية',
  'الصلة والرحم',
  'تقوى الله والحساب',
  'الاستغفار والتوبة',
  'حسن الخُلق',
  'فضائل الصلاة',
];

export const COMMON_SOURCES = [
  'القرآن الكريم',
  'صحيح البخاري',
  'صحيح مسلم',
  'كتب التفسير (ابن كثير / السعدي)',
  'كتب السيرة النبوية (المباركفوري / ابن هشام)',
  'كتب الرياض الصالحين',
  'كتب ابن قيم الجوزية',
];
