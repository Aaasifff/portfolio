import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function formatDate(date: string | null | undefined): string {
  if (!date) return 'Present';
  // Date-only values are UTC midnight; formatting in UTC keeps the month right.
  return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', timeZone: 'UTC' });
}

// A URL saved without a protocol (e.g. "linkedin.com/in/x" instead of
// "https://linkedin.com/in/x") would otherwise resolve as a broken relative
// link on this site. Doesn't touch stored data — normalizes at render time.
export function normalizeUrl(url: string | null | undefined): string | undefined {
  if (!url) return undefined;
  const trimmed = url.trim();
  if (!trimmed) return undefined;
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}
