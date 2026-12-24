import React, { useState } from 'react';
import {
  Activity,
  ArrowLeftRight,
  ArrowRight,
  Award,
  Building2,
  Check,
  ChevronDown,
  Clock,
  Code2,
  Compass,
  Cpu,
  CreditCard,
  Dumbbell,
  FileText,
  Flame,
  Globe,
  HeartPulse,
  Layers,
  Layout,
  Lock,
  Menu,
  Palette,
  Plane,
  RefreshCw,
  Scale,
  Shield,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  TrendingUp,
  Truck,
  Users,
  UtensilsCrossed,
  Video,
  Wine,
  Workflow,
  X,
  Zap,
} from 'lucide-react';
import type {
  TemplateDesignStyle,
  ThemeConfig,
} from '../../types';
import { UI_TEXT } from '../../data/i18n';
import { localize } from '../../data/localized';
import { DESIGN_STYLE_MAP } from '../../data/designStyles';
import { HeroVisualShowcase } from './HeroVisualShowcase';
import { TemplatePhoto } from './TemplatePhoto';
import { hasSubscriptionPricing } from './pricing';
import type { LandingPageProps, LandingTemplateModule } from './types';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  Activity,
  ArrowLeftRight,
  Award,
  Building2,
  Clock,
  Code2,
  Compass,
  Cpu,
  CreditCard,
  Dumbbell,
  FileText,
  Flame,
  Globe,
  HeartPulse,
  Layers,
  Layout,
  Lock,
  Palette,
  Plane,
  RefreshCw,
  Scale,
  Shield,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Truck,
  Users,
  UtensilsCrossed,
  Video,
  Wine,
  Workflow,
  Zap,
};

