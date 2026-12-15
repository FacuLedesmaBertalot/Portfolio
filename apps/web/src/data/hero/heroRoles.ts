export const heroRoles = ['fullstack', 'backend', 'frontend'] as const;

export type HeroRoleId = (typeof heroRoles)[number];
