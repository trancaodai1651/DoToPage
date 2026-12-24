import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type {
  CustomizerState,
  Language,
  StudioTemplate,
  TemplateDesignStyle,
  ThemeConfig,
} from '../types';
import { UI_TEXT } from '../data/i18n';
import { DESIGN_STYLE_MAP } from '../data/designStyles';
import { getTemplateModule } from '../templates';
import { TEMPLATE_PHOTOS } from '../templates/shared/photoData';
import places from '../templates/shared/media/places.webp?inline';
import services from '../templates/shared/media/services.webp?inline';
import catalog from '../templates/shared/media/catalog.webp?inline';
import special from '../templates/shared/media/special.webp?inline';
import creatorProducts from '../templates/shared/media/creator-products.webp?inline';
import creatorPortfolio from '../templates/shared/media/creator-portfolio.webp?inline';

import doohExpansion from '../templates/shared/media/dooh-expansion.webp?inline';
import peopleExpansion from '../templates/shared/media/people-expansion.webp?inline';

import fanRoadshow from '../templates/shared/media/fan-roadshow.webp?inline';

const embeddedPhotos = { places, services, catalog, special, creatorProducts, creatorPortfolio, doohExpansion, peopleExpansion, fanRoadshow };

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getExportSurfaceCss(
  style: TemplateDesignStyle,
  theme: ThemeConfig
): { surfaceCss: string; radius: string; btnExtra: string } {
  switch (style) {
    case 'industrial-spec':
      return { surfaceCss: `${theme.exportSurfaceStyle} border-top: 3px solid var(--accent);`, radius: '4px', btnExtra: 'border-radius: 4px;' };
    case 'studio-portfolio':
    case 'hospitality-editorial':
      return { surfaceCss: theme.exportSurfaceStyle, radius: '8px', btnExtra: 'border-radius: 8px;' };
    case 'product-catalog':
    case 'community-impact':
    case 'cinematic':
      return { surfaceCss: theme.exportSurfaceStyle, radius: '16px', btnExtra: 'border-radius: 999px;' };
    case 'neubrutalism':
      return {
        surfaceCss: theme.isDark
          ? 'background: #18181b; border: 2.5px solid #ffffff; box-shadow: 5px 5px 0 #ffffff;'
          : 'background: #ffffff; border: 2.5px solid #020617; box-shadow: 5px 5px 0 #020617;',
        radius: '14px',
        btnExtra: theme.isDark
          ? 'border: 2px solid #ffffff; box-shadow: 4px 4px 0 #ffffff;'
          : 'border: 2px solid #020617; box-shadow: 4px 4px 0 #020617;',
      };
    case 'neumorphism':
      return {
        surfaceCss: theme.isDark
          ? 'background: #141923; border: 1px solid rgba(255,255,255,0.06); box-shadow: 8px 8px 18px rgba(0,0,0,0.58), -6px -6px 14px rgba(255,255,255,0.045);'
          : 'background: #edf2f8; border: 1px solid rgba(255,255,255,0.85); box-shadow: 9px 9px 18px rgba(148,163,184,0.38), -9px -9px 18px rgba(255,255,255,0.95);',
        radius: '26px',
        btnExtra: '',
      };
    case 'claymorphism':
      return {
        surfaceCss: theme.isDark
          ? 'background: linear-gradient(145deg, #1f2740, #151a2e); border: 2px solid rgba(255,255,255,0.12); box-shadow: 12px 16px 32px rgba(0,0,0,0.45), inset -6px -6px 14px rgba(0,0,0,0.35), inset 6px 6px 14px rgba(255,255,255,0.08);'
          : 'background: linear-gradient(145deg, #ffffff, #eef4ff); border: 2px solid #ffffff; box-shadow: 12px 16px 32px rgba(59,130,246,0.14), inset -6px -6px 14px rgba(99,102,241,0.12), inset 6px 6px 14px #ffffff;',
        radius: '30px',
        btnExtra: 'border-radius: 999px;',
      };
    case 'luxury-serif':
      return {
        surfaceCss: theme.exportSurfaceStyle,
        radius: '10px',
        btnExtra: 'border-radius: 8px;',
      };
    default:
      return {
        surfaceCss: theme.exportSurfaceStyle,
        radius: '20px',
        btnExtra: '',
      };
  }
}

