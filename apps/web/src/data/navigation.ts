/** Secciones del menú, en orden. Cada id es el `id` de su `<Section>` y la clave `nav.<id>`. */
export const navSections = ['about', 'stack', 'projects', 'certificates', 'contact'] as const;

export type NavSectionId = (typeof navSections)[number];
