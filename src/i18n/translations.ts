import { Language } from '../types/rentify';

export const TRANSLATIONS: Record<
  Language,
  {
    nav: {
      home: string;
      explore: string;
      categories: string;
      map: string;
      business: string;
      ai: string;
      howItWorks: string;
      pricing: string;
      help: string;
      dashboard: string;
      addListing: string;
      signIn: string;
      search: string;
    };
    hero: {
      kicker: string;
      headline: string;
      subtitle: string;
      searchPlaceholder: string;
      allCities: string;
      searchCta: string;
      exploreCta: string;
      listCta: string;
      statsAssets: string;
      statsCategories: string;
      statsCities: string;
      statsRating: string;
    };
    home: {
      categoriesTitle: string;
      categoriesSub: string;
      viewAllCategories: string;
      featuredTitle: string;
      featuredSub: string;
      exploreAll: string;
      howTitle: string;
      howSub: string;
      aiTitle: string;
      aiSub: string;
      aiCta: string;
      premiumTitle: string;
      premiumSub: string;
      businessTitle: string;
      businessSub: string;
      businessCta: string;
      trustTitle: string;
      trustSub: string;
      expressTitle: string;
      expressSub: string;
      guidesTitle: string;
      newsletterTitle: string;
      newsletterSub: string;
      newsletterPlaceholder: string;
      newsletterCta: string;
    };
    common: {
      perDay: string;
      perHour: string;
      perWeek: string;
      perMonth: string;
      verified: string;
      instantBook: string;
      delivery: string;
      deposit: string;
      reviews: string;
      noResults: string;
      resetFilters: string;
      back: string;
      sandboxBadge: string;
      close: string;
      save: string;
    };
  }
