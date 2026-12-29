import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  ArticleRecord,
  BookRecord,
  CategoryRecord,
  HeritageDatabase,
  HistoricalFigureRecord,
  HistoricalMapRecord,
  LanguageCode,
  LocalizedStringList,
  LocalizedText,
  SiteSettingsRecord,
  ThemeMode,
  TranslationRow,
} from '../types/heritage';
import { INITIAL_HERITAGE_DB } from '../data/seedData';

const DB_STORAGE_KEY = 'ozbek_xazinasi_db_v3';
const LANG_STORAGE_KEY = 'ozbek_xazinasi_lang_v1';
const THEME_STORAGE_KEY = 'ozbek_xazinasi_theme_v1';
const SAVED_STORAGE_KEY = 'ozbek_xazinasi_saved_v1';

export interface MissingTranslationItem {
  scope: 'ui' | 'article' | 'book' | 'figure' | 'era' | 'map' | 'discovery' | 'category';
  id: string;
  field: string;
  missingLangs: LanguageCode[];
}

export interface TranslationAuditSummary {
  totalSlots: number;
  filledByLang: Record<LanguageCode, number>;
  percentByLang: Record<LanguageCode, number>;
  missing: MissingTranslationItem[];
}

interface StoreContextValue {
  db: HeritageDatabase;
  language: LanguageCode;
  theme: ThemeMode;
  setLanguage: (lang: LanguageCode) => void;
  toggleTheme: () => void;
  t: (key: string) => string;
  lt: (obj: LocalizedText | string | undefined) => string;
  larr: (obj: LocalizedStringList | string[] | undefined) => string[];
  isPendingText: (obj: LocalizedText | string | undefined) => boolean;
  getTranslationAudit: () => TranslationAuditSummary;
  savedIds: string[];
  toggleSaved: (key: string) => void;
  isSaved: (key: string) => boolean;

  // Content mutations (persisted in localStorage, exportable in Supabase-compatible JSON)
  upsertArticle: (article: ArticleRecord) => void;
  deleteArticle: (id: string) => void;
  upsertBook: (book: BookRecord) => void;
  deleteBook: (id: string) => void;
  upsertFigure: (figure: HistoricalFigureRecord) => void;
  deleteFigure: (id: string) => void;
  upsertCategory: (category: CategoryRecord) => void;
  deleteCategory: (id: string) => void;
  upsertMap: (map: HistoricalMapRecord) => void;
  updateSettings: (settings: SiteSettingsRecord) => void;
  updateTranslation: (row: TranslationRow) => void;
  importDatabase: (incoming: HeritageDatabase) => void;
  resetDatabase: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const LANGS: LanguageCode[] = ['uz', 'ru', 'en', 'tg'];

function isValidLocalizedDb(parsed: Partial<HeritageDatabase>): boolean {
  if (!parsed.articles?.length || !parsed.historical_eras?.length || !parsed.historical_figures?.length) {
    return false;
  }
  const sampleArticle = parsed.articles[0];
  const sampleEra = parsed.historical_eras[0];
  const sampleFigure = parsed.historical_figures[0];
  return (
    typeof sampleArticle.title === 'object' &&
    typeof sampleEra.details === 'object' &&
    typeof sampleFigure.biography === 'object'
  );
}

function mergeTranslations(existing: TranslationRow[] | undefined): TranslationRow[] {
  const byKey = new Map<string, TranslationRow>();
  for (const row of INITIAL_HERITAGE_DB.translations) {
    byKey.set(row.key, row);
  }
  if (existing) {
    for (const row of existing) {
      byKey.set(row.key, { ...(byKey.get(row.key) ?? row), ...row });
    }
  }
  return Array.from(byKey.values());
}

function loadInitialDb(): HeritageDatabase {
  try {
    const raw = localStorage.getItem(DB_STORAGE_KEY);
    if (!raw) return INITIAL_HERITAGE_DB;
    const parsed = JSON.parse(raw) as Partial<HeritageDatabase>;
    if (!isValidLocalizedDb(parsed)) {
      return INITIAL_HERITAGE_DB;
    }
    return {
      categories: parsed.categories ?? INITIAL_HERITAGE_DB.categories,
      books: parsed.books ?? INITIAL_HERITAGE_DB.books,
      historical_figures: parsed.historical_figures ?? INITIAL_HERITAGE_DB.historical_figures,
      historical_eras: parsed.historical_eras ?? INITIAL_HERITAGE_DB.historical_eras,
      articles: parsed.articles ?? INITIAL_HERITAGE_DB.articles,
      historical_maps: parsed.historical_maps ?? INITIAL_HERITAGE_DB.historical_maps,
      discoveries: parsed.discoveries ?? INITIAL_HERITAGE_DB.discoveries,
      site_settings: parsed.site_settings ?? INITIAL_HERITAGE_DB.site_settings,
      translations: mergeTranslations(parsed.translations),
    };
  } catch {
    return INITIAL_HERITAGE_DB;
  }
}

function loadInitialLang(): LanguageCode {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'uz' || saved === 'ru' || saved === 'en' || saved === 'tg') return saved;
  } catch {
    // ignore storage errors
  }
  return 'uz';
}

function loadInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  return 'light';
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [db, setDb] = useState<HeritageDatabase>(loadInitialDb);
  const [language, setLanguageState] = useState<LanguageCode>(loadInitialLang);
  const [theme, setTheme] = useState<ThemeMode>(loadInitialTheme);
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // ignore
    }
  }, [savedIds]);

  const toggleSaved = (key: string) => {
    setSavedIds((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [key, ...prev]
    );
  };

  const isSaved = (key: string) => savedIds.includes(key);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const translationMap = useMemo(() => {
    const map = new Map<string, TranslationRow>();
    for (const row of db.translations) {
      map.set(row.key, row);
    }
    return map;
  }, [db.translations]);

  // Keep <html lang>, <title>, and <meta name="description"> synced with active language
  useEffect(() => {
    document.documentElement.lang = language === 'tg' ? 'tg-Latn' : language;
    const siteName = db.site_settings.siteName;
    const title = db.site_settings.heroTitle[language] || db.site_settings.heroTitle.uz;
    const desc = db.site_settings.tagline[language] || db.site_settings.tagline.uz;
    document.title = `${siteName} — ${title}`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', desc);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', `${siteName} — ${title}`);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', desc);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // ignore
    }
  }, [language, db.site_settings]);

  useEffect(() => {
    try {
      localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(db));
    } catch {
      // ignore quota errors
    }
  }, [db]);

  const setLanguage = (lang: LanguageCode) => setLanguageState(lang);
  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  const t = (key: string) => {
    const row = translationMap.get(key);
    if (!row) return key;
    const value = row[language]?.trim();
    if (value) return value;
    return `[${language.toUpperCase()}: pending]`;
  };

  const pendingLabel = translationMap.get('i18n.pending')?.[language] || 'Translation pending';

  const lt = (obj: LocalizedText | string | undefined): string => {
    if (!obj) return `[${pendingLabel}]`;
    if (typeof obj === 'string') return obj;
    const val = obj[language]?.trim();
    if (val) return val;
    return `[${pendingLabel}]`;
  };

  const isPendingText = (obj: LocalizedText | string | undefined): boolean => {
    if (!obj) return true;
    if (typeof obj === 'string') return obj.trim().length === 0;
    return !obj[language]?.trim();
  };

  const larr = (obj: LocalizedStringList | string[] | undefined): string[] => {
    if (!obj) return [];
    if (Array.isArray(obj)) return obj;
    const list = obj[language];
    if (Array.isArray(list) && list.length > 0 && list.some((item) => item.trim().length > 0)) {
      return list;
    }
    return [];
  };

  const getTranslationAudit = (): TranslationAuditSummary => {
    let totalSlots = 0;
    const filledByLang: Record<LanguageCode, number> = { uz: 0, ru: 0, en: 0, tg: 0 };
    const missing: MissingTranslationItem[] = [];

    const checkText = (
      scope: MissingTranslationItem['scope'],
      id: string,
      field: string,
      val: LocalizedText | undefined
    ) => {
      totalSlots += 1;
      const missingLangs: LanguageCode[] = [];
      for (const l of LANGS) {
        if (val && val[l]?.trim()) {
          filledByLang[l] += 1;
        } else {
          missingLangs.push(l);
        }
      }
      if (missingLangs.length > 0) {
        missing.push({ scope, id, field, missingLangs });
      }
    };

    const checkList = (
      scope: MissingTranslationItem['scope'],
      id: string,
      field: string,
      val: LocalizedStringList | undefined
    ) => {
      totalSlots += 1;
      const missingLangs: LanguageCode[] = [];
      for (const l of LANGS) {
        if (val && Array.isArray(val[l]) && val[l].some((s) => s.trim().length > 0)) {
          filledByLang[l] += 1;
        } else {
          missingLangs.push(l);
        }
      }
      if (missingLangs.length > 0) {
        missing.push({ scope, id, field, missingLangs });
      }
    };

    for (const row of db.translations) {
      checkText('ui', row.key, 'label', { uz: row.uz, ru: row.ru, en: row.en, tg: row.tg });
    }
    for (const c of db.categories) {
      checkText('category', c.slug, 'label', c.label);
    }
    for (const b of db.books) {
      checkText('book', b.slug, 'description', b.description);
    }
    for (const a of db.articles) {
      checkText('article', a.slug, 'title', a.title);
      checkText('article', a.slug, 'excerpt', a.excerpt);
      checkList('article', a.slug, 'content', a.content);
      checkText('article', a.slug, 'readTime', a.readTime);
    }
    for (const f of db.historical_figures) {
      checkText('figure', f.slug, 'title', f.title);
      checkText('figure', f.slug, 'birthPlace', f.birthPlace);
      checkText('figure', f.slug, 'summary', f.summary);
      checkText('figure', f.slug, 'biography', f.biography);
      checkList('figure', f.slug, 'achievements', f.achievements);
    }
    for (const e of db.historical_eras) {
      checkText('era', e.slug, 'title', e.title);
      checkText('era', e.slug, 'summary', e.summary);
      checkText('era', e.slug, 'details', e.details);
    }
    for (const m of db.historical_maps) {
      checkText('map', m.slug, 'title', m.title);
      checkText('map', m.slug, 'description', m.description);
      checkText('map', m.slug, 'approximateDate', m.approximateDate);
      checkText('map', m.slug, 'sourceNote', m.sourceNote);
      checkText('map', m.slug, 'methodologyNote', m.methodologyNote);
      checkText('map', m.slug, 'uncertaintyNote', m.uncertaintyNote);
    }
    for (const d of db.discoveries) {
      checkText('discovery', d.id, 'title', d.title);
      checkText('discovery', d.id, 'summary', d.summary);
    }

    const percentByLang: Record<LanguageCode, number> = {
      uz: totalSlots ? Math.round((filledByLang.uz / totalSlots) * 100) : 100,
      ru: totalSlots ? Math.round((filledByLang.ru / totalSlots) * 100) : 100,
      en: totalSlots ? Math.round((filledByLang.en / totalSlots) * 100) : 100,
      tg: totalSlots ? Math.round((filledByLang.tg / totalSlots) * 100) : 100,
    };

    return { totalSlots, filledByLang, percentByLang, missing };
  };

  const upsertArticle = (article: ArticleRecord) => {
    setDb((prev) => {
      const idx = prev.articles.findIndex((a) => a.id === article.id);
      const next = [...prev.articles];
      if (idx >= 0) next[idx] = article;
      else next.unshift(article);
      return { ...prev, articles: next };
    });
  };

  const deleteArticle = (id: string) => {
    setDb((prev) => ({ ...prev, articles: prev.articles.filter((a) => a.id !== id) }));
  };

  const upsertBook = (book: BookRecord) => {
    setDb((prev) => {
      const idx = prev.books.findIndex((b) => b.id === book.id);
      const next = [...prev.books];
      if (idx >= 0) next[idx] = book;
      else next.unshift(book);
      return { ...prev, books: next };
    });
  };

  const deleteBook = (id: string) => {
    setDb((prev) => ({ ...prev, books: prev.books.filter((b) => b.id !== id) }));
  };

  const upsertFigure = (figure: HistoricalFigureRecord) => {
    setDb((prev) => {
      const idx = prev.historical_figures.findIndex((f) => f.id === figure.id);
      const next = [...prev.historical_figures];
      if (idx >= 0) next[idx] = figure;
      else next.unshift(figure);
      return { ...prev, historical_figures: next };
    });
  };

  const deleteFigure = (id: string) => {
    setDb((prev) => ({
      ...prev,
      historical_figures: prev.historical_figures.filter((f) => f.id !== id),
    }));
  };

  const upsertCategory = (category: CategoryRecord) => {
    setDb((prev) => {
      const idx = prev.categories.findIndex((c) => c.id === category.id);
      const next = [...prev.categories];
      if (idx >= 0) next[idx] = category;
      else next.push(category);
      return { ...prev, categories: next };
    });
  };

  const deleteCategory = (id: string) => {
    setDb((prev) => ({
      ...prev,
      categories: prev.categories.filter((c) => c.id !== id),
    }));
  };

  const upsertMap = (mapRecord: HistoricalMapRecord) => {
    setDb((prev) => {
      const idx = prev.historical_maps.findIndex((m) => m.id === mapRecord.id);
      const next = [...prev.historical_maps];
      if (idx >= 0) next[idx] = mapRecord;
      else next.push(mapRecord);
      return { ...prev, historical_maps: next };
    });
  };

  const updateSettings = (settings: SiteSettingsRecord) => {
    setDb((prev) => ({ ...prev, site_settings: settings }));
  };

  const updateTranslation = (row: TranslationRow) => {
    setDb((prev) => {
      const idx = prev.translations.findIndex((item) => item.key === row.key);
      const next = [...prev.translations];
      if (idx >= 0) next[idx] = row;
      else next.push(row);
      return { ...prev, translations: next };
    });
  };

  const importDatabase = (incoming: HeritageDatabase) => {
    setDb(incoming);
  };

  const resetDatabase = () => {
    setDb(INITIAL_HERITAGE_DB);
  };

  return (
    <StoreContext.Provider
      value={{
        db,
        language,
        theme,
        setLanguage,
        toggleTheme,
        t,
        lt,
        larr,
        isPendingText,
        getTranslationAudit,
        savedIds,
        toggleSaved,
        isSaved,
        upsertArticle,
        deleteArticle,
        upsertBook,
        deleteBook,
        upsertFigure,
        deleteFigure,
        upsertCategory,
        deleteCategory,
        upsertMap,
        updateSettings,
        updateTranslation,
        importDatabase,
        resetDatabase,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
