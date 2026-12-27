import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '@/i18n';

export function contentSlug(id: string): string {
  return id.replace(/^[^/]+\//, '');
}

export async function getProjects(locale: Locale): Promise<CollectionEntry<'project'>[]> {
  const projects = await getCollection('project', ({ data }) => data.lang === locale);
  return projects.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getProjectSkills(project: CollectionEntry<'project'>): Promise<CollectionEntry<'skill'>[]> {
  return getSkills(project.data.lang, project.data.pageTags);
}

export async function getToolkit(locale: Locale): Promise<CollectionEntry<'skill'>[]> {
  return getCollection('skill', ({ data }) => data.lang === locale && data.feed);
}

export async function getExperiences(locale: Locale): Promise<CollectionEntry<'experience'>[]> {
  const experiences = await getCollection('experience', ({ data }) => data.lang === locale);
  return experiences.sort((a, b) => a.data.order - b.data.order);
}

export async function getEducation(locale: Locale): Promise<CollectionEntry<'university'>[]> {
  return getCollection('university', ({ data }) => data.lang === locale);
}

export async function getCertifications(locale: Locale): Promise<CollectionEntry<'certification'>[]> {
  const certifications = await getCollection('certification', ({ data }) => data.lang === locale);
  return certifications.sort((a, b) => Number(b.data.date) - Number(a.data.date));
}

export async function getSkills(locale: Locale, slugs: readonly string[]): Promise<CollectionEntry<'skill'>[]> {
  const skills = await getCollection('skill', ({ data }) => data.lang === locale);
  return slugs.map((slug) => {
    const skill = skills.find(({ id }) => contentSlug(id) === slug);
    if (!skill) throw new Error(`Unknown skill "${slug}"`);
    return skill;
  });
}
