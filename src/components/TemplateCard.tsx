import { Code2, Eye, Heart } from 'lucide-react';
import type { Language, StudioTemplate, ThemeConfig } from '../types';
import { INDUSTRY_MAP } from '../data/industries';
import { DESIGN_STYLE_MAP } from '../data/designStyles';
import { UI_TEXT } from '../data/i18n';
import { localize as t } from '../data/localized';
import { ORDER_TEXT } from './OrderDialog';
import { TemplateMiniature } from './TemplateMiniature';

const saveLabel = t('Lưu mẫu', 'Save template', 'テンプレートを保存', '템플릿 저장');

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

export function TemplateCard({
  template, lang, appTheme, isFavorite, allowHtmlExport, onToggleFavorite, onPreview, onOrder, onQuickExport,
}: TemplateCardProps) {
  const ui = UI_TEXT[lang];
  const style = DESIGN_STYLE_MAP[template.designStyle];
  const industry = INDUSTRY_MAP[template.industry];
  return (
    <article data-click-accent={template.accentHex} className={`group flex flex-col overflow-hidden rounded-3xl ${appTheme.surfaceClass}`}>
      <div className="relative isolate bg-[#f3f6fb] p-3.5 sm:p-4">
        <button
          type="button"
          aria-label={`${ui.previewLive} · ${template.brandName}`}
          onClick={() => onPreview(template)}
          className="block w-full cursor-pointer rounded-2xl text-left outline-offset-4 focus-visible:outline-2 focus-visible:outline-teal-700"
        >
          <span className="mb-3 flex min-h-10 flex-col items-start justify-center gap-1 pr-11">
            <span className="max-w-full truncate rounded-full px-2.5 py-0.5 text-[10px] font-bold text-white" style={{ backgroundColor: style.accent }}>{style.label[lang]}</span>
            <span className="max-w-full truncate rounded-full bg-slate-800 px-2.5 py-0.5 text-[10px] font-bold text-white">{industry.label[lang]}</span>
          </span>
          <TemplateMiniature template={template} lang={lang} />
        </button>
        <button
          type="button"
          onClick={() => onToggleFavorite(template.id)}
          aria-pressed={isFavorite}
          aria-label={`${saveLabel[lang]} · ${template.brandName}`}
          className="absolute right-3.5 top-4 flex size-9 cursor-pointer items-center justify-center rounded-full bg-slate-800 text-white hover:bg-slate-700 sm:right-4"
        >
          <Heart className={`size-4 ${isFavorite ? 'fill-rose-400 text-rose-400' : ''}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 p-4 sm:p-5">
        <div>
          <h3 className="text-sm font-extrabold tracking-tight sm:text-base">{template.title[lang]}</h3>
          <p className={`mt-1.5 line-clamp-2 text-xs leading-relaxed ${appTheme.textSecondaryClass}`}>{template.subtitle[lang]}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 border-t border-slate-500/15 pt-3">
          <button type="button" onClick={() => onPreview(template)} className={`inline-flex min-h-10 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-2 text-xs font-bold ${appTheme.buttonPrimaryClass}`}>
            <Eye className="size-4" /> {ui.previewLive}
          </button>
          <button type="button" onClick={() => onOrder(template)} className={`min-h-10 cursor-pointer rounded-xl px-2.5 text-xs font-bold ${appTheme.buttonSecondaryClass}`}>
            {ORDER_TEXT.order[lang]}
          </button>
          {allowHtmlExport && (
            <button type="button" onClick={() => onQuickExport(template)} className={`inline-flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-2.5 text-xs font-bold ${appTheme.buttonSecondaryClass}`} title={ui.exportHtml}>
              <Code2 className="size-4" /> HTML
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
