import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '@/i18n/config';

export type ToolEntry = CollectionEntry<'tools'>;

export function toolLang(entry: ToolEntry): Locale {
  return entry.id.startsWith('zh/') ? 'zh' : 'en';
}

export function toolSlug(entry: ToolEntry): string {
  return entry.id.replace(/^(en|zh)\//, '');
}

export async function getTools(lang: Locale): Promise<ToolEntry[]> {
  const entries = await getCollection('tools', ({ data }) => !data.draft);
  return entries
    .filter((entry) => toolLang(entry) === lang)
    .sort((a, b) => a.data.title.localeCompare(b.data.title));
}

export async function getToolTranslation(entry: ToolEntry): Promise<ToolEntry | undefined> {
  const target: Locale = toolLang(entry) === 'en' ? 'zh' : 'en';
  const entries = await getCollection('tools', ({ data }) => !data.draft);
  return entries.find(
    (candidate) => toolLang(candidate) === target && toolSlug(candidate) === toolSlug(entry),
  );
}
