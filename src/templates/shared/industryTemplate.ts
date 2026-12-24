import { localize as t } from '../../data/localized';
import type { LocalizedText, StudioTemplate, TemplatePhotoId } from '../../types';

type Offer = {
  name: LocalizedText;
  description: LocalizedText;
  detail: string;
  price: string;
};

type IndustryTemplateInput = Pick<StudioTemplate,
  'id' | 'brandName' | 'industry' | 'designStyle' | 'defaultTheme' | 'tags'
  | 'heroHeadline' | 'heroSubheadline' | 'primaryCta' | 'showcaseTitle' | 'faqs'
> & {
  photo: TemplatePhotoId;
  industryLabel: LocalizedText;
  accent: string;
  secondary: string;
  offers: Offer[];
  features: StudioTemplate['features'];
};

export function createIndustryTemplate(input: IndustryTemplateInput): StudioTemplate {
  const { accent, secondary, industryLabel, offers, ...content } = input;
  const choices = t('Lựa chọn', 'Options', 'プラン', '옵션');
  const services = t('Thông tin dịch vụ', 'Service information', 'サービス案内', '서비스 안내');
  const details = t('Chi tiết & chi phí tham khảo', 'Details & sample prices', '詳細・参考価格', '상세 안내 및 예시 가격');
  return {
    ...content,
    slug: content.id,
    layout: 'industry-landing',
    isFeatured: true,
    accentHex: accent,
    secondaryHex: secondary,
    accentGradient: 'from-slate-900 to-slate-500',
    title: {
      vi: `${content.brandName} — ${industryLabel.vi}`,
      en: `${content.brandName} — ${industryLabel.en}`,
      ja: `${content.brandName} — ${industryLabel.ja}`,
      ko: `${content.brandName} — ${industryLabel.ko}`,
    },
    subtitle: content.heroSubheadline,
    badge: industryLabel,
    secondaryCta: t('Xem lựa chọn', 'Explore options', 'プランを見る', '옵션 보기'),
    navItems: [services, choices, details, t('Hỏi đáp', 'FAQ', 'よくある質問', '자주 묻는 질문')],
    metrics: [],
    featuresTitle: services,
    featuresSubtitle: t('Những thông tin cần biết trước khi chọn dịch vụ.', 'What to know before choosing a service.', 'サービスを選ぶ前に確認すること。', '서비스 선택 전에 확인할 내용입니다.'),
    showcaseSubtitle: t('So sánh các lựa chọn phù hợp với nhu cầu của bạn.', 'Compare options to suit your needs.', 'ニーズに合った選択肢を比較できます。', '필요에 맞는 옵션을 비교하세요.'),
    showcaseItems: offers.map(({ name, description, detail }) => ({
      title: name, subtitle: description, meta: detail, accentFrom: accent, accentTo: secondary,
    })),
    pricingTitle: details,
    pricingSubtitle: t('Mức giá minh họa cho bố cục mẫu.', 'Sample prices for this template.', 'このテンプレートの参考価格です。', '템플릿에 표시되는 예시 가격입니다.'),
    plans: offers.map(({ name, description, price }, index) => ({
      name, description, monthlyPrice: price, yearlyPrice: price, features: [], highlighted: index === 0, cta: content.primaryCta,
    })),
    testimonials: [],
    ctaHeadline: content.primaryCta,
    ctaSubheadline: t('Bản xem trước minh họa vị trí dành cho thông tin liên hệ hoặc biểu mẫu của doanh nghiệp.', 'This preview shows where to add the business contact details or inquiry form.', 'このプレビューでは、連絡先や問い合わせフォームの位置を確認できます。', '연락처 또는 문의 양식이 들어갈 위치를 보여주는 미리 보기입니다.'),
    footerTagline: industryLabel,
  };
}