> = {
  en: {
    nav: {
      home: 'Home',
      explore: 'Explore',
      categories: 'Categories',
      map: 'Map',
      business: 'Business',
      ai: 'AI Center',
      howItWorks: 'How It Works',
      pricing: 'Pricing',
      help: 'Help',
      dashboard: 'Dashboard',
      addListing: 'List Asset',
      signIn: 'Sign In',
      search: 'Search',
    },
    hero: {
      kicker: 'Uzbekistan Rental Ecosystem',
      headline: 'Everything has a rental possibility.',
      subtitle:
        'Discover architectural residences, electric vehicles, cinema rigs, heavy machinery, and private spaces on one unified platform.',
      searchPlaceholder: 'Search penthouse, camera, excavator, studio...',
      allCities: 'All Uzbekistan',
      searchCta: 'Search',
      exploreCta: 'Explore catalog',
      listCta: 'List your asset',
      statsAssets: 'Curated assets',
      statsCategories: 'Verticals',
      statsCities: 'Regions active',
      statsRating: 'Avg. catalog rating',
    },
    home: {
      categoriesTitle: 'Twelve verticals. One ecosystem.',
      categoriesSub: 'Every category carries purpose-built specs, pricing units, and booking rules.',
      viewAllCategories: 'All 12 categories',
      featuredTitle: 'Featured editorial collection',
      featuredSub: 'Hand-selected residences, vehicles, cinema rigs, and commercial assets ready to reserve.',
      exploreAll: 'Browse full catalog',
      howTitle: 'Built for effortless handovers.',
      howSub: 'Scroll through the complete renter, owner, and enterprise booking lifecycle.',
      aiTitle: 'Describe your project. Rentify AI builds the kit.',
      aiSub:
        'Ask in plain language with your city, duration, and budget. Our server-side Gemini assistant matches real catalog listings and estimates fees transparently.',
      aiCta: 'Open AI Center',
      premiumTitle: 'Private & executive edition',
      premiumSub: 'Discreet access to flagship villas, dual-motor EVs, and turnkey production lofts.',
      businessTitle: 'Asset infrastructure for modern teams.',
      businessSub:
        'Replace rigid capital expenditure with flexible fleets, cost-center approvals, VAT invoicing, and dedicated account SLAs.',
      businessCta: 'Explore Business Portal',
      trustTitle: 'Trust, verification & clear agreements.',
      trustSub:
        'Transparent deposit terms, timestamped handover checklists, and role-gated dispute resolution designed around real-world accountability.',
      expressTitle: 'Rentify Express logistics',
      expressSub:
        'Door-to-door pickup and return scheduling across Tashkent and regional hubs—paired directly with booking windows.',
      guidesTitle: 'Editorial notes & guides',
      newsletterTitle: 'Stay ahead of new collections.',
      newsletterSub: 'Receive monthly dispatches on newly listed properties, fleets, and owner earnings guides.',
      newsletterPlaceholder: 'Enter your email address',
      newsletterCta: 'Subscribe',
    },
    common: {
      perDay: '/ day',
      perHour: '/ hr',
      perWeek: '/ wk',
      perMonth: '/ mo',
      verified: 'Verified',
      instantBook: 'Instant book',
      delivery: 'Express delivery',
      deposit: 'Refundable deposit',
      reviews: 'reviews',
      noResults: 'No assets match your current filters.',
      resetFilters: 'Reset filters',
      back: 'Back',
      sandboxBadge: 'Sandbox Preview',
      close: 'Close',
      save: 'Save',
    },
  },
  ru: {
    nav: {
      home: 'Главная',
      explore: 'Каталог',
      categories: 'Категории',
      map: 'Карта',
      business: 'Бизнес',
      ai: 'AI Центр',
      howItWorks: 'Как это работает',
      pricing: 'Тарифы',
      help: 'Помощь',
      dashboard: 'Кабинет',
      addListing: 'Разместить',
      signIn: 'Войти',
      search: 'Поиск',
    },
    hero: {
      kicker: 'Экосистема аренды Узбекистана',
      headline: 'Всё можно взять в аренду.',
      subtitle:
        'Архитектурные резиденции, электромобили, кинокамеры, спецтехника и частные пространства на единой платформе.',
      searchPlaceholder: 'Пентхаус, камера, экскаватор, студия...',
      allCities: 'Весь Узбекистан',
      searchCta: 'Найти',
      exploreCta: 'Открыть каталог',
      listCta: 'Сдать актив',
      statsAssets: 'Активов в каталоге',
      statsCategories: 'Направлений',
      statsCities: 'Регионов',
      statsRating: 'Средний рейтинг',
    },
    home: {
      categoriesTitle: 'Двенадцать направлений. Одна система.',
      categoriesSub: 'Для каждой категории настроены свои характеристики, единицы тарификации и правила.',
      viewAllCategories: 'Все 12 категорий',
      featuredTitle: 'Избранная коллекция',
      featuredSub: 'Отобранные резиденции, автомобили, кинотехника и коммерческие активы.',
      exploreAll: 'Весь каталог',
      howTitle: 'Продуманный путь от поиска до возврата.',
      howSub: 'Как устроен процесс аренды для клиентов, владельцев и корпоративных команд.',
      aiTitle: 'Опишите задачу — Rentify AI подберёт комплект.',
      aiSub:
        'Напишите город, срок и бюджет естественным языком. Ассистент Gemini сопоставит реальные объявления каталога и рассчитает смету.',
      aiCta: 'Открыть AI Центр',
      premiumTitle: 'Коллекция Private & Executive',
      premiumSub: 'Доступ к флагманским виллам, электроседанам и архитектурным студиям.',
      businessTitle: 'Инфраструктура аренды для бизнеса.',
      businessSub:
        'Гибкие автопарки, согласования по центрам затрат, счета с НДС и персональный SLA вместо крупных закупок.',
      businessCta: 'Портал для бизнеса',
      trustTitle: 'Доверие, проверка и понятные договоры.',
      trustSub:
        'Прозрачные условия депозита, цифровые чек-листы приёма-передачи и защита обеих сторон.',
      expressTitle: 'Логистика Rentify Express',
      expressSub: 'Доставка и обратный забор активов по Ташкенту и регионам точно ко времени бронирования.',
      guidesTitle: 'Гиды и материалы',
      newsletterTitle: 'Новые коллекции и обзоры.',
      newsletterSub: 'Ежемесячная подборка новых резиденций, автопарков и советов для владельцев.',
      newsletterPlaceholder: 'Ваш email',
      newsletterCta: 'Подписаться',
    },
    common: {
      perDay: '/ день',
      perHour: '/ час',
      perWeek: '/ нед',
      perMonth: '/ мес',
      verified: 'Проверен',
      instantBook: 'Мгновенная бронь',
      delivery: 'Express-доставка',
      deposit: 'Возвратный депозит',
      reviews: 'отзывов',
      noResults: 'По заданным фильтрам ничего не найдено.',
      resetFilters: 'Сбросить фильтры',
      back: 'Назад',
      sandboxBadge: 'Песочница',
      close: 'Закрыть',
      save: 'Сохранить',
    },
  },
  uz: {
    nav: {
      home: 'Bosh sahifa',
      explore: 'Katalog',
      categories: 'Kategoriyalar',
      map: 'Xarita',
      business: 'Biznes',
      ai: 'AI Markaz',
      howItWorks: 'Qanday ishlaydi',
      pricing: 'Tariflar',
      help: 'Yordam',
      dashboard: 'Kabinet',
      addListing: 'Eʼlon berish',
      signIn: 'Kirish',
      search: 'Qidiruv',
    },
    hero: {
      kicker: 'Oʻzbekiston ijara ekotizimi',
      headline: 'Har bir narsani ijaraga olish mumkin.',
      subtitle:
        'Zamonaviy turar joylar, elektromobillar, kinokameralar, ogʻir texnika va ijodiy makonlar — barcha imkoniyat bir platformada.',
      searchPlaceholder: 'Pentxaus, kamera, ekskavator, studiya...',
      allCities: 'Butun Oʻzbekiston',
      searchCta: 'Qidirish',
      exploreCta: 'Katalogni koʻrish',
      listCta: 'Aktiv joylashtirish',
      statsAssets: 'Tanlangan aktivlar',
      statsCategories: 'Yoʻnalishlar',
      statsCities: 'Hududlar',
      statsRating: 'Oʻrtacha reyting',
    },
    home: {
      categoriesTitle: 'Oʻn ikki yoʻnalish. Yagona ekotizim.',
      categoriesSub: 'Har bir kategoriya uchun alohida texnik xususiyatlar, tariflar va bron qoidalari.',
      viewAllCategories: 'Barcha 12 kategoriya',
      featuredTitle: 'Tanlangan kolleksiya',
      featuredSub: 'Bron qilishga tayyor saralangan uylar, avtomobillar, kino va tijorat aktivlari.',
      exploreAll: 'Toʻliq katalog',
      howTitle: 'Topshirishdan qaytarguncha qulay.',
      howSub: 'Ijarachi, mulk egasi va korporativ jamoalar uchun yagona tizim.',
      aiTitle: 'Loyihangizni yozing — Rentify AI yigʻib beradi.',
      aiSub:
        'Shahar, muddat va byudjetingizni oddiy tilda kiriting. Gemini yordamchisi real katalog aktivlarini moslashtirib, taxminiy smetani hisoblaydi.',
      aiCta: 'AI Markazni ochish',
      premiumTitle: 'Private & Executive kolleksiyasi',
      premiumSub: 'Flagman villalar, elektr sedanlar va ijodiy loftlarga qulay kirish.',
      businessTitle: 'Zamonaviy jamoalar uchun ijara infratuzilmasi.',
      businessSub:
        'Katta xaridlar oʻrniga moslashuvchan avtopark, QQS hisob-fakturalari va SLA qoʻllab-quvvatlash.',
      businessCta: 'Biznes portalini koʻrish',
      trustTitle: 'Ishonch, tekshiruv va aniq shartnomalar.',
      trustSub:
        'Shaffof depozit shartlari, raqamli topshirish roʻyxatlari va nizolarni hal qilish tartibi.',
      expressTitle: 'Rentify Express yetkazib berish',
      expressSub: 'Toshkent va hududlar boʻylab bron vaqtiga mos eshikdan-eshikkacha yetkazish.',
      guidesTitle: 'Maqolalar va qoʻllanmalar',
      newsletterTitle: 'Yangi kolleksiyalardan xabardor boʻling.',
      newsletterSub: 'Yangi obyektlar, avtoparklar va egalar uchun foydali tavsiyalar.',
      newsletterPlaceholder: 'Email manzilingiz',
      newsletterCta: 'Obuna boʻlish',
    },
    common: {
      perDay: '/ kun',
      perHour: '/ soat',
      perWeek: '/ hafta',
      perMonth: '/ oy',
      verified: 'Tasdiqlangan',
      instantBook: 'Tezkor bron',
      delivery: 'Express yetkazish',
      deposit: 'Qaytariladigan depozit',
      reviews: 'sharhlar',
      noResults: 'Joriy filtrlarga mos aktiv topilmadi.',
      resetFilters: 'Filtrlarni tozalash',
      back: 'Orqaga',
      sandboxBadge: 'Sinov rejimi',
      close: 'Yopish',
      save: 'Saqlash',
    },
  },
};

export function formatUZS(amount: number): string {
  const formatted = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  })
    .format(Math.round(amount))
    .replace(/,/g, ' ');
  return `${formatted} UZS`;
}

export function formatShortUZS(amount: number): string {
  if (amount >= 1_000_000) {
    const val = (amount / 1_000_000).toFixed(amount % 1_000_000 === 0 ? 0 : 1);
    return `${val}M UZS`;
  }
  if (amount >= 1_000) {
    return `${Math.round(amount / 1_000)}K UZS`;
  }
  return `${amount} UZS`;
}

export function daysBetween(start: string, end: string): number {
  const s = new Date(start);
  const e = new Date(end);
  if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime())) return 1;
  const diff = Math.round((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(1, diff);
}

export function datesOverlap(
  aStart: string,
  aEnd: string,
  bStart: string,
  bEnd: string,
): boolean {
  return aStart < bEnd && bStart < aEnd;
}