export function getStyleTokens(
  style: TemplateDesignStyle,
  theme: ThemeConfig
): {
  surfaceClass: string;
  surfaceInlineStyle: React.CSSProperties;
  buttonExtraClass: string;
  radiusClass: string;
  isSerif: boolean;
  isMonoBadge: boolean;
} {
  switch (style) {
    case 'neubrutalism':
      return {
        surfaceClass: theme.isDark ? 'style-neubrutalism-dark' : 'style-neubrutalism-light',
        surfaceInlineStyle: {},
        buttonExtraClass: theme.isDark
          ? 'border-2 border-white shadow-[4px_4px_0_#ffffff] rounded-xl'
          : 'border-2 border-slate-950 shadow-[4px_4px_0_#020617] rounded-xl',
        radiusClass: 'rounded-xl',
        isSerif: false,
        isMonoBadge: true,
      };
    case 'neumorphism':
      return {
        surfaceClass: theme.isDark ? 'style-neumorphism-dark' : 'style-neumorphism-light',
        surfaceInlineStyle: {},
        buttonExtraClass: 'rounded-2xl shadow-lg',
        radiusClass: 'rounded-[26px]',
        isSerif: false,
        isMonoBadge: false,
      };
    case 'claymorphism':
      return {
        surfaceClass: theme.isDark ? 'style-claymorphism-dark' : 'style-claymorphism-light',
        surfaceInlineStyle: {},
        buttonExtraClass:
          'rounded-full shadow-[0_10px_22px_rgba(37,99,235,0.28),inset_0_3px_6px_rgba(255,255,255,0.45)]',
        radiusClass: 'rounded-[30px]',
        isSerif: false,
        isMonoBadge: false,
      };
    case 'luxury-serif':
      return {
        surfaceClass: theme.isDark ? 'style-luxury-dark' : 'style-luxury-light',
        surfaceInlineStyle: {},
        buttonExtraClass: 'rounded-lg tracking-wide',
        radiusClass: 'rounded-xl',
        isSerif: true,
        isMonoBadge: false,
      };
    case 'dark-futuristic':
      return {
        surfaceClass: theme.isDark ? 'style-cyber-surface' : `${theme.surfaceClass} rounded-2xl`,
        surfaceInlineStyle: {},
        buttonExtraClass: 'rounded-xl shadow-lg',
        radiusClass: 'rounded-2xl',
        isSerif: false,
        isMonoBadge: true,
      };
    case 'bento-modern':
      return {
        surfaceClass: `${theme.surfaceClass} rounded-[22px]`,
        surfaceInlineStyle: {},
        buttonExtraClass: 'rounded-xl shadow-md',
        radiusClass: 'rounded-[22px]',
        isSerif: false,
        isMonoBadge: true,
      };
    case 'aurora-gradient':
      return {
        surfaceClass: `surface-highlight ${theme.surfaceClass} rounded-3xl`,
        surfaceInlineStyle: {},
        buttonExtraClass: 'rounded-full shadow-lg',
        radiusClass: 'rounded-3xl',
        isSerif: false,
        isMonoBadge: false,
      };
    case 'corporate-trust':
      return {
        surfaceClass: `${theme.surfaceClass} rounded-xl`,
        surfaceInlineStyle: {},
        buttonExtraClass: 'rounded-lg shadow-sm',
        radiusClass: 'rounded-xl',
        isSerif: false,
        isMonoBadge: false,
      };
    case 'industrial-spec':
      return {
        surfaceClass: theme.surfaceClass + ' landing-spec-surface rounded-sm',
        surfaceInlineStyle: {},
        buttonExtraClass: 'rounded-sm font-mono-code',
        radiusClass: 'rounded-sm',
        isSerif: false,
        isMonoBadge: true,
      };
    case 'studio-portfolio':
    case 'hospitality-editorial':
      return {
        surfaceClass: theme.surfaceClass + ' landing-editorial-surface rounded-lg',
        surfaceInlineStyle: {},
        buttonExtraClass: 'rounded-md',
        radiusClass: 'rounded-lg',
        isSerif: true,
        isMonoBadge: false,
      };
    case 'service-local':
    case 'community-impact':
    case 'product-catalog':
    case 'cinematic':
      return {
        surfaceClass: theme.surfaceClass + ' rounded-2xl',
        surfaceInlineStyle: {},
        buttonExtraClass: style === 'service-local' ? 'rounded-xl' : 'rounded-full',
        radiusClass: 'rounded-2xl',
        isSerif: false,
        isMonoBadge: false,
      };
    case 'minimal-editorial':
    default:
      return {
        surfaceClass: `${theme.surfaceClass} rounded-2xl`,
        surfaceInlineStyle: {},
        buttonExtraClass: 'rounded-full shadow-sm',
        radiusClass: 'rounded-2xl',
        isSerif: false,
        isMonoBadge: false,
      };
  }
}

type LandingPageRendererProps = LandingPageProps & Pick<LandingTemplateModule, 'page' | 'HeroVisual'>;
const demoLabel = localize('Nội dung và số liệu minh họa', 'Illustrative demo content and figures', '見本の内容・数値です', '예시 콘텐츠 및 수치입니다');

export const LandingPageRenderer: React.FC<LandingPageRendererProps> = ({ page, HeroVisual, ...props }) =>
  page
    ? <page.Component {...props} />
    : <StandardLandingPage {...props} HeroVisual={HeroVisual} />;

