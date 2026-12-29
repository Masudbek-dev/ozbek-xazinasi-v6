import { LanguageCode, LocalizedText } from '../types/heritage';

export type MediaProvenanceType =
  | 'authentic_historical'
  | 'modern_photo'
  | 'historical_reconstruction'
  | 'ai_illustration';

export interface ProvenanceInfo {
  type: MediaProvenanceType;
  label: LocalizedText;
  note: LocalizedText;
  archiveUrl?: string;
  archiveLabel?: string;
  license?: string;
  attribution?: string;
}

export const PROVENANCE_TYPE_LABELS: Record<MediaProvenanceType, LocalizedText> = {
  authentic_historical: {
    uz: 'Asl tarixiy manba / qo‘lyozma',
    ru: 'Подлинный исторический источник / рукопись',
    en: 'Authentic historical source / manuscript',
    tg: 'Manbai aslii ta’rikhī / dastnavis',
  },
  modern_photo: {
    uz: 'Zamonaviy fotosurat',
    ru: 'Современная фотография',
    en: 'Modern photograph',
    tg: 'Aksi muosir',
  },
  historical_reconstruction: {
    uz: 'Tarixiy rekonstruksiya',
    ru: 'Историческая реконструкция',
    en: 'Historical reconstruction',
    tg: 'Bozsozii ta’rikhī',
  },
  ai_illustration: {
    uz: 'AI illyustratsiya (asl surat emas)',
    ru: 'ИИ-иллюстрация (не архивное фото)',
    en: 'AI illustration (not an authentic photograph)',
    tg: 'Tasviri sun’ī (aksi aslii ta’rikhī nest)',
  },
};

export function getProvenanceText(info: ProvenanceInfo, language: LanguageCode): {
  label: string;
  note: string;
} {
  const baseLabel = info.label[language] || info.label.uz;
  const label = info.license ? `${baseLabel} · ${info.license}` : baseLabel;
  return {
    label,
    note: info.note[language] || info.note.uz,
  };
}

