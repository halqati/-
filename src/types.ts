export type CategoryType = 'khutbah' | 'lecture' | 'exhortation' | 'reflection' | 'story';

export interface CategoryInfo {
  id: CategoryType;
  nameAr: string;
  shortDesc: string;
  iconName: string;
  colorTheme: string;
  badge: string;
}

export interface PreacherProfile {
  id: string;
  name: string;
  title: string; // e.g., الشيخ / الاستاذ / الداعية
  mosqueOrOrg?: string;
  avatarUrl?: string;
  phone?: string;
  email?: string;
  isCloudSynced?: boolean;
}

export interface SermonDocument {
  id: string;
  category: CategoryType;
  title: string;
  enhancedTitle: string;
  preacherName: string;
  durationMinutes: number;
  elementsIncluded: string[];
  sourcesRequested: string[];
  bodyText: string;
  createdAt: string;
  updatedAt: string;
  isFavorite?: boolean;
  isSynced?: boolean;
}

export type FontFamily = 'amiri' | 'cairo' | 'scheherazade' | 'noto' | 'tajawal';
export type MarginSize = 'narrow' | 'normal' | 'wide';
export type ThemeMode = 'light' | 'dark';
export type Language = 'ar' | 'en';

export interface FormattingConfig {
  fontFamily: FontFamily;
  fontSize: number; // e.g. 16
  lineHeight: number; // e.g. 1.8
  marginSize: MarginSize;
  paperSize: 'A4' | 'Letter';
  theme: ThemeMode;
  language: Language;
}

export interface GenerateRequestPayload {
  category: CategoryType;
  title: string;
  elements: string[];
  durationMinutes: number;
  sources: string[];
  preacherName: string;
}

export interface GenerateResponsePayload {
  success: boolean;
  enhancedTitle: string;
  bodyText: string;
  suggestedDuration: number;
  error?: string;
}