const StandardLandingPage: React.FC<LandingPageProps & Pick<LandingTemplateModule, 'HeroVisual'>> = ({
  template,
  lang,
  theme,
  customizer,
  viewport = 'desktop',
  HeroVisual = HeroVisualShowcase,
}) => {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('yearly');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const ui = UI_TEXT[lang];
  const brand = customizer.brandNameOverride.trim() || template.brandName;
  const accent = customizer.accentOverride || template.accentHex;
  const activeStyle: TemplateDesignStyle = customizer.styleOverride || template.designStyle;
  const tokens = getStyleTokens(activeStyle, theme);

  const subscriptions = hasSubscriptionPricing(template);
  const showHeroVisual =
    !template.photo || HeroVisual !== HeroVisualShowcase ||
    template.layout === 'dooh-media' || template.layout === 'healthcare-clinic';

  const isMobile = viewport === 'mobile';
  const isTablet = viewport === 'tablet';
  const showAmbientOrbs = activeStyle === 'aurora-gradient';

  // Responsive grids that obey BOTH explicit preview viewport AND physical screen size
  const metricsGridCls = isMobile
    ? 'grid-cols-2 gap-2.5'
    : isTablet
    ? 'grid-cols-2 gap-4'
    : 'grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-5';

  const featuresGridCls = isMobile
    ? 'grid-cols-1 gap-4'
    : isTablet
    ? 'grid-cols-2 gap-4'
    : 'grid-cols-1 md:grid-cols-2 gap-5';

  const showcaseGridCls = isMobile
    ? 'grid-cols-1 gap-4'
    : isTablet
    ? 'grid-cols-2 gap-4'
    : 'grid-cols-1 md:grid-cols-3 gap-6';

  const pricingGridCls = isMobile
    ? 'grid-cols-1 gap-5'
    : isTablet
    ? 'grid-cols-2 gap-5'
    : 'grid-cols-1 md:grid-cols-3 gap-6';

  const testimonialsGridCls = isMobile
    ? 'grid-cols-1 gap-4'
    : 'grid-cols-1 md:grid-cols-2 gap-5';

  return (
    <div
      data-landing-style={activeStyle}
      className={`relative min-h-full overflow-x-hidden ${theme.textPrimaryClass}`}
      style={{
        background:
          activeStyle === 'neubrutalism' && !theme.isDark
            ? 'radial-gradient(rgba(15,23,42,0.12) 1px, transparent 1px), #fff9eb'
            : activeStyle === 'neumorphism' && !theme.isDark
            ? '#eaf0f6'
            : theme.canvasBgCss,
        backgroundSize: activeStyle === 'neubrutalism' ? '20px 20px' : undefined,
      }}
    >
      {/* Ambient Orbs for the Aurora style */}
      {showAmbientOrbs && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="animate-orb-slow absolute -top-24 -left-24 h-96 w-96 rounded-full opacity-35 blur-3xl"
            style={{ background: accent }}
          />
          <div
            className="animate-orb-reverse absolute top-1/3 -right-24 h-[26rem] w-[26rem] rounded-full opacity-30 blur-3xl"
            style={{ background: template.secondaryHex }}
          />
        </div>
      )}

      <div
        className={`relative z-10 mx-auto max-w-6xl pb-14 pt-4 ${
          isMobile ? 'px-3.5' : 'px-4 sm:px-8'
        }`}
      >
        {/* Sticky Adaptive Navigation (with real Mobile Hamburger Drawer on Phone!) */}
        <header
          style={tokens.surfaceInlineStyle}
          className={`sticky top-3 z-30 ${tokens.surfaceClass} ${
            isMobile ? 'px-3.5 py-2.5' : 'px-4 py-3 sm:px-6'
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex shrink-0 items-center gap-2.5">
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center text-white shadow-md ${
                  activeStyle === 'neubrutalism'
                    ? 'rounded-lg border-2 border-slate-950'
                    : 'rounded-xl'
                }`}
                style={{
                  background: `linear-gradient(135deg, ${accent}, ${template.secondaryHex})`,
                }}
              >
                <Sparkles className="h-4 w-4" />
              </span>
              <span
                className={`whitespace-nowrap text-sm font-extrabold tracking-tight sm:text-base ${
                  tokens.isSerif ? 'font-serif-editorial text-lg' : ''
                }`}
              >
                {brand}
              </span>
            </div>

            {/* Desktop/Tablet Links */}
            {!isMobile && (
              <nav className="hidden items-center gap-4 lg:flex">
                {template.navItems.map((nav, i) => (
                  <a
                    key={i}
                    href={`#lp-sec-${i}`}
                    className={`whitespace-nowrap text-sm font-medium transition-opacity hover:opacity-100 ${theme.textSecondaryClass} opacity-85`}
                  >
                    {nav[lang]}
                  </a>
                ))}
              </nav>
            )}

            <div className="flex shrink-0 items-center gap-2">
              {!isMobile && (
                <a
                  href="#lp-cta"
                  className={`whitespace-nowrap px-4 py-2 text-xs font-bold text-white transition-transform hover:-translate-y-0.5 sm:text-sm ${tokens.buttonExtraClass}`}
                  style={{
                    background:
                      activeStyle === 'neubrutalism'
                        ? accent
                        : `linear-gradient(135deg, ${accent}, ${template.secondaryHex})`,
                  }}
                >
                  {template.primaryCta[lang]}
                </a>
              )}

              {/* Mobile Hamburger Toggle */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Toggle menu"
                className={`cursor-pointer flex h-9 w-9 items-center justify-center rounded-xl border ${theme.borderClass} ${
                  isMobile ? 'inline-flex' : 'inline-flex lg:hidden'
                }`}
              >
                {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Expandable Mobile Navigation Drawer */}
          {mobileMenuOpen && (
            <div className="mt-3 space-y-2 border-t border-current/10 pt-3">
              {template.navItems.map((nav, i) => (
                <a
                  key={i}
                  href={`#lp-sec-${i}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block rounded-xl px-3 py-2 text-sm font-semibold hover:bg-current/5 ${theme.textPrimaryClass}`}
                >
                  {nav[lang]}
                </a>
              ))}
              <a
                href="#lp-cta"
                onClick={() => setMobileMenuOpen(false)}
                className={`mt-2 block py-2.5 text-center text-xs font-bold text-white ${tokens.buttonExtraClass}`}
                style={{
                  background: `linear-gradient(135deg, ${accent}, ${template.secondaryHex})`,
                }}
              >
                {template.primaryCta[lang]}
              </a>
            </div>
          )}
        </header>

        {/* Hero Section */}
        <section className={`${isMobile ? 'pt-9 pb-8' : 'pt-12 pb-10 sm:pt-18'} text-center`}>
          <div className={template.photo ? 'landing-intro landing-intro-photo' : 'landing-intro'}>
          <div className="landing-intro-copy">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-[10px] font-bold tracking-wider uppercase sm:text-[11px] ${
              tokens.isMonoBadge ? 'font-mono-code' : ''
            } ${
              activeStyle === 'neubrutalism'
                ? 'rounded-lg border-2 border-slate-950 bg-amber-300 text-slate-950 shadow-[3px_3px_0_#020617]'
                : `rounded-full ${theme.badgeClass}`
            }`}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: activeStyle === 'neubrutalism' ? '#020617' : accent }}
            />
            <span>{template.badge[lang]}</span>
          </div>

          <h1
            className={`mx-auto mt-5 max-w-4xl font-extrabold tracking-tight ${
              isMobile
                ? 'text-2xl leading-[1.16]'
                : isTablet
                ? 'text-4xl leading-[1.12]'
                : 'text-3xl sm:text-5xl lg:text-[3.4rem] lg:leading-[1.09]'
            } ${tokens.isSerif ? 'font-serif-editorial font-bold' : ''}`}
          >
            {template.heroHeadline[lang]}
          </h1>

          <p
            className={`mx-auto mt-4 max-w-2xl leading-relaxed ${
              isMobile ? 'text-sm' : 'text-sm sm:text-lg'
            } ${theme.textSecondaryClass}`}
          >
            {template.heroSubheadline[lang]}
          </p>

          <div
            className={`mt-7 flex items-center justify-center gap-3 ${
              isMobile ? 'flex-col' : 'flex-wrap'
            }`}
          >
            <a
              href={subscriptions ? "#lp-sec-2" : "#lp-cta"}
              className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:brightness-105 ${
                isMobile ? 'w-full' : ''
              } ${tokens.buttonExtraClass}`}
              style={{
                background:
                  activeStyle === 'neubrutalism'
                    ? accent
                    : `linear-gradient(135deg, ${accent}, ${template.secondaryHex})`,
              }}
            >
              {template.primaryCta[lang]}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#lp-sec-1"
              className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold transition-all hover:-translate-y-0.5 ${
                isMobile ? 'w-full' : ''
              } ${
                activeStyle === 'neubrutalism'
                  ? 'rounded-xl border-2 border-slate-950 bg-white text-slate-950 shadow-[4px_4px_0_#020617]'
                  : `${tokens.buttonExtraClass} ${theme.buttonSecondaryClass}`
              }`}
            >
              {template.secondaryCta[lang]}
            </a>
          </div>

          </div>
          {template.photo && <TemplatePhoto photo={template.photo} lang={lang} className="landing-cover" />}
          </div>
          <p className={`mt-4 text-xs ${theme.textMutedClass}`}>{demoLabel[lang]}</p>

          {/* Interactive Hero Visual Showcase */}
          {showHeroVisual && <HeroVisual
            template={template}
            lang={lang}
            theme={theme}
            activeStyle={activeStyle}
            viewport={viewport}
            accentColor={accent}
            surfaceClass={tokens.surfaceClass}
            surfaceInlineStyle={tokens.surfaceInlineStyle}
          />}

          {/* Metrics Strip */}
          {template.metrics.length > 0 && <div className={`mt-10 grid ${metricsGridCls}`}>
            {template.metrics.map((metric, idx) => (
              <div
                key={idx}
                style={tokens.surfaceInlineStyle}
                className={`${tokens.surfaceClass} p-4 text-center sm:p-5`}
              >
                <div
                  className={`font-extrabold tracking-tight ${
                    isMobile ? 'text-xl' : 'text-2xl sm:text-3xl'
                  }`}
                  style={{ color: accent }}
                >
                  {metric.value}
                </div>
                <div className={`mt-1 text-[11px] font-medium sm:text-xs ${theme.textMutedClass}`}>
                  {metric.label[lang]}
                </div>
              </div>
            ))}
          </div>
          }
        </section>

        {/* Features Section */}
        <section id="lp-sec-0" className={isMobile ? 'py-10' : 'py-14'}>
          <div className="mx-auto max-w-2xl text-center">
            <h2
              className={`font-extrabold tracking-tight ${
                isMobile ? 'text-xl' : 'text-2xl sm:text-4xl'
              } ${tokens.isSerif ? 'font-serif-editorial' : ''}`}
            >
              {template.featuresTitle[lang]}
            </h2>
            <p className={`mt-2.5 text-xs sm:text-base ${theme.textSecondaryClass}`}>
              {template.featuresSubtitle[lang]}
            </p>
          </div>

          <div className={`mt-8 grid ${featuresGridCls}`}>
            {template.features.map((feat, idx) => {
              const IconComp = ICON_MAP[feat.icon] || Sparkles;
              return (
                <article
                  key={idx}
                  style={tokens.surfaceInlineStyle}
                  className={`${tokens.surfaceClass} p-5 transition-transform hover:-translate-y-1 sm:p-6`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center text-white shadow-md ${
                        activeStyle === 'neubrutalism'
                          ? 'rounded-xl border-2 border-slate-950'
                          : 'rounded-2xl'
                      }`}
                      style={{
                        background: `linear-gradient(135deg, ${accent}, ${template.secondaryHex})`,
                      }}
                    >
                      <IconComp className="h-5 w-5" />
                    </div>
                    {feat.tag && (
                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                          tokens.isMonoBadge ? 'font-mono-code' : ''
                        } ${theme.badgeClass}`}
                      >
                        {feat.tag[lang]}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 text-base font-bold tracking-tight sm:text-lg">
                    {feat.title[lang]}
                  </h3>
                  <p className={`mt-2 text-xs leading-relaxed sm:text-sm ${theme.textSecondaryClass}`}>
                    {feat.description[lang]}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Industry Showcase Section */}
        <section id="lp-sec-1" className={isMobile ? 'py-10' : 'py-14'}>
          <div className="mx-auto max-w-2xl text-center">
            <h2
              className={`font-extrabold tracking-tight ${
                isMobile ? 'text-xl' : 'text-2xl sm:text-4xl'
              } ${tokens.isSerif ? 'font-serif-editorial' : ''}`}
            >
              {template.showcaseTitle[lang]}
            </h2>
            <p className={`mt-2.5 text-xs sm:text-base ${theme.textSecondaryClass}`}>
              {template.showcaseSubtitle[lang]}
            </p>
          </div>

          <div className={`mt-8 grid ${showcaseGridCls}`}>
            {template.showcaseItems.map((item, idx) => (
              <article
                key={idx}
                style={tokens.surfaceInlineStyle}
                className={`${tokens.surfaceClass} overflow-hidden transition-transform hover:-translate-y-1`}
              >
                <div
                  className="flex h-36 flex-col justify-between p-5 text-white"
                  style={{
                    background: `linear-gradient(135deg, ${item.accentFrom}, ${item.accentTo})`,
                  }}
                >
                  <div className="flex items-center justify-between">
                    {item.badge && (
                      <span className="rounded-full bg-black/25 px-3 py-1 text-[10px] font-bold">
                        {item.badge[lang]}
                      </span>
                    )}
                    <Sparkles className="h-4 w-4 opacity-80" />
                  </div>
                  <div className="text-lg font-extrabold tracking-tight sm:text-xl">
                    {item.meta}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold sm:text-lg">{item.title[lang]}</h3>
                  <p className={`mt-2 text-xs leading-relaxed sm:text-sm ${theme.textSecondaryClass}`}>
                    {item.subtitle[lang]}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Interactive Pricing Section */}
        <section id="lp-sec-2" className={isMobile ? 'py-10' : 'py-14'}>
          <div className="mx-auto max-w-2xl text-center">
            <h2
              className={`font-extrabold tracking-tight ${
                isMobile ? 'text-xl' : 'text-2xl sm:text-4xl'
              } ${tokens.isSerif ? 'font-serif-editorial' : ''}`}
            >
              {template.pricingTitle[lang]}
            </h2>
            <p className={`mt-2.5 text-xs sm:text-base ${theme.textSecondaryClass}`}>
              {template.pricingSubtitle[lang]}
            </p>

            {subscriptions && <div className="mt-5 inline-flex items-center gap-1 rounded-2xl border border-current/15 bg-current/[0.05] p-1">
              <button
                type="button"
                onClick={() => setBilling('monthly')}
                className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                  billing === 'monthly' ? 'text-white shadow' : 'opacity-75 hover:opacity-100'
                }`}
                style={billing === 'monthly' ? { background: accent } : undefined}
              >
                {ui.monthly}
              </button>
              <button
                type="button"
                onClick={() => setBilling('yearly')}
                className={`cursor-pointer inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                  billing === 'yearly' ? 'text-white shadow' : 'opacity-75 hover:opacity-100'
                }`}
                style={billing === 'yearly' ? { background: accent } : undefined}
              >
                {ui.yearly}
              </button>
            </div>}
          </div>

          <div className={`mt-8 grid ${pricingGridCls}`}>
            {template.plans.map((plan, idx) => (
              <div
                key={idx}
                style={{
                  ...tokens.surfaceInlineStyle,
                  ...(plan.highlighted && activeStyle !== 'neubrutalism'
                    ? { borderColor: accent, borderWidth: '2px' }
                    : {}),
                }}
                className={`${tokens.surfaceClass} flex flex-col justify-between p-6 transition-transform hover:-translate-y-1`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold sm:text-lg">{plan.name[lang]}</h3>
                    {plan.highlighted && (
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[10px] font-bold text-white"
                        style={{ background: accent }}
                      >
                        Popular
                      </span>
                    )}
                  </div>
                  <div
                    className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl"
                    style={{ color: accent }}
                  >
                    {subscriptions && billing === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice}
                  </div>
                  <p className={`mt-2 text-xs sm:text-sm ${theme.textMutedClass}`}>
                    {plan.description[lang]}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {plan.features.map((feat, fi) => (
                      <li key={fi} className="flex items-start gap-2 text-xs sm:text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accent }} />
                        <span className={theme.textSecondaryClass}>{feat[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#lp-cta"
                  className={`mt-7 block py-3 text-center text-xs font-bold transition-all hover:brightness-105 sm:text-sm ${
                    tokens.buttonExtraClass
                  } ${plan.highlighted ? 'text-white' : theme.buttonSecondaryClass}`}
                  style={
                    plan.highlighted
                      ? {
                          background:
                            activeStyle === 'neubrutalism'
                              ? accent
                              : `linear-gradient(135deg, ${accent}, ${template.secondaryHex})`,
                        }
                      : undefined
                  }
                >
                  {plan.cta[lang]}
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        {template.testimonials.length > 0 && <section className={isMobile ? 'py-8' : 'py-12'}>
          <h2 className="text-center text-xl font-extrabold tracking-tight sm:text-3xl">
            {ui.testimonialsTitle}
          </h2>
          <div className={`mt-7 grid ${testimonialsGridCls}`}>
            {template.testimonials.map((t, idx) => (
              <blockquote
                key={idx}
                style={tokens.surfaceInlineStyle}
                className={`${tokens.surfaceClass} p-5 sm:p-6`}
              >
                <div className="flex gap-1 text-amber-400">
                  {Array.from({ length: t.rating }).map((_, si) => (
                    <Star key={si} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-3.5 text-sm leading-relaxed font-medium sm:text-base">
                  “{t.quote[lang]}”
                </p>
                <footer className="mt-4 flex items-center gap-3">
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold text-white"
                    style={{
                      background: `linear-gradient(135deg, ${accent}, ${template.secondaryHex})`,
                    }}
                  >
                    {t.author.slice(0, 1)}
                  </div>
                  <div>
                    <div className="text-sm font-bold">{t.author}</div>
                    <div className={`text-xs ${theme.textMutedClass}`}>{t.role[lang]}</div>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>}

        {/* Interactive FAQ */}
        <section id="lp-sec-3" className={isMobile ? 'py-8' : 'py-12'}>
          <h2 className="text-center text-xl font-extrabold tracking-tight sm:text-3xl">
            {ui.faqTitle}
          </h2>
          <div className="mx-auto mt-7 max-w-3xl space-y-3">
            {template.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  style={tokens.surfaceInlineStyle}
                  className={`${tokens.surfaceClass} overflow-hidden`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-xs font-bold sm:text-base"
                  >
                    <span>{faq.question[lang]}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className={`px-5 pb-4 text-xs leading-relaxed sm:text-sm ${theme.textSecondaryClass}`}>
                      {faq.answer[lang]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Final Conversion CTA */}
        <section id="lp-cta" className="pt-6 pb-10">
          <div
            style={tokens.surfaceInlineStyle}
            className={`${tokens.surfaceClass} relative overflow-hidden px-5 py-10 text-center sm:px-12 sm:py-14`}
          >
            <h2
              className={`relative font-extrabold tracking-tight ${
                isMobile ? 'text-xl' : 'text-2xl sm:text-4xl'
              } ${tokens.isSerif ? 'font-serif-editorial' : ''}`}
            >
              {template.ctaHeadline[lang]}
            </h2>
            <p className={`relative mx-auto mt-3 max-w-xl text-xs sm:text-base ${theme.textSecondaryClass}`}>
              {template.ctaSubheadline[lang]}
            </p>
            <div className="relative mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                className={`cursor-pointer inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 ${
                  isMobile ? 'w-full' : ''
                } ${tokens.buttonExtraClass}`}
                style={{
                  background:
                    activeStyle === 'neubrutalism'
                      ? accent
                      : `linear-gradient(135deg, ${accent}, ${template.secondaryHex})`,
                }}
              >
                {template.primaryCta[lang]}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer
          className={`flex flex-wrap items-center justify-between gap-3 border-t pt-7 text-xs ${theme.borderClass} ${theme.textMutedClass}`}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: accent }} />
            <strong className={theme.textPrimaryClass}>{brand}</strong>
            <span>— {template.footerTagline[lang]}</span>
          </div>
          <div className="font-mono-code text-[11px]">
            {DESIGN_STYLE_MAP[activeStyle].label[lang]} · DoToPage Tauri v2
          </div>
        </footer>
      </div>
    </div>
  );
};
