import React, { useRef } from 'react';
import { Code2, Eye, Heart, Monitor, Smartphone, Tablet } from 'lucide-react';
import type { Language, StudioTemplate, ThemeConfig } from '../types';
import { INDUSTRY_MAP } from '../data/industries';
import { DESIGN_STYLE_MAP } from '../data/designStyles';
import { THEMES } from '../data/themes';
import { UI_TEXT } from '../data/i18n';
import { getTemplateModule } from '../templates';
import { TemplatePhoto } from '../templates/shared/TemplatePhoto';
import { ORDER_TEXT } from './OrderDialog';

interface TemplateCardProps {
  template: StudioTemplate;
  lang: Language;
  appTheme: ThemeConfig;
  isFavorite: boolean;
  allowHtmlExport: boolean;
  onToggleFavorite: (id: string) => void;
  onPreview: (template: StudioTemplate) => void;
  onOrder: (template: StudioTemplate) => void;
  onQuickExport: (template: StudioTemplate) => void;
}

export const TemplateCard: React.FC<TemplateCardProps> = ({
  template,
  lang,
  appTheme,
  isFavorite,
  allowHtmlExport,
  onToggleFavorite,
  onPreview,
  onOrder,
  onQuickExport,
}) => {
  const ui = UI_TEXT[lang];
  const cardRef = useRef<HTMLElement>(null);
  const industry = INDUSTRY_MAP[template.industry];
  const styleMeta = DESIGN_STYLE_MAP[template.designStyle];
  const tplDefaultTheme = THEMES[template.defaultTheme];
  const Thumbnail = getTemplateModule(template.id)?.Thumbnail;

  const isBrutal = template.designStyle === 'neubrutalism';
  const isNeumo = template.designStyle === 'neumorphism';
  const isClay = template.designStyle === 'claymorphism';
  const isLuxury = template.designStyle === 'luxury-serif';

  const miniMockupClass = isBrutal
    ? 'rounded-xl border-2 border-slate-950 bg-white text-slate-950 shadow-[4px_4px_0_#020617]'
    : isNeumo
    ? tplDefaultTheme.isDark
      ? 'style-neumorphism-dark text-white'
      : 'style-neumorphism-light text-slate-900'
    : isClay
    ? tplDefaultTheme.isDark
      ? 'style-claymorphism-dark text-white'
      : 'style-claymorphism-light text-slate-900'
    : isLuxury
    ? 'rounded-lg border border-stone-400/40 bg-[#fffdf9]/95 text-stone-900 shadow-sm'
    : tplDefaultTheme.isDark
    ? 'rounded-2xl border border-white/15 bg-slate-900/85 text-white shadow-lg'
    : 'rounded-2xl border border-slate-200/90 bg-white/95 text-slate-900 shadow-sm';

  // Subtle 3D tilt + spotlight glare tracking pointer coordinates on fine-pointer desktops
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;
    const rx = (0.5 - py) * 6;
    const ry = (px - 0.5) * 6;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = '';
  };

  return (
    <article
      ref={cardRef}
      data-click-accent={template.accentHex}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`doto-tilt-card group flex flex-col overflow-hidden rounded-3xl ${appTheme.surfaceClass}`}
    >
      {/* Authentic Design-Style Live Miniature Stage */}
      <div
        onClick={() => onPreview(template)}
        className="relative h-52 cursor-pointer overflow-hidden p-4"
        style={{
          background: tplDefaultTheme.canvasBgCss,
          backgroundSize: isBrutal ? '18px 18px' : undefined,
        }}
      >
        {template.photo && <TemplatePhoto photo={template.photo} lang={lang} decorative className="absolute inset-0" />}
        {!template.photo && (template.designStyle === 'aurora-gradient') && (
          <>
            <div
              className="pointer-events-none absolute -top-8 -left-6 h-28 w-28 rounded-full opacity-55 blur-2xl"
              style={{ background: template.accentHex }}
            />
            <div
              className="pointer-events-none absolute -right-8 -bottom-8 h-32 w-32 rounded-full opacity-50 blur-2xl"
              style={{ background: template.secondaryHex }}
            />
          </>
        )}

        <div className="relative z-10 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold text-white shadow-sm ${
                isBrutal ? 'border border-slate-950' : ''
              }`}
              style={{ background: styleMeta.accent }}
            >
              {styleMeta.label[lang]}
            </span>
            <span className="rounded-full bg-slate-950/75 px-2.5 py-0.5 text-[10px] font-bold text-white">
              {industry ? industry.label[lang] : template.industry}
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(template.id);
            }}
            aria-label="Favorite"
            className={`doto-btn-fx cursor-pointer flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-transform hover:scale-110 ${
              tplDefaultTheme.isDark
                ? 'border-white/25 bg-black/45 text-white'
                : 'border-slate-900/15 bg-slate-900/75 text-white shadow-sm'
            }`}
          >
            <Heart
              className={`h-4 w-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`}
            />
          </button>
        </div>

        {template.photo ? null : Thumbnail ? <Thumbnail template={template} lang={lang} /> : <div
          className={`relative z-10 mt-3 p-3 transition-transform duration-300 group-hover:scale-[1.03] ${miniMockupClass}`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 min-w-0">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ background: template.accentHex }}
              />
              <span
                className={`truncate text-[10px] font-extrabold tracking-tight ${
                  isLuxury ? 'font-serif-editorial' : ''
                }`}
              >
                {template.brandName}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <span className="h-1.5 w-4 rounded-full bg-current opacity-20" />
              <span className="h-1.5 w-4 rounded-full bg-current opacity-20" />
              <span
                className={`h-2.5 w-7 ${isBrutal ? 'rounded-sm border border-slate-950' : 'rounded-full'}`}
                style={{ background: template.accentHex }}
              />
            </div>
          </div>

          <div className="mt-2.5">
            <div
              className={`line-clamp-1 text-[11px] font-extrabold ${
                isLuxury ? 'font-serif-editorial text-xs' : ''
              }`}
            >
              {template.heroHeadline[lang]}
            </div>
            <div className="mt-1 line-clamp-1 text-[9px] opacity-70">
              {template.heroSubheadline[lang]}
            </div>
          </div>

          <div className="mt-2.5 grid grid-cols-3 gap-1.5">
            {template.metrics.slice(0, 3).map((m, i) => (
              <div
                key={i}
                className={`rounded-lg px-2 py-1 ${
                  isBrutal
                    ? 'border border-slate-950 bg-amber-100/70'
                    : tplDefaultTheme.isDark
                    ? 'bg-white/10'
                    : 'bg-slate-900/5'
                }`}
              >
                <div
                  className="truncate text-[10px] font-extrabold"
                  style={{ color: template.accentHex }}
                >
                  {m.value}
                </div>
                <div className="truncate text-[8px] opacity-70">{m.label[lang]}</div>
              </div>
            ))}
          </div>
        </div>}

        {/* Desktop Hover Overlay */}
        <div className="pointer-events-none absolute inset-0 z-20 hidden items-center justify-center bg-slate-950/35 opacity-0 transition-opacity duration-200 sm:flex group-hover:opacity-100">
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-slate-950 shadow-xl transition-transform duration-200 group-hover:scale-105">
            <Eye className="h-4 w-4" />
            {ui.previewLive}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className={`font-mono-code rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${appTheme.badgeClass}`}>
              {styleMeta.previewBadge}
            </span>
            <div
              className={`flex items-center gap-1.5 text-[11px] ${appTheme.textMutedClass}`}
              title={ui.responsiveTag}
            >
              <Monitor className="h-3.5 w-3.5" />
              <Tablet className="h-3.5 w-3.5" />
              <Smartphone className="h-3.5 w-3.5" />
            </div>
          </div>

          <h3 className="mt-2.5 text-sm font-extrabold tracking-tight sm:text-base">
            {template.title[lang]}
          </h3>
          <p className={`mt-1.5 line-clamp-2 text-xs leading-relaxed ${appTheme.textSecondaryClass}`}>
            {template.subtitle[lang]}
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {template.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className={`rounded-lg border px-2 py-0.5 text-[10px] font-semibold ${appTheme.borderClass} ${appTheme.textMutedClass}`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Actions: On Web, HTML button is hidden! */}
        <div className="mt-4 flex items-center gap-2 border-t border-slate-500/15 pt-3.5">
          <button
            type="button"
            onClick={() => onPreview(template)}
            className={`doto-btn-fx cursor-pointer flex-1 inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold ${appTheme.buttonPrimaryClass}`}
          >
            <Eye className="h-3.5 w-3.5" />
            {ui.previewLive}
          </button>
          <button type="button" onClick={() => onOrder(template)} className={`inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-xl px-2.5 text-xs font-bold ${appTheme.buttonSecondaryClass}`}>
            {ORDER_TEXT.order[lang]}
          </button>
          {allowHtmlExport && (
            <button
              type="button"
              onClick={() => onQuickExport(template)}
              className={`doto-btn-fx cursor-pointer inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold ${appTheme.buttonSecondaryClass}`}
              title={ui.exportHtml}
            >
              <Code2 className="h-3.5 w-3.5" />
              HTML
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
