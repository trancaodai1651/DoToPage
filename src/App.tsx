import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Heart,
  Layers,
  Palette,
  Search,
  Sparkles,
  Star,
  Tv,
  X,
} from 'lucide-react';
import type {
  DesignStyleId,
  IndustryId,
  Language,
  RuntimeInfo,
  StudioTemplate,
  TemplateDesignStyle,
  ThemeId,
} from './types';
import { UI_TEXT } from './data/i18n';
import { THEMES, THEME_LIST } from './data/themes';
import { INDUSTRIES } from './data/industries';
import { DESIGN_STYLES, DESIGN_STYLE_MAP } from './data/designStyles';
import { STUDIO_TEMPLATES } from './data/studioTemplates';
import {
  exportHtmlFile,
  getRuntimeInfo,
  loadFavorites,
  saveFavorites,
} from './lib/tauriBridge';
import { generateStandaloneHtml } from './lib/htmlExporter';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { TemplateCard } from './components/TemplateCard';
import { StudioPreviewModal } from './components/StudioPreviewModal';
import { InteractiveCursorFX } from './components/InteractiveCursorFX';

type ViewTab = 'all' | 'dooh' | 'featured' | 'favorites';

const THEME_TO_CURSOR_STYLE: Record<ThemeId, { style: TemplateDesignStyle; accent: string }> = {
  'light-clean': { style: 'minimal-editorial', accent: '#4f46e5' },
  'dark-obsidian': { style: 'dark-futuristic', accent: '#818cf8' },
  'paper-warm': { style: 'luxury-serif', accent: '#b45309' },
  'soft-clay': { style: 'claymorphism', accent: '#3b82f6' },
  'brutalist-cream': { style: 'neubrutalism', accent: '#f97316' },
  'cyber-grid': { style: 'dark-futuristic', accent: '#38bdf8' },
  'glass-aurora': { style: 'glassmorphism', accent: '#22d3ee' },
  'mesh-sunset': { style: 'aurora-gradient', accent: '#f43f5e' },
  'ocean-depth': { style: 'glassmorphism', accent: '#2dd4bf' },
  'emerald-forest': { style: 'bento-modern', accent: '#10b981' },
};

