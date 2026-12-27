import type { CollectionEntry } from 'astro:content';
import portrait from '@/assets/portfolio_img.webp';
import { localizePath, useTranslations, type Locale } from '@/i18n';
import { github, linkedin, name } from '@/lib/const';
import { contentSlug } from '@/lib/content';

export type Schema = Record<string, unknown>;

const url = (path: string) => new URL(path, import.meta.env.SITE).href;
const person = { '@id': url('/#person') };
const website = { '@id': url('/#website') };
const projectUrl = ({ id, data }: CollectionEntry<'project'>) =>
  url(localizePath(`/projects/${contentSlug(id)}`, data.lang));

export function personSchema(locale: Locale): Schema {
  const t = useTranslations(locale);
  return {
    '@type': 'Person',
    ...person,
    name,
    url: url(localizePath('/about', locale)),
    image: url(portrait.src),
    jobTitle: t('profile.role'),
    description: t('meta.description'),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'San Carlos de Bariloche',
      addressRegion: 'Río Negro',
      addressCountry: 'AR',
    },
    sameAs: [linkedin, github],
  };
}

export function websiteSchema(locale: Locale): Schema {
  return {
    '@type': 'WebSite',
    ...website,
    name,
    url: url('/'),
    description: useTranslations(locale)('meta.description'),
    inLanguage: locale,
    publisher: person,
  };
}

export function profileSchema(locale: Locale): Schema {
  return {
    '@type': 'ProfilePage',
    url: url(localizePath('/about', locale)),
    inLanguage: locale,
    mainEntity: person,
  };
}

export function projectSchema(project: CollectionEntry<'project'>): Schema {
  const { title, description, date, lang, cover } = project.data;
  return {
    '@type': 'CreativeWork',
    name: title,
    description,
    url: projectUrl(project),
    ...(cover && { image: url(cover.src.src) }),
    dateCreated: date.toISOString().slice(0, 10),
    inLanguage: lang,
    creator: person,
  };
}

export function breadcrumbSchema(project: CollectionEntry<'project'>): Schema {
  const { title, lang } = project.data;
  const t = useTranslations(lang);
  const items = [
    { name: t('nav.home'), item: url(localizePath('/', lang)) },
    { name: t('nav.projects'), item: url(localizePath('/projects', lang)) },
    { name: title, item: projectUrl(project) },
  ];
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, ...item })),
  };
}
