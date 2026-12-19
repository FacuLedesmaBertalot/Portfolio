import type { Skill } from '@/types/skills';

export type SearchReply =
  | { kind: 'hint' }
  | { kind: 'list' }
  | { kind: 'found'; technology: string }
  | { kind: 'skill'; name: string; learning: boolean }
  | { kind: 'suggest'; options: string[] }
  | { kind: 'unknown'; query: string };

interface SearchSources {
  technologies: readonly string[];
  skills: readonly Skill[];
}

function normalize(text: string): string {
  return text
    .normalize('NFD')
    .toLowerCase()
    .replace(/[^a-z0-9+#]/g, '');
}

function isSame(name: string, query: string): boolean {
  const full = normalize(name);
  const short = full.replace(/(js|css)$/, '');
  return full === query || (short.length > 2 && short === query);
}

export function searchTechnology(input: string, sources: SearchSources): SearchReply {
  const raw = input.trim();
  const query = normalize(raw);
  if (raw === '' || query === 'clear') return { kind: 'hint' };
  if (query === 'ls') return { kind: 'list' };

  const technology = sources.technologies.find((name) => isSame(name, query));
  if (technology) return { kind: 'found', technology };

  const skill = sources.skills.find(({ name }) => isSame(name, query));
  if (skill) return { kind: 'skill', name: skill.name, learning: skill.learning === true };

  const options = sources.technologies.filter(
    (name) => query.length > 1 && normalize(name).includes(query),
  );
  return options.length > 0 ? { kind: 'suggest', options } : { kind: 'unknown', query: raw };
}
