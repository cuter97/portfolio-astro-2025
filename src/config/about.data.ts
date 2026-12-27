import carpentry from '@/assets/carpentry.webp';
import games from '@/assets/games.webp';
import gym from '@/assets/gym.webp';
import mate from '@/assets/mate.webp';
import read from '@/assets/read.webp';
import refuge from '@/assets/refuge.webp';
import type { TranslationKey } from '@/i18n';
import { store } from '@/lib/const';

interface Step {
  id: 'degree' | 'web' | 'job' | 'freelance' | 'store';
  start: string | { key: TranslationKey };
  end?: string | { key: TranslationKey };
  href?: string;
}

const today = { key: 'about.path.today' } as const;

export const aboutPath: Step[] = [
  { id: 'store', start: today, href: store },
  { id: 'freelance', start: '2024', end: today },
  { id: 'job', start: '2022', end: '2023' },
  { id: 'web', start: '2021' },
  { id: 'degree', start: '2017', end: '2021' },
];

export const aboutAreas = [
  { id: 'design', skills: ['figma', 'gsap', 'framermotion'] },
  { id: 'frontend', skills: ['astro', 'react', 'next', 'typescript', 'tailwind'] },
  { id: 'backend', skills: ['node', 'nest', 'express', 'graphql', 'postgres', 'mongodb', 'docker'] },
  { id: 'ai', skills: ['claude', 'antigravity', 'flow'] },
] as const;

export const hobbies = [
  { id: 'read', image: read },
  { id: 'refuge', image: refuge },
  { id: 'mate', image: mate },
  { id: 'carpentry', image: carpentry },
  { id: 'games', image: games },
  { id: 'gym', image: gym },
] as const;
