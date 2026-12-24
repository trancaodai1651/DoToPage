import type { CSSProperties, MouseEvent } from 'react';
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Building2, BusFront, Camera,
  CarFront, Check, Globe2, Mail, Megaphone, MonitorPlay, Network, Phone, UsersRound,
} from 'lucide-react';
import type { Language } from '../../types';
import type { LandingPageProps } from '../shared/types';
import { TemplatePhoto } from '../shared/TemplatePhoto';
import {
  CIRCLE_BRIEF, CIRCLE_CAMPAIGNS, CIRCLE_LABELS, CIRCLE_PROFILE, CIRCLE_PROJECTS, CIRCLE_SERVICES,
} from './content';

const serviceIcons = [MonitorPlay, BusFront, CarFront, Globe2];
const servicePhotos = ['intersection-led', 'double-decker', 'roadshow-convertible'] as const;
const featureIcons = [Building2, Camera, Megaphone, Network];
const contactLinks = [
  { icon: Phone, href: 'tel:+84765119321', label: '0765 119 321' },
  { icon: Mail, href: 'mailto:shop.circlem@gmail.com', label: 'shop.circlem@gmail.com' },
  { icon: Globe2, href: 'https://www.facebook.com/shop.circleM', label: 'FB.com/shop.circleM', external: true },
];

function onSectionLink(event: MouseEvent<HTMLElement>) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  if (!(event.target instanceof Element)) return;
  const href = event.target.closest('a')?.getAttribute('href');
  if (!href?.startsWith('#circle-')) return;
  const section = event.currentTarget.querySelector<HTMLElement>(href);
  if (!section) return;
  event.preventDefault();
  section.focus({ preventScroll: true });
  section.scrollIntoView({ block: 'start' });
}

