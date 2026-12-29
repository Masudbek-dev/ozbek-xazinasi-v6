export type LanguageCode = 'uz' | 'ru' | 'en' | 'tg';

export type ThemeMode = 'light' | 'dark';

export interface LocalizedText {
  uz: string;
  ru: string;
  en: string;
  tg: string;
}

export interface LocalizedStringList {
  uz: string[];
  ru: string[];
  en: string[];
  tg: string[];
}

export type MapVerificationStatus = 'verified' | 'partially_verified' | 'needs_research';

export interface MapReference {
  label: string;
  institution: string;
  url?: string;
  type: 'primary' | 'secondary' | 'atlas' | 'archive';
}

export interface CategoryRecord {
  id: string;
  slug: string;
  scope: 'book' | 'article' | 'figure';
  label: LocalizedText;
}

export interface BookRecord {
  id: string;
  slug: string;
  title: string;
  titleLocalized?: LocalizedText;
  author: string;
  year: string;
  yearLocalized?: LocalizedText;
  categorySlug: string;
  description: LocalizedText;
  sourceNote?: LocalizedText;
  readUrl: string;
  readPlatform: string;
  featured: boolean;
  coverTone: 'royal' | 'burgundy' | 'emerald' | 'obsidian' | 'slate' | 'bronze';
  coverMotif: 'star' | 'astrolabe' | 'arch' | 'compass' | 'scroll' | 'crown';
  isbn?: string;
  translationApproved?: Partial<Record<LanguageCode, boolean>>;
}

export interface FigureTimelineItem {
  year: string;
  event: LocalizedText;
}

export interface HistoricalFigureRecord {
  id: string;
  slug: string;
  name: string;
  title: LocalizedText;
  years: string;
  yearsLocalized?: LocalizedText;
  eraSlug: string;
  birthPlace: LocalizedText;
  portraitUrl?: string;
  monogram: string;
  accentTone: 'royal' | 'gold' | 'emerald' | 'slate';
  summary: LocalizedText;
  biography: LocalizedText;
  achievements: LocalizedStringList;
  timeline: FigureTimelineItem[];
  relatedArticleSlugs: string[];
  featured: boolean;
  translationApproved?: Partial<Record<LanguageCode, boolean>>;
}

export interface HistoricalEraRecord {
  id: string;
  slug: string;
  order: number;
  period: string;
  periodLocalized?: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  details: LocalizedText;
  keyCities: LocalizedStringList;
  keyFigures: LocalizedStringList;
  highlights: LocalizedStringList;
}

export interface ArticleRecord {
  id: string;
  slug: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  content: LocalizedStringList;
  author: string;
  publishedAt: string;
  readTime: LocalizedText;
  categorySlug: string;
  tags: LocalizedStringList;
  imageUrl?: string;
  featured: boolean;
  relatedFigureSlugs: string[];
  translationApproved?: Partial<Record<LanguageCode, boolean>>;
}

export interface MapMarkerRecord {
  id: string;
  mapId: string;
  name: LocalizedText;
  type: 'capital' | 'city' | 'observatory' | 'battle' | 'trade';
  lat: number;
  lon: number;
  periodNote: LocalizedText;
  description: LocalizedText;
}

export interface MapRouteRecord {
  id: string;
  name: LocalizedText;
  kind: 'trade' | 'campaign';
  points: [number, number][]; // [lat, lon]
}

export interface MapPolygonRecord {
  id: string;
  label: LocalizedText;
  color: string;
  opacity: number;
  certainty?: 'established' | 'approximate_disputed';
  points: [number, number][]; // [lat, lon]
}

export interface HistoricalMapRecord {
  id: string;
  slug: string;
  period: string;
  approximateDate: LocalizedText;
  geographicArea: LocalizedText;
  sourceNote: LocalizedText;
  methodologyNote: LocalizedText;
  uncertaintyNote: LocalizedText;
  isReconstruction: boolean;
  verificationStatus: MapVerificationStatus;
  creatorCredit: string;
  references: MapReference[];
  title: LocalizedText;
  description: LocalizedText;
  polygons: MapPolygonRecord[];
  routes: MapRouteRecord[];
  markers: MapMarkerRecord[];
}

export interface CulturalDiscoveryRecord {
  id: string;
  period: string;
  title: LocalizedText;
  summary: LocalizedText;
  linkHash: string;
}

export interface SiteSettingsRecord {
  siteName: string;
  founderName: string;
  tagline: LocalizedText;
  heroTitle: LocalizedText;
  heroSubtitle: LocalizedText;
  contactNote: LocalizedText;
  productionUrl: string;
  defaultLanguage: LanguageCode;
  futureAiTitle: LocalizedText;
  futureAiNote: LocalizedText;
}

export interface TranslationRow {
  key: string;
  uz: string;
  ru: string;
  en: string;
  tg: string;
  approved?: Partial<Record<LanguageCode, boolean>>;
}

export interface HeritageDatabase {
  categories: CategoryRecord[];
  books: BookRecord[];
  historical_figures: HistoricalFigureRecord[];
  historical_eras: HistoricalEraRecord[];
  articles: ArticleRecord[];
  historical_maps: HistoricalMapRecord[];
  discoveries: CulturalDiscoveryRecord[];
  site_settings: SiteSettingsRecord;
  translations: TranslationRow[];
}
