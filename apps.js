/*
 * The list of apps on the page. To add a new app, copy one block and edit it.
 *   id       short code, unique
 *   path     where the app lives on this site (its GitHub Pages folder), with a slash at the end
 *   install  the app's own install page, relative to path ('' if it has none)
 *   icon     icon file, relative to path
 *   name     the app's name (same in every language)
 *   text     one or two plain sentences per language: ru, uk, en, he, ar
 * Keep texts factual: what the app does, no medical or health claims.
 */
window.APPS = [
  {
    id: 'kolo',
    path: '/kolo/',
    install: 'install.html',
    icon: 'icons/icon-192.png',
    name: 'Kolo',
    text: {
      ru: 'Подготовка к рождению ребёнка для двоих: блоки по темам, роддома рядом, проверенные источники.',
      uk: 'Підготовка до народження дитини для двох: блоки за темами, пологові поруч, перевірені джерела.',
      en: 'Getting ready for a baby, for both parents: topic modules, nearby maternity hospitals, reliable sources.',
      he: 'הכנה ללידה לשני ההורים: יחידות לפי נושאים, בתי חולים ליולדות בסביבה, מקורות מהימנים.',
      ar: 'الاستعداد لقدوم الطفل لكلا الوالدين: وحدات حسب المواضيع، مستشفيات ولادة قريبة، مصادر موثوقة.'
    }
  },
  {
    id: 'liftup',
    path: '/LiftUp-BellyDown/',
    install: 'install.html',
    icon: 'icon-192.svg',
    name: 'LiftUp BellyDown',
    text: {
      ru: 'Трекер силовых тренировок: программа 5/3/1 со штангой, подтягивания и брусья. Вес на каждый подход считается сам.',
      uk: 'Трекер силових тренувань: програма 5/3/1 зі штангою, підтягування й бруси. Вага на кожен підхід рахується сама.',
      en: 'A strength training tracker: the 5/3/1 barbell program, pull-ups and dips. The weight for every set is worked out for you.',
      he: 'מעקב אימוני כוח: תוכנית 5/3/1 עם מוט, מתח ומקבילים. המשקל לכל סט מחושב לבד.',
      ar: 'متتبع تمارين القوة: برنامج 5/3/1 بالبار، العقلة والمتوازي. يُحسب وزن كل مجموعة تلقائيًا.'
    }
  }
];
