import type { StudioTemplate } from '../../types';
import { INDUSTRY_MAP } from '../../data/industries';
import { localize as t } from '../../data/localized';
import { ShowcasePage } from './ShowcasePage';
import type { LandingPageProps, LandingTemplateModule } from './types';
import type { CampaignStory, ShowcaseContent } from './showcaseTypes';
import css from './showcase.css?raw';
import campaignCss from './campaign.css?raw';
import './showcase.css';
import './campaign.css';

type TemplateIdentity = Pick<StudioTemplate,
  'brandName' | 'industry' | 'designStyle' | 'defaultTheme' | 'accentHex' | 'secondaryHex' |
  'collection' | 'tags' | 'heroHeadline' | 'heroSubheadline'
> & { id: string };

export function defineShowcaseTemplate(identity: TemplateIdentity, content: ShowcaseContent, campaign?: CampaignStory): LandingTemplateModule {
  const label = INDUSTRY_MAP[identity.industry].label;
  const contact = t('Liên hệ', 'Contact', 'お問い合わせ', '문의');
  const projects = t('Xem chi tiết', 'View details', '詳細を見る', '자세히 보기');
  const template: StudioTemplate = {
    ...identity,
    slug: identity.id,
    campaignPreview: campaign && content.intro ? { cover: campaign.cover, photo: content.intro } : undefined,
    layout: 'showcase-page',
    isFeatured: true,
    accentGradient: 'from-slate-900 to-slate-500',
    title: {
      vi: `${identity.brandName} — ${label.vi}`,
      en: `${identity.brandName} — ${label.en}`,
      ja: `${identity.brandName} — ${label.ja}`,
      ko: `${identity.brandName} — ${label.ko}`,
    },
    subtitle: identity.heroSubheadline,
    badge: label,
    primaryCta: contact,
    secondaryCta: projects,
    navItems: [content.itemsTitle, contact],
    metrics: content.facts,
    featuresTitle: content.stepsTitle ?? content.itemsTitle,
    featuresSubtitle: identity.heroSubheadline,
    features: [],
    showcaseTitle: content.itemsTitle,
    showcaseSubtitle: identity.heroSubheadline,
    showcaseItems: content.items.map(({ title, description, meta }) => ({
      title, subtitle: description, meta: meta.vi, accentFrom: identity.accentHex, accentTo: identity.secondaryHex,
    })),
    pricingTitle: content.itemsTitle,
    pricingSubtitle: identity.heroSubheadline,
    plans: [],
    testimonials: [],
    faqs: [],
    ctaHeadline: contact,
    ctaSubheadline: identity.heroSubheadline,
    footerTagline: label,
  };
  const linkFields = [
    ...(content.socials ?? []),
    ...(content.marketplaces ?? []),
    ...content.items.flatMap((item) => (item.links ?? []).map((field) => ({
      ...field,
      label: t(
        `${item.title.vi} · ${field.label.vi}`, `${item.title.en} · ${field.label.en}`,
        `${item.title.ja} · ${field.label.ja}`, `${item.title.ko} · ${field.label.ko}`,
      ),
    }))),
  ];

  function Page(props: LandingPageProps) {
    return <ShowcasePage {...props} content={content} campaign={campaign} />;
  }

  return { template, linkFields, profile: Boolean(content.name), page: { Component: Page, css: campaign ? css + campaignCss : css, title: identity.brandName } };
}
