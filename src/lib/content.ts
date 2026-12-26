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
  const skills = await getCollection('skill', ({ data }) => data.lang === project.data.lang);
  return project.data.pageTags.map((tag) => {
    const skill = skills.find(({ id }) => contentSlug(id) === tag);
    if (!skill) throw new Error(`Unknown skill "${tag}" in ${project.id}`);
    return skill;
  });
}

export async function getToolkit(locale: Locale): Promise<CollectionEntry<'skill'>[]> {
  return getCollection('skill', ({ data }) => data.lang === locale && data.feed);
}