export const VERIFIED_COMMONS_SOURCES: Record<string, ProvenanceInfo> = {
  registan: {
    type: 'modern_photo',
    label: PROVENANCE_TYPE_LABELS.modern_photo,
    license: 'CC BY-SA 3.0',
    attribution: 'Ekrem Canli (2012)',
    note: {
      uz: 'Samarqanddagi Registon maydonining quyosh chiqishidagi haqiqiy fotosurati. Muallif: Ekrem Canli (2012), litsenziya: CC BY-SA 3.0, Wikimedia Commons.',
      ru: 'Подлинная фотография площади Регистан в Самарканде на рассвете. Автор: Ekrem Canli (2012), лицензия: CC BY-SA 3.0, Wikimedia Commons.',
      en: 'Authentic sunrise photograph of Registan Square, Samarkand. Photo by Ekrem Canli (2012), CC BY-SA 3.0, via Wikimedia Commons.',
      tg: 'Aksi aslii maydoni Registoni Samarqand dar vaqti tulūi oftob. Muallif: Ekrem Canli (2012), ijozatnoma: CC BY-SA 3.0, Wikimedia Commons.',
    },
    archiveUrl: 'https://commons.wikimedia.org/wiki/File:Registan_square_Samarkand.jpg',
    archiveLabel: 'Wikimedia Commons · CC BY-SA 3.0',
  },
  ulugbekObservatory: {
    type: 'modern_photo',
    label: PROVENANCE_TYPE_LABELS.modern_photo,
    license: 'CC0 1.0',
    attribution: 'Bgag (2023)',
    note: {
      uz: 'Samarqanddagi Mirzo Ulug‘bek rasadxonasi va yer osti meridian sekstant majmuasining fotosurati. Muallif: Bgag (2023), CC0 1.0 (jamoat mulki), Wikimedia Commons.',
      ru: 'Фотография обсерватории Мирзо Улугбека и подземного меридианного секстанта в Самарканде. Автор: Bgag (2023), CC0 1.0, Wikimedia Commons.',
      en: 'Modern photograph of Ulugh Beg’s Observatory and subterranean meridian arc site, Samarkand. Photo by Bgag (2023), CC0 1.0, via Wikimedia Commons.',
      tg: 'Aksi Rasadkhonai Mirzo Ulughbek va sekstanti zerizaminī dar Samarqand. Muallif: Bgag (2023), CC0 1.0, Wikimedia Commons.',
    },
    archiveUrl: 'https://commons.wikimedia.org/wiki/File:Ulugh_Beg_Observatory_02.jpg',
    archiveLabel: 'Wikimedia Commons · CC0 1.0',
  },
  manuscript: {
    type: 'authentic_historical',
    label: PROVENANCE_TYPE_LABELS.authentic_historical,
    license: 'Public domain',
    attribution: 'Walters Art Museum (MS W.663)',
    note: {
      uz: 'Alisher Navoiy «Xamsa» qo‘lyozmasining XVI asrga oid zarhal naqshli charm muqovasi. Walters Art Museum (MS W.663), jamoat mulki (Public domain).',
      ru: 'Подлинный кожаный переплёт XVI века с золотым тиснением рукописи «Хамса» Алишера Навои. Художественный музей Уолтерса (MS W.663), общественное достояние.',
      en: 'Authentic 16th-century gilt-tooled leather binding of Alisher Navoiy’s Khamsa (Five Poems). Walters Art Museum (MS W.663), Public domain.',
      tg: 'Jildi charmii zarhalkorii asri XVI az dastnavisi «Khamsa»-i Alisher Navoī. Osoloikhonai Walters (MS W.663), molikiyati omma (Public domain).',
    },
    archiveUrl: 'https://commons.wikimedia.org/wiki/File:Alisher_Navoi_-_Five_Poems_(Quintet)_-_Walters_W663_-_Top_Exterior.jpg',
    archiveLabel: 'Walters Art Museum · Public domain',
  },
  studyDesk: {
    type: 'modern_photo',
    label: PROVENANCE_TYPE_LABELS.modern_photo,
    license: 'CC0 1.0',
    attribution: 'Bgag (2023)',
    note: {
      uz: 'Samarqanddagi Ulug‘bek madrasasining zamonaviy fotosurati. Muallif: Bgag (2023), CC0 1.0 (jamoat mulki), Wikimedia Commons.',
      ru: 'Современная фотография медресе Улугбека в Самарканде. Автор: Bgag (2023), CC0 1.0, Wikimedia Commons.',
      en: 'Modern architectural photograph of the Ulugh Beg Madrasa, Samarkand. Photo by Bgag (2023), CC0 1.0, via Wikimedia Commons.',
      tg: 'Aksi muosiri Madrasai Ulughbek dar Samarqand. Muallif: Bgag (2023), CC0 1.0, Wikimedia Commons.',
    },
    archiveUrl: 'https://commons.wikimedia.org/wiki/File:Ulugh_Beg_Madrasa,_Samarkand.jpg',
    archiveLabel: 'Wikimedia Commons · CC0 1.0',
  },
  gurAmir: {
    type: 'authentic_historical',
    label: PROVENANCE_TYPE_LABELS.authentic_historical,
    license: 'Public domain',
    attribution: 'Zafarnama (Shiraz, 1436)',
    note: {
      uz: 'Amir Temurning nabirasi Ibrohim Sulton buyrug‘i bilan 1436-yilda Sherozda yaratilgan «Zafarnoma» qo‘lyozmasidagi miniatyura portret (Public domain).',
      ru: 'Миниатюрный портрет Амира Тимура из рукописи «Зафарнаме» 1436 года (Шираз), созданной по заказу его внука Ибрагима Султана (общественное достояние).',
      en: 'Historical miniature portrait of Amir Temur from the 1436 Shiraz Zafarnama commissioned by his grandson Ibrahim Sultan. Public domain.',
      tg: 'Tasviri miniatyurii Amir Temur az dastnavisi «Zafarnoma»-i soli 1436 (Sheroz), ba farmoishi naberaash Ibrohim Sulton (Public domain).',
    },
    archiveUrl: 'https://commons.wikimedia.org/wiki/File:Portrait_of_Timur_(d.1405),_as_commissioned_by_his_grandson_Ibrahim_Sultan_in_the_1436_Zafarnama.jpg',
    archiveLabel: '1436 Zafarnama · Public domain',
  },
  ulugbekTable: {
    type: 'authentic_historical',
    label: PROVENANCE_TYPE_LABELS.authentic_historical,
    license: 'CC BY 4.0',
    attribution: 'Wellcome Collection (L0024098)',
    note: {
      uz: 'Mirzo Ulug‘bekning forscha va lotincha astronomik jadvallari (Epochae celebriores, J. Greaves nashri). Bu portret emas, asl ilmiy nashr sahifasidir. Wellcome Collection (L0024098), CC BY 4.0.',
      ru: 'Астрономические таблицы Мирзо Улугбека на персидском и латинском языках (Epochae celebriores, изд. Дж. Гривза). Это исторический научный документ, не портрет. Wellcome Collection (L0024098), CC BY 4.0.',
      en: 'Bilingual Persian–Latin astronomical table from Ulugh Beg’s Epochae celebriores (J. Greaves edition). Historical scientific document, not a portrait. Wellcome Collection (L0024098), CC BY 4.0.',
      tg: 'Jadvaho-i sitorashinosii Mirzo Ulughbek ba zaboni forsī va lotinī (Epochae celebriores, nashri J. Greaves). Hujjati ilmī ast, na portret. Wellcome Collection (L0024098), CC BY 4.0.',
    },
    archiveUrl: 'https://commons.wikimedia.org/wiki/File:J._Greaves_and_Ulugh_Beg,_Epochae_celebriores..._Wellcome_L0024098.jpg',
    archiveLabel: 'Wellcome Collection · CC BY 4.0',
  },
  navoiyPortrait: {
    type: 'authentic_historical',
    label: PROVENANCE_TYPE_LABELS.authentic_historical,
    license: 'Public domain',
    attribution: 'Herat school miniature (1486)',
    note: {
      uz: 'Alisher Navoiyning Sulton Husayn Boyqaro saroyida tasvirlangan zamondosh miniatyurasi (Hirot, 1486-yil). Jamoat mulki (Public domain).',
      ru: 'Прижизненная гератская миниатюра 1486 года, изображающая Алишера Навои при дворе султана Хусейна Байкары (общественное достояние).',
      en: 'Contemporary 1486 Herat school miniature depicting Alisher Navoiy at the court of Sultan Husayn Bayqara. Public domain.',
      tg: 'Miniatyurai zamondoshi maktabi Hirot (soli 1486), ki Alisher Navoiro dar dargohi Sulton Husayn Boyqaro tasvir mekunad (Public domain).',
    },
    archiveUrl: 'https://commons.wikimedia.org/wiki/File:Amir_Ali-Shir_Nava%27i_before_Sultan_Husayn_Bayqara_in_1486_Herat.jpg',
    archiveLabel: 'Herat 1486 · Public domain',
  },
  baburFolio: {
    type: 'authentic_historical',
    label: PROVENANCE_TYPE_LABELS.authentic_historical,
    license: 'CC0 1.0',
    attribution: 'The Metropolitan Museum of Art (DP-12601-001)',
    note: {
      uz: '«Boburnoma» qo‘lyozmasining taxminan 1590-yilga oid sahifasi («Bobur mehmonni qabul qilmoqda»). Metropolitan san’at muzeyi ochiq fondi (DP-12601-001), CC0 1.0.',
      ru: 'Лист из рукописи «Бабурнаме» (ок. 1590 г.): «Император Бабур принимает гостя». Открытая коллекция Метрополитен-музея (DP-12601-001), CC0 1.0.',
      en: 'Folio from an illustrated Baburnama (c. 1590): “Emperor Babur Receiving a Visitor”. The Metropolitan Museum of Art Open Access (DP-12601-001), CC0 1.0.',
      tg: 'Sahifa az dastnavisi «Boburnoma» (taqr. 1590): «Bobur mehmonro qabul mekunad». Osoloikhonai Metropolitan (DP-12601-001), CC0 1.0.',
    },
    archiveUrl: 'https://commons.wikimedia.org/wiki/File:%22Emperor_Babur_Receiving_a_Visitor%22,_Folio_from_a_Baburnama_(The_Book_of_Babur)_MET_DP-12601-001.jpg',
    archiveLabel: 'The Met Museum · CC0 1.0',
  },
  jalaluddinFolio: {
    type: 'authentic_historical',
    label: PROVENANCE_TYPE_LABELS.authentic_historical,
    license: 'Public domain',
    attribution: 'British Museum (1980,0512,0.9)',
    note: {
      uz: 'Jaloliddin Manguberdining 1221-yilda Hind daryosidan kechib o‘tishini tasvirlovchi 1596–1600-yillardagi miniatyura (Banvari Xurd va Dharm Das). Britaniya muzeyi (W_1980-0512-0-9), Public domain.',
      ru: 'Миниатюра 1596–1600 гг. (Банвари Хурд и Дхарм Дас): переправа Джалаладдина Манкбурны через Инд (1221 г.). Британский музей (W_1980-0512-0-9), общественное достояние.',
      en: 'Late 16th-century folio (1596–1600, Banwarí Khúrd & Dharm Dás) depicting Jalal al-Din Mangburni crossing the Indus (1221). British Museum (W_1980-0512-0-9), Public domain.',
      tg: 'Miniatyurai solhoi 1596–1600 (Banvarī Khūrd va Dharm Dās): uburi Jaloliddin Manguberdī az daryoi Sind (1221). Osoloikhonai Britaniya (W_1980-0512-0-9), Public domain.',
    },
    archiveUrl: 'https://commons.wikimedia.org/wiki/File:Jalal_al-Din_Khwarazm-Shah_crossing_the_rapid_Indus_river,_escaping_Chinggis_Khan_and_his_army.jpg',
    archiveLabel: 'British Museum · Public domain',
  },
  nilometerMonument: {
    type: 'modern_photo',
    label: PROVENANCE_TYPE_LABELS.modern_photo,
    license: 'CC BY-SA 3.0',
    attribution: 'Prong hunter (1966)',
    note: {
      uz: 'Qohiradagi Roda orolida joylashgan Nilometr inshooti (1966-yil fotosurati) — Ahmad al-Farg‘oniy 861-yilda rahbarlik qilgan tarixiy gidroinshoot (portret emas). Muallif: Prong hunter, CC BY-SA 3.0.',
      ru: 'Ниломер на острове Рода в Каире (фото 1966 г.) — историческое сооружение, связанное с работой Ахмада аль-Фергани (861 г.); не портрет. Автор: Prong hunter, CC BY-SA 3.0.',
      en: 'Archival 1966 photograph of the Roda Island Nilometer in Cairo — the historic gauge reconstructed under al-Farghani in 861 CE (monument photo, not a portrait). Photo by Prong hunter, CC BY-SA 3.0.',
      tg: 'Aksi soli 1966 az Nilometri jazirai Roda dar Qohira — inshooti ta’rikhii vobasta ba Ahmad al-Farghonī (861 m.), na portret. Muallif: Prong hunter, CC BY-SA 3.0.',
    },
    archiveUrl: 'https://commons.wikimedia.org/wiki/File:Nilometer_Rhoda_Island_Cairo_June_1966.jpg',
    archiveLabel: 'Wikimedia Commons · CC BY-SA 3.0',
  },
  biruniManuscript: {
    type: 'authentic_historical',
    label: PROVENANCE_TYPE_LABELS.authentic_historical,
    license: 'Public domain',
    attribution: 'Al-Biruni, Kitab al-Tafhim (18th c. copy)',
    note: {
      uz: 'Abu Rayhon Beruniyning «Kitob at-tafhim» asaridan Oy fazalari chizmasi (XVIII asr qo‘lyozma nusxasi). Bu portret emas, asl ilmiy diagrammadir. Jamoat mulki (Public domain).',
      ru: 'Схема фаз Луны из трактата Абу Райхана Бируни «Китаб ат-тафхим» (список XVIII века). Это научная диаграмма, не портрет. Общественное достояние.',
      en: 'Lunar phases diagram from Abu Rayhan al-Biruni’s Kitab al-Tafhim (18th-century manuscript copy). Historical scientific diagram, not a portrait. Public domain.',
      tg: 'Naqshai marhalahoi Moh az asari Abu Rayhon Berunī «Kitob at-tafhim» (nuskha-i asri XVIII). Naqshai ilmī ast, na portret. Public domain.',
    },
    archiveUrl: 'https://commons.wikimedia.org/wiki/File:Lunar_phases_al-Biruni.jpg',
    archiveLabel: 'Kitab al-Tafhim · Public domain',
  },
  khwarizmiManuscript: {
    type: 'authentic_historical',
    label: PROVENANCE_TYPE_LABELS.authentic_historical,
    license: 'Public domain',
    attribution: 'Bodleian Libraries (MS. Huntington 214)',
    note: {
      uz: 'Muhammad al-Xorazmiyning «Al-jabr val-muqobala» asari arabcha qo‘lyozma sahifasi. Oksford Bodli kutubxonasi (MS. Huntington 214), Public domain. Bu portret emas, asl qo‘lyozmadir.',
      ru: 'Страница арабской рукописи труда аль-Хорезми «Аль-джабр ва-ль-мукабала». Бодлианская библиотека Оксфорда (MS. Huntington 214), общественное достояние (не портрет).',
      en: 'Arabic manuscript folio from al-Khwarazmi’s Al-Kitab al-mukhtasar fi hisab al-jabr wa-l-muqabala. Bodleian Libraries, Oxford (MS. Huntington 214), Public domain (manuscript, not a portrait).',
      tg: 'Sahifai dastnavisi arabii asari Muhammad al-Khorazmī «Al-jabr val-muqobala». Kitobkhonai Bodli, Oksford (MS. Huntington 214), Public domain (na portret).',
    },
    archiveUrl: 'https://commons.wikimedia.org/wiki/File:Bodleian_MS._Huntington_214_roll332_frame36.jpg',
    archiveLabel: 'Bodleian Libraries · Public domain',
  },
};

