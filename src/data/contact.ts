import type { StudioTemplate } from '../types';

export const CONTACT = {
  facebook: 'https://www.facebook.com/TrCaoDai/',
  messenger: 'https://m.me/TrCaoDai',
  zalo: 'https://zalo.me/0866160501',
  telegram: 'https://t.me/trancaodai',
  email: 'trancaodai1651@gmail.com',
};

export function getOrderMessage(template?: StudioTemplate) {
  if (!template) return 'Chào anh, tôi muốn đặt hàng landing page.';
  const preview = new URL('https://trancaodai1651.github.io/DoToPage/');
  preview.searchParams.set('mau', template.slug);
  return `Chào anh, tôi muốn đặt hàng landing page theo mẫu ${template.brandName}.\nMã mẫu: ${template.slug}\n${preview.href}`;
}

export function getContactLinks(message: string) {
  const text = encodeURIComponent(message);
  return {
    messenger: CONTACT.messenger,
    zalo: CONTACT.zalo,
    telegram: `${CONTACT.telegram}?text=${text}`,
    email: `mailto:${CONTACT.email}?subject=${encodeURIComponent('Đặt hàng landing page DoToPage')}&body=${text}`,
  };
}
