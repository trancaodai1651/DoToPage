import React from 'react';
import {
  ArrowRight,
  Globe2,
  Layers,
  Monitor,
  Palette,
  Smartphone,
  Sparkles,
  Tablet,
  Tv,
} from 'lucide-react';
import type { DesignStyleId, Language, ThemeConfig, ThemeId } from '../types';
import { UI_TEXT } from '../data/i18n';
import { DESIGN_STYLES } from '../data/designStyles';
import { THEME_LIST } from '../data/themes';

interface HeroBannerProps {
  lang: Language;
  theme: ThemeConfig;
  totalCount: number;
  industryCount: number;
  selectedStyle: DesignStyleId;
  onSelectStyle: (style: DesignStyleId) => void;
  onShowDoohPack: () => void;
  onQuickTheme: (id: ThemeId) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  lang,
  theme,
  totalCount,
  industryCount,
  selectedStyle,
  onSelectStyle,
  onShowDoohPack,
  onQuickTheme,
}) => {
  const ui = UI_TEXT[lang];
  const styleCards = DESIGN_STYLES.filter((s) => s.id !== 'all');

  return (
    <section className="relative px-3 pt-5 pb-4 sm:px-6 sm:pt-8 sm:pb-6 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        <div
          className={`relative overflow-hidden rounded-3xl p-5 sm:p-8 lg:p-10 ${theme.surfaceClass}`}
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Copy & Quick Actions */}
            <div className="lg:col-span-7">
              <div
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-bold sm:px-3.5 sm:text-xs ${theme.badgeClass}`}
              >
                <Layers className="h-3.5 w-3.5 shrink-0" />
                <span>{ui.heroPill}</span>
              </div>

              <h1 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl lg:leading-[1.1]">
                {ui.heroTitle}{' '}
                <span
                  className={`bg-gradient-to-r bg-clip-text text-transparent ${theme.accentGradient}`}
                >
                  {ui.heroTitleHighlight}
                </span>
              </h1>

              <p
                className={`mt-3.5 max-w-2xl text-sm leading-relaxed sm:text-base ${theme.textSecondaryClass}`}
              >
                {ui.heroDesc}
              </p>

              {/* Action Buttons + Device Compatibility Indicator */}
              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById('library-controls')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className={`doto-btn-fx cursor-pointer inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold transition-transform hover:-translate-y-0.5 ${theme.buttonPrimaryClass}`}
                >
                  <Sparkles className="h-4 w-4" />
                  {ui.heroPrimaryBtn}
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={onShowDoohPack}
                  data-cursor-style="bento-modern"
                  data-cursor-accent="#056839"
                  className="doto-btn-fx cursor-pointer inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl bg-[#056839] px-5 py-3 text-sm font-bold text-[#eaff45] shadow-lg shadow-emerald-900/20 transition-transform hover:-translate-y-0.5 hover:brightness-110"
                >
                  <Tv className="h-4 w-4" />
                  {ui.heroSecondaryBtn} (4)
                </button>

                <div
                  className={`inline-flex items-center justify-center gap-2 rounded-2xl border px-3.5 py-2.5 text-xs font-semibold ${theme.borderClass} ${theme.textMutedClass}`}
                >
                  <Monitor className="h-3.5 w-3.5" />
                  <Tablet className="h-3.5 w-3.5" />
                  <Smartphone className="h-3.5 w-3.5" />
                  <span>{ui.responsiveTag}</span>
                </div>
              </div>

              {/* Multi-Background ("Đa nền") Quick Strip */}
              <div className="mt-6">
                <div className={`mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ${theme.textMutedClass}`}>
                  <Palette className="h-3.5 w-3.5" />
                  <span>{ui.themePickerLabel} · {THEME_LIST.length} Modes</span>
                </div>
                <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible">
                  {THEME_LIST.map((t) => {
                    const active = t.id === theme.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => onQuickTheme(t.id)}
                        className={`doto-btn-fx cursor-pointer shrink-0 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-semibold transition-all ${
                          active
                            ? 'border-indigo-500 bg-indigo-500/15 ring-1 ring-indigo-500'
                            : `${theme.borderClass} opacity-80 hover:opacity-100`
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-slate-400/40"
                          style={{ background: t.swatch }}
                        />
                        <span>{t.name[lang]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Stats + 10 UI/UX Design Styles Interactive Picker (Hover to preview Cursor FX!) */}
            <div className="lg:col-span-5 space-y-3.5">
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2 sm:gap-3">
                {[
                  { value: `${totalCount}`, label: ui.statTemplates, icon: Layers },
                  { value: `${industryCount}`, label: ui.statIndustries, icon: Globe2 },
                  { value: '10', label: ui.statStyles, icon: Sparkles },
                  { value: `${THEME_LIST.length}`, label: ui.statThemes, icon: Palette },
                ].map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={idx}
                      className={`rounded-2xl p-3.5 transition-transform hover:-translate-y-1 sm:p-4 ${theme.surfaceElevatedClass}`}
                    >
                      <div className="flex items-center justify-between">
                        <Icon className="h-4 w-4 opacity-70" />
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      </div>
                      <div className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                        {stat.value}
                      </div>
                      <div className={`mt-0.5 text-[11px] font-medium ${theme.textMutedClass}`}>
                        {stat.label}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className={`rounded-2xl p-4 ${theme.surfaceElevatedClass}`}>
                <div className={`text-[10px] font-extrabold uppercase tracking-wider ${theme.textMutedClass}`}>
                  {ui.styleShowcaseLabel}
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {styleCards.map((st) => {
                    const active = selectedStyle === st.id;
                    return (
                      <button
                        key={st.id}
                        type="button"
                        data-cursor-style={st.id}
                        data-cursor-accent={st.accent}
                        onClick={() => {
                          onSelectStyle(active ? 'all' : st.id);
                          document
                            .getElementById('library-controls')
                            ?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className={`doto-btn-fx cursor-pointer inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-[11px] font-bold transition-all ${
                          active
                            ? 'border-transparent text-white shadow-md'
                            : `${theme.borderClass} hover:bg-slate-500/10`
                        }`}
                        style={active ? { background: st.accent } : undefined}
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ background: active ? '#ffffff' : st.accent }}
                        />
                        <span>{st.label[lang]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