export const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('vi');
  // Default theme is Pure Light Studio (NOT Glassmorphism!)
  const [themeId, setThemeId] = useState<ThemeId>('light-clean');
  const [activeTab, setActiveTab] = useState<ViewTab>('all');
  const [selectedStyle, setSelectedStyle] = useState<DesignStyleId>('all');
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [previewTemplate, setPreviewTemplate] = useState<StudioTemplate | null>(null);
  const [previewCursorState, setPreviewCursorState] = useState<{
    style: TemplateDesignStyle;
    accent: string;
  } | null>(null);
  const [cursorFxEnabled, setCursorFxEnabled] = useState(true);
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

  const handlePreviewActiveStyle = useCallback(
    (style: TemplateDesignStyle, accent: string) => {
      setPreviewCursorState({ style, accent });
    },
    []
  );

  const query = searchQuery.trim().toLowerCase();

  const filteredTemplates = useMemo(() => {
    return STUDIO_TEMPLATES.filter((t) => {
      if (activeTab === 'dooh' && t.industry !== 'dooh-media') return false;
      if (activeTab === 'featured' && !t.isFeatured) return false;
      if (activeTab === 'favorites' && !favorites.includes(t.id)) return false;
      if (selectedStyle !== 'all' && t.designStyle !== selectedStyle) return false;
      if (selectedIndustry !== 'all' && t.industry !== selectedIndustry) return false;
      if (!query) return true;
      const haystack = [
        t.brandName,
        t.title[lang],
        t.subtitle[lang],
        t.industry,
        t.designStyle,
        ...t.tags,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [activeTab, selectedStyle, selectedIndustry, query, lang, favorites]);

  const handleQuickExport = async (tpl: StudioTemplate) => {
    if (!allowHtmlExport) return;
    const exportTheme = THEMES[tpl.defaultTheme];
    const html = generateStandaloneHtml(tpl, lang, exportTheme, {
      brandNameOverride: '',
      accentOverride: '',
      styleOverride: null,
      glassBlurPx: 22,
      glassOpacity: 12,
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

  const cycleTheme = () => {
    const idx = THEME_LIST.findIndex((t) => t.id === themeId);
    const next = THEME_LIST[(idx + 1) % THEME_LIST.length];
    setThemeId(next.id);
    showToast(`${ui.themePickerLabel}: ${next.name[lang]}`);
  };

  // Determine active cursor style dynamically from preview > style filter > theme surface
  const activeCursor = previewTemplate && previewCursorState
    ? previewCursorState
    : selectedStyle !== 'all'
    ? { style: selectedStyle, accent: DESIGN_STYLE_MAP[selectedStyle].accent }
    : THEME_TO_CURSOR_STYLE[themeId];

  return (
    <div className={`min-h-screen pb-20 sm:pb-0 ${theme.shellBgClass}`}>
      {/* Style-Adaptive Custom Cursor & Click Particle FX */}
      <InteractiveCursorFX
        activeStyle={activeCursor.style}
        accentColor={activeCursor.accent}
        enabled={cursorFxEnabled}
      />

      <Navbar
        lang={lang}
        onChangeLang={setLang}
        theme={theme}
        onChangeTheme={setThemeId}
        runtime={runtime}
        cursorFxEnabled={cursorFxEnabled}
        onToggleCursorFx={() => setCursorFxEnabled((v) => !v)}
      />

      <main>
        <HeroBanner
          lang={lang}
          theme={theme}
          totalCount={STUDIO_TEMPLATES.length}
          industryCount={industryCount}
          selectedStyle={selectedStyle}
          onSelectStyle={setSelectedStyle}
          onShowDoohPack={() => {
            setActiveTab('dooh');
            setSelectedStyle('all');
            setSelectedIndustry('all');
            document
              .getElementById('library-controls')
              ?.scrollIntoView({ behavior: 'smooth' });
          }}
          onQuickTheme={setThemeId}
        />

        {/* Multi-Device Responsive Library Filter Controls */}
        <section id="library-controls" className="px-3 py-3 sm:px-6 sm:py-4 lg:px-8">
          <div className="mx-auto max-w-[1440px] space-y-3.5">
            {/* Row 1: Search + Quick Tabs */}
            <div
              className={`flex flex-col gap-3 rounded-3xl p-3.5 sm:p-4 md:flex-row md:items-center md:justify-between ${theme.surfaceClass}`}
            >
              <div className="relative flex-1">
                <Search
                  className={`pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 ${theme.textMutedClass}`}
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={ui.searchPlaceholder}
                  className={`min-h-[42px] w-full rounded-2xl border bg-transparent py-2.5 pr-9 pl-10 text-sm outline-none transition-colors focus:border-indigo-500 ${theme.borderClass}`}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="cursor-pointer absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 opacity-60 hover:opacity-100"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {(
                  [
                    { id: 'all', label: ui.tabAll, count: STUDIO_TEMPLATES.length },
                    {
                      id: 'dooh',
                      label: ui.tabDooh,
                      icon: Tv,
                      count: STUDIO_TEMPLATES.filter((t) => t.industry === 'dooh-media').length,
                    },
                    {
                      id: 'featured',
                      label: ui.tabFeatured,
                      icon: Star,
                      count: STUDIO_TEMPLATES.filter((t) => t.isFeatured).length,
                    },
                    {
                      id: 'favorites',
                      label: ui.tabFavorites,
                      icon: Heart,
                      count: favorites.length,
                    },
                  ] as const
                ).map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`doto-btn-fx cursor-pointer shrink-0 inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
                        active ? theme.buttonPrimaryClass : theme.buttonSecondaryClass
                      }`}
                    >
                      {'icon' in tab && tab.icon && <tab.icon className="h-3.5 w-3.5" />}
                      <span>{tab.label}</span>
                      <span className="rounded-full bg-black/15 px-1.5 py-0.5 text-[10px]">
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Row 2: 10 UI/UX Design Styles Filter Strip */}
            <div>
              <div className={`mb-1.5 flex items-center justify-between px-1 text-[11px] font-bold uppercase tracking-wider ${theme.textMutedClass}`}>
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5" />
                  {ui.styleFilterTitle}
                </span>
                {selectedStyle !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setSelectedStyle('all')}
                    className="cursor-pointer text-indigo-500 hover:underline"
                  >
                    Reset
                  </button>
                )}
              </div>
              <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible">
                {DESIGN_STYLES.map((st) => {
                  const active = selectedStyle === st.id;
                  const count =
                    st.id === 'all'
                      ? STUDIO_TEMPLATES.length
                      : STUDIO_TEMPLATES.filter((t) => t.designStyle === st.id).length;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      data-cursor-style={st.id !== 'all' ? st.id : undefined}
                      data-cursor-accent={st.accent}
                      onClick={() => setSelectedStyle(st.id)}
                      className={`doto-btn-fx cursor-pointer shrink-0 inline-flex min-h-[36px] items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                        active
                          ? 'text-white shadow-md'
                          : `${theme.surfaceClass} hover:brightness-95`
                      }`}
                      style={active ? { background: st.accent } : undefined}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ background: active ? '#ffffff' : st.accent }}
                      />
                      <span>{st.label[lang]}</span>
                      <span className="rounded-full bg-black/15 px-1.5 py-0.5 text-[10px]">
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Row 3: 21 Industries Filter Strip */}
            <div>
              <div className={`mb-1.5 flex items-center justify-between px-1 text-[11px] font-bold uppercase tracking-wider ${theme.textMutedClass}`}>
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5" />
                  {ui.industryFilterTitle}
                </span>
                {selectedIndustry !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setSelectedIndustry('all')}
                    className="cursor-pointer text-indigo-500 hover:underline"
                  >
                    Reset
                  </button>
                )}
              </div>
              <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible">
                {INDUSTRIES.map((ind) => {
                  const active = selectedIndustry === ind.id;
                  const count =
                    ind.id === 'all'
                      ? STUDIO_TEMPLATES.length
                      : STUDIO_TEMPLATES.filter((t) => t.industry === ind.id).length;
                  return (
                    <button
                      key={ind.id}
                      type="button"
                      onClick={() => setSelectedIndustry(ind.id)}
                      className={`doto-btn-fx cursor-pointer shrink-0 inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                        active
                          ? theme.buttonPrimaryClass
                          : `${theme.surfaceClass} hover:brightness-95`
                      }`}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ background: active ? '#ffffff' : ind.accent }}
                      />
                      <span>{ind.label[lang]}</span>
                      <span className="text-[10px] opacity-70">{count}</span>
                    </button>
                  );
                })}
              </div>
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
            <div className="mx-auto max-w-[1440px]">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold tracking-tight sm:text-2xl">
                    {ui.sectionStudioTitle}
                  </h2>
                  <p className={`mt-1 text-xs sm:text-sm ${theme.textSecondaryClass}`}>
                    {ui.sectionStudioSub}
                  </p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${theme.badgeClass}`}>
                  {filteredTemplates.length} / {STUDIO_TEMPLATES.length}
                </span>
              </div>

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
                  />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-8 px-3 pb-8 sm:px-6 sm:pb-10 lg:px-8">
        <div
          className={`mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 rounded-2xl px-5 py-4 text-xs ${theme.surfaceClass} ${theme.textMutedClass}`}
        >
          <div className="flex items-center gap-2 font-semibold">
            <Layers className="h-4 w-4 text-emerald-600 shrink-0" />
            <span>{ui.footerNote}</span>
          </div>
          <div className="font-mono-code">
            DoToPage v{runtime.appVersion} ·{' '}
            {runtime.isTauri ? `Tauri v2 (${runtime.os})` : 'Web Edition (GitHub Pages)'}
          </div>
        </div>
      </footer>

      {/* Ergonomic Sticky Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile quick actions"
        className={`fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t px-2 py-2 backdrop-blur-xl sm:hidden ${theme.surfaceElevatedClass} ${theme.borderClass}`}
      >
        <button
          type="button"
          onClick={() => {
            setActiveTab('all');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`cursor-pointer flex flex-col items-center gap-0.5 rounded-xl px-2.5 py-1 text-[10px] font-bold ${
            activeTab === 'all' ? 'text-indigo-500' : theme.textMutedClass
          }`}
        >
          <Layers className="h-4 w-4" />
          <span>{ui.tabAll}</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('dooh')}
          className={`cursor-pointer flex flex-col items-center gap-0.5 rounded-xl px-2.5 py-1 text-[10px] font-bold ${
            activeTab === 'dooh' ? 'text-emerald-600' : theme.textMutedClass
          }`}
        >
          <Tv className="h-4 w-4" />
          <span>LED</span>
        </button>
        <button
          type="button"
          onClick={cycleTheme}
          className={`cursor-pointer flex flex-col items-center gap-0.5 rounded-xl px-2.5 py-1 text-[10px] font-bold ${theme.textMutedClass}`}
        >
          <Palette className="h-4 w-4" />
          <span>{ui.themePickerLabel}</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('favorites')}
          className={`cursor-pointer flex flex-col items-center gap-0.5 rounded-xl px-2.5 py-1 text-[10px] font-bold ${
            activeTab === 'favorites' ? 'text-rose-500' : theme.textMutedClass
          }`}
        >
          <Heart className="h-4 w-4" />
          <span>
            {ui.tabFavorites} ({favorites.length})
          </span>
        </button>
      </nav>

      {/* Interactive Live Preview Studio Modal */}
      {previewTemplate && (
        <StudioPreviewModal
          template={previewTemplate}
          initialLang={lang}
          initialThemeId={previewTemplate.defaultTheme}
          allowHtmlExport={allowHtmlExport}
          onClose={() => {
            setPreviewTemplate(null);
            setPreviewCursorState(null);
          }}
          onNotify={showToast}
          onActiveStyleChange={handlePreviewActiveStyle}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed right-4 bottom-20 z-[60] flex max-w-sm items-center gap-2.5 rounded-2xl border border-emerald-400/35 bg-slate-900/95 px-4 py-3 text-xs font-bold text-white shadow-2xl backdrop-blur-xl sm:bottom-5">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span className="break-all">{toast}</span>
        </div>
      )}
    </div>
  );
};

export default App;
