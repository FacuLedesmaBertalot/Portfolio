export const navSections = ['about', 'stack', 'projects', 'certificates', 'contact'] as const;

export type NavSectionId = (typeof navSections)[number];