export const FIGURE_PROVENANCE_BY_SLUG: Record<string, ProvenanceInfo> = {
  'amir-temur': VERIFIED_COMMONS_SOURCES.gurAmir,
  'mirzo-ulugbek': VERIFIED_COMMONS_SOURCES.ulugbekTable,
  'alisher-navoiy': VERIFIED_COMMONS_SOURCES.navoiyPortrait,
  'zahiriddin-muhammad-bobur': VERIFIED_COMMONS_SOURCES.baburFolio,
  'jaloliddin-manguberdi': VERIFIED_COMMONS_SOURCES.jalaluddinFolio,
  'ahmad-al-fargoniy': VERIFIED_COMMONS_SOURCES.nilometerMonument,
  'abu-rayhon-beruniy': VERIFIED_COMMONS_SOURCES.biruniManuscript,
  'muhammad-al-xorazmiy': VERIFIED_COMMONS_SOURCES.khwarizmiManuscript,
};

export const ARTICLE_PROVENANCE_BY_SLUG: Record<string, ProvenanceInfo> = {
  'ulugbek-rasadxonasi-aniqligi': VERIFIED_COMMONS_SOURCES.ulugbekObservatory,
  'samarqand-qogoz-va-qolyozmalari': VERIFIED_COMMONS_SOURCES.manuscript,
  'amir-temur-diplomatiyasi': VERIFIED_COMMONS_SOURCES.registan,
  'ozbek-xazinasi-loyiha-falsafasi': VERIFIED_COMMONS_SOURCES.studyDesk,
};
