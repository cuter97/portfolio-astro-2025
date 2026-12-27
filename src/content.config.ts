import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { partnerIds } from './config/partners.data';
import { projectCategories } from './config/projects.data';
import { locales } from './i18n';

const lang = z.enum(locales);
const dates = z.object({ start: z.string(), end: z.string() });

const project = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.mdx' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      descriptionTags: z.array(z.string()),
      tags: z.array(z.string()),
      pageTags: z.array(z.string()),
      githubLink: z.url().optional(),
      demoLink: z.url().optional(),
      lang,
      date: z.date(),
      feed: z.boolean().default(false),
      category: z.enum(projectCategories),
      partner: z.enum(partnerIds).optional(),
      cover: z.object({ src: image(), alt: z.string() }).optional(),
    }),
});

const skill = defineCollection({
  loader: glob({ base: './src/content/skills', pattern: '**/*.json' }),
  schema: z.object({
    skill: z.string(),
    description: z.string(),
    release: z.string(),
    icon: z.string(),
    feed: z.boolean().default(false),
    lang,
  }),
});

const experience = defineCollection({
  loader: glob({ base: './src/content/experiences', pattern: '**/*.json' }),
  schema: z.object({
    order: z.number(),
    dates,
    title: z.string(),
    location: z.string(),
    summary: z.string(),
    responsibilities: z.array(z.string()),
    achievements: z.array(z.string()),
    company: z.object({ name: z.string(), url: z.url() }).optional(),
    lang,
  }),
});

const university = defineCollection({
  loader: glob({ base: './src/content/university', pattern: '**/*.json' }),
  schema: z.object({
    dates,
    title: z.string(),
    universityName: z.string(),
    link: z.url(),
    lang,
  }),
});

const certification = defineCollection({
  loader: glob({ base: './src/content/certifications', pattern: '**/*.json' }),
  schema: z.object({
    date: z.string(),
    institute: z.string(),
    certificationName: z.string(),
    link: z.url(),
    lang,
  }),
});

export const collections = { project, skill, experience, university, certification };