export function CircleMediaLanding({ template, lang, theme, customizer, photoSources }: LandingPageProps) {
  const text = (value: Record<Language, string>) => value[lang];
  const brandOverride = customizer.brandNameOverride.trim();
  const brand = brandOverride || 'CIRCLE M';
  const accent = customizer.accentOverride || template.accentHex;
  const style = {
    '--circle-accent': accent,
    '--circle-green': customizer.accentOverride
      ? `color-mix(in srgb, ${accent} 38%, #10251c)`
      : accent,
    '--circle-lime': template.secondaryHex,
    '--circle-canvas': theme.id === template.defaultTheme ? '#fff' : theme.canvasBgCss,
    '--circle-fg': theme.id === template.defaultTheme ? '#133227' : theme.exportTextColor,
    '--circle-muted': theme.id === template.defaultTheme ? '#496158' : theme.exportMutedColor,
    '--circle-border': theme.id === template.defaultTheme ? '#dbe6dd' : theme.exportBorderColor,
    '--circle-heading': theme.isDark ? '#f4f9ed' : '#056839',
  } as CSSProperties;

  return (
    <article
      className="circle-landing"
      data-circle-style={customizer.styleOverride || template.designStyle}
      data-click-accent={accent}
      lang={lang}
      onClick={onSectionLink}
      style={style}
    >
      <header className="circle-header">
        <div className="circle-wrap circle-header-inner">
          <a className="circle-wordmark" href="#circle-home">
            <span className="circle-monogram" aria-hidden="true">C</span>
            <span>{brand}</span>
          </a>
          <nav className="circle-nav" aria-label={text(CIRCLE_LABELS.navigation)}>
            <a href="#circle-services">{text(CIRCLE_LABELS.navServices)}</a>
            <a href="#circle-projects">{text(CIRCLE_LABELS.navProjects)}</a>
            <a href="#circle-campaigns">{text(CIRCLE_LABELS.navCampaigns)}</a>
          </nav>
          <a className="circle-header-contact" href="#circle-contact">
            {text(CIRCLE_LABELS.contact)} <ArrowUpRight />
          </a>
        </div>
      </header>

      <section className="circle-wrap circle-hero" id="circle-home" tabIndex={-1} aria-labelledby="circle-title">
        <div className="circle-hero-copy">
          <p className="circle-hero-intro">{text(template.heroHeadline)}</p>
          <h1 id="circle-title">
            {brand}
            {!brandOverride && <span>CM Media</span>}
          </h1>
          <a className="circle-profile-tag" href="#circle-about">{text(template.badge)} <ArrowDown /></a>
          <p className="circle-hero-description">{text(template.heroSubheadline)}</p>
          <a className="circle-button" href="#circle-contact">{text(template.primaryCta)} <ArrowRight /></a>
        </div>
        <div>
          <div className="circle-hero-tiles">
            {CIRCLE_SERVICES.slice(0, 3).map((service, index) => (
              <a className="circle-hero-tile" key={service.id} href={`#circle-service-${service.id}`}>
                <TemplatePhoto photo={servicePhotos[index]} lang={lang} decorative className="circle-tile-photo" sources={photoSources} />
                <div className="circle-tile-label">{text(service.title)} <ArrowDownRight aria-hidden="true" /></div>
              </a>
            ))}
          </div>
          <p className="circle-image-caption">{text(CIRCLE_LABELS.illustration)}</p>
        </div>
      </section>

      <section className="circle-band" id="circle-about" tabIndex={-1} aria-labelledby="circle-about-title">
        <div className="circle-wrap circle-section">
          <div className="circle-section-intro">
            <h2 id="circle-about-title">{brandOverride ? text(template.badge) : text(CIRCLE_LABELS.about)}</h2>
            <p>{text(template.featuresSubtitle)}</p>
          </div>
          <h3 className="circle-metrics-title">{text(CIRCLE_LABELS.capabilities)}</h3>
          <dl className="circle-metrics">
            {template.metrics.map((metric) => (
              <div key={text(metric.label)}>
                <dt>{text(metric.label)}</dt>
                <dd>{metric.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="circle-wrap circle-section" id="circle-services" tabIndex={-1} aria-labelledby="circle-services-title">
        <div className="circle-section-intro">
          <h2 id="circle-services-title">{text(CIRCLE_LABELS.services)}</h2>
        </div>
        <div className="circle-service-grid">
          {CIRCLE_SERVICES.map((service, index) => {
            const Icon = serviceIcons[index];
            return (
              <section className="circle-card" key={service.id} id={`circle-service-${service.id}`} tabIndex={-1} aria-labelledby={`circle-service-title-${service.id}`}>
                <Icon className="circle-card-icon" />
                <h3 id={`circle-service-title-${service.id}`}>{text(service.title)}</h3>
                <ul>
                  {service.items.map((item) => (
                    <li key={text(item)}><Check /> <span>{text(item)}</span></li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </section>

      <section className="circle-band" id="circle-projects" tabIndex={-1} aria-labelledby="circle-projects-title">
        <div className="circle-wrap circle-section">
          <div className="circle-section-intro">
            <h2 id="circle-projects-title">{text(template.showcaseTitle)}</h2>
            <p>{text(template.showcaseSubtitle)}</p>
          </div>
          <ul className="circle-projects">
            {CIRCLE_PROJECTS.map(({ slide, title }) => (
              <li key={slide}>
                <a href={`${CIRCLE_PROFILE}#${slide}`} target="_blank" rel="noopener noreferrer">
                  {text(title)} <ArrowUpRight />
                </a>
              </li>
            ))}
          </ul>
          <a className="circle-button circle-button-lime" href={CIRCLE_PROFILE} target="_blank" rel="noopener noreferrer">
            {text(CIRCLE_LABELS.profile)} <ArrowUpRight />
          </a>
        </div>
      </section>

      <section className="circle-wrap circle-section" id="circle-campaigns" tabIndex={-1} aria-labelledby="circle-campaigns-title">
        <div className="circle-section-intro">
          <h2 id="circle-campaigns-title">{text(template.pricingTitle)}</h2>
          <p>{text(template.pricingSubtitle)}</p>
        </div>
        <div className="circle-campaign-grid">
          {CIRCLE_CAMPAIGNS.map(({ title, items }, index) => {
            const Icon = index === 0 ? UsersRound : Building2;
            return (
              <div className="circle-card" key={text(title)}>
                <Icon className="circle-card-icon" />
                <h3>{text(title)}</h3>
                <ul>
                  {items.map((item) => (
                    <li key={text(item)}><Check /> <span>{text(item)}</span></li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <h3 className="circle-support-title">{brandOverride || text(template.featuresTitle)}</h3>
        <div className="circle-support-grid">
          {template.features.map((feature, index) => {
            const Icon = featureIcons[index];
            return (
              <div className="circle-support-item" key={text(feature.title)}>
                <Icon className="circle-card-icon" />
                <h4>{text(feature.title)}</h4>
                <p>{text(feature.description)}</p>
              </div>
            );
          })}
        </div>
      </section>

      <footer className="circle-band" id="circle-contact" tabIndex={-1} aria-labelledby="circle-contact-title">
        <div className="circle-wrap circle-section">
          <div className="circle-section-intro">
            <h2 id="circle-contact-title">{text(template.ctaHeadline)}</h2>
            <p>{text(template.ctaSubheadline)}</p>
          </div>
          <h3 className="circle-brief-title">{text(CIRCLE_LABELS.briefing)}</h3>
          <ul className="circle-brief">
            {CIRCLE_BRIEF.map(({ title, description }) => (
              <li key={title.en}><strong>{text(title)}</strong><span>{text(description)}</span></li>
            ))}
          </ul>
          <div className="circle-contacts">
            {contactLinks.map(({ icon: Icon, label, href, external }) => (
              <a key={href} href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
                <Icon /> {label}
              </a>
            ))}
          </div>
          <div className="circle-footer-line"><strong>{brand}</strong> <span>{text(template.footerTagline)}</span></div>
        </div>
      </footer>
    </article>
  );
}
