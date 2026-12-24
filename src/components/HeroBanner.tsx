import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, LayoutTemplate, MessageCircle, Pause, Play } from 'lucide-react';
import type { Language, StudioTemplate } from '../types';
import { localize as t } from '../data/localized';
import { UI_TEXT } from '../data/i18n';
import { DESIGN_STYLE_MAP } from '../data/designStyles';
import { INDUSTRY_MAP } from '../data/industries';
import { TemplateMiniature } from './TemplateMiniature';
import { ORDER_TEXT } from './OrderDialog';

const heading = t('Chọn đúng mẫu cho ngành của bạn', 'Find a landing page for your business', '業種に合うランディングページを選ぶ', '업종에 맞는 랜딩 페이지를 찾으세요');
const description = t(
  'Lọc theo ngành và phong cách, xem mẫu trên máy tính hoặc điện thoại, rồi gửi mẫu bạn thích để đặt làm.',
  'Filter by industry and style, preview on desktop or mobile, then send us the template you’d like.',
  '業種とスタイルで絞り込み、PC・スマートフォンで確認して、気に入ったテンプレートをご相談ください。',
  '업종과 스타일로 필터링하고 PC·모바일에서 미리 본 다음, 원하는 템플릿을 문의하세요.',
);

const controls = {
  previous: t('Mẫu trước', 'Previous template', '前のテンプレート', '이전 템플릿'),
  next: t('Mẫu tiếp theo', 'Next template', '次のテンプレート', '다음 템플릿'),
  play: t('Bật tự chuyển', 'Start rotation', '自動切替を開始', '자동 전환 시작'),
  pause: t('Tạm dừng tự chuyển', 'Pause rotation', '自動切替を一時停止', '자동 전환 일시 정지'),
};

export function HeroBanner({ lang, totalCount, industryCount, styleCount, featured, overlayOpen, onPreview, onContact }: {
  lang: Language;
  totalCount: number;
  industryCount: number;
  styleCount: number;
  featured: readonly StudioTemplate[];
  overlayOpen: boolean;
  onPreview: (template: StudioTemplate) => void;
  onContact: () => void;
}) {
  const ui = UI_TEXT[lang];
  const [index, setIndex] = useState(0);
  const [rotate, setRotate] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [hovered, setHovered] = useState(false);
  const active = featured[index];
  const rotateNow = rotate && !hovered && !overlayOpen && featured.length > 1;

  useEffect(() => {
    if (!rotateNow) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((current) => (current + 1) % featured.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [rotateNow, featured.length]);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = () => { if (motion.matches) setRotate(false); };
    motion.addEventListener('change', onMotionChange);
    return () => motion.removeEventListener('change', onMotionChange);
  }, []);

  const choose = (next: number) => {
    setRotate(false);
    setIndex((next + featured.length) % featured.length);
  };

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
        {active && <section
          aria-label={ui.tabFeatured}
          onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovered(true); }}
          onPointerLeave={() => setHovered(false)}
          onFocusCapture={(event) => {
            if (event.target instanceof HTMLElement && event.target.matches(':focus-visible') &&
                (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget))) setRotate(false);
          }}
          className="flex min-w-0 flex-col justify-center gap-3 rounded-[1.4rem] border border-white/20 bg-white/5 p-3 sm:p-4"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold text-[#d6e9df]">{ui.tabFeatured}</p>
            <div className="flex gap-1">
              <button type="button" aria-label={rotate ? controls.pause[lang] : controls.play[lang]} onClick={() => setRotate((current) => !current)} className="featured-control">
                {rotate ? <Pause className="size-4" /> : <Play className="size-4" />}
              </button>
              <button type="button" aria-label={controls.previous[lang]} onClick={() => choose(index - 1)} className="featured-control"><ChevronLeft className="size-5" /></button>
              <button type="button" aria-label={controls.next[lang]} onClick={() => choose(index + 1)} className="featured-control"><ChevronRight className="size-5" /></button>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onPreview(active)}
            className="group flex min-w-0 cursor-pointer flex-col gap-3 rounded-2xl bg-[#f3f6f0] p-3.5 text-left text-[#173128] sm:p-4"
          >
            <span className="flex flex-wrap gap-1.5 text-[10px] font-bold">
              <span className="rounded-full bg-[#dcebd5] px-2.5 py-1">{INDUSTRY_MAP[active.industry].label[lang]}</span>
              <span className="rounded-full bg-white px-2.5 py-1">{DESIGN_STYLE_MAP[active.designStyle].label[lang]}</span>
            </span>
            <TemplateMiniature template={active} lang={lang} expanded />
            <span className="flex items-center justify-between gap-2" aria-live={rotate ? 'off' : 'polite'}>
              <span className="min-w-0">
                <strong className="block truncate text-sm sm:text-base">{active.brandName}</strong>
                <span className="block text-xs text-[#496557]">{ui.previewLive}</span>
              </span>
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#d9eac8] group-hover:bg-[#c9e89d]"><ArrowUpRight className="size-5" /></span>
            </span>
          </button>
          <div className="flex flex-wrap justify-center gap-0.5">
            {featured.map((template, i) => (
              <button key={template.id} type="button" aria-label={template.title[lang]} aria-pressed={i === index} onClick={() => choose(i)} className="grid size-8 cursor-pointer place-items-center rounded-full hover:bg-white/10">
                <span className={`size-2.5 rounded-full ${i === index ? 'bg-[#dcf5a5]' : 'bg-white/45'}`} />
              </button>
            ))}
          </div>
        </section>}
      </div>
    </section>
  );
}
