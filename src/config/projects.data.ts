export const projectCategories = ['hotel', 'studio', 'business', 'app'] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export const featuredProjects = ['hotel-palacio-de-los-velada', 'hotel-dona-maria', 'catbrew', 'brass-studio'];
