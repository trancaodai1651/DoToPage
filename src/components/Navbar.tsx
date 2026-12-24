import React, { useState, useRef, useEffect } from 'react';
import {
  Check,
  ChevronDown,
  Globe,
  Layers,
  Monitor,
  MousePointerClick,
  Palette,
} from 'lucide-react';
import type { Language, RuntimeInfo, ThemeConfig, ThemeId } from '../types';
import { LANGUAGES, UI_TEXT } from '../data/i18n';
import { THEME_LIST } from '../data/themes';
import { ORDER_TEXT } from './OrderDialog';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  theme: ThemeConfig;
  onChangeTheme: (id: ThemeId) => void;
  runtime: RuntimeInfo;
  onContact: () => void;
  clickFeedbackEnabled: boolean;
  onToggleClickFeedback: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onChangeLang,
  theme,
  onChangeTheme,
  runtime,
  onContact,
  clickFeedbackEnabled,
  onToggleClickFeedback,
}) => {
  const ui = UI_TEXT[lang];
  const [openMenu, setOpenMenu] = useState<'theme' | 'lang' | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const activeLangMeta = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  return (
    <header className="sticky top-0 z-40 px-3 pt-2.5 sm:px-6 sm:pt-3 lg:px-8">
      <div
        className={`mx-auto flex max-w-[1440px] items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5 sm:px-5 sm:py-3 ${theme.surfaceElevatedClass}`}
      >
        {/* Brand: DoToPage */}
        <div className="flex items-center gap-2 min-w-0 sm:gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-700 via-indigo-600 to-slate-900 text-white shadow-md sm:h-10 sm:w-10">
            <Layers className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className={`whitespace-nowrap text-sm font-extrabold tracking-tight sm:text-lg ${theme.textPrimaryClass}`}>
                {ui.appName}
              </span>
              <span
                className={`hidden items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[10px] font-bold lg:inline-flex ${theme.badgeClass}`}
              >
                <Monitor className="h-3 w-3" />
                {runtime.isTauri ? ui.runtimeTauri : ui.runtimeWeb}
              </span>
            </div>
            <p className={`hidden truncate text-xs xl:block ${theme.textMutedClass}`}>
              {ui.appTagline}
            </p>
          </div>
        </div>

        {/* Right Controls: Click feedback toggle, Multi-Background (10), Multi-Language (4) */}
        <div ref={menuRef} className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onToggleClickFeedback}
            aria-pressed={clickFeedbackEnabled}
            title={ui.clickFeedback}
            className={`doto-btn-fx cursor-pointer hidden min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold transition-all md:inline-flex doto-click-toggle ${
              clickFeedbackEnabled ? theme.buttonPrimaryClass : theme.buttonSecondaryClass
            }`}
          >
            <MousePointerClick className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">
              {ui.clickFeedback}
            </span>
          </button>

          <button type="button" onClick={onContact} className="hidden min-h-[38px] cursor-pointer items-center rounded-xl bg-[#193e31] px-3 text-xs font-bold text-white sm:inline-flex">
            {ORDER_TEXT.contact[lang]}
          </button>

          {/* Multi-Background Selector */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'theme' ? null : 'theme')}
              className={`doto-btn-fx cursor-pointer inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 text-xs font-semibold transition-all sm:gap-2 sm:px-3.5 sm:text-sm ${theme.buttonSecondaryClass}`}
            >
              <span
                className="h-4 w-4 shrink-0 rounded-full border border-slate-400/50 shadow-inner"
                style={{ background: theme.swatch }}
              />
              <Palette className="hidden h-3.5 w-3.5 sm:block" />
              <span className="hidden lg:inline">{theme.name[lang]}</span>
              <span className="lg:hidden">{ui.themePickerLabel}</span>
              <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-70" />
            </button>

            {openMenu === 'theme' && (
              <div
                className={`absolute right-0 mt-2 max-h-[75vh] w-[min(320px,calc(100vw-24px))] overflow-y-auto rounded-2xl p-2 shadow-2xl ${theme.surfaceElevatedClass}`}
              >
                <div className={`px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider ${theme.textMutedClass}`}>
                  {ui.themePickerLabel} · {THEME_LIST.length} Modes
                </div>
                <div className="mt-1 grid grid-cols-1 gap-1">
                  {THEME_LIST.map((t) => {
                    const selected = t.id === theme.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          onChangeTheme(t.id);
                          setOpenMenu(null);
                        }}
                        className={`cursor-pointer flex items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-colors ${
                          selected
                            ? 'bg-indigo-500/15 ring-1 ring-indigo-500/50'
                            : 'hover:bg-slate-500/10'
                        }`}
                      >
                        <span
                          className="h-8 w-8 shrink-0 rounded-lg border border-slate-400/35 shadow-inner"
                          style={{ background: t.swatch }}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <span className={`truncate text-xs font-bold ${theme.textPrimaryClass}`}>
                              {t.name[lang]}
                            </span>
                          </div>
                          <p className={`truncate text-[11px] ${theme.textMutedClass}`}>
                            {t.description[lang]}
                          </p>
                        </div>
                        {selected && <Check className="h-4 w-4 shrink-0 text-indigo-500" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Language Selector */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'lang' ? null : 'lang')}
              className={`doto-btn-fx cursor-pointer inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 text-xs font-semibold transition-all sm:px-3.5 sm:text-sm ${theme.buttonSecondaryClass}`}
            >
              <Globe className="h-4 w-4" />
              <span>{activeLangMeta.flag}</span>
              <span className="hidden lg:inline">{activeLangMeta.native}</span>
              <ChevronDown className="h-3.5 w-3.5 opacity-70" />
            </button>

            {openMenu === 'lang' && (
              <div
                className={`absolute right-0 mt-2 w-48 rounded-2xl p-1.5 shadow-2xl ${theme.surfaceElevatedClass}`}
              >
                {LANGUAGES.map((item) => {
                  const selected = item.code === lang;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => {
                        onChangeLang(item.code);
                        setOpenMenu(null);
                      }}
                      className={`cursor-pointer flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold transition-colors ${
                        selected
                          ? 'bg-indigo-500/15 text-indigo-600'
                          : `${theme.textPrimaryClass} hover:bg-slate-500/10`
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="font-mono-code text-[11px] font-bold opacity-75">
                          {item.flag}
                        </span>
                        <span>{item.native}</span>
                      </span>
                      {selected && <Check className="h-3.5 w-3.5" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
