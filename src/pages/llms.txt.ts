import type { APIRoute } from 'astro';
import { getPosts, slugOf, type Post } from '../utils';
import { SITE, SITE_URL } from '../config';

// llms.txt — краткая карта сайта для ИИ-ассистентов и LLM-краулеров (llmstxt.org).
export const GET: APIRoute = async () => {
  const base = new URL(SITE_URL).href.replace(/\/$/, '');
  const ru: Post[] = await getPosts('ru');
  const en: Post[] = await getPosts('en');

  const lines = [
    `# ${SITE.author.ru} — личный сайт и блог`,
    '',
    `> ${SITE.author.ru} (${SITE.author.en}) — ${SITE.jobTitle.ru} в ${SITE.employer.name}, пишет о карьере, хакатонах и ИИ.`,
    '',
    '## Страницы',
    `- [Главная](${base}/ru/): кто такой, карьера и лента постов на русском.`,
    `- [Обо мне](${base}/ru/about/): биография, опыт и контакты.`,
    `- [English](${base}/en/): same site in English.`,
    `- [RSS](${base}/ru/rss.xml): лента постов.`,
    '',
    '## Посты на русском',
    ...ru.map(
      (p) => `- [${p.data.title}](${base}/ru/${slugOf(p)}/): ${p.data.description} (${p.data.date.toISOString().slice(0, 10)})`,
    ),
  ];

  if (en.length > 0) {
    lines.push(
      '',
      '## Posts in English',
      ...en.map(
        (p) => `- [${p.data.title}](${base}/en/${slugOf(p)}/): ${p.data.description} (${p.data.date.toISOString().slice(0, 10)})`,
      ),
    );
  }

  lines.push('', '## Контакты', `- Telegram: https://t.me/${SITE.telegram}`, `- GitHub: https://github.com/${SITE.github}`);

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
