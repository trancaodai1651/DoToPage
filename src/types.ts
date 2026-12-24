export type Language = 'vi' | 'en' | 'ja' | 'ko';

export type LocalizedText = Record<Language, string>;

export type ThemeId =
  | 'light-clean'
  | 'dark-obsidian'
  | 'paper-warm'
  | 'soft-clay'
  | 'brutalist-cream'
  | 'cyber-grid'
  | 'mesh-sunset'
  | 'ocean-depth'
  | 'emerald-forest';

export type DesignStyleId =
  | 'all'
  | 'minimal-editorial'
  | 'bento-modern'
  | 'neubrutalism'
  | 'neumorphism'
  | 'claymorphism'
  | 'product-catalog'
  | 'hospitality-editorial'
  | 'service-local'
  | 'studio-portfolio'
  | 'community-impact'
  | 'industrial-spec'
  | 'cinematic'
  | 'creator-links'
  | 'creator-shop'
  | 'luxury-serif'
  | 'dark-futuristic'
  | 'aurora-gradient'
  | 'corporate-trust';

export type TemplateDesignStyle = Exclude<DesignStyleId, 'all'>;

export type IndustryId =
  | 'all'
  | 'dooh-media'
  | 'saas-ai'
  | 'fintech'
  | 'ecommerce'
  | 'healthcare'
  | 'real-estate'
  | 'education'
  | 'restaurant'
  | 'travel'
  | 'agency'
  | 'fitness'
  | 'legal-enterprise'
  | 'automotive'
  | 'logistics'
  | 'greentech'
  | 'gaming'
  | 'petcare'
  | 'events'
  | 'cybersecurity'
  | 'beauty-spa'
  | 'media-creator'
  | 'hotel-resort'
  | 'interior-design'
  | 'wedding'
  | 'dental'
  | 'auto-service'
  | 'manufacturing'
  | 'nonprofit'
  | 'cafe-bakery'
  | 'personal-brand'
  | 'marketplace-seller'
  | 'affiliate-commerce';

export type TemplateIndustry = Exclude<IndustryId, 'all'>;

export type LayoutVariant =
  | 'workspace-dashboard'
  | 'fintech-dashboard'
  | 'saas-bento'
  | 'ecommerce-editorial'
  | 'healthcare-clinic'
  | 'real-estate-luxury'
  | 'edtech-academy'
  | 'restaurant-artisan'
  | 'travel-horizon'
  | 'agency-studio'
  | 'fitness-kinetic'
  | 'legal-corporate'
  | 'ev-showcase'
  | 'event-ticket'
  | 'media-audio'
  | 'circle-media'
  | 'industry-landing'
  | 'showcase-page'
  | 'dooh-media';

export type TemplatePhotoId =
  | 'resort' | 'interior' | 'wedding' | 'cafe'
  | 'dental' | 'garage' | 'factory' | 'community'
  | 'warehouse' | 'retail' | 'training' | 'roadshow'
  | 'vehicle' | 'fitness' | 'studio' | 'fashion' | ShowcasePhotoId;
export type ShowcasePhotoId =
  | 'desk-fan' | 'tumbler' | 'cable-kit' | 'spice-jars' | 'containers' | 'travel-pouches'
  | 'serum' | 'planner' | 'tripod' | 'creator-portrait' | 'developer-portrait' | 'photographer-portrait'
  | 'brand-project' | 'coast-project' | 'interior-project' | 'video-project' | 'city-led' | 'fan-event'
  | 'intersection-led' | 'mall-lcd' | 'double-decker' | 'fan-checkin' | 'seoul-subway'
  | 'bangkok-tuktuk' | 'roadshow-convertible' | 'media-proof' | 'premiere-led'
  | 'shop-founder' | 'canvas-tote' | 'property-agent' | 'artisan-baker' | 'makeup-artist'
  | 'woodworker' | 'desk-setup' | 'adult-teacher' | 'gift-wrap'
  | 'fan-birthday-led' | 'fan-kits' | 'fan-comeback-led' | 'bus-avenue' | 'bus-depot'
  | 'car-portrait' | 'car-photo-crew' | 'bus-activation' | 'launch-kiosk';

