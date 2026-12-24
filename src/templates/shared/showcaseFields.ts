import { localize as t } from '../../data/localized';
import type { LinkField } from './types';

export const socials = {
  tiktok: { id: 'social-tiktok', label: t('TikTok', 'TikTok', 'TikTok', 'TikTok'), marketplace: 'tiktok' },
  facebook: { id: 'social-facebook', label: t('Facebook', 'Facebook', 'Facebook', 'Facebook') },
  instagram: { id: 'social-instagram', label: t('Instagram', 'Instagram', 'Instagram', 'Instagram') },
  youtube: { id: 'social-youtube', label: t('YouTube', 'YouTube', 'YouTube', 'YouTube') },
  github: { id: 'social-github', label: t('GitHub', 'GitHub', 'GitHub', 'GitHub') },
  linkedin: { id: 'social-linkedin', label: t('LinkedIn', 'LinkedIn', 'LinkedIn', 'LinkedIn') },
  zalo: { id: 'social-zalo', label: t('Zalo', 'Zalo', 'Zalo', 'Zalo') },
  email: { id: 'social-email', label: t('Email', 'Email', 'メール', '이메일'), email: true },
} satisfies Record<string, LinkField>;

export const stores = {
  tiktok: { id: 'store-tiktok', label: t('TikTok Shop', 'TikTok Shop', 'TikTok Shop', 'TikTok Shop'), marketplace: 'tiktok' },
  shopee: { id: 'store-shopee', label: t('Shopee', 'Shopee', 'Shopee', 'Shopee'), marketplace: 'shopee' },
} satisfies Record<string, LinkField>;

export function productLinks(id: string, platforms: readonly ('tiktok' | 'shopee')[]): LinkField[] {
  return platforms.map((platform) => ({ ...stores[platform], id: `product-${id}-${platform}` }));
}
