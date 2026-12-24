import type { LinkField } from './types';

export function resolveShowcaseLink(field: LinkField, value = ''): string | undefined {
  const input = value.trim();
  if (!input) return undefined;
  if (field.email) {
    const email = input.replace(/^mailto:/i, '');
    return /^[^\s<>&?#@]+@[^\s<>&?#@]+\.[^\s<>&?#@]+$/.test(email) ? `mailto:${email}` : undefined;
  }

  try {
    const url = new URL(input);
    if (url.protocol !== 'https:' || url.username || url.password) return undefined;
    if (field.marketplace) {
      const allowed = field.marketplace === 'tiktok' ? ['tiktok.com'] : ['shopee.vn', 'shope.ee', 'shopee.com'];
      if (!allowed.some((host) => url.hostname === host || url.hostname.endsWith(`.${host}`))) return undefined;
    }
    return url.href;
  } catch {
    return undefined;
  }
}
