import type { Language, StudioTemplate } from '../types';
import { THEMES } from '../data/themes';
import { TemplatePhoto } from '../templates/shared/TemplatePhoto';

export function TemplateMiniature({ template, lang, expanded = false }: {
  template: StudioTemplate;
  lang: Language;
  expanded?: boolean;
}) {
  const dark = THEMES[template.defaultTheme].isDark;
  const rows = template.metrics.length
    ? template.metrics.slice(0, 3).map(({ value, label }) => ({ value, label: label[lang] }))
    : template.showcaseItems.slice(0, 3).map(({ meta, title }) => ({ value: meta, label: title[lang] }));
  const layout = template.collection || (template.industry === 'dooh-media' ? 'dooh' : 'standard');
  return (
    <div
      aria-hidden="true"
      data-miniature={layout}
      data-mini-campaign={template.campaignPreview?.cover}
      data-mini-style={template.designStyle}
      data-mini-dark={dark ? 'true' : 'false'}
      className={`template-mini ${expanded ? 'template-mini-expanded' : ''}`}
    >
      <div className="template-mini-top">
        <span className="template-mini-brand">
          <i style={{ backgroundColor: template.accentHex }} />
          <strong>{template.brandName}</strong>
        </span>
        <span className="template-mini-nav"><i /><i /><i style={{ backgroundColor: template.accentHex }} /></span>
      </div>
      <div className="template-mini-copy">
        <p>{template.heroHeadline[lang]}</p>
        <span>{template.heroSubheadline[lang]}</span>
      </div>
      {template.campaignPreview && <TemplatePhoto photo={template.campaignPreview.photo} lang={lang} decorative className="template-mini-photo" />}
      <div className="template-mini-items">
        {rows.map(({ value, label }, index) => (
          <div key={`${label}-${index}`}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
