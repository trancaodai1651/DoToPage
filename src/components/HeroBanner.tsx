import { ArrowDown, ArrowUpRight, LayoutTemplate, MessageCircle } from 'lucide-react';
import type { Language, StudioTemplate } from '../types';
import { localize as t } from '../data/localized';
import { UI_TEXT } from '../data/i18n';
import { TemplatePhoto } from '../templates/shared/TemplatePhoto';
import { ORDER_TEXT } from './OrderDialog';

const heading = t('Chọn đúng mẫu cho ngành của bạn', 'Find a landing page for your business', '業種に合うランディングページを選ぶ', '업종에 맞는 랜딩 페이지를 찾으세요');
const description = t(
  'Lọc theo ngành và phong cách, xem mẫu trên máy tính hoặc điện thoại, rồi gửi mẫu bạn thích để đặt làm.',
  'Filter by industry and style, preview on desktop or mobile, then send us the template you’d like.',
  '業種とスタイルで絞り込み、PC・スマートフォンで確認して、気に入ったテンプレートをご相談ください。',
  '업종과 스타일로 필터링하고 PC·모바일에서 미리 본 다음, 원하는 템플릿을 문의하세요.',
);

export function HeroBanner({ lang, totalCount, industryCount, styleCount, featured, onPreview, onContact }: {
  lang: Language;
  totalCount: number;
  industryCount: number;
  styleCount: number;
  featured: StudioTemplate;
  onPreview: (template: StudioTemplate) => void;
  onContact: () => void;
}) {
  const ui = UI_TEXT[lang];

  return (
    <section className="mx-auto max-w-[1360px] px-4 pt-5 pb-7 sm:px-8 sm:pt-9 lg:px-12">
      <div className="catalog-hero grid items-stretch gap-5 overflow-hidden rounded-[2rem] bg-[#102b23] p-5 text-white sm:gap-9 sm:p-8 md:grid-cols-[1.12fr_1fr] lg:p-11">
        <div className="flex min-w-0 flex-col justify-center">
          <p className="flex items-center gap-2 text-sm font-bold text-[#c4e8ad]">
            <LayoutTemplate className="size-4" /> DoToPage
          </p>
          <h1 className="mt-4 max-w-[14ch] text-[clamp(2.35rem,5.2vw,5rem)] leading-[1.05] font-extrabold tracking-[-0.06em]">{heading[lang]}</h1>
          <p className="mt-4 max-w-[48ch] text-sm leading-relaxed text-[#d6e9df] sm:text-base">{description[lang]}</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <a href="#library-controls" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#dcf5a5] px-5 text-sm font-extrabold text-[#152a1d] hover:bg-white">
              {ui.tabAll} <ArrowDown className="size-4" />
            </a>
            <button type="button" onClick={onContact} className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-white/25 px-4 text-sm font-bold hover:bg-white/10">
              <MessageCircle className="size-4" /> {ORDER_TEXT.contact[lang]}
            </button>
          </div>
          <dl className="mt-7 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/20 pt-4 text-[#d6e9df]">
            {[[totalCount, ui.statTemplates], [industryCount, ui.statIndustries], [styleCount, ui.statStyles]].map(([value, label]) => (
              <div key={label} className="flex items-baseline gap-1.5">
                <dt className="order-2 text-xs">{label}</dt>
                <dd className="text-base font-extrabold text-white">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <button type="button" onClick={() => onPreview(featured)} className="group relative flex min-w-0 cursor-pointer flex-col overflow-hidden rounded-[1.4rem] bg-[#f7f4e9] text-left text-[#173128]">
          {featured.photo && <TemplatePhoto photo={featured.photo} lang={lang} decorative className="w-full flex-1" />}
          <span className="flex w-full items-center justify-between gap-2 p-4 sm:p-5">
            <span className="min-w-0">
              <span className="block text-xs font-bold text-[#52685d]">{ui.tabFeatured}</span>
              <span className="mt-0.5 block truncate text-base font-extrabold sm:text-xl">{featured.brandName}</span>
            </span>
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#d9eac8] group-hover:bg-[#c9e89d]">
              <ArrowUpRight className="size-5" />
            </span>
          </span>
        </button>
      </div>
    </section>
  );
}