export type DeviceViewport = 'desktop' | 'tablet' | 'mobile';

export interface DesignStyleMeta {
  id: DesignStyleId;
  label: LocalizedText;
  shortDesc: LocalizedText;
  accent: string;
  previewBadge: string;
}

export interface ThemeConfig {
  id: ThemeId;
  name: LocalizedText;
  description: LocalizedText;
  isDark: boolean;
  swatch: string;
  shellBgClass: string;
  surfaceClass: string;
  surfaceElevatedClass: string;
  borderClass: string;
  textPrimaryClass: string;
  textSecondaryClass: string;
  textMutedClass: string;
  accentGradient: string;
  badgeClass: string;
  buttonPrimaryClass: string;
  buttonSecondaryClass: string;
  canvasBgCss: string;
  exportBgStyle: string;
  exportSurfaceStyle: string;
  exportTextColor: string;
  exportMutedColor: string;
  exportBorderColor: string;
}

export interface IndustryMeta {
  id: IndustryId;
  label: LocalizedText;
  icon: string;
  accent: string;
}

export interface TemplateMetric {
  value: string;
  label: LocalizedText;
}

export interface TemplateFeature {
  icon: string;
  title: LocalizedText;
  description: LocalizedText;
  tag?: LocalizedText;
}

export interface TemplateShowcaseItem {
  title: LocalizedText;
  subtitle: LocalizedText;
  meta: string;
  badge?: LocalizedText;
  accentFrom: string;
  accentTo: string;
}

export interface TemplatePricingPlan {
  name: LocalizedText;
  monthlyPrice: string;
  yearlyPrice: string;
  description: LocalizedText;
  features: LocalizedText[];
  highlighted?: boolean;
  cta: LocalizedText;
}

export interface TemplateTestimonial {
  quote: LocalizedText;
  author: string;
  role: LocalizedText;
  rating: number;
}

export interface TemplateFaq {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface StudioTemplate {
  id: string;
  slug: string;
  brandName: string;
  industry: TemplateIndustry;
  designStyle: TemplateDesignStyle;
  layout: LayoutVariant;
  defaultTheme: ThemeId;
  isFeatured?: boolean;
  collection?: 'personal' | 'commerce' | 'portfolio';
  accentHex: string;
  secondaryHex: string;
  accentGradient: string;
  tags: string[];
  photo?: TemplatePhotoId;
  campaignPreview?: { cover: 'mosaic' | 'poster' | 'route' | 'directory' | 'editorial' | 'playbook'; photo: TemplatePhotoId };
  title: LocalizedText;
  subtitle: LocalizedText;
  badge: LocalizedText;
  heroHeadline: LocalizedText;
  heroSubheadline: LocalizedText;
  primaryCta: LocalizedText;
  secondaryCta: LocalizedText;
  navItems: LocalizedText[];
  metrics: TemplateMetric[];
  featuresTitle: LocalizedText;
  featuresSubtitle: LocalizedText;
  features: TemplateFeature[];
  showcaseTitle: LocalizedText;
  showcaseSubtitle: LocalizedText;
  showcaseItems: TemplateShowcaseItem[];
  pricingTitle: LocalizedText;
  pricingSubtitle: LocalizedText;
  plans: TemplatePricingPlan[];
  testimonials: TemplateTestimonial[];
  faqs: TemplateFaq[];
  ctaHeadline: LocalizedText;
  ctaSubheadline: LocalizedText;
  footerTagline: LocalizedText;
}

export interface CustomizerState {
  brandNameOverride: string;
  accentOverride: string;
  styleOverride: TemplateDesignStyle | null;
  links?: Record<string, string>;
  profileName?: string;
  profileBio?: string;
  profileHandle?: string;
}

export interface RuntimeInfo {
  isTauri: boolean;
  os: string;
  arch: string;
  appVersion: string;
  exportsDir: string;
}
