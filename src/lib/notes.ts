import type { MarkdownInstance } from 'astro';

export type Language = 'zh' | 'en';

interface NoteMetadata {
  title?: string;
  date?: string;
  lang?: Language;
  translation?: string;
}

const notes = Object.values(import.meta.glob<MarkdownInstance<NoteMetadata>>(
  ['../pages/zh/notes/*.md', '../pages/en/notes/*.md'],
  { eager: true },
));

export function notesFor(lang: Language) {
  return notes
    .filter(({ frontmatter }) => (frontmatter.lang ?? 'zh') === lang)
    .sort((a, b) => (b.frontmatter.date ?? '').localeCompare(a.frontmatter.date ?? ''));
}
