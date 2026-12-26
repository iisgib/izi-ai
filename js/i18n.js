const TG_URL = 'https://t.me/izicreatesbot'; // «Заказать»; «Связаться» ведёт на t.me/izicreates

const I18N = {
  ru: {
    meta: { title:"IZI AI — коммерческие AI-видео, снятые взглядом режиссёра" },
    common: {
      back:"← На главную",
      collab:"Сотрудничество",
      phoneLabel:"Телефон · Ташкент",
      write:"Написать",
      callAria:"Позвонить"
    },
    hero: {
      title1:"Коммерческие AI-видео.",
      title2:"Снято <em class=\"accent\">взглядом режиссёра</em>.",
      sub:"Мы создаём рекламные видео для брендов, соединяя режиссёрское видение и AI-инструменты — опыт международных съёмок и локальный рынок Узбекистана в одном проекте.",
      scroll:"Листайте вниз",
      cta1:"Связаться", cta2:"Смотреть работы", cta3:"Услуги"
    },
    team: {
      kicker:"Команда",
      title:"Кто стоит за IZI Creates",
      iskandar:{ tag:"Основатель IZI Creates", role:"AI-специалист &amp; DoP", bio:"AI-специалист и режиссёр операторской постановки (DoP). Строит практику на международных, преимущественно европейских брендах. Знания и опыт получил в Европе, где на стыке классического кинопроизводства и AI-инструментов сформировал собственный подход к созданию премиальных рекламных видео." },
      shox:{ tag:"Сооснователь IZI Creates", role:"Продюсер &amp; руководитель проектов", kicker:"Портфолио · Shox", bio:"Два года в Unite Agency — агентстве маркетинга и SMM: работал с бизнесом от ресторанов и туризма до производства и строительства, поэтому знает, какой видеоконтент работает на бизнес. Продюсер музыкальных клипов и директор лейбла Number Nine Music. В IZI Creates ведёт проекты с клиентами на всех этапах и отвечает за качество результата — от рекламного ролика до клипа." }
    },
    portfolio: {
      kicker:"Портфолио",
      title:"Работы по индустриям",
      open:"Смотреть работы",
      close:"Закрыть", prev:"Назад", next:"Вперёд", sound:"Звук",
      horeca:"HoReCa", jewellery:"Ювелирные изделия", cars:"Авто", construction:"Строительство", fashion:"Мода",
      series:"Сериалы", music:"Музыкальные клипы", parfum:"Парфюмерия", skincare:"Уход за кожей", technology:"Технологии", branding:"Брендинг", cartoons:"Мультфильмы"
    },
    ba: { kicker:"Режиссёрский взгляд", title:"Тот же кадр. Другой взгляд.", sub:"Потяните ползунок: слева превиз из Blender, справа финальный кадр после света, цвета и AI-обработки.", before:"Превиз в Blender", after:"Финальный кадр", aria:"Сравнение до и после" },
    nav: { about:"О нас", services:"Услуги", home:"Главная" },
    links: {
      collabDesc:"AI-продакшн для брендов: пакеты и цены"
    }
  },

  uz: {
    meta: { title:"IZI AI — rejissyor nigohi bilan suratga olingan tijorat AI-videolari" },
    common: {
      back:"← Bosh sahifa",
      collab:"Hamkorlik",
      phoneLabel:"Telefon · Toshkent",
      write:"Yozish",
      callAria:"Qo'ng'iroq qilish"
    },
    hero: {
      title1:"Tijorat AI-videolari.",
      title2:"<em class=\"accent\">Rejissyor nigohi</em> bilan suratga olingan.",
      sub:"Biz rejissyor ko'rinishi va AI vositalarini birlashtirib, brendlar uchun reklama videolarini yaratamiz — xalqaro suratga olish tajribasi va O'zbekiston mahalliy bozori bitta loyihada.",
      scroll:"Pastga aylantiring",
      cta1:"Bog’lanish", cta2:"Ishlarni ko’rish", cta3:"Xizmatlar"
    },
    team: {
      kicker:"Jamoa",
      title:"IZI Creates ortida kim turadi",
      iskandar:{ tag:"IZI Creates asoschisi", role:"AI-mutaxassis &amp; DoP", bio:"AI-mutaxassis va operator-rejissyor (DoP). Amaliyotini xalqaro, asosan yevropalik brendlar asosida quradi. Bilim va tajribasini Yevropada orttirgan, u yerda klassik video ishlab chiqarish va AI vositalarini uyg'unlashtirib, premium reklama videolarini yaratish bo'yicha o'z uslubini shakllantirgan." },
      shox:{ tag:"IZI Creates hammuassisi", role:"Prodyuser &amp; loyiha rahbari", kicker:"Portfolio · Shox", bio:"Unite Agency marketing va SMM agentligida ikki yil ishlagan: restoran va turizmdan tortib ishlab chiqarish va qurilishgacha turli sohadagi biznes bilan ishlagan, shu sababli biznes uchun qanday video kontent ishlashini yaxshi biladi. Musiqiy klip prodyuseri va Number Nine Music leybli direktori. IZI Creates'da mijozlar loyihalarini barcha bosqichlarda olib boradi va natija sifatiga javob beradi — reklama rolikidan musiqiy klipgacha." }
    },
    portfolio: {
      kicker:"Portfolio",
      title:"Sohalar bo'yicha ishlar",
      open:"Ishlarni ko'rish",
      close:"Yopish", prev:"Orqaga", next:"Oldinga", sound:"Ovoz",
      horeca:"HoReCa", jewellery:"Zargarlik buyumlari", cars:"Avtomobillar", construction:"Qurilish", fashion:"Moda",
      series:"Seriallar", music:"Musiqiy klip", parfum:"Parfyumeriya", skincare:"Teri parvarishi", technology:"Texnologiya", branding:"Brending", cartoons:"Multfilmlar"
    },
    ba: { kicker:"Rejissyor nigohi", title:"Bir xil kadr. Boshqa nigoh.", sub:"Slayderni suring: chapda Blender previz, o’ngda yorug’lik, rang va AI-ishlovdan keyingi yakuniy kadr.", before:"Blender previz", after:"Yakuniy kadr", aria:"Oldin va keyin taqqoslash" },
    nav: { about:"Biz haqimizda", services:"Xizmatlar", home:"Bosh sahifa" },
    links: {
      collabDesc:"Brendlar uchun AI-prodakshn: paketlar va narxlar"
    }
  },

  en: {
    meta: { title:"IZI AI — commercial AI videos shot through a director's eye" },
    common: {
      back:"← Home",
      collab:"Collaboration",
      phoneLabel:"Phone · Tashkent",
      write:"Message",
      callAria:"Call us"
    },
    hero: {
      title1:"Commercial AI videos.",
      title2:"Shot through a <em class=\"accent\">director's eye</em>.",
      sub:"We create advertising videos for brands, combining a director's vision with AI tools — international shoot experience and the local Uzbekistan market in one project.",
      scroll:"Scroll down",
      cta1:"Contact us", cta2:"View work", cta3:"Services"
    },
    team: {
      kicker:"Team",
      title:"Who's behind IZI Creates",
      iskandar:{ tag:"Founder of IZI Creates", role:"AI specialist &amp; DoP", bio:"AI specialist and director of photography (DoP). Builds his practice on international, mainly European brands. Gained his knowledge and experience in Europe, where at the crossroads of classic filmmaking and AI tools he developed his own approach to creating premium advertising videos." },
      shox:{ tag:"Co-founder of IZI Creates", role:"Producer &amp; project lead", kicker:"Portfolio · Shox", bio:"Two years at Unite Agency, a marketing and SMM agency: worked with businesses from restaurants and tourism to manufacturing and construction, so he knows which video content works for business. Music video producer and director of the Number Nine Music label. At IZI Creates he leads client projects at every stage and owns the quality of the result — from a commercial to a music video." }
    },
    portfolio: {
      kicker:"Portfolio",
      title:"Work by industry",
      open:"View work",
      close:"Close", prev:"Previous", next:"Next", sound:"Sound",
      horeca:"HoReCa", jewellery:"Jewellery", cars:"Cars", construction:"Construction", fashion:"Fashion",
      series:"Series", music:"Music Video", parfum:"Perfume", skincare:"Skincare", technology:"Technology", branding:"Branding", cartoons:"Cartoons"
    },
    ba: { kicker:"Director’s eye", title:"Same frame. Different eye.", sub:"Drag the slider: the Blender previz on the left, the final frame after light, colour and AI on the right.", before:"Blender previz", after:"Final frame", aria:"Before and after comparison" },
    nav: { about:"About", services:"Services", home:"Home" },
    links: {
      collabDesc:"AI production for brands: packages and prices"
    }
  }
};

