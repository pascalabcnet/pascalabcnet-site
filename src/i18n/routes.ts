import type { Locale } from './ui';

const pairs: Record<string, string> = {
  '/': '/en/',
  '/screenshots/': '/en/screenshots/',
  '/articles/': '/en/articles/',
  '/articles/priorityqueue-dotnet10/': '/en/articles/priorityqueue-dotnet10/',
  '/articles/dijkstra/': '/en/articles/dijkstra/',
  '/articles/category/dotnet/': '/en/articles/category/dotnet/',
  '/articles/category/algorithms/': '/en/articles/category/algorithms/',
  '/news/': '/en/news/',
  '/news/2026-01-08-y-minutes/': '/en/news/2026-01-08-y-minutes/',
  '/news/2026-02-06-version-3-11-1/': '/en/news/2026-02-06-version-3-11-1/',
  '/news/2026-08-18-version-4-0/': '/en/news/2026-08-18-version-4-0/',
  '/news/2026-10-15-net10pack/': '/en/news/2026-10-15-net10pack/',
  '/news/2026-10-20-version-4-1/': '/en/news/2026-10-20-version-4-1/',
  '/news/2026-11-05-vscode-0-6-0/': '/en/news/2026-11-05-vscode-0-6-0/',
  '/news/2026-12-08-version-4-2/': '/en/news/2026-12-08-version-4-2/',
  '/about/': '/en/about/',
  '/roadmap/': '/en/roadmap/',
  '/previous-versions/': '/en/previous-versions/',
  '/ssyilki-dlya-skachivaniya/': '/en/downloads/',
  '/developers/': '/en/developers/',
  '/license/': '/en/license/',
  '/vscode/': '/en/vscode/',
  '/vscode/previous-versions/': '/en/vscode/previous-versions/',
  '/whats-new/': '/en/whats-new/',
  '/whats-new/pascalabcnet-4.2/': '/en/whats-new/pascalabcnet-4.2/',
  '/whats-new/pascalabcnet-4.1/': '/en/whats-new/pascalabcnet-4.1/',
  '/whats-new/pascalabcnet-4.0/': '/en/whats-new/pascalabcnet-4.0/'
};
const switchAliases: Record<string, string> = {
  '/downloads/': '/en/downloads/'
};

const slash = (path: string) => path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}/`;

export function localeRoute(pathname: string, locale: Locale) {
  const path = slash(pathname);
  if (locale === 'ru') return pairs[path] ?? switchAliases[path] ?? (path.startsWith('/news/') ? '/en/news/' : '/en/');
  return Object.entries(pairs).find(([, en]) => en === path)?.[0] ?? '/';
}

export function alternates(pathname: string) {
  const path = slash(pathname);
  if (pairs[path]) return { ru: path, en: pairs[path] };
  const ru = Object.entries(pairs).find(([, en]) => en === path)?.[0];
  return ru ? { ru, en: path } : null;
}
