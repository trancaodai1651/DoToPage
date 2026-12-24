import type { IndustryMeta } from '../types';
import { localize as t } from './localized';

export const INDUSTRIES: IndustryMeta[] = [
  {
    id: 'all',
    label: { vi: 'Tất cả ngành', en: 'All industries', ja: '全業種', ko: '전체 업종' },
    icon: 'LayoutGrid',
    accent: '#4f46e5',
  },
  {
    id: 'dooh-media',
    label: { vi: 'Quảng cáo LED & Fandom', en: 'DOOH LED & Media', ja: 'LED広告・推し活', ko: 'LED 옥외광고·팬덤' },
    icon: 'Tv',
    accent: '#056839',
  },
  {
    id: 'saas-ai',
    label: { vi: 'SaaS & AI', en: 'SaaS & AI', ja: 'SaaS・AI', ko: 'SaaS & AI' },
    icon: 'Cpu',
    accent: '#6366f1',
  },
  {
    id: 'fintech',
    label: { vi: 'Tài chính & Fintech', en: 'Fintech & Banking', ja: 'フィンテック', ko: '핀테크·금융' },
    icon: 'Landmark',
    accent: '#0ea5e9',
  },
  {
    id: 'ecommerce',
    label: { vi: 'Thương mại điện tử', en: 'E-Commerce', ja: 'EC・小売', ko: '이커머스' },
    icon: 'ShoppingBag',
    accent: '#f43f5e',
  },
  {
    id: 'healthcare',
    label: { vi: 'Y tế & Sức khỏe', en: 'Healthcare', ja: '医療・ヘルス', ko: '헬스케어·의료' },
    icon: 'HeartPulse',
    accent: '#10b981',
  },
  {
    id: 'real-estate',
    label: { vi: 'Bất động sản', en: 'Real Estate', ja: '不動産・建築', ko: '부동산·건축' },
    icon: 'Building2',
    accent: '#d97706',
  },
  {
    id: 'education',
    label: { vi: 'Giáo dục & EdTech', en: 'Education', ja: '教育・EdTech', ko: '교육·에듀테크' },
    icon: 'GraduationCap',
    accent: '#3b82f6',
  },
  {
    id: 'restaurant',
    label: { vi: 'Ẩm thực & F&B', en: 'Food & Dining', ja: '飲食・グルメ', ko: '푸드·다이닝' },
    icon: 'UtensilsCrossed',
    accent: '#ea580c',
  },
  {
    id: 'travel',
    label: { vi: 'Du lịch & Resort', en: 'Travel & Hotels', ja: '旅行・リゾート', ko: '여행·리조트' },
    icon: 'Compass',
    accent: '#14b8a6',
  },
  {
    id: 'agency',
    label: { vi: 'Agency & Portfolio', en: 'Agency & Portfolio', ja: '制作・ポートフォリオ', ko: '에이전시·포트폴리오' },
    icon: 'Palette',
    accent: '#ec4899',
  },
  {
    id: 'fitness',
    label: { vi: 'Thể hình & Wellness', en: 'Fitness & Wellness', ja: 'フィットネス', ko: '피트니스·웰니스' },
    icon: 'Dumbbell',
    accent: '#84cc16',
  },
  {
    id: 'legal-enterprise',
    label: { vi: 'Luật & Tư vấn DN', en: 'Legal & Advisory', ja: '法務・コンサル', ko: '법률·컨설팅' },
    icon: 'Scale',
    accent: '#64748b',
  },
  {
    id: 'automotive',
    label: { vi: 'Ô tô & Xe điện EV', en: 'EV & Automotive', ja: 'EV・モビリティ', ko: '전기차·모빌리티' },
    icon: 'Car',
    accent: '#ef4444',
  },
  {
    id: 'logistics',
    label: { vi: 'Logistics & Vận tải', en: 'Logistics & Supply', ja: '物流・サプライ', ko: '물류·공급망' },
    icon: 'Truck',
    accent: '#0284c7',
  },
  {
    id: 'greentech',
    label: { vi: 'Năng lượng Xanh', en: 'GreenTech & Solar', ja: '環境・太陽光', ko: '그린테크·에너지' },
    icon: 'Sun',
    accent: '#16a34a',
  },
  {
    id: 'gaming',
    label: { vi: 'Gaming & Esports', en: 'Gaming & Esports', ja: 'ゲーム・eスポーツ', ko: '게이밍·e스포츠' },
    icon: 'Gamepad2',
    accent: '#a855f7',
  },
  {
    id: 'petcare',
    label: { vi: 'Thú cưng & Pet Care', en: 'Pet Care & Vet', ja: 'ペットケア', ko: '펫케어·반려동물' },
    icon: 'Heart',
    accent: '#f59e0b',
  },
  {
    id: 'events',
    label: { vi: 'Sự kiện & Hội nghị', en: 'Events & Summit', ja: 'イベント・会議', ko: '이벤트·컨퍼런스' },
    icon: 'Ticket',
    accent: '#e11d48',
  },
  {
    id: 'cybersecurity',
    label: { vi: 'An ninh mạng & Cloud', en: 'Cybersecurity', ja: 'サイバー防衛', ko: '사이버 보안' },
    icon: 'ShieldCheck',
    accent: '#06b6d4',
  },
  {
    id: 'beauty-spa',
    label: { vi: 'Làm đẹp & Spa', en: 'Beauty & Skincare', ja: '美容・スパ', ko: '뷰티·스킨케어' },
    icon: 'Sparkles',
    accent: '#db2777',
  },
  {
    id: 'media-creator',
    label: { vi: 'Âm nhạc & Podcast', en: 'Music & Creator', ja: '音楽・クリエイター', ko: '음악·크리에이터' },
    icon: 'Headphones',
    accent: '#8b5cf6',
  },
  { id: 'hotel-resort', label: t('Khách sạn & nghỉ dưỡng', 'Hotels & Resorts', 'ホテル・リゾート', '호텔·리조트'), icon: 'Hotel', accent: '#956039' },
  { id: 'interior-design', label: t('Kiến trúc & nội thất', 'Architecture & Interiors', '建築・インテリア', '건축·인테리어'), icon: 'Armchair', accent: '#79543d' },
  { id: 'wedding', label: t('Cưới hỏi', 'Weddings', 'ウェディング', '웨딩'), icon: 'Heart', accent: '#be5570' },
  { id: 'dental', label: t('Nha khoa', 'Dental Clinics', '歯科', '치과'), icon: 'HeartPulse', accent: '#087c72' },
  { id: 'auto-service', label: t('Bảo dưỡng ô tô', 'Auto Service', '自動車整備', '자동차 정비'), icon: 'Wrench', accent: '#b45309' },
  { id: 'manufacturing', label: t('Sản xuất & gia công', 'Manufacturing', '製造・加工', '제조·가공'), icon: 'Factory', accent: '#254e83' },
  { id: 'nonprofit', label: t('Phi lợi nhuận', 'Nonprofit', '非営利団体', '비영리 단체'), icon: 'HandHeart', accent: '#166534' },
  { id: 'cafe-bakery', label: t('Cà phê & bánh', 'Cafés & Bakeries', 'カフェ・ベーカリー', '카페·베이커리'), icon: 'Coffee', accent: '#a65026' },
  { id: 'personal-brand', label: t('Thương hiệu cá nhân', 'Personal Brand', '個人ブランド', '개인 브랜드'), icon: 'UserRound', accent: '#713b67' },
  { id: 'marketplace-seller', label: t('Bán hàng TikTok Shop & Shopee', 'TikTok Shop & Shopee Sellers', 'TikTok Shop・Shopee 出店', '틱톡샵·쇼피 판매자'), icon: 'Store', accent: '#9a3412' },
  { id: 'affiliate-commerce', label: t('Affiliate TikTok Shop & Shopee', 'TikTok Shop & Shopee Affiliates', 'TikTok Shop・Shopee アフィリエイト', '틱톡샵·쇼피 어필리에이트'), icon: 'Link2', accent: '#0f766e' },
];

export const INDUSTRY_MAP = Object.fromEntries(
  INDUSTRIES.map((i) => [i.id, i])
) as Record<IndustryMeta['id'], IndustryMeta>;
