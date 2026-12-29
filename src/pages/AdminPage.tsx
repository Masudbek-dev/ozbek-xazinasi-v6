import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Download,
  Pencil,
  Plus,
  RotateCcw,
  ShieldAlert,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { EXISTING_SUPABASE_TABLES, getSupabaseAdapterStatus } from '../services/supabaseAdapter';
import {
  ArticleRecord,
  BookRecord,
  CategoryRecord,
  HeritageDatabase,
  HistoricalFigureRecord,
  LanguageCode,
  LocalizedText,
  MapMarkerRecord,
  MapReference,
  MapVerificationStatus,
} from '../types/heritage';

type AdminTab =
  | 'articles'
  | 'books'
  | 'figures'
  | 'categories'
  | 'maps'
  | 'translations'
  | 'settings';

function slugify(value: string): string {
  return (
    value
      .toLowerCase()
      .replace(/[‘’`']/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || `item-${Date.now()}`
  );
}

function emptyLocalized(initialLang: LanguageCode, value: string): LocalizedText {
  return {
    uz: initialLang === 'uz' ? value : '',
    ru: initialLang === 'ru' ? value : '',
    en: initialLang === 'en' ? value : '',
    tg: initialLang === 'tg' ? value : '',
  };
}

const LANG_META: { code: LanguageCode; label: string }[] = [
  { code: 'uz', label: 'O‘zbek (lotin)' },
  { code: 'ru', label: 'Русский' },
  { code: 'en', label: 'English' },
  { code: 'tg', label: 'Tojikī (lotin)' },
];

export function AdminPage() {
  const {
    db,
    language,
    t,
    lt,
    larr,
    getTranslationAudit,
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
  } = useStore();

  const [tab, setTab] = useState<AdminTab>('translations');
  const [editLang, setEditLang] = useState<LanguageCode>(language);
  const [notice, setNotice] = useState('');
  const [editingArticleId, setEditingArticleId] = useState<string | null>(null);
  const [editingBookId, setEditingBookId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [translationFilter, setTranslationFilter] = useState('');

  const supabaseStatus = getSupabaseAdapterStatus();
  const audit = useMemo(() => getTranslationAudit(), [getTranslationAudit]);

  const flash = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 3000);
  };

  // Article form state (edits in editLang)
  const [articleForm, setArticleForm] = useState({
    title: '',
    excerpt: '',
    content: '',
    categorySlug: 'ilm-fan',
    tags: '',
    readTime: '5 daqiqa',
  });

  // Book form state
  const [bookForm, setBookForm] = useState({
    title: '',
    author: '',
    year: '2026',
    categorySlug: 'tarixiy-roman',
    description: '',
    readUrl: 'https://mutolaa.com',
    readPlatform: 'Mutolaa',
    coverTone: 'royal' as BookRecord['coverTone'],
    coverMotif: 'star' as BookRecord['coverMotif'],
  });

  // Figure form state
  const [figureForm, setFigureForm] = useState({
    name: '',
    title: '',
    years: '',
    birthPlace: '',
    eraSlug: 'amir-temur-temuriylar',
    biography: '',
  });

  // Category form state
  const [categoryForm, setCategoryForm] = useState({
    labelUz: '',
    labelRu: '',
    labelEn: '',
    labelTg: '',
    scope: 'article' as CategoryRecord['scope'],
  });

  // Map verification & marker form state
  const [selectedMapId, setSelectedMapId] = useState(db.historical_maps[0]?.id ?? '');
  const selectedMap =
    db.historical_maps.find((m) => m.id === selectedMapId) ?? db.historical_maps[0];

  const [newRef, setNewRef] = useState<MapReference>({
    label: '',
    institution: '',
    url: '',
    type: 'secondary',
  });

  const [markerForm, setMarkerForm] = useState({
    name: '',
    type: 'city' as MapMarkerRecord['type'],
    lat: '40.0',
    lon: '66.0',
    periodNote: '',
    description: '',
  });

  // Settings form state
  const [settingsForm, setSettingsForm] = useState(db.site_settings);

  const handleAddArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!articleForm.title.trim()) return;
    const existing = editingArticleId
      ? db.articles.find((a) => a.id === editingArticleId)
      : undefined;
    const paragraphs = articleForm.content
      .split('\n')
      .map((p) => p.trim())
      .filter(Boolean);
    const tags = articleForm.tags
      .split(',')
      .map((x) => x.trim())
      .filter(Boolean);

    const record: ArticleRecord = {
      id: existing?.id ?? `art-${Date.now()}`,
      slug: existing?.slug ?? slugify(articleForm.title),
      title: existing
        ? { ...existing.title, [editLang]: articleForm.title.trim() }
        : emptyLocalized(editLang, articleForm.title.trim()),
      excerpt: existing
        ? { ...existing.excerpt, [editLang]: articleForm.excerpt.trim() || articleForm.title.trim() }
        : emptyLocalized(editLang, articleForm.excerpt.trim() || articleForm.title.trim()),
      content: existing
        ? { ...existing.content, [editLang]: paragraphs }
        : {
            uz: editLang === 'uz' ? paragraphs : [],
            ru: editLang === 'ru' ? paragraphs : [],
            en: editLang === 'en' ? paragraphs : [],
            tg: editLang === 'tg' ? paragraphs : [],
          },
      author: existing?.author ?? db.site_settings.founderName,
      publishedAt: existing?.publishedAt ?? new Date().toISOString().slice(0, 10),
      readTime: existing
        ? { ...existing.readTime, [editLang]: articleForm.readTime.trim() }
        : emptyLocalized(editLang, articleForm.readTime.trim() || '5 min'),
      categorySlug: articleForm.categorySlug,
      tags: existing
        ? { ...existing.tags, [editLang]: tags }
        : {
            uz: editLang === 'uz' ? tags : [],
            ru: editLang === 'ru' ? tags : [],
            en: editLang === 'en' ? tags : [],
            tg: editLang === 'tg' ? tags : [],
          },
      imageUrl: existing?.imageUrl,
      featured: existing?.featured ?? false,
      relatedFigureSlugs: existing?.relatedFigureSlugs ?? [],
      translationApproved: existing?.translationApproved,
    };
    upsertArticle(record);
    setEditingArticleId(null);
    setArticleForm({ title: '', excerpt: '', content: '', categorySlug: 'ilm-fan', tags: '', readTime: '5 daqiqa' });
    flash(t('admin.saveChanges'));
  };

  const handleEditArticle = (art: ArticleRecord, lang: LanguageCode = editLang) => {
    setEditingArticleId(art.id);
    setArticleForm({
      title: art.title[lang] || '',
      excerpt: art.excerpt[lang] || '',
      content: (art.content[lang] || []).join('\n'),
      categorySlug: art.categorySlug,
      tags: (art.tags[lang] || []).join(', '),
      readTime: art.readTime[lang] || '',
    });
  };

  const handleAddBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookForm.title.trim() || !bookForm.author.trim()) return;
    const existing = editingBookId
      ? db.books.find((b) => b.id === editingBookId)
      : undefined;
    const desc = bookForm.description.trim();
    const record: BookRecord = {
      id: existing?.id ?? `book-${Date.now()}`,
      slug: existing?.slug ?? slugify(bookForm.title),
      title: existing?.title ?? bookForm.title.trim(),
      titleLocalized: existing
        ? { ...(existing.titleLocalized ?? { uz: existing.title, ru: '', en: '', tg: '' }), [editLang]: bookForm.title.trim() }
        : emptyLocalized(editLang, bookForm.title.trim()),
      author: bookForm.author.trim(),
      year: bookForm.year.trim() || '—',
      categorySlug: bookForm.categorySlug,
      description: existing
        ? { ...existing.description, [editLang]: desc }
        : emptyLocalized(editLang, desc),
      sourceNote: existing?.sourceNote,
      readUrl: bookForm.readUrl.trim() || 'https://mutolaa.com',
      readPlatform: bookForm.readPlatform.trim() || 'Mutolaa',
      featured: existing?.featured ?? false,
      coverTone: bookForm.coverTone,
      coverMotif: bookForm.coverMotif,
    };
    upsertBook(record);
    setEditingBookId(null);
    setBookForm({
      title: '',
      author: '',
      year: '2026',
      categorySlug: 'tarixiy-roman',
      description: '',
      readUrl: 'https://mutolaa.com',
      readPlatform: 'Mutolaa',
      coverTone: 'royal',
      coverMotif: 'star',
    });
    flash(t('admin.saveChanges'));
  };

  const handleEditBook = (book: BookRecord, lang: LanguageCode = editLang) => {
    setEditingBookId(book.id);
    setBookForm({
      title: book.titleLocalized?.[lang] || book.title,
      author: book.author,
      year: book.year,
      categorySlug: book.categorySlug,
      description: book.description[lang] || '',
      readUrl: book.readUrl,
      readPlatform: book.readPlatform,
      coverTone: book.coverTone,
      coverMotif: book.coverMotif,
    });
  };

  const handleAddFigure = (e: React.FormEvent) => {
    e.preventDefault();
    if (!figureForm.name.trim()) return;
    const initials = figureForm.name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? '')
      .join('');
    const record: HistoricalFigureRecord = {
      id: `fig-${Date.now()}`,
      slug: slugify(figureForm.name),
      name: figureForm.name.trim(),
      title: emptyLocalized(editLang, figureForm.title.trim()),
      years: figureForm.years.trim() || '—',
      eraSlug: figureForm.eraSlug,
      birthPlace: emptyLocalized(editLang, figureForm.birthPlace.trim()),
      monogram: initials || 'OX',
      accentTone: 'royal',
      summary: emptyLocalized(editLang, figureForm.biography.slice(0, 140)),
      biography: emptyLocalized(editLang, figureForm.biography.trim()),
      achievements: { uz: [], ru: [], en: [], tg: [] },
      timeline: [],
      relatedArticleSlugs: [],
      featured: false,
    };
    upsertFigure(record);
    setFigureForm({ name: '', title: '', years: '', birthPlace: '', eraSlug: 'amir-temur-temuriylar', biography: '' });
    flash(t('admin.saveChanges'));
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoryForm.labelUz.trim()) return;
    upsertCategory({
      id: `cat-${Date.now()}`,
      slug: slugify(categoryForm.labelUz),
      scope: categoryForm.scope,
      label: {
        uz: categoryForm.labelUz.trim(),
        ru: categoryForm.labelRu.trim(),
        en: categoryForm.labelEn.trim(),
        tg: categoryForm.labelTg.trim(),
      },
    });
    setCategoryForm({ labelUz: '', labelRu: '', labelEn: '', labelTg: '', scope: 'article' });
    flash(t('admin.saveChanges'));
  };

  const handleUpdateMapStatus = (status: MapVerificationStatus) => {
    if (!selectedMap) return;
    upsertMap({ ...selectedMap, verificationStatus: status });
    flash(t('admin.mapSaveSuccess'));
  };

  const handleUpdateMapField = (
    field: 'approximateDate' | 'sourceNote' | 'methodologyNote' | 'uncertaintyNote',
    val: string
  ) => {
    if (!selectedMap) return;
    upsertMap({
      ...selectedMap,
      [field]: { ...selectedMap[field], [editLang]: val },
    });
  };

  const handleAddReference = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMap || !newRef.label.trim() || !newRef.institution.trim()) return;
    upsertMap({
      ...selectedMap,
      references: [
        ...selectedMap.references,
        {
          label: newRef.label.trim(),
          institution: newRef.institution.trim(),
          url: newRef.url?.trim() || undefined,
          type: newRef.type,
        },
      ],
    });
    setNewRef({ label: '', institution: '', url: '', type: 'secondary' });
    flash(t('admin.mapSaveSuccess'));
  };

  const handleAddMarker = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMap || !markerForm.name.trim()) return;
    const lat = Number(markerForm.lat);
    const lon = Number(markerForm.lon);
    if (Number.isNaN(lat) || Number.isNaN(lon)) return;
    const newMarker: MapMarkerRecord = {
      id: `mk-${Date.now()}`,
      mapId: selectedMap.id,
      name: emptyLocalized(editLang, markerForm.name.trim()),
      type: markerForm.type,
      lat,
      lon,
      periodNote: emptyLocalized(editLang, markerForm.periodNote.trim() || selectedMap.period),
      description: emptyLocalized(editLang, markerForm.description.trim() || markerForm.name.trim()),
    };
    upsertMap({ ...selectedMap, markers: [...selectedMap.markers, newMarker] });
    setMarkerForm({ ...markerForm, name: '', periodNote: '', description: '' });
    flash(t('admin.mapSaveSuccess'));
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ozbek-xazinasi-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    flash(t('admin.exportJson'));
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as HeritageDatabase;
        if (parsed.books && parsed.articles && parsed.historical_figures) {
          importDatabase(parsed);
          setSettingsForm(parsed.site_settings ?? db.site_settings);
          flash(t('admin.saveChanges'));
        }
      } catch {
        // invalid json ignored silently
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const inputCls =
    'h-10 w-full rounded-lg border border-[#DCD5C6] dark:border-[#23395B] bg-white dark:bg-[#0D1E38] px-3 text-sm text-[#142033] dark:text-[#F1EDE4] focus:border-[#193D75] dark:focus:border-[#C8A555] focus:outline-none';
  const textareaCls =
    'w-full rounded-lg border border-[#DCD5C6] dark:border-[#23395B] bg-white dark:bg-[#0D1E38] px-3 py-2 text-sm text-[#142033] dark:text-[#F1EDE4] focus:border-[#193D75] dark:focus:border-[#C8A555] focus:outline-none';

  const tabs: { id: AdminTab; label: string }[] = [
    { id: 'translations', label: t('admin.tabTranslations') },
    { id: 'maps', label: t('admin.tabMaps') },
    { id: 'articles', label: t('admin.tabArticles') },
    { id: 'books', label: t('admin.tabBooks') },
    { id: 'figures', label: t('admin.tabFigures') },
    { id: 'categories', label: t('admin.tabCategories') },
    { id: 'settings', label: t('admin.tabSettings') },
  ];

  const filteredTranslations = useMemo(() => {
    const q = translationFilter.trim().toLowerCase();
    if (!q) return db.translations;
    return db.translations.filter(
      (row) =>
        row.key.toLowerCase().includes(q) ||
        row.uz.toLowerCase().includes(q) ||
        row.ru.toLowerCase().includes(q) ||
        row.en.toLowerCase().includes(q) ||
        row.tg.toLowerCase().includes(q)
    );
  }, [db.translations, translationFilter]);

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12 sm:py-16">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-8 border-b border-[#E6E0D3] dark:border-[#1A2D49]">
        <div className="space-y-2">
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">
            {t('admin.title')}
          </h1>
          <p className="text-sm text-[#4B586E] dark:text-[#A4B2C6] max-w-2xl">
            {t('admin.subtitle')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {notice && (
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#14532D] dark:text-[#A7F3D0] bg-[#ECFDF5] dark:bg-[#064E3B]/40 border border-[#BBF7D0] dark:border-[#065F46] px-3.5 py-2 rounded-lg">
              <Check className="w-3.5 h-3.5" />
              <span>{notice}</span>
            </div>
          )}

          {/* Active editing language selector */}
          <div className="inline-flex items-center gap-2 text-xs">
            <span className="text-[#647187] dark:text-[#98A7BE]">{t('admin.editingLanguage')}:</span>
            <select
              value={editLang}
              onChange={(e) => {
                const nextLang = e.target.value as LanguageCode;
                setEditLang(nextLang);
                if (editingArticleId) {
                  const found = db.articles.find((a) => a.id === editingArticleId);
                  if (found) handleEditArticle(found, nextLang);
                }
                if (editingBookId) {
                  const found = db.books.find((b) => b.id === editingBookId);
                  if (found) handleEditBook(found, nextLang);
                }
              }}
              className="h-9 rounded-lg border border-[#DCD5C6] dark:border-[#23395B] bg-white dark:bg-[#0D1E38] px-2.5 text-xs font-medium text-[#0E274E] dark:text-[#F4EFE4]"
            >
              {LANG_META.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap gap-1 p-1 rounded-lg bg-[#EFEADF] dark:bg-[#0F213C] w-fit">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              tab === item.id
                ? 'bg-white text-[#0E274E] shadow-xs dark:bg-[#1E3A66] dark:text-[#F5EFE2]'
                : 'text-[#4B586E] hover:text-[#0E274E] dark:text-[#A4B2C6] dark:hover:text-[#F5EFE2]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-10">
        {/* TRANSLATIONS & COMPLETENESS AUDIT */}
        {tab === 'translations' && (
          <div className="space-y-8">
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {LANG_META.map((lang) => {
                const pct = audit.percentByLang[lang.code];
                const filled = audit.filledByLang[lang.code];
                return (
                  <div
                    key={lang.code}
                    className="rounded-xl border border-[#E6E0D3] dark:border-[#1A2D49] bg-white dark:bg-[#0D1E38] p-5 space-y-2.5"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-medium text-[#55637A] dark:text-[#98A7BE]">
                        {lang.label}
                      </span>
                      <span className="font-serif text-2xl font-medium text-[#0E274E] dark:text-[#DFC787] tabular-nums">
                        {pct}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#EFEADF] dark:bg-[#1A2D49] overflow-hidden">
                      <div
                        className={`h-full transition-all ${
                          pct === 100 ? 'bg-[#1E5F54] dark:bg-[#52B69A]' : 'bg-[#B48F3E] dark:bg-[#C8A555]'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <p className="text-[11px] font-mono text-[#647187] dark:text-[#8E9EB5] tabular-nums">
                      {filled} / {audit.totalSlots}
                    </p>
                  </div>
                );
              })}
            </section>

            {/* Missing Translation Detector */}
            <section className="rounded-xl border border-[#E6E0D3] dark:border-[#1A2D49] bg-[#F4F0E7]/70 dark:bg-[#0B1B34] p-5 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-serif text-xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">
                  {t('admin.missingFields')} ({audit.missing.length})
                </h2>
                {audit.missing.length === 0 ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E5F54] dark:text-[#7CD3C1]">
                    <CheckCircle2 className="w-4 h-4" />
                    {t('admin.noMissing')}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8F2D3B] dark:text-[#E598A3]">
                    <AlertTriangle className="w-4 h-4" />
                    {audit.missing.length}
                  </span>
                )}
              </div>
              {audit.missing.length > 0 && (
                <ul className="divide-y divide-[#E2DCD0] dark:divide-[#1A2D49] text-xs max-h-48 overflow-y-auto">
                  {audit.missing.slice(0, 40).map((m, i) => (
                    <li key={`${m.scope}-${m.id}-${m.field}-${i}`} className="py-2 flex items-center justify-between gap-4">
                      <span className="font-mono text-[#435169] dark:text-[#CBD4E1]">
                        {m.scope} · {m.id} · {m.field}
                      </span>
                      <span className="font-mono text-[#8F2D3B] dark:text-[#E598A3] uppercase">
                        {m.missingLangs.join(', ')}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {/* UI Translation Editor & Approval */}
            <div className="space-y-3">
              <input
                type="search"
                value={translationFilter}
                onChange={(e) => setTranslationFilter(e.target.value)}
                placeholder={t('search.placeholder')}
                className={`${inputCls} max-w-sm`}
              />
              <div className="overflow-x-auto border border-[#E6E0D3] dark:border-[#1A2D49] rounded-xl">
                <table className="w-full text-left text-xs min-w-[820px]">
                  <thead className="bg-[#F4F0E7] dark:bg-[#0D1E38] text-[#435169] dark:text-[#B9C5D6] border-b border-[#E6E0D3] dark:border-[#1A2D49]">
                    <tr>
                      <th className="p-3 font-medium">Key</th>
                      <th className="p-3 font-medium">O‘zbek (lotin)</th>
                      <th className="p-3 font-medium">Русский</th>
                      <th className="p-3 font-medium">English</th>
                      <th className="p-3 font-medium">Tojikī (lotin)</th>
                      <th className="p-3 font-medium">{t('admin.approved')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDE8DD] dark:divide-[#172A46]">
                    {filteredTranslations.map((row) => {
                      const isApproved = Boolean(row.approved?.[editLang]);
                      return (
                        <tr key={row.key}>
                          <td className="p-2.5 font-mono text-[#647187] dark:text-[#8E9EB5] whitespace-nowrap">
                            {row.key}
                          </td>
                          {(['uz', 'ru', 'en', 'tg'] as const).map((lang) => (
                            <td key={lang} className="p-1.5">
                              <input
                                value={row[lang]}
                                onChange={(e) =>
                                  updateTranslation({ ...row, [lang]: e.target.value })
                                }
                                className={`h-9 w-full rounded border bg-transparent px-2 text-xs text-[#142033] dark:text-[#F1EDE4] focus:outline-none ${
                                  row[lang]?.trim()
                                    ? 'border-transparent hover:border-[#DCD5C6] dark:hover:border-[#23395B] focus:border-[#193D75]'
                                    : 'border-[#8F2D3B]/60 bg-[#8F2D3B]/5'
                                }`}
                              />
                            </td>
                          ))}
                          <td className="p-2">
                            <button
                              type="button"
                              onClick={() =>
                                updateTranslation({
                                  ...row,
                                  approved: { ...(row.approved ?? {}), [editLang]: !isApproved },
                                })
                              }
                              className={`px-2.5 py-1 rounded border text-[11px] font-medium cursor-pointer whitespace-nowrap ${
                                isApproved
                                  ? 'border-[#1E5F54]/40 bg-[#1E5F54]/10 text-[#1E5F54] dark:text-[#7CD3C1]'
                                  : 'border-[#DCD5C6] dark:border-[#23395B] text-[#647187]'
                              }`}
                            >
                              {isApproved ? t('admin.approved') : t('admin.approve')} ({editLang.toUpperCase()})
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* HISTORICAL MAPS VERIFICATION & SOURCES */}
        {tab === 'maps' && selectedMap && (
          <div className="space-y-8">
            <div className="flex flex-wrap gap-2">
              {db.historical_maps.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedMapId(m.id)}
                  className={`px-3.5 py-2 rounded-lg border text-xs font-medium cursor-pointer ${
                    m.id === selectedMap.id
                      ? 'border-[#0E274E] bg-[#0E274E] text-[#FAF8F4] dark:border-[#C8A555] dark:bg-[#C8A555] dark:text-[#071120]'
                      : 'border-[#DCD5C6] dark:border-[#23395B] text-[#435169] dark:text-[#CBD4E1]'
                  }`}
                >
                  {lt(m.title)}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7 space-y-5 rounded-xl border border-[#E6E0D3] dark:border-[#1A2D49] bg-white dark:bg-[#0D1E38] p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-serif text-2xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">
                    {t('maps.sourcesHeading')} ({editLang.toUpperCase()})
                  </h2>
                  <select
                    value={selectedMap.verificationStatus}
                    onChange={(e) => handleUpdateMapStatus(e.target.value as MapVerificationStatus)}
                    className="h-9 rounded-lg border border-[#DCD5C6] dark:border-[#23395B] bg-[#FAF8F4] dark:bg-[#0B1B34] px-3 text-xs font-medium text-[#0E274E] dark:text-[#DFC787]"
                  >
                    <option value="partially_verified">{t('maps.status_partially_verified')}</option>
                    <option value="needs_research">{t('maps.status_needs_research')}</option>
                    <option value="verified">{t('maps.status_verified')}</option>
                  </select>
                </div>

                {selectedMap.verificationStatus === 'verified' && selectedMap.isReconstruction && (
                  <p className="inline-flex items-center gap-2 text-xs text-[#8F2D3B] dark:text-[#E598A3]">
                    <ShieldAlert className="w-4 h-4 shrink-0" />
                    {t('maps.reconstructionLabel')}
                  </p>
                )}

                <div className="space-y-1">
                  <label className="text-xs text-[#5A677D] dark:text-[#98A7BE]">{t('maps.approximateDateLabel')}</label>
                  <input
                    className={inputCls}
                    value={selectedMap.approximateDate[editLang]}
                    onChange={(e) => handleUpdateMapField('approximateDate', e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-[#5A677D] dark:text-[#98A7BE]">{t('maps.methodologyLabel')}</label>
                  <textarea
                    rows={3}
                    className={textareaCls}
                    value={selectedMap.methodologyNote[editLang]}
                    onChange={(e) => handleUpdateMapField('methodologyNote', e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-[#5A677D] dark:text-[#98A7BE]">{t('maps.uncertaintyLabel')}</label>
                  <textarea
                    rows={3}
                    className={textareaCls}
                    value={selectedMap.uncertaintyNote[editLang]}
                    onChange={(e) => handleUpdateMapField('uncertaintyNote', e.target.value)}
                  />
                </div>

                {/* References list + add form */}
                <div className="pt-4 border-t border-[#E6E0D3] dark:border-[#1A2D49] space-y-3">
                  <p className="text-xs font-medium text-[#5A677D] dark:text-[#98A7BE]">
                    {t('maps.referencesLabel')} ({selectedMap.references.length})
                  </p>
                  <ul className="divide-y divide-[#EDE8DD] dark:divide-[#172A46] text-xs">
                    {selectedMap.references.map((ref, idx) => (
                      <li key={idx} className="py-2 flex items-center justify-between gap-2">
                        <div>
                          <p className="font-medium text-[#0E274E] dark:text-[#F4EFE4]">{ref.label}</p>
                          <p className="text-[#647187]">{ref.institution} · {ref.type}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            upsertMap({
                              ...selectedMap,
                              references: selectedMap.references.filter((_, i) => i !== idx),
                            })
                          }
                          className="p-1.5 text-[#647187] hover:text-[#8F2D3B] cursor-pointer"
                          aria-label={t('admin.delete')}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                  <form onSubmit={handleAddReference} className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                    <input className={inputCls} placeholder="Reference title" value={newRef.label} onChange={(e) => setNewRef({ ...newRef, label: e.target.value })} required />
                    <input className={inputCls} placeholder="Institution" value={newRef.institution} onChange={(e) => setNewRef({ ...newRef, institution: e.target.value })} required />
                    <input className={inputCls} placeholder="https://..." value={newRef.url ?? ''} onChange={(e) => setNewRef({ ...newRef, url: e.target.value })} />
                    <button type="submit" className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#0E274E] px-4 text-xs font-medium text-[#FAF8F4] dark:bg-[#C8A555] dark:text-[#071120] cursor-pointer">
                      <Plus className="w-3.5 h-3.5" /> {t('maps.referencesLabel')}
                    </button>
                  </form>
                </div>
              </div>

              {/* Add marker */}
              <form onSubmit={handleAddMarker} className="lg:col-span-5 space-y-4">
                <h2 className="font-serif text-2xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">
                  + {t('maps.cities')} ({editLang.toUpperCase()})
                </h2>
                <input className={inputCls} placeholder={t('maps.markerCity')} value={markerForm.name} onChange={(e) => setMarkerForm({ ...markerForm, name: e.target.value })} required />
                <div className="grid grid-cols-3 gap-2">
                  <select className={inputCls} value={markerForm.type} onChange={(e) => setMarkerForm({ ...markerForm, type: e.target.value as MapMarkerRecord['type'] })}>
                    <option value="city">{t('maps.markerCity')}</option>
                    <option value="capital">{t('maps.markerCapital')}</option>
                    <option value="observatory">{t('maps.markerObservatory')}</option>
                    <option value="battle">{t('maps.markerBattle')}</option>
                    <option value="trade">{t('maps.markerTrade')}</option>
                  </select>
                  <input className={inputCls} placeholder="Lat" value={markerForm.lat} onChange={(e) => setMarkerForm({ ...markerForm, lat: e.target.value })} />
                  <input className={inputCls} placeholder="Lon" value={markerForm.lon} onChange={(e) => setMarkerForm({ ...markerForm, lon: e.target.value })} />
                </div>
                <input className={inputCls} placeholder={t('maps.approximateDateLabel')} value={markerForm.periodNote} onChange={(e) => setMarkerForm({ ...markerForm, periodNote: e.target.value })} />
                <textarea rows={3} className={textareaCls} placeholder={t('source.noteLabel')} value={markerForm.description} onChange={(e) => setMarkerForm({ ...markerForm, description: e.target.value })} />
                <button type="submit" className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#0E274E] px-5 text-sm font-medium text-[#FAF8F4] dark:bg-[#C8A555] dark:text-[#071120] cursor-pointer">
                  <Plus className="w-4 h-4" /> {t('admin.saveChanges')}
                </button>
                <div className="pt-4 border-t border-[#E6E0D3] dark:border-[#1A2D49] text-xs text-[#4B586E] dark:text-[#A4B2C6]">
                  {selectedMap.markers.map((mk) => lt(mk.name)).join(' · ')}
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ARTICLES */}
        {tab === 'articles' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <form onSubmit={handleAddArticle} className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-serif text-2xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">
                  {t('admin.tabArticles')} ({editLang.toUpperCase()})
                </h2>
                {editingArticleId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingArticleId(null);
                      setArticleForm({ title: '', excerpt: '', content: '', categorySlug: 'ilm-fan', tags: '', readTime: '5 daqiqa' });
                    }}
                    className="inline-flex items-center gap-1 text-xs text-[#647187] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" /> {t('admin.cancel')}
                  </button>
                )}
              </div>
              <input className={inputCls} placeholder={t('articles.title')} value={articleForm.title} onChange={(e) => setArticleForm({ ...articleForm, title: e.target.value })} required />
              <input className={inputCls} placeholder={t('articles.subtitle')} value={articleForm.excerpt} onChange={(e) => setArticleForm({ ...articleForm, excerpt: e.target.value })} />
              <div className="grid grid-cols-2 gap-3">
                <select className={inputCls} value={articleForm.categorySlug} onChange={(e) => setArticleForm({ ...articleForm, categorySlug: e.target.value })}>
                  {db.categories.filter((c) => c.scope === 'article').map((c) => (
                    <option key={c.id} value={c.slug}>{lt(c.label)}</option>
                  ))}
                </select>
                <input className={inputCls} placeholder="5 min" value={articleForm.readTime} onChange={(e) => setArticleForm({ ...articleForm, readTime: e.target.value })} />
              </div>
              <input className={inputCls} placeholder="Tags (comma-separated)" value={articleForm.tags} onChange={(e) => setArticleForm({ ...articleForm, tags: e.target.value })} />
              <textarea rows={5} className={textareaCls} placeholder={t('articles.title')} value={articleForm.content} onChange={(e) => setArticleForm({ ...articleForm, content: e.target.value })} required />
              <button type="submit" className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#0E274E] px-5 text-sm font-medium text-[#FAF8F4] dark:bg-[#C8A555] dark:text-[#071120] cursor-pointer">
                {editingArticleId ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                {t('admin.saveChanges')}
              </button>
            </form>

            <div className="lg:col-span-7 divide-y divide-[#E6E0D3] dark:divide-[#1A2D49] border-y border-[#E6E0D3] dark:border-[#1A2D49]">
              {db.articles.map((art) => (
                <div key={art.id} className="py-4 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="font-serif text-xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">{lt(art.title)}</h3>
                    <p className="text-xs text-[#647187] dark:text-[#98A7BE] tabular-nums">
                      {art.publishedAt} · {lt(art.readTime)} · {larr(art.content).length} ¶
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button type="button" onClick={() => handleEditArticle(art)} className="p-2 text-[#647187] hover:text-[#0E274E] dark:hover:text-[#DFC787] cursor-pointer" aria-label="Edit">
                      <Pencil className="w-4 h-4" />
                    </button>
                    {confirmDeleteId === art.id ? (
                      <div className="flex items-center gap-1.5 pl-1">
                        <button type="button" onClick={() => { deleteArticle(art.id); setConfirmDeleteId(null); flash(t('admin.delete')); }} className="text-xs font-medium text-[#8F2D3B] cursor-pointer">{t('admin.confirmDelete')}</button>
                        <button type="button" onClick={() => setConfirmDeleteId(null)} className="text-xs text-[#647187] cursor-pointer">{t('admin.cancel')}</button>
                      </div>
                    ) : (
                      <button type="button" onClick={() => setConfirmDeleteId(art.id)} className="p-2 text-[#647187] hover:text-[#8F2D3B] cursor-pointer" aria-label="Delete">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BOOKS */}
        {tab === 'books' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <form onSubmit={handleAddBook} className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-serif text-2xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">
                  {t('admin.tabBooks')} ({editLang.toUpperCase()})
                </h2>
                {editingBookId && (
                  <button type="button" onClick={() => { setEditingBookId(null); setBookForm({ title: '', author: '', year: '2026', categorySlug: 'tarixiy-roman', description: '', readUrl: 'https://mutolaa.com', readPlatform: 'Mutolaa', coverTone: 'royal', coverMotif: 'star' }); }} className="inline-flex items-center gap-1 text-xs text-[#647187] cursor-pointer">
                    <X className="w-3.5 h-3.5" /> {t('admin.cancel')}
                  </button>
                )}
              </div>
              <input className={inputCls} placeholder={t('library.title')} value={bookForm.title} onChange={(e) => setBookForm({ ...bookForm, title: e.target.value })} required />
              <div className="grid grid-cols-2 gap-3">
                <input className={inputCls} placeholder={t('nav.author')} value={bookForm.author} onChange={(e) => setBookForm({ ...bookForm, author: e.target.value })} required />
                <input className={inputCls} placeholder="Year" value={bookForm.year} onChange={(e) => setBookForm({ ...bookForm, year: e.target.value })} />
              </div>
              <input className={inputCls} placeholder="https://mutolaa.com" value={bookForm.readUrl} onChange={(e) => setBookForm({ ...bookForm, readUrl: e.target.value })} />
              <textarea rows={3} className={textareaCls} placeholder={t('library.subtitle')} value={bookForm.description} onChange={(e) => setBookForm({ ...bookForm, description: e.target.value })} />
              <button type="submit" className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#0E274E] px-5 text-sm font-medium text-[#FAF8F4] dark:bg-[#C8A555] dark:text-[#071120] cursor-pointer">
                <Check className="w-4 h-4" /> {t('admin.saveChanges')}
              </button>
            </form>

            <div className="lg:col-span-7 divide-y divide-[#E6E0D3] dark:divide-[#1A2D49] border-y border-[#E6E0D3] dark:border-[#1A2D49]">
              {db.books.map((book) => (
                <div key={book.id} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">
                      {book.titleLocalized ? lt(book.titleLocalized) : book.title}
                    </h3>
                    <p className="text-xs text-[#647187] dark:text-[#98A7BE]">{book.author} · {book.readPlatform}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button type="button" onClick={() => handleEditBook(book)} className="p-2 text-[#647187] hover:text-[#0E274E] dark:hover:text-[#DFC787] cursor-pointer" aria-label="Edit">
                      <Pencil className="w-4 h-4" />
                    </button>
                    {confirmDeleteId === book.id ? (
                      <div className="flex items-center gap-1.5 pl-1">
                        <button type="button" onClick={() => { deleteBook(book.id); setConfirmDeleteId(null); }} className="text-xs font-medium text-[#8F2D3B] cursor-pointer">{t('admin.confirmDelete')}</button>
                        <button type="button" onClick={() => setConfirmDeleteId(null)} className="text-xs text-[#647187] cursor-pointer">{t('admin.cancel')}</button>
                      </div>
                    ) : (
                      <button type="button" onClick={() => setConfirmDeleteId(book.id)} className="p-2 text-[#647187] hover:text-[#8F2D3B] cursor-pointer" aria-label="Delete">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FIGURES */}
        {tab === 'figures' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <form onSubmit={handleAddFigure} className="lg:col-span-5 space-y-4">
              <h2 className="font-serif text-2xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">
                {t('admin.tabFigures')} ({editLang.toUpperCase()})
              </h2>
              <input className={inputCls} placeholder={t('history.tabFigures')} value={figureForm.name} onChange={(e) => setFigureForm({ ...figureForm, name: e.target.value })} required />
              <input className={inputCls} placeholder={t('history.eraLabel')} value={figureForm.title} onChange={(e) => setFigureForm({ ...figureForm, title: e.target.value })} />
              <div className="grid grid-cols-2 gap-3">
                <input className={inputCls} placeholder={t('history.years')} value={figureForm.years} onChange={(e) => setFigureForm({ ...figureForm, years: e.target.value })} />
                <input className={inputCls} placeholder={t('history.birthPlace')} value={figureForm.birthPlace} onChange={(e) => setFigureForm({ ...figureForm, birthPlace: e.target.value })} />
              </div>
              <textarea rows={4} className={textareaCls} placeholder={t('history.subtitle')} value={figureForm.biography} onChange={(e) => setFigureForm({ ...figureForm, biography: e.target.value })} />
              <button type="submit" className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#0E274E] px-5 text-sm font-medium text-[#FAF8F4] dark:bg-[#C8A555] dark:text-[#071120] cursor-pointer">
                <Plus className="w-4 h-4" /> {t('admin.saveChanges')}
              </button>
            </form>

            <div className="lg:col-span-7 divide-y divide-[#E6E0D3] dark:divide-[#1A2D49] border-y border-[#E6E0D3] dark:border-[#1A2D49]">
              {db.historical_figures.map((fig) => (
                <div key={fig.id} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">{fig.name}</h3>
                    <p className="text-xs text-[#647187] dark:text-[#98A7BE] tabular-nums">{fig.years} · {lt(fig.birthPlace)}</p>
                  </div>
                  <button type="button" onClick={() => deleteFigure(fig.id)} className="p-2 text-[#647187] hover:text-[#8F2D3B] cursor-pointer" aria-label={t('admin.delete')}>
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CATEGORIES */}
        {tab === 'categories' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <form onSubmit={handleAddCategory} className="lg:col-span-5 space-y-4">
              <h2 className="font-serif text-2xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">
                {t('admin.tabCategories')}
              </h2>
              <select className={inputCls} value={categoryForm.scope} onChange={(e) => setCategoryForm({ ...categoryForm, scope: e.target.value as CategoryRecord['scope'] })}>
                <option value="article">{t('nav.articles')}</option>
                <option value="book">{t('nav.library')}</option>
              </select>
              <input className={inputCls} placeholder="O‘zbek (lotin)" value={categoryForm.labelUz} onChange={(e) => setCategoryForm({ ...categoryForm, labelUz: e.target.value })} required />
              <input className={inputCls} placeholder="Русский" value={categoryForm.labelRu} onChange={(e) => setCategoryForm({ ...categoryForm, labelRu: e.target.value })} />
              <input className={inputCls} placeholder="English" value={categoryForm.labelEn} onChange={(e) => setCategoryForm({ ...categoryForm, labelEn: e.target.value })} />
              <input className={inputCls} placeholder="Tojikī (lotin)" value={categoryForm.labelTg} onChange={(e) => setCategoryForm({ ...categoryForm, labelTg: e.target.value })} />
              <button type="submit" className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#0E274E] px-5 text-sm font-medium text-[#FAF8F4] dark:bg-[#C8A555] dark:text-[#071120] cursor-pointer">
                <Plus className="w-4 h-4" /> {t('admin.saveChanges')}
              </button>
            </form>

            <div className="lg:col-span-7 divide-y divide-[#E6E0D3] dark:divide-[#1A2D49] border-y border-[#E6E0D3] dark:border-[#1A2D49]">
              {db.categories.map((cat) => (
                <div key={cat.id} className="py-3.5 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-medium text-[#0E274E] dark:text-[#F6F1E7]">{lt(cat.label)}</p>
                    <p className="text-xs text-[#647187] dark:text-[#98A7BE]">{cat.scope} · {cat.slug}</p>
                  </div>
                  <button type="button" onClick={() => deleteCategory(cat.id)} className="p-2 text-[#647187] hover:text-[#8F2D3B] cursor-pointer" aria-label={t('admin.delete')}>
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SETTINGS & BACKUP */}
        {tab === 'settings' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-serif text-2xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">
                {t('admin.tabSettings')} ({editLang.toUpperCase()})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-[#5A677D] dark:text-[#98A7BE] block mb-1">Site Name</label>
                  <input className={inputCls} value={settingsForm.siteName} onChange={(e) => setSettingsForm({ ...settingsForm, siteName: e.target.value })} />
                </div>
                <div>
                  <label className="text-xs text-[#5A677D] dark:text-[#98A7BE] block mb-1">{t('footer.founderLabel')}</label>
                  <input className={inputCls} value={settingsForm.founderName} onChange={(e) => setSettingsForm({ ...settingsForm, founderName: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="text-xs text-[#5A677D] dark:text-[#98A7BE] block mb-1">Hero Title ({editLang.toUpperCase()})</label>
                <input
                  className={inputCls}
                  value={settingsForm.heroTitle[editLang]}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      heroTitle: { ...settingsForm.heroTitle, [editLang]: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <label className="text-xs text-[#5A677D] dark:text-[#98A7BE] block mb-1">Hero Subtitle ({editLang.toUpperCase()})</label>
                <textarea
                  rows={3}
                  className={textareaCls}
                  value={settingsForm.heroSubtitle[editLang]}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      heroSubtitle: { ...settingsForm.heroSubtitle, [editLang]: e.target.value },
                    })
                  }
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  updateSettings(settingsForm);
                  flash(t('admin.saveChanges'));
                }}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#0E274E] px-5 text-sm font-medium text-[#FAF8F4] dark:bg-[#C8A555] dark:text-[#071120] cursor-pointer"
              >
                <Check className="w-4 h-4" /> {t('admin.saveChanges')}
              </button>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-4 rounded-xl border border-[#E6E0D3] dark:border-[#1A2D49] bg-[#F4F0E7]/60 dark:bg-[#0B1B34] p-6">
                <h2 className="font-serif text-2xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">
                  {t('admin.exportJson')} (Supabase)
                </h2>
                <div className="flex flex-col gap-3">
                  <button type="button" onClick={handleExportJson} className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#0E274E] px-4 text-sm font-medium text-[#FAF8F4] dark:bg-[#C8A555] dark:text-[#071120] cursor-pointer">
                    <Download className="w-4 h-4" /> {t('admin.exportJson')}
                  </button>
                  <label className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#D4CCBC] dark:border-[#243B5E] px-4 text-sm font-medium text-[#0E274E] dark:text-[#F1EDE4] hover:bg-white dark:hover:bg-[#10213A] cursor-pointer">
                    <Upload className="w-4 h-4" /> JSON Import
                    <input type="file" accept="application/json" onChange={handleImportJson} className="sr-only" />
                  </label>
                  {confirmReset ? (
                    <div className="flex items-center justify-between gap-2 rounded-lg border border-[#8F2D3B]/35 bg-[#8F2D3B]/5 px-3 py-2 text-xs">
                      <span className="text-[#8F2D3B]">{t('admin.resetDefaults')}?</span>
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => { resetDatabase(); setConfirmReset(false); flash(t('admin.saveChanges')); }} className="font-semibold text-[#8F2D3B] cursor-pointer">OK</button>
                        <button type="button" onClick={() => setConfirmReset(false)} className="text-[#5A677D] cursor-pointer">{t('admin.cancel')}</button>
                      </div>
                    </div>
                  ) : (
                    <button type="button" onClick={() => setConfirmReset(true)} className="inline-flex h-10 items-center justify-center gap-2 text-xs text-[#647187] hover:text-[#8F2D3B] cursor-pointer">
                      <RotateCcw className="w-3.5 h-3.5" /> {t('admin.resetDefaults')}
                    </button>
                  )}
                </div>
              </div>

              <div className="rounded-xl border border-[#E6E0D3] dark:border-[#1A2D49] bg-white dark:bg-[#0D1E38] p-6 space-y-3">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-serif text-xl font-medium text-[#0E274E] dark:text-[#F6F1E7]">
                    Supabase ({supabaseStatus.mappedTables})
                  </h3>
                  <span className="font-mono text-[11px] text-[#99762C] dark:text-[#C8A555]">
                    {supabaseStatus.mode}
                  </span>
                </div>
                <p className="font-mono text-[11px] leading-relaxed text-[#4B586E] dark:text-[#AEBBD0]">
                  {EXISTING_SUPABASE_TABLES.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
