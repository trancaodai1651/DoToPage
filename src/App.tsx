import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Heart,
  Layers,
  Search,
  MessageCircle,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import type {
  DesignStyleId,
  IndustryId,
  Language,
  RuntimeInfo,
  StudioTemplate,
  ThemeId,
} from './types';
import { UI_TEXT } from './data/i18n';
import { THEMES } from './data/themes';
import { INDUSTRIES, INDUSTRY_MAP } from './data/industries';
import { DESIGN_STYLES, DESIGN_STYLE_MAP } from './data/designStyles';
import { FEATURED_TEMPLATES, STUDIO_TEMPLATES } from './templates';
import { OrderDialog, ORDER_TEXT } from './components/OrderDialog';
import { localize as t } from './data/localized';
import {
  exportHtmlFile,
  getRuntimeInfo,
  loadFavorites,
  saveFavorites,
} from './lib/tauriBridge';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { TemplateCard } from './components/TemplateCard';
import { StudioPreviewModal } from './components/StudioPreviewModal';
import { ClickFeedback } from './components/ClickFeedback';
import { readShowcaseDraft } from './templates/shared/showcaseDraft';

type ViewTab = 'all' | 'dooh' | 'personal' | 'commerce' | 'portfolio' | 'featured' | 'favorites';

const filterLabels = {
  industry: t('Ngành nghề', 'Industry', '業種', '업종'),
  style: t('Phong cách', 'Style', 'スタイル', '스타일'),
  search: t('Tìm ngành, tên mẫu hoặc phong cách', 'Find an industry, template or style', '業種・テンプレート・スタイルを検索', '업종, 템플릿 또는 스타일 검색'),
  select: t('Chọn một mẫu để xem chi tiết hoặc liên hệ đặt làm.', 'Preview a template or contact us to order it.', 'プレビューで詳細を確認し、制作を相談できます。', '템플릿을 미리 보거나 제작을 문의하세요.'),
  personal: t('Trang cá nhân', 'Personal Pages', '個人ページ', '개인 페이지'),
  commerce: t('TikTok Shop, Shopee & Affiliate', 'TikTok Shop, Shopee & Affiliate', 'TikTok Shop・Shopee・アフィリエイト', '틱톡샵·쇼피·어필리에이트'),
  portfolio: t('Portfolio', 'Portfolio', 'ポートフォリオ', '포트폴리오'),
};

function matchesCollection(template: StudioTemplate, tab: ViewTab) {
  switch (tab) {
    case 'dooh': return template.industry === 'dooh-media';
    case 'personal': return template.collection === 'personal' || template.collection === 'commerce';
    case 'commerce':
    case 'portfolio': return template.collection === tab;
    case 'featured': return Boolean(template.isFeatured);
    default: return true;
  }
}

function normalizeSearch(value: string) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/đ/g, 'd');
}

function getLinkedTemplate() {
  const slug = new URLSearchParams(window.location.search).get('mau');
  return STUDIO_TEMPLATES.find((template) => template.slug === slug) ?? null;
}