export function generateStandaloneHtml(
  template: StudioTemplate,
  lang: Language,
  theme: ThemeConfig,
  customizer: CustomizerState
): string {
  const page = getTemplateModule(template.id)?.page;
  if (page) {
    const title = escapeHtml(customizer.brandNameOverride.trim() || page.title);
    const markup = renderToStaticMarkup(createElement(page.Component, { template, lang, theme, customizer, photoSources: embeddedPhotos }));
    return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <style>body { margin: 0; } ${page.css}</style>
</head>
<body>${markup}</body>
</html>`;
  }

  const brand = escapeHtml(customizer.brandNameOverride.trim() || template.brandName);
  const accent = customizer.accentOverride || template.accentHex;
  const activeStyle: TemplateDesignStyle = customizer.styleOverride || template.designStyle;
  const styleLabel = DESIGN_STYLE_MAP[activeStyle].label[lang];
  const ui = UI_TEXT[lang];
  const { surfaceCss, radius, btnExtra } = getExportSurfaceCss(activeStyle, theme);
  const isSerif = ['luxury-serif', 'studio-portfolio', 'hospitality-editorial'].includes(activeStyle);
  const photo = template.photo ? TEMPLATE_PHOTOS[template.photo] : undefined;
  const photoHtml = photo
    ? `<div class="hero-photo" role="img" aria-label="${escapeHtml(photo.alt[lang])}" style="background-image:url('${embeddedPhotos[photo.group]}');background-position:${photo.position};background-size:${photo.size}"></div>`
    : '';

  const navLinks = template.navItems
    .map(
      (item, idx) =>
        `<a href="#sec-${idx}" class="nav-link">${escapeHtml(item[lang])}</a>`
    )
    .join('\n          ');

  const metricsHtml = template.metrics
    .map(
      (m) => `
      <div class="surface-card metric-card">
        <div class="metric-value">${escapeHtml(m.value)}</div>
        <div class="metric-label">${escapeHtml(m.label[lang])}</div>
      </div>`
    )
    .join('');

  const featuresHtml = template.features
    .map(
      (f) => `
      <article class="surface-card feature-card">
        ${f.tag ? `<span class="pill-tag">${escapeHtml(f.tag[lang])}</span>` : ''}
        <h3>${escapeHtml(f.title[lang])}</h3>
        <p>${escapeHtml(f.description[lang])}</p>
      </article>`
    )
    .join('');

  const showcaseHtml = template.showcaseItems
    .map(
      (s) => `
      <article class="surface-card showcase-card">
        <div class="showcase-banner" style="background: linear-gradient(135deg, ${s.accentFrom}, ${s.accentTo});">
          ${s.badge ? `<span class="banner-badge">${escapeHtml(s.badge[lang])}</span>` : ''}
          <span class="banner-meta">${escapeHtml(s.meta)}</span>
        </div>
        <div class="showcase-body">
          <h3>${escapeHtml(s.title[lang])}</h3>
          <p>${escapeHtml(s.subtitle[lang])}</p>
        </div>
      </article>`
    )
    .join('');

  const plansHtml = template.plans
    .map(
      (p) => `
      <article class="surface-card plan-card ${p.highlighted ? 'plan-highlighted' : ''}">
        <div class="plan-head">
          <h3>${escapeHtml(p.name[lang])}</h3>
          <div class="plan-price">${escapeHtml(p.monthlyPrice)}</div>
          <p>${escapeHtml(p.description[lang])}</p>
        </div>
        <ul class="plan-list">
          ${p.features
            .map((feat) => `<li><span>✓</span> ${escapeHtml(feat[lang])}</li>`)
            .join('')}
        </ul>
        <a href="#cta" class="btn ${p.highlighted ? 'btn-primary' : 'btn-secondary'} full">${escapeHtml(
          p.cta[lang]
        )}</a>
      </article>`
    )
    .join('');

  const testimonialsHtml = template.testimonials
    .map(
      (t) => `
      <blockquote class="surface-card quote-card">
        <div class="stars">${'★'.repeat(t.rating)}</div>
        <p>“${escapeHtml(t.quote[lang])}”</p>
        <footer>
          <strong>${escapeHtml(t.author)}</strong>
          <span>${escapeHtml(t.role[lang])}</span>
        </footer>
      </blockquote>`
    )
    .join('');

  const faqsHtml = template.faqs
    .map(
      (f) => `
      <details class="surface-card faq-item">
        <summary>${escapeHtml(f.question[lang])}</summary>
        <p>${escapeHtml(f.answer[lang])}</p>
      </details>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${brand} — ${escapeHtml(template.title[lang])}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --accent: ${accent};
      --text: ${theme.exportTextColor};
      --muted: ${theme.exportMutedColor};
      --border: ${theme.exportBorderColor};
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Be Vietnam Pro', system-ui, -apple-system, sans-serif;
      color: var(--text);
      ${theme.exportBgStyle}
      min-height: 100vh;
      line-height: 1.6;
      overflow-x: hidden;
    }
    h1, h2 { ${isSerif ? "font-family: 'Playfair Display', Georgia, serif;" : ''} }
    .container { max-width: 1140px; margin: 0 auto; padding: 0 20px; }
    .surface-card { ${surfaceCss} border-radius: ${radius}; position: relative; }
    header { position: sticky; top: 12px; z-index: 40; margin: 12px auto 0; max-width: 1140px; padding: 0 20px; }
    .nav-bar { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 20px; }
    .brand { font-weight: 800; font-size: 1.05rem; display: flex; align-items: center; gap: 10px; }
    .brand-dot { width: 12px; height: 12px; border-radius: 999px; background: var(--accent); }
    nav { display: flex; gap: 20px; align-items: center; }
    .nav-link { color: var(--muted); text-decoration: none; font-size: 0.9rem; font-weight: 500; }
    .nav-link:hover { color: var(--text); }
    .btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      padding: 12px 22px; border-radius: 14px; font-weight: 700; font-size: 0.92rem;
      text-decoration: none; cursor: pointer; transition: transform 0.2s; ${btnExtra}
    }
    .btn:hover { transform: translateY(-1px); }
    .btn-primary { background: var(--accent); color: #ffffff; }
    .btn-secondary { color: var(--text); border: 1px solid var(--border); background: rgba(255,255,255,0.08); }
    .btn.full { width: 100%; margin-top: 20px; }
    .hero { padding: 68px 0 48px; text-align: center; }
    .hero-badge {
      display: inline-block; padding: 7px 14px; border-radius: 999px; font-size: 0.74rem;
      font-weight: 700; letter-spacing: 0.08em; border: 1px solid var(--border); margin-bottom: 20px;
    }
    .hero h1 { font-size: clamp(1.9rem, 4.6vw, 3.6rem); line-height: 1.12; letter-spacing: -0.025em; font-weight: 800; max-width: 860px; margin: 0 auto 18px; }
    .hero p { font-size: clamp(0.96rem, 2vw, 1.12rem); color: var(--muted); max-width: 660px; margin: 0 auto 28px; }
    .hero-actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
    .hero-photo { aspect-ratio: 3 / 2; border-radius: ${radius}; background-size: 200% 200%; background-repeat: no-repeat; }
    .hero-split { display: grid; gap: 28px; align-items: center; text-align: left; }
    .hero-split .hero-actions { justify-content: flex-start; }
    @media (min-width: 730px) { .hero-split { grid-template-columns: 1fr 1fr; } .hero-catalog .hero-photo { grid-column: 1; grid-row: 1; } }
    .metrics-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin: 40px 0 60px; }
    .metric-card { padding: 20px; text-align: center; }
    .metric-value { font-size: 1.85rem; font-weight: 800; color: var(--accent); }
    .metric-label { font-size: 0.85rem; color: var(--muted); margin-top: 4px; }
    section { padding: 48px 0; }
    .sec-head { text-align: center; max-width: 680px; margin: 0 auto 36px; }
    .sec-head h2 { font-size: clamp(1.5rem, 3vw, 2.35rem); font-weight: 800; margin-bottom: 10px; }
    .sec-head p { color: var(--muted); }
    .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
    .feature-card { padding: 24px; }
    .pill-tag { display: inline-block; font-size: 0.7rem; font-weight: 700; padding: 4px 10px; border-radius: 999px; border: 1px solid var(--border); margin-bottom: 12px; }
    .feature-card h3 { font-size: 1.08rem; margin-bottom: 8px; }
    .feature-card p { color: var(--muted); font-size: 0.92rem; }
    .showcase-card { overflow: hidden; }
    .showcase-banner { height: 140px; padding: 16px; display: flex; flex-direction: column; justify-content: space-between; color: #fff; }
    .banner-badge { align-self: flex-start; font-size: 0.7rem; font-weight: 700; padding: 4px 10px; border-radius: 999px; background: rgba(0,0,0,0.28); }
    .banner-meta { font-weight: 800; font-size: 1.1rem; }
    .showcase-body { padding: 20px; }
    .showcase-body h3 { margin-bottom: 6px; font-size: 1.05rem; }
    .showcase-body p { color: var(--muted); font-size: 0.9rem; }
    .plan-card { padding: 26px; display: flex; flex-direction: column; justify-content: space-between; }
    .plan-highlighted { border: 2px solid var(--accent) !important; }
    .plan-price { font-size: 2.1rem; font-weight: 800; margin: 10px 0 8px; color: var(--accent); }
    .plan-list { list-style: none; margin-top: 16px; display: grid; gap: 9px; }
    .plan-list li { font-size: 0.9rem; color: var(--muted); display: flex; gap: 8px; }
    .plan-list span { color: var(--accent); font-weight: 800; }
    .quote-card { padding: 24px; }
    .stars { color: #f59e0b; letter-spacing: 2px; margin-bottom: 10px; }
    .quote-card p { font-size: 0.98rem; margin-bottom: 16px; }
    .quote-card footer { display: flex; flex-direction: column; font-size: 0.86rem; }
    .quote-card footer span { color: var(--muted); }
    .faq-stack { display: grid; gap: 12px; max-width: 780px; margin: 0 auto; }
    .faq-item { padding: 16px 20px; }
    .faq-item summary { font-weight: 700; cursor: pointer; list-style: none; }
    .faq-item p { margin-top: 10px; color: var(--muted); font-size: 0.92rem; }
    .cta-box { padding: 48px 24px; text-align: center; margin: 32px 0 52px; }
    .cta-box h2 { font-size: clamp(1.5rem, 3vw, 2.35rem); margin-bottom: 12px; }
    .cta-box p { color: var(--muted); max-width: 580px; margin: 0 auto 24px; }
    .site-footer { border-top: 1px solid var(--border); padding: 30px 0 42px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px; color: var(--muted); font-size: 0.85rem; }
    /* Tablet optimization */
    @media (max-width: 960px) {
      .metrics-grid { grid-template-columns: repeat(2, 1fr); }
      .grid-3 { grid-template-columns: repeat(2, 1fr); }
    }
    /* Phone optimization */
    @media (max-width: 640px) {
      nav { display: none; }
      .grid-2, .grid-3 { grid-template-columns: 1fr; }
      .hero { padding: 44px 0 32px; }
      .hero-actions .btn { width: 100%; }
      .nav-bar .btn { padding: 9px 14px; font-size: 0.8rem; }
    }
  </style>
</head>
<body>
  <header>
    <div class="surface-card nav-bar">
      <div class="brand"><span class="brand-dot"></span>${brand}</div>
      <nav>${navLinks}</nav>
      <a href="#cta" class="btn btn-primary">${escapeHtml(template.primaryCta[lang])}</a>
    </div>
  </header>
  <main class="container">
    <section class="hero">
      <div class="${photo ? 'hero-split' : ''} ${activeStyle === 'product-catalog' ? 'hero-catalog' : ''}">
      <div>
      <div class="hero-badge">${escapeHtml(template.badge[lang])}</div>
      <h1>${escapeHtml(template.heroHeadline[lang])}</h1>
      <p>${escapeHtml(template.heroSubheadline[lang])}</p>
      <div class="hero-actions">
        <a href="#cta" class="btn btn-primary">${escapeHtml(template.primaryCta[lang])}</a>
        <a href="#sec-1" class="btn btn-secondary">${escapeHtml(template.secondaryCta[lang])}</a>
      </div>
      </div>
      ${photoHtml}
      </div>
      ${metricsHtml ? `<div class="metrics-grid">${metricsHtml}</div>` : ''}
    </section>
    <section id="sec-0">
      <div class="sec-head"><h2>${escapeHtml(template.featuresTitle[lang])}</h2><p>${escapeHtml(template.featuresSubtitle[lang])}</p></div>
      <div class="grid-2">${featuresHtml}</div>
    </section>
    <section id="sec-1">
      <div class="sec-head"><h2>${escapeHtml(template.showcaseTitle[lang])}</h2><p>${escapeHtml(template.showcaseSubtitle[lang])}</p></div>
      <div class="grid-3">${showcaseHtml}</div>
    </section>
    <section id="sec-2">
      <div class="sec-head"><h2>${escapeHtml(template.pricingTitle[lang])}</h2><p>${escapeHtml(template.pricingSubtitle[lang])}</p></div>
      <div class="grid-3">${plansHtml}</div>
    </section>
    ${testimonialsHtml ? `<section>
      <div class="sec-head"><h2>${escapeHtml(ui.testimonialsTitle)}</h2></div>
      <div class="grid-2">${testimonialsHtml}</div>
    </section>` : ''}
    <section id="sec-3">
      <div class="sec-head"><h2>${escapeHtml(ui.faqTitle)}</h2></div>
      <div class="faq-stack">${faqsHtml}</div>
    </section>
    <section id="cta">
      <div class="surface-card cta-box">
        <h2>${escapeHtml(template.ctaHeadline[lang])}</h2>
        <p>${escapeHtml(template.ctaSubheadline[lang])}</p>
        <a href="#" class="btn btn-primary">${escapeHtml(template.primaryCta[lang])}</a>
      </div>
    </section>
    <footer class="site-footer">
      <div><strong>${brand}</strong> — ${escapeHtml(template.footerTagline[lang])}</div>
      <div>${escapeHtml(styleLabel)} · ${escapeHtml(theme.name[lang])} · DoToPage Tauri v2</div>
    </footer>
  </main>
</body>
</html>`;
}