function i18nGet(lang, path){
  return path.split('.').reduce((obj, key) => (obj && obj[key] !== undefined) ? obj[key] : undefined, I18N[lang]);
}

function applyLanguage(lang){
  if(!I18N[lang]) lang = 'ru';
  document.documentElement.setAttribute('lang', lang);

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const value = i18nGet(lang, el.getAttribute('data-i18n'));
    if(value !== undefined) el.innerHTML = value;
  });

  document.querySelectorAll('[data-i18n-list]').forEach(el => {
    const items = i18nGet(lang, el.getAttribute('data-i18n-list'));
    if(Array.isArray(items)) el.innerHTML = items.map(item => `<li>${item}</li>`).join('');
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const value = i18nGet(lang, el.getAttribute('data-i18n-placeholder'));
    if(value !== undefined) el.setAttribute('placeholder', value);
  });

  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const value = i18nGet(lang, el.getAttribute('data-i18n-aria'));
    if(value !== undefined) el.setAttribute('aria-label', value);
  });

  document.querySelectorAll('[data-wa-key]').forEach(el => {
    el.setAttribute('href', TG_URL);
  });

  const titleKey = document.body.getAttribute('data-title-key');
  const title = titleKey && i18nGet(lang, titleKey);
  if(title) document.title = title;

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  try { localStorage.setItem('izi-lang', lang); } catch (e) {}
  window.__iziLang = lang;
  document.dispatchEvent(new CustomEvent('izi:lang', { detail: lang }));
}

function initLanguage(){
  let saved = null;
  try { saved = localStorage.getItem('izi-lang'); } catch (e) {}
  applyLanguage(saved || (navigator.language && navigator.language.toLowerCase().startsWith('uz') ? 'uz' : 'ru'));
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-lang')));
  });
}