export const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('vi');
  const [themeId, setThemeId] = useState<ThemeId>('light-clean');
  const [activeTab, setActiveTab] = useState<ViewTab>('all');
  const [selectedStyle, setSelectedStyle] = useState<DesignStyleId>('all');
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [previewTemplate, setPreviewTemplate] = useState<StudioTemplate | null>(getLinkedTemplate);
  const [order, setOrder] = useState<{ template?: StudioTemplate } | null>(null);
  const [clickFeedback, setClickFeedback] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [runtime, setRuntime] = useState<RuntimeInfo>({
    isTauri: false,
    os: 'web',
    arch: 'browser',
    appVersion: '2.1.0',
    exportsDir: 'Downloads',
  });

  const ui = UI_TEXT[lang];
  const theme = THEMES[themeId];
  const industryCount = INDUSTRIES.length - 1;
  // Web edition does NOT allow viewing or saving HTML — Desktop Tauri v2 only!
  const allowHtmlExport = runtime.isTauri;

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    getRuntimeInfo().then(setRuntime);
    loadFavorites().then(setFavorites);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3600);
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      saveFavorites(next);
      return next;
    });
  };

  const query = normalizeSearch(searchQuery.trim());

  const filteredTemplates = useMemo(() => {
    return STUDIO_TEMPLATES.filter((t) => {
      if (!matchesCollection(t, activeTab)) return false;
      if (activeTab === 'favorites' && !favorites.includes(t.id)) return false;
      if (selectedStyle !== 'all' && t.designStyle !== selectedStyle) return false;
      if (selectedIndustry !== 'all' && t.industry !== selectedIndustry) return false;
      if (!query) return true;
      const haystack = [
        t.brandName,
        t.title[lang],
        t.subtitle[lang],
        t.industry,
        INDUSTRY_MAP[t.industry].label[lang],
        t.designStyle,
        DESIGN_STYLE_MAP[t.designStyle].label[lang],
        ...t.tags,
      ].join(' ');
      const normalizedHaystack = normalizeSearch(haystack);
      return query.split(/\s+/).every((term) => normalizedHaystack.includes(term));
    });
  }, [activeTab, selectedStyle, selectedIndustry, query, lang, favorites]);

  const handleQuickExport = async (tpl: StudioTemplate) => {
    if (!allowHtmlExport) return;
    const { generateStandaloneHtml } = await import('./lib/htmlExporter');
    const exportTheme = THEMES[tpl.defaultTheme];
    const html = generateStandaloneHtml(tpl, lang, exportTheme, {
      brandNameOverride: '',
      accentOverride: '',
      styleOverride: null,
      ...readShowcaseDraft(tpl.id),
    });
    const res = await exportHtmlFile(`${tpl.slug}-${tpl.designStyle}-${lang}.html`, html);
    showToast(
      res.mode === 'tauri'
        ? `${ui.savedToTauri} ${res.location}`
        : `${ui.downloadedInWeb} ${res.location}`
    );
  };

  const resetFilters = () => {
    setActiveTab('all');
    setSelectedStyle('all');
    setSelectedIndustry('all');
    setSearchQuery('');
  };

  const tabs: { id: ViewTab; label: string }[] = [
    { id: 'all', label: ui.tabAll },
    { id: 'dooh', label: ui.tabDooh },
    { id: 'personal', label: filterLabels.personal[lang] },
    { id: 'commerce', label: filterLabels.commerce[lang] },
    { id: 'portfolio', label: filterLabels.portfolio[lang] },
    { id: 'featured', label: ui.tabFeatured },
    { id: 'favorites', label: ui.tabFavorites },
  ];

  const selectTab = (id: ViewTab) => {
    setActiveTab(id);
    setSelectedIndustry('all');
    setSelectedStyle('all');
  };

  return (
    <div className={`min-h-screen pb-20 sm:pb-0 ${theme.shellBgClass}`}>
      {clickFeedback && <ClickFeedback />}

      <Navbar
        lang={lang}
        onChangeLang={setLang}
        theme={theme}
        onChangeTheme={setThemeId}
        runtime={runtime}
        onContact={() => setOrder({})}
        clickFeedbackEnabled={clickFeedback}
        onToggleClickFeedback={() => setClickFeedback((enabled) => !enabled)}
      />

      <main>
        <HeroBanner
          lang={lang}
          totalCount={STUDIO_TEMPLATES.length}
          industryCount={industryCount}
          styleCount={DESIGN_STYLES.length - 1}
          featured={FEATURED_TEMPLATES}
          overlayOpen={Boolean(previewTemplate || order)}
          onPreview={setPreviewTemplate}
          onContact={() => setOrder({})}
        />

        <section id="library-controls" className="mx-auto max-w-[1360px] scroll-mt-24 px-4 pt-2 sm:px-8 lg:px-12">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{ui.sectionStudioTitle}</h2>
              <p className={`mt-1 text-sm ${theme.textSecondaryClass}`}>{filterLabels.select[lang]}</p>
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-bold ${theme.badgeClass}`} aria-live="polite">
              {filteredTemplates.length} / {STUDIO_TEMPLATES.length}
            </span>
          </div>

          <div className={`rounded-2xl p-3 sm:p-4 ${theme.surfaceClass}`}>
            <div className="grid items-end gap-2.5 md:grid-cols-[2fr_1fr_1fr]">
              <label className="relative flex min-w-0 flex-col gap-1 text-xs font-bold">
                <span>{filterLabels.search[lang]}</span>
                <span className="relative">
                  <Search className={`pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 ${theme.textMutedClass}`} />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder={filterLabels.search[lang]}
                    className={`min-h-11 w-full rounded-xl border bg-transparent py-2 pr-3 pl-9 text-sm font-medium ${theme.borderClass}`}
                  />
                </span>
              </label>
              <div className="grid min-w-0 grid-cols-2 gap-2 md:contents">
                <label className="flex min-w-0 flex-col gap-1 text-xs font-bold">
                  <span>{filterLabels.industry[lang]}</span>
                  <select
                    value={selectedIndustry}
                    onChange={(event) => {
                      setSelectedIndustry(event.target.value as IndustryId);
                    }}
                    className={`min-h-11 w-full cursor-pointer truncate rounded-xl border px-2.5 text-sm font-semibold ${theme.buttonSecondaryClass}`}
                  >
                    {INDUSTRIES.filter((industry) => industry.id === 'all' || STUDIO_TEMPLATES.some((template) => template.industry === industry.id && matchesCollection(template, activeTab))).map((industry) => <option value={industry.id} key={industry.id}>{industry.label[lang]}</option>)}
                  </select>
                </label>
                <label className="flex min-w-0 flex-col gap-1 text-xs font-bold">
                  <span>{filterLabels.style[lang]}</span>
                  <select
                    value={selectedStyle}
                    onChange={(event) => setSelectedStyle(event.target.value as DesignStyleId)}
                    className={`min-h-11 w-full cursor-pointer truncate rounded-xl border px-2.5 text-sm font-semibold ${theme.buttonSecondaryClass}`}
                  >
                    {DESIGN_STYLES.filter((style) => style.id === 'all' || STUDIO_TEMPLATES.some((template) => template.designStyle === style.id && matchesCollection(template, activeTab))).map((style) => <option value={style.id} key={style.id}>{style.label[lang]}</option>)}
                  </select>
                </label>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {tabs.map(({ id, label }) => (
                <button
                  type="button" key={id} onClick={() => selectTab(id)} aria-pressed={activeTab === id}
                  className={`inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-bold ${activeTab === id ? 'bg-[#193e31] text-white' : 'border '+theme.borderClass+' '+theme.textSecondaryClass}`}
                >
                  {label} <span className="opacity-70">{id === 'favorites' ? favorites.length : STUDIO_TEMPLATES.filter((template) => matchesCollection(template, id)).length}</span>
                </button>
              ))}
              {(searchQuery || selectedIndustry !== 'all' || selectedStyle !== 'all') && (
                <button type="button" onClick={resetFilters} className="inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-full px-2 text-xs font-bold hover:underline">
                  <X className="size-3.5" /> {ui.resetFilters}
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Empty State or Main Responsive Grid */}
        {filteredTemplates.length === 0 ? (
          <section className="px-4 py-14 sm:px-6 lg:px-8">
            <div
              className={`mx-auto max-w-lg rounded-3xl p-8 text-center sm:p-10 ${theme.surfaceClass}`}
            >
              <Layers className="mx-auto h-10 w-10 opacity-50" />
              <h3 className="mt-4 text-lg font-extrabold">{ui.emptyTitle}</h3>
              <p className={`mt-2 text-sm ${theme.textMutedClass}`}>{ui.emptyDesc}</p>
              <button
                type="button"
                onClick={resetFilters}
                className={`doto-btn-fx cursor-pointer mt-5 rounded-xl px-5 py-2.5 text-xs font-bold ${theme.buttonPrimaryClass}`}
              >
                {ui.resetFilters}
              </button>
            </div>
          </section>
        ) : (
          <section className="px-3 py-4 sm:px-6 sm:py-6 lg:px-8">
            <div className="mx-auto max-w-[1264px]">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
                {filteredTemplates.map((tpl) => (
                  <TemplateCard
                    key={tpl.id}
                    template={tpl}
                    lang={lang}
                    appTheme={theme}
                    isFavorite={favorites.includes(tpl.id)}
                    allowHtmlExport={allowHtmlExport}
                    onToggleFavorite={toggleFavorite}
                    onPreview={setPreviewTemplate}
                    onQuickExport={handleQuickExport}
                    onOrder={(template) => setOrder({ template })}
                  />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="mx-auto mt-8 max-w-[1360px] px-4 pb-8 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#102b23] px-5 py-5 text-white">
          <div>
            <p className="font-extrabold">DoToPage</p>
            <p className="mt-1 text-sm text-[#d6e9df]">Facebook · Zalo · Telegram · Email</p>
          </div>
          <button type="button" onClick={() => setOrder({})} className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[#dcf5a5] px-4 text-sm font-bold text-[#152a1d]">
            <MessageCircle className="size-4" /> {ORDER_TEXT.contact[lang]}
          </button>
        </div>
      </footer>

      <nav aria-label="Mobile quick actions" className={`fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t px-2 py-2 sm:hidden ${theme.surfaceElevatedClass} ${theme.borderClass}`}>
        <a href="#library-controls" onClick={() => selectTab('all')} className="flex flex-col items-center gap-1 rounded-lg px-3 py-1 text-xs font-bold">
          <SlidersHorizontal className="size-4" /> {ui.tabAll}
        </a>
        <a href="#library-controls" onClick={() => selectTab('favorites')} className="flex flex-col items-center gap-1 rounded-lg px-3 py-1 text-xs font-bold">
          <Heart className="size-4" /> {ui.tabFavorites}
        </a>
        <button type="button" onClick={() => setOrder({})} className="flex cursor-pointer flex-col items-center gap-1 rounded-lg bg-[#193e31] px-4 py-1 text-xs font-bold text-white">
          <MessageCircle className="size-4" /> {ORDER_TEXT.contact[lang]}
        </button>
      </nav>

      {/* Interactive Live Preview Studio Modal */}
      {previewTemplate && (
        <StudioPreviewModal
          key={previewTemplate.id}
          template={previewTemplate}
          initialLang={lang}
          initialThemeId={previewTemplate.defaultTheme}
          allowHtmlExport={allowHtmlExport}
          onClose={() => setPreviewTemplate(null)}
          onNotify={showToast}
          onOrder={() => setOrder({ template: previewTemplate })}
        />
      )}

      {order && <OrderDialog lang={lang} template={order.template} onClose={() => setOrder(null)} />}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed right-4 bottom-20 z-[60] flex max-w-sm items-center gap-2.5 rounded-2xl border border-emerald-400/35 bg-slate-900/95 px-4 py-3 text-xs font-bold text-white shadow-2xl sm:bottom-5">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span className="break-all">{toast}</span>
        </div>
      )}
    </div>
  );
};

export default App;
