import { ArticleRecord } from '../../types/heritage';

export const HERO_SAMARKAND_IMG = '/assets/authentic/registan_samarkand.jpg';
export const ULUGBEK_OBSERVATORY_IMG = '/assets/authentic/ulugbek_observatory.jpg';
export const SILK_ROAD_MANUSCRIPT_IMG = '/assets/authentic/navoi_khamsa_binding.jpg';
export const FOUNDER_DESK_IMG = '/assets/authentic/ulugbek_madrasa.jpg';

export const SEED_ARTICLES: ArticleRecord[] = [
  {
    id: 'art-1',
    slug: 'ulugbek-rasadxonasi-aniqligi',
    title: {
      uz: 'Ulug‘bek rasadxonasi va XV asr astronomiyasining aniqligi',
      ru: 'Обсерватория Улугбека и точность астрономии XV века',
      en: 'Ulugh Beg’s Observatory and the Precision of 15th-Century Astronomy',
      tg: 'Rasadkhonai Ulughbek va daqiqii sitorashinosii asri XV',
    },
    excerpt: {
      uz: 'Samarqanddagi ulkan marmar sekstant yordamida qanday qilib yulduzlar jadvali va bir yil davomiyligi asrlar davomida eng aniq ko‘rsatkichga aylandi?',
      ru: 'Как гигантский мраморный секстант в Самарканде позволил составить самый точный звёздный каталог своего времени?',
      en: 'How did Samarkand’s monumental subterranean meridian sextant produce one of the most accurate star catalogues of the pre-telescopic age?',
      tg: 'Chiguna sekstanti buzurgī marmarini Samarqand imkon dod, ki jadvali sitoragon bo daqiqii benazir tahiya shavad?',
    },
    content: {
      uz: [
        'XV asr boshlarida Samarqand nafaqat siyosiy va me’moriy poytaxt, balki jahon ilm-fanining eng faol markazlaridan biriga aylandi. Mirzo Ulug‘bek o‘z atrofiga Qozizoda Rumiy, G‘iyosiddin Jamshid Koshiy va Ali Qushchi kabi olimlarni to‘plab, ilm-fanda yangi bosqich boshladi.',
        'Rasadxonaning markazida joylashgan radiusi qirq metrdan ziyod ulkan yer osti meridian sekstanti Quyosh va yulduzlarning ufqdagi balandligini g‘oyat kichik burchak farqlari bilan o‘lchash imkonini bergan. Ushbu o‘lchovlar natijasida 1018 ta yulduzning aniq koordinatalari jamlangan «Ziji jadidi Ko‘ragoniy» yaratildi.',
        'Eng hayratlanarli jihati shundaki, o‘rta asr optik asboblarisiz ham Samarqand olimlari Quyosh yilining davomiyligini zamonaviy hisob-kitoblardan atigi bir daqiqadan kam farq bilan aniqlaganlar. Bu ilmiy jasorat bugungi kunda ham Sharq Uyg‘onish davrining eng yorqin ramzlaridan biri bo‘lib qolmoqda.',
      ],
      ru: [
        'В начале XV века Самарканд стал не только политической и архитектурной столицей, но и одним из главных научных центров мира. Мирзо Улугбек собрал вокруг себя таких выдающихся учёных, как Кази-заде ар-Руми, Гиясаддин Джамшид аль-Каши и Али Кушчи.',
        'Расположенный в центре обсерватории огромный подземный меридианный секстант радиусом более сорока метров позволял измерять высоту Солнца и звёзд над горизонтом с исключительной точностью. Итогом этих наблюдений стал каталог «Зиджи джадиди Гурагани», включающий координаты 1018 звёзд.',
        'Поразительно, что без оптических приборов учёные Самарканда вычислили продолжительность солнечного года с погрешностью менее одной минуты относительно современных данных. Этот труд на века стал символом Восточного Ренессанса.',
      ],
      en: [
        'In the early 15th century, Samarkand emerged not merely as a political and architectural capital, but as one of the world’s most active centers of empirical inquiry. Mirzo Ulugh Beg gathered eminent mathematicians and astronomers — including Qadi Zada al-Rumi, Ghiyath al-Din Jamshid al-Kashi, and Ali Qushchi.',
        'At the heart of the observatory stood a colossal subterranean marble meridian sextant with a radius exceeding forty meters, allowing scholars to measure the altitude of the Sun and stars to remarkably fine angular increments. Their observations culminated in the Zij-i Sultani (Zij-i Jadid-i Kuragoni), cataloguing the coordinates of 1,018 stars.',
        'Remarkably, without optical telescopes, the Samarkand school calculated the length of the sidereal year to within less than one minute of the modern accepted value. That achievement remains one of the defining milestones of the Timurid Renaissance.',
      ],
      tg: [
        'Dar avvali asri XV Samarqand na tanho poytakhti siyosī va me’morī, balki yake az markazhoi faoltari ilmii jahon gardid. Mirzo Ulughbek dar atrofi khud olimoni buzurg — Qozizodai Rumī, Ghiyosiddin Jamshid Koshī va Alī Qushchiro gird ovard.',
        'Dar markazi rasadkhona sekstanti buzurgī zerizaminii meridianī bo radiusi besh az chil metr qaror dosht, ki balandii Oftob va sitorahoro bo daqiqii baland chen mekard. Natijai in mushohidaho jadvali «Ziji jadidi Kūragonī» bud, ki koordinatahoi 1018 sitoraro dar bar megirift.',
        'Jolibi diqqat ast, ki beduni asbobhoi optikī ham olimoni Samarqand tūli solro bo farqi kamtar az yak daqiqa az hisobhoi muosir muayyan kardand. In dastovardi ilmī ramzi ravshani Ehyoi Sharq boqī mondaast.',
      ],
    },
    author: 'Ma’sudbek',
    publishedAt: '2026-02-14',
    readTime: {
      uz: '6 daqiqa',
      ru: '6 минут',
      en: '6 min read',
      tg: '6 daqiqa',
    },
    categorySlug: 'ilm-fan',
    tags: {
      uz: ['Samarqand', 'Astronomiya', 'Ulug‘bek'],
      ru: ['Самарканд', 'Астрономия', 'Улугбек'],
      en: ['Samarkand', 'Astronomy', 'Ulugh Beg'],
      tg: ['Samarqand', 'Sitorashinosī', 'Ulughbek'],
    },
    imageUrl: ULUGBEK_OBSERVATORY_IMG,
    featured: true,
    relatedFigureSlugs: ['mirzo-ulugbek', 'ahmad-al-fargoniy', 'abu-rayhon-beruniy'],
  },
  {
    id: 'art-2',
    slug: 'samarqand-qogoz-va-qolyozmalari',
    title: {
      uz: 'Samarqand qog‘ozi va Temuriylar qo‘lyozma madaniyati',
      ru: 'Самаркандская бумага и рукописная культура Тимуридов',
      en: 'Samarkand Paper and the Manuscript Culture of the Timurids',
      tg: 'Koghazi Samarqand va farhangi dastnavishoi Temuriyon',
    },
    excerpt: {
      uz: 'Tut daraxti po‘stlog‘idan tayyorlangan silliq va chidamli Samarqand qog‘ozi qanday qilib Ipak yo‘li bo‘ylab kitob san’atini rivojlantirdi?',
      ru: 'Как гладкая и долговечная бумага из коры шелковицы способствовала расцвету книжного искусства на Шёлковом пути?',
      en: 'How did smooth, resilient mulberry-bark paper from Samarkand elevate the art of the book along the Silk Road?',
      tg: 'Chiguna koghazi narmu ustuvori Samarqand az pūsti tūt san’ati kitobsoziro dar Rohi abreshim rushd dod?',
    },
    content: {
      uz: [
        'O‘rta asrlarda Samarqand qog‘ozi o‘zining silliq yuzasi, siyohni yoymasligi va asrlar davomida sarg‘aymasligi bilan Sharq va G‘arb xattotlari orasida yuksak qadrlangan. Konigil ustaxonalarida suv tegirmonlari yordamida tayyorlangan bu qog‘ozlar muhim davlat hujjatlari va noyob qo‘lyozmalar uchun asosiy vosita bo‘lgan.',
        'Temuriylar davrida Samarqand va Hirotdagi kitobot ustaxonalari xattot, muzahhib, naqqosh va muqovasoz ustalarni birlashtirgan. Lapis lazuli (lojuvard) bo‘yog‘i va nozik oltin hal bilan bezatilgan sahifalar nafaqat bilim tashuvchi, balki yuksak badiiy asar sifatida yaratilgan.',
        'Bugungi kunda O‘zbekiston va dunyoning yirik muzeylarida saqlanayotgan minglab qo‘lyozmalar o‘sha davr kitobxonlik va arxiv madaniyatining naqadar yuksak bo‘lganini yaqqol tasdiqlaydi.',
      ],
      ru: [
        'В средние века самаркандская бумага высоко ценилась каллиграфами Востока и Запада за гладкость, прочность и способность сохранять чернила без растекания. В мастерских Конигила её производили с помощью водяных мельниц для государственных документов и ценных рукописей.',
        'В эпоху Тимуридов книжные мастерские (китабхане) Самарканда и Герата объединяли каллиграфов, позолотчиков, художников-миниатюристов и переплётчиков. Страницы, украшенные лазуритом и тонким сусальным золотом, становились произведениями искусства.',
        'Тысячи рукописей, сохранившихся в собраниях Узбекистана и ведущих музеях мира, наглядно свидетельствуют о высочайшем уровне книжной и архивной культуры того времени.',
      ],
      en: [
        'Throughout the medieval world, Samarkand paper was prized by scribes from the Mediterranean to South Asia for its silky finish, resistance to ink bleed, and remarkable longevity. Powered by waterwheels in workshops such as Konigil, papermakers produced sheets suited to royal edicts and treasured literary volumes.',
        'Under the Timurids, court scriptoria (kitabkhanas) in Samarkand and Herat brought together calligraphers, illuminators, painters, and bookbinders. Folios painted with lapis lazuli pigment and burnished gold served simultaneously as vessels of scholarship and fine works of art.',
        'Thousands of surviving manuscripts housed in Uzbekistan and major international collections attest to the sophistication of that bookmaking and archival tradition.',
      ],
      tg: [
        'Dar asrhoi miyona koghazi Samarqand bo ruyi narm, pakhsh nashudani siyohī va zard nashudanash bayni khattotoni Sharqu Gharb qadru manzilati baland dosht. Dar ustakhonahoi Konigil on bo yorii osiyobhoi obī baroi hujjathoi davlatī va dastnavishoi nodir tahiya meshud.',
        'Dar davrai Temuriyon kitobkhonahoi Samarqand va Hirot khattoton, muzahhibon, naqqoshon va muqovasozonro muttahid mekardand. Sahifahoi bo rangi lojuvard va tillo orostashuda asarhoi balandi hunarī ba shumor meraftand.',
        'Hazorho dastnavise, ki imrūz dar Ūzbekiston va muzeyhoi buzurgī jahon nigohdorī meshavand, az farhangi peshraftai kitobkhonī va boygonii on davra guvohī medihand.',
      ],
    },
    author: 'Ma’sudbek',
    publishedAt: '2026-01-29',
    readTime: {
      uz: '5 daqiqa',
      ru: '5 минут',
      en: '5 min read',
      tg: '5 daqiqa',
    },
    categorySlug: 'ipak-yoli',
    tags: {
      uz: ['Qo‘lyozma', 'Temuriylar', 'Madaniyat'],
      ru: ['Рукописи', 'Тимуриды', 'Культура'],
      en: ['Manuscripts', 'Timurids', 'Culture'],
      tg: ['Dastnavisho', 'Temuriyon', 'Farhang'],
    },
    imageUrl: SILK_ROAD_MANUSCRIPT_IMG,
    featured: true,
    relatedFigureSlugs: ['alisher-navoiy', 'amir-temur'],
  },
  {
    id: 'art-3',
    slug: 'amir-temur-diplomatiyasi',
    title: {
      uz: 'Amir Temur diplomatiyasi: Samarqanddan Yevropa saroylarigacha',
      ru: 'Дипломатия Амира Тимура: от Самарканда до европейских дворов',
      en: 'Diplomacy of Amir Temur: From Samarkand to the Courts of Europe',
      tg: 'Diplomatiyai Amir Temur: az Samarqand to darborhoi Avrupo',
    },
    excerpt: {
      uz: 'XIV asr oxiri va XV asr boshlarida Temuriylar saltanati bilan Kastiliya, Fransiya va Angliya o‘rtasidagi rasmiy maktublar nimadan dalolat beradi?',
      ru: 'О чём свидетельствует официальная переписка державы Тимуридов с Кастилией, Францией и Англией на рубеже XIV–XV веков?',
      en: 'What do official letters exchanged between Samarkand and the courts of Castile, France, and England reveal about turn-of-the-century diplomacy?',
      tg: 'Nomahoi rasmii bayni saltanati Temuriyon va Kastiliya, Faronsa va Angliya az chī guvohī medihand?',
    },
    content: {
      uz: [
        'Amir Temur tashqi siyosatda faqat harbiy salohiyatga emas, balki muntazam elchilik va savdo aloqalariga ham tayangan. Uning Fransiya qiroli Karl VI, Angliya qiroli Genrix IV va Kastiliya hukmdori Genrix III bilan yozishmalari tarixiy arxivlarda saqlanib qolgan.',
        '1404-yilda Samarqandga kelgan Kastiliya elchisi Ruy Gonsales de Klavixo o‘z kundaligida shahar bozorlarining boyligi, bog‘larning ko‘rkamligi va davlat tartibini batafsil tasvirlab qoldirgan. Uning yozuvlari Samarqandning xalqaro savdo markazi sifatidagi o‘rnini yorqin ochib beradi.',
        'Bu diplomatik muloqotlar Buyuk Ipak yo‘lida karvonlar xavfsizligini ta’minlash va Sharq-G‘arb madaniy almashinuvini kengaytirishda muhim rol o‘ynagan.',
      ],
      ru: [
        'Во внешней политике Амир Тимур опирался не только на военную мощь, но и на регулярную дипломатию и торговые соглашения. В европейских архивах сохранилась его переписка с королём Франции Карлом VI, королём Англии Генрихом IV и правителем Кастилии Энрике III.',
        'Кастильский посол Руй Гонсалес де Клавихо, посетивший Самарканд в 1404 году, подробно описал в дневнике богатство городских базаров, красоту садов и порядок государственного управления.',
        'Эта дипломатия способствовала безопасности караванов на Великом шёлковом пути и расширению культурного диалога между Востоком и Западом.',
      ],
      en: [
        'In foreign policy, Amir Temur relied not only on military strategy but also on sustained embassy correspondence and commercial treaties. Archives still preserve letters exchanged with Charles VI of France, Henry IV of England, and Henry III of Castile.',
        'In 1404, the Castilian envoy Ruy González de Clavijo recorded a vivid travel account of Samarkand, praising its thriving bazaars, terraced gardens, cosmopolitan crafts, and organized administration.',
        'These diplomatic channels reinforced caravan safety across the Silk Road and broadened cultural and commercial links between Central Asia and Europe.',
      ],
      tg: [
        'Amir Temur dar siyosati khorijī na tanho ba nerūi harbī, balki ba safirī va robitahoi tijoratī niz takya mekard. Nomahoi ū bo shohi Faronsa Karl VI, shohi Angliya Genrikh IV va hokimi Kastiliya Genrikh III dar boygonihoi ta’rikhī mahfuzand.',
        'Safiri Kastiliya Ruy Gonsales de Klavikho, ki soli 1404 ba Samarqand omada bud, dar rūznomai khud boygarii bozorho, zeboii boghho va nizomi davlatro mufassal tasvir kardaast.',
        'In muloqothoi diplomatī dar ta’mini amniyati korvonho dar Rohi buzurgī abreshim va gustarishi robitahoi Sharqu Gharb naqshi muhim bozidand.',
      ],
    },
    author: 'Ma’sudbek',
    publishedAt: '2026-01-12',
    readTime: {
      uz: '7 daqiqa',
      ru: '7 минут',
      en: '7 min read',
      tg: '7 daqiqa',
    },
    categorySlug: 'davlatchilik',
    tags: {
      uz: ['Diplomatiya', 'Amir Temur', 'Klavixo'],
      ru: ['Дипломатия', 'Амир Тимур', 'Клавихо'],
      en: ['Diplomacy', 'Amir Temur', 'Clavijo'],
      tg: ['Diplomatiya', 'Amir Temur', 'Klavikho'],
    },
    imageUrl: HERO_SAMARKAND_IMG,
    featured: true,
    relatedFigureSlugs: ['amir-temur', 'zahiriddin-muhammad-bobur'],
  },
  {
    id: 'art-4',
    slug: 'ozbek-xazinasi-loyiha-falsafasi',
    title: {
      uz: 'Nega tarixiy xotirani zamonaviy raqamli shaklda asrash zarur?',
      ru: 'Зачем сохранять историческую память в современном цифровом формате?',
      en: 'Why Preserving Historical Memory in Digital Form Matters',
      tg: 'Charo hifzi khotirai ta’rikhī dar shakli raqamiyi muosir zarur ast?',
    },
    excerpt: {
      uz: 'Tarixiy bilim, kutubxona va xaritalarni ishonchli, tushunarli hamda xalqaro auditoriyaga ochiq raqamli formatda taqdim etish haqida.',
      ru: 'О том, как сделать исторические знания, книги и карты достоверными, понятными и доступными международной аудитории.',
      en: 'On presenting verified historical knowledge, curated books, and transparent cartography in a clear, accessible digital publishing space.',
      tg: 'Dar borai peshnihodi mu’tabar, fahmo va baynalmilalii donishhoi ta’rikhī, kitobho va kharitaho.',
    },
    content: {
      uz: [
        'Bugungi tezkor axborot davrida tarixiy manbalar ko‘pincha tarqoq, noaniq yoki eskirgan formatlarda uchraydi. O‘ZBEK XAZINASI loyihasining asosiy maqsadi — ishonchli tarixiy bilimlarni, sara kitoblarni va buyuk siymolar merosini zamonaviy, nafis va o‘qishga qulay makonda birlashtirishdir.',
        'Sodda tipografika, o‘zbek va temuriy geometrik naqshlarining me’yoriy uyg‘unligi hamda ko‘p tilli arxitektura tariximizni nafaqat vatandoshlarimiz, balki xorijiy tadqiqotchilar va o‘quvchilar uchun ham yaqinlashtiradi.',
        'Bu loyiha bir martalik sayt emas, balki doimiy boyib boruvchi mustaqil raqamli arxiv va nashriyot maydonidir.',
      ],
      ru: [
        'В эпоху быстрого информационного потока исторические источники часто оказываются разрозненными или представленными без проверки. Цель проекта O‘ZBEK XAZINASI — объединить достоверные знания, книги и биографии в удобном и строгом цифровом пространстве.',
        'Сдержанная типографика, уважительное использование геометрических орнаментов и полноценная многоязычная структура делают наследие Узбекистана доступным как соотечественникам, так и зарубежным читателям.',
        'Это не разовая страница, а постоянно пополняемый независимый цифровой архив и издательская площадка.',
      ],
      en: [
        'In an era of fleeting information, reliable historical references are frequently scattered, unattributed, or locked inside outdated formats. O‘ZBEK XAZINASI brings curated books, verified essays, biographies, and transparent maps together in a calm editorial space.',
        'Measured typography, restrained Timurid geometric cues, and a genuinely multilingual content architecture open Uzbekistan’s heritage to both domestic readers and international researchers.',
        'It is built not as a one-off website, but as a continuously growing independent digital archive and publishing project.',
      ],
      tg: [
        'Dar zamoni ittilooti tezrav manba’hoi ta’rikhī beshtar parokanda yo beduni sanjish ba nazar merasand. Maqsadi asosii O‘ZBEK XAZINASI muttahid kardani donishhoi mu’tabar, kitobhoi barguzida va merosi chehrahoi buzurg dar fazoi zebo va fahmo ast.',
        'Tipografikai soddavu nafis, naqshhoi handasii Temurī va sokhtori chandzabonī merosi Ūzbekistonro na tanho baroi hamvatanon, balki baroi khonandagoni khorijī niz nazdik mesozad.',
        'In loiha somonai yakmarta nest, balki boygonii mustaqil va minbari nashriyotie ast, ki payvasta ghanī meshavad.',
      ],
    },
    author: 'Ma’sudbek',
    publishedAt: '2025-12-20',
    readTime: {
      uz: '4 daqiqa',
      ru: '4 минуты',
      en: '4 min read',
      tg: '4 daqiqa',
    },
    categorySlug: 'temuriylar',
    tags: {
      uz: ['Loyiha', 'Raqamli meros', 'Arxiv'],
      ru: ['Проект', 'Цифровое наследие', 'Архив'],
      en: ['Project', 'Digital Heritage', 'Archive'],
      tg: ['Loiha', 'Merosi raqamī', 'Boygonī'],
    },
    imageUrl: FOUNDER_DESK_IMG,
    featured: false,
    relatedFigureSlugs: [],
  },
];
