const I18N = {
  ru: {
    hero: {
      eyebrow:"Ташкент, Узбекистан",
      title1:"Коммерческие AI-видео.",
      title2:"Снято <em class=\"accent\">взглядом оператора</em>.",
      sub:"Мы создаём рекламные видео для брендов, соединяя операторское мастерство (DoP) и AI-инструменты — опыт международных съёмок и локальный рынок Узбекистана в одном проекте.",
      scroll:"Листайте вниз"
    },
    team: {
      kicker:"Команда",
      title:"Люди, которые это делают",
      iskandar:{ tag:"Основатель IZI AI", role:"AI-специалист &amp; DoP", bio:"AI-специалист и режиссёр операторской постановки (DoP). Строит практику на международных, преимущественно европейских брендах. Знания и опыт получил в Европе, где на стыке классического кинопроизводства и AI-инструментов сформировал собственный подход к созданию премиальных рекламных видео." },
      mirolim:{ role:"Marketing &amp; Sales, основатель Octa Creative Agency", bio:"Маркетинг- и sales-специалист, основатель креативного агентства Octa Creative Agency. Опыт и знания в области маркетинга получил в Европе, а практику строит на узбекистанских брендах. Отвечает за продвижение, продажи и полное сопровождение студентов на протяжении всего курса — от первого урока до первого коммерческого проекта." }
    },
    links: {
      academyTitle:"Об академии",
      academyDesc:"Курсы, программа обучения и формат",
      collabDesc:"AI-продакшн для брендов: пакеты и цены"
    }
  },

  uz: {
    hero: {
      eyebrow:"Toshkent, O'zbekiston",
      title1:"Tijorat AI-videolari.",
      title2:"<em class=\"accent\">Operator nigohi</em> bilan suratga olingan.",
      sub:"Biz DoP mahorati va AI vositalarini birlashtirib, brendlar uchun reklama videolarini yaratamiz — xalqaro suratga olish tajribasi va O'zbekiston mahalliy bozori bitta loyihada.",
      scroll:"Pastga aylantiring"
    },
    team: {
      kicker:"Jamoa",
      title:"Buni amalga oshiradigan odamlar",
      iskandar:{ tag:"IZI AI asoschisi", role:"AI-mutaxassis &amp; DoP", bio:"AI-mutaxassis va operator-rejissyor (DoP). Amaliyotini xalqaro, asosan yevropalik brendlar asosida quradi. Bilim va tajribasini Yevropada orttirgan, u yerda klassik video ishlab chiqarish va AI vositalarini uyg'unlashtirib, premium reklama videolarini yaratish bo'yicha o'z uslubini shakllantirgan." },
      mirolim:{ role:"Marketing &amp; Sotuvlar, Octa Creative Agency asoschisi", bio:"Marketing va sotuvlar bo'yicha mutaxassis, Octa Creative Agency ijodiy agentligi asoschisi. Marketing sohasidagi bilim va tajribasini Yevropada orttirgan, amaliyotini esa o'zbekistonlik brendlar asosida quradi. Targ'ibot, sotuvlar va talabalarni butun kurs davomida — birinchi darsdan birinchi tijorat loyihasigacha — to'liq qo'llab-quvvatlashga javobgar." }
    },
    links: {
      academyTitle:"Akademiya haqida",
      academyDesc:"Kurslar, o'quv dasturi va format",
      collabDesc:"Brendlar uchun AI-prodakshn: paketlar va narxlar"
    }
  }
};

function i18nGet(lang, path){
  return path.split('.').reduce((obj, key) => (obj && obj[key] !== undefined) ? obj[key] : undefined, I18N[lang]);
}

function applyLanguage(lang){
  if(!I18N[lang]) lang = 'ru';
  document.documentElement.setAttribute('lang', lang === 'uz' ? 'uz' : 'ru');

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const value = i18nGet(lang, el.getAttribute('data-i18n'));
    if(value !== undefined) el.innerHTML = value;
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const value = i18nGet(lang, el.getAttribute('data-i18n-placeholder'));
    if(value !== undefined) el.setAttribute('placeholder', value);
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  localStorage.setItem('izi-lang', lang);
  window.__iziLang = lang;
}
