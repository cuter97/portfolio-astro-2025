export const partners = {
  altipla: { name: 'Altipla Consulting', url: 'https://www.altiplaconsulting.com/' },
} as const;

export type PartnerId = keyof typeof partners;

export const partnerIds = Object.keys(partners) as [PartnerId, ...PartnerId[]];
