import { github, linkedin } from '@/lib/const';

interface Social {
  name: string;
  href: string;
  icon: string;
}

export const socials: Social[] = [
  { name: 'GitHub', href: github, icon: 'socials/github' },
  { name: 'LinkedIn', href: linkedin, icon: 'socials/linkedin' },
];
