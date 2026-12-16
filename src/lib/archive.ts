const month = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' });

export function monthYear(date: string) {
  return month.format(new Date(date)) + '. ' + date.slice(0, 4);
}

// The input is already filtered by language and sorted newest first.
export function listGroups<T extends { frontmatter: { date?: string } }>(
  items: T[], lang: 'zh' | 'en', limit?: number
) {
  if (limit !== undefined) return [{ year: '', entries: items.slice(0, limit) }];
  const years = new Map<string, T[]>();
  for (const item of items) {
    const year = item.frontmatter.date?.slice(0, 4) || (lang === 'zh' ? '未注明日期' : 'Undated');
    if (!years.has(year)) years.set(year, []);
    years.get(year)!.push(item);
  }
  return Array.from(years, ([year, entries]) => ({ year, entries }));
}
