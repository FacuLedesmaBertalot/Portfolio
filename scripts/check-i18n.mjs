import { readdirSync, readFileSync } from 'node:fs';

const languages = ['es', 'en'];
const localesDir = new URL('../apps/web/src/locales/', import.meta.url);

function flatten(value, key) {
  if (typeof value !== 'object' || value === null) return [[key, value]];
  return Object.entries(value).flatMap(([name, child]) => flatten(child, `${key}.${name}`));
}

function readLanguage(language) {
  const folder = new URL(`${language}/`, localesDir);
  const files = readdirSync(folder).filter((file) => file.endsWith('.json'));
  const entries = files.flatMap((file) =>
    flatten(JSON.parse(readFileSync(new URL(file, folder), 'utf8')), file.replace('.json', '')),
  );
  return new Map(entries);
}

const isBlank = (text) => typeof text !== 'string' || text.trim() === '';

const dictionaries = languages.map((language) => [language, readLanguage(language)]);
const keys = [...new Set(dictionaries.flatMap(([, texts]) => [...texts.keys()]))].sort();
const missing = dictionaries.flatMap(([language, texts]) =>
  keys.filter((key) => isBlank(texts.get(key))).map((key) => `  ${language}: ${key}`),
);

if (missing.length > 0) {
  console.error(`Faltan traducciones:\n${missing.join('\n')}`);
  process.exitCode = 1;
} else {
  console.log(`Traducciones completas: ${keys.length} claves en ${languages.join(' y ')}.`);
}
