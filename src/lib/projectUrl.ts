export function projectUrl(value: string) {
  if (/^https?:\/\//i.test(value)) return value;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + '/' + value.replace(/^\/+/, '');
}
