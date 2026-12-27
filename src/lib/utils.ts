import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const typeScale = ['title', 'headline', 'item', 'label', 'body'];

const twMerge = extendTailwindMerge<'type'>({
  extend: {
    theme: { text: typeScale, spacing: ['frame', 'gutter', 'sidebar'] },
    classGroups: { type: [{ type: typeScale }] },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
