import type { StudioTemplate } from '../../types';
import { CIRCLE_LABELS, circleText as t } from './content';
import { CircleMediaLanding } from './Landing';
import css from './styles.css?raw';
import './styles.css';


export const page = { Component: CircleMediaLanding, css, title: 'CIRCLE M / CM Media' };

export const template: StudioTemplate = {
  id: 'doto-circle-led',
  slug: 'doto-circle-led',
  brandName: 'DoToCircle Media',
  industry: 'dooh-media',
  designStyle: 'bento-modern',
  layout: 'circle-media',
  campaignPreview: { cover: 'mosaic', photo: 'intersection-led' },
  defaultTheme: 'light-clean',
  isFeatured: true,
  accentHex: '#056839',
  secondaryHex: '#eaff45',
  accentGradient: 'from-green-800 to-emerald-600',
  tags: ['CIRCLE M', 'CM Media', 'LED – LCD', 'Bus & Car Roadshow', 'Fandom', 'Hàn Quốc · Thái Lan'],
  title: t(
    'DoToCircle Media — CIRCLE M / CM Media',
    'DoToCircle Media — CIRCLE M / CM Media',
    'DoToCircle Media — CIRCLE M / CM Media',
    'DoToCircle Media — CIRCLE M / CM Media',
  ),
  subtitle: t(
    'Hồ sơ CIRCLE M trên web, với dịch vụ LED – LCD và roadshow tại Việt Nam, Hàn Quốc và Thái Lan.',
    'CIRCLE M’s web portfolio for LED, LCD and roadshow services in Vietnam, South Korea and Thailand.',
    'ベトナム・韓国・タイのLED・LCD・ロードショー広告を紹介するCIRCLE Mのウェブサイト。',
    '베트남·한국·태국의 LED·LCD·로드쇼 서비스를 소개하는 CIRCLE M 웹사이트.',
  ),
  badge: t('Hồ sơ công ty', 'Company profile', '会社案内', '회사 소개'),
  heroHeadline: t(
    'Dịch vụ quảng cáo tối ưu cho doanh nghiệp',
    'Advertising that fits your campaign',
    'キャンペーンに合った広告サービス',
    '캠페인에 맞는 광고 서비스',
  ),
  heroSubheadline: t(
    'LED – LCD toàn quốc, roadshow và quảng cáo tại Hàn Quốc, Thái Lan dành cho doanh nghiệp, agency và fandom.',
    'Nationwide LED and LCD, roadshows and overseas media for brands, agencies and fandoms.',
    '企業・代理店・ファンダム向けに、ベトナム全国のLED・LCD、ロードショー、韓国・タイでの広告を提供します。',
    '기업·에이전시·팬덤을 위한 베트남 전국 LED·LCD, 로드쇼, 한국·태국 광고를 제공합니다.',
  ),
  primaryCta: t('Nhận tư vấn & báo giá', 'Request a quote', '相談・見積もり', '상담 및 견적'),
  secondaryCta: CIRCLE_LABELS.services,
  navItems: [CIRCLE_LABELS.navServices, CIRCLE_LABELS.navProjects, CIRCLE_LABELS.navCampaigns, CIRCLE_LABELS.contact],
  metrics: [
    { value: '500+', label: t('Chiến dịch LED outdoor và indoor', 'Outdoor and indoor LED campaigns', '屋内外LEDキャンペーン', '실내외 LED 캠페인') },
    { value: '100+', label: t('FC và fandom trong, ngoài nước', 'Domestic and international fandoms', '国内外のファンダム', '국내외 팬덤') },
    { value: '50+', label: t('Dự án bus & car roadshow', 'Bus and car roadshows', 'バス・カーロードショー', '버스·카 로드쇼') },
    { value: '20+', label: t('Công ty quảng cáo tại Việt Nam', 'Advertising partners in Vietnam', 'ベトナムの広告パートナー', '베트남 광고 파트너') },
    { value: '10+', label: t('Agency quảng cáo quốc tế', 'International advertising agencies', '海外の広告代理店', '해외 광고 에이전시') },
    { value: '10+', label: t('Công ty giải trí và truyền thông Việt Nam', 'Vietnamese entertainment and media companies', 'ベトナムのエンタメ・メディア企業', '베트남 엔터테인먼트·미디어 기업') },
  ],
  featuresTitle: t('Khi hợp tác với CIRCLE M', 'Working with CIRCLE M', 'CIRCLE Mとの協業', 'CIRCLE M과의 협업'),
  featuresSubtitle: t(
    'Tư vấn tận tâm, chọn hình thức quảng cáo phù hợp mục tiêu và ngân sách của từng chiến dịch.',
    'Dedicated advice to select media that fit each campaign’s objective and budget.',
    '目的と予算に合わせて、キャンペーンに適した媒体をご提案します。',
    '캠페인 목표와 예산에 맞는 광고 매체를 제안합니다.',
  ),
  features: [
    { icon: 'briefcase', title: t('Triển khai chiến dịch', 'Campaign delivery', 'キャンペーンの実施', '캠페인 실행'), description: t('Tư vấn và báo giá theo ngân sách, phối hợp triển khai dự án.', 'Budget-based quotes and coordinated campaign delivery.', '予算に応じた見積もりと実施調整。', '예산에 맞춘 견적과 캠페인 실행 조율.') },
    { icon: 'camera', title: t('Nghiệm thu hình ảnh và video', 'Photo and video documentation', '写真・動画での実施確認', '사진 및 영상 결과 확인'), description: t('Gửi hình ảnh và video để khách hàng nghiệm thu.', 'Receive campaign photos and videos for review.', '実施内容を写真と動画で確認できます。', '캠페인 사진과 영상으로 결과를 확인합니다.') },
    { icon: 'megaphone', title: t('Hỗ trợ truyền thông', 'Campaign promotion', 'プロモーション支援', '캠페인 홍보 지원'), description: t('Hỗ trợ lan tỏa dự án trên các kênh của CIRCLE M.', 'Promote the campaign through CIRCLE M’s channels.', 'CIRCLE Mのチャンネルで情報を発信します。', 'CIRCLE M 채널을 통해 캠페인을 홍보합니다.') },
    { icon: 'network', title: t('Kết nối đối tác', 'Partner network', 'パートナーネットワーク', '파트너 네트워크'), description: t('Kết nối và hỗ trợ truyền thông qua hệ thống đối tác.', 'Connect with media partners and extend campaign reach.', 'パートナーと連携して情報を届けます。', '파트너와 협력해 캠페인의 도달 범위를 넓힙니다.') },
  ],
  showcaseTitle: CIRCLE_LABELS.projects,
  showcaseSubtitle: t(
    'Xem các hạng mục trong hồ sơ giới thiệu của CIRCLE M.',
    'Explore the project categories in the CIRCLE M portfolio.',
    'CIRCLE Mの会社案内で実績の分野をご確認ください。',
    'CIRCLE M 소개 자료에서 프로젝트 분야를 확인하세요.',
  ),
  showcaseItems: [],
  pricingTitle: CIRCLE_LABELS.campaigns,
  pricingSubtitle: t(
    'Chọn hình thức quảng cáo theo đối tượng, thời gian và ngân sách của chiến dịch.',
    'Choose media that fit your audience, schedule and budget.',
    '対象者・日程・予算に合わせて媒体を選べます。',
    '대상, 일정, 예산에 맞는 광고 매체를 선택하세요.',
  ),
  plans: [],
  testimonials: [],
  faqs: [],
  ctaHeadline: t('Trao đổi về chiến dịch của bạn', 'Let’s talk about your campaign', 'キャンペーンのご相談', '캠페인을 함께 논의해 보세요'),
  ctaSubheadline: t(
    'Chia sẻ loại hình quảng cáo, khu vực, thời gian và ngân sách dự kiến để nhận tư vấn.',
    'Tell us what you want to promote, where, when and within what budget.',
    '希望する媒体・場所・日程・予算をお知らせください。',
    '원하는 광고 유형, 지역, 일정, 예산을 알려 주세요.',
  ),
  footerTagline: t('LED – LCD · Roadshow · Quảng cáo quốc tế', 'LED & LCD · Roadshows · International media', 'LED・LCD · ロードショー · 海外広告', 'LED·LCD · 로드쇼 · 해외 광고'),
};
