export const SITE_URL = 'https://karok201.github.io/blog/';

export const SITE = {
  logo: 'babich',
  author: { ru: 'Никита Бабиченко', en: 'Nikita Babichenko' },
  // Ник в Telegram без @. Пусто — кнопка в шапке скрыта.
  telegram: 'babichweb',
  github: 'karok201',
  jobTitle: { ru: 'Senior-разработчик', en: 'Senior software developer' },
  employer: { name: 'Lachestry', url: 'https://lachestry.com' },
  tagline: { ru: 'Разработчик · хакатоны · ИИ', en: 'Developer · hackathons · AI' },
  description: {
    ru: 'Никита Бабиченко — senior-разработчик в Lachestry, капитан команды «Хардкод» на хакатонах. Пишет о разработке, хакатонах и ИИ.',
    en: 'Nikita Babichenko — senior software developer at Lachestry, captain of the Hardcode hackathon team. Notes on development, hackathons and AI.',
  },
};

export const LANGS = ['ru', 'en'] as const;
export type Lang = (typeof LANGS)[number];

export const T = {
  ru: {
    blog: 'Посты',
    blogTitle: 'Блог',
    blogLead: 'Мысли о жизни, работе и ИИ.',
    back: 'Назад',
    min: 'мин',
    empty: 'Постов пока нет.',
    otherLang: 'Read in English',
    about: 'Об авторе',
    privacy: 'Политика конфиденциальности',
    career: 'Карьера',
    hackathons: 'Хакатоны',
    hackLead: 'С командой «Хардкод», где я капитан.',
    write: 'Написать в Telegram',
  },
  en: {
    blog: 'Posts',
    blogTitle: 'Blog',
    blogLead: 'Thoughts on life, work and AI.',
    back: 'Back',
    min: 'min',
    empty: 'No posts yet.',
    otherLang: 'Читать на русском',
    about: 'About',
    privacy: 'Privacy Policy',
    career: 'Career',
    hackathons: 'Hackathons',
    hackLead: 'With the Hardcode team, which I captain.',
    write: 'Message me on Telegram',
  },
} as const;
