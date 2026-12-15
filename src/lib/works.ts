import type { MarkdownInstance } from 'astro';
import type { Language } from './notes';

export interface Work {
  title: string;
  lang: Language;
  date?: string;
  description?: string;
  cover?: string;
  version?: string;
  tags?: string[];
  type?: string;
  demo?: string;
  source?: string;
  download?: string;
  translation?: string;
}

const projects = import.meta.glob<MarkdownInstance<Work>>(
  ['../pages/zh/works/*.md', '../pages/en/works/*.md'],
  { eager: true },
);

export function worksFor(lang: Language) {
  return Object.values(projects)
    .filter(project => project.frontmatter.lang === lang)
    .sort((a, b) => String(b.frontmatter.date ?? '').localeCompare(String(a.frontmatter.date ?? '')));
}
