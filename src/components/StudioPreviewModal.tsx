import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Code2,
  Copy,
  Download,
  Globe,
  Monitor,
  Palette,
  RotateCcw,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Tablet,
  Wifi,
  X,
} from 'lucide-react';
import type {
  CustomizerState,
  DeviceViewport,
  Language,
  StudioTemplate,
  TemplateDesignStyle,
  ThemeId,
} from '../types';
import { LANGUAGES, UI_TEXT } from '../data/i18n';
import { DESIGN_STYLES, DESIGN_STYLE_MAP } from '../data/designStyles';
import { THEMES, THEME_LIST } from '../data/themes';
import type { generateStandaloneHtml } from '../lib/htmlExporter';
import { exportHtmlFile } from '../lib/tauriBridge';
import { getTemplateModule } from '../templates';
import { ORDER_TEXT } from './OrderDialog';
import { LandingPageRenderer } from '../templates/shared/LandingPageRenderer';
import { resolveShowcaseLink } from '../templates/shared/showcaseLinks';
import { readShowcaseDraft, saveShowcaseDraft } from '../templates/shared/showcaseDraft';
import { localize as t } from '../data/localized';

const showcaseFields = {
  name: t('Tên hiển thị', 'Display name', '表示名', '표시 이름'),
  handle: t('Tên người dùng', 'Username', 'ユーザー名', '사용자 이름'),
  bio: t('Giới thiệu cá nhân', 'Profile bio', '自己紹介', '프로필 소개'),
  links: t('Liên kết và sản phẩm', 'Links and products', 'リンク・商品', '링크와 상품'),
  invalid: t('Kiểm tra địa chỉ email hoặc liên kết đúng sàn bằng HTTPS.', 'Check the email or use an HTTPS link to the correct platform.', 'メールアドレスまたは正しい販売先のHTTPSリンクをご確認ください。', '이메일 주소 또는 올바른 플랫폼의 HTTPS 링크를 확인하세요.'),
  saved: t('Thông tin hồ sơ và liên kết được lưu trên thiết bị này.', 'Your profile and links are saved on this device.', 'プロフィールとリンクはこの端末に保存されます。', '프로필과 링크는 이 기기에 저장됩니다.'),
};

interface StudioPreviewModalProps {
  template: StudioTemplate;
  initialLang: Language;
  initialThemeId: ThemeId;
  allowHtmlExport: boolean;
  onClose: () => void;
  onOrder: () => void;
  onNotify: (msg: string) => void;
}

const ACCENT_PRESETS = [
  '#056839',
  '#4f46e5',
  '#0ea5e9',
  '#10b981',
  '#f97316',
  '#e11d48',
  '#a855f7',
  '#d97706',
];

export const StudioPreviewModal: React.FC<StudioPreviewModalProps> = ({
  template,
  initialLang,
  initialThemeId,
  allowHtmlExport,
  onClose,
  onOrder,
  onNotify,
}) => {
  const [lang, setLang] = useState<Language>(initialLang);
  const [themeId, setThemeId] = useState<ThemeId>(initialThemeId);
  const [viewport, setViewport] = useState<DeviceViewport>(() =>
    typeof window !== 'undefined' && window.innerWidth < 640
      ? 'mobile'
      : typeof window !== 'undefined' && window.innerWidth < 1024
      ? 'tablet'
      : 'desktop'
  );
  const [showCustomizer, setShowCustomizer] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);
  const [exportHtml, setExportHtml] = useState<typeof generateStandaloneHtml | null>(null);

  const [customizer, setCustomizer] = useState<CustomizerState>(() => ({
    brandNameOverride: '',
    accentOverride: '',
    styleOverride: null,
    ...readShowcaseDraft(template.id),
  }));

  const ui = UI_TEXT[lang];
  const templateModule = getTemplateModule(template.id);
  const theme = THEMES[themeId];
  const activeStyle: TemplateDesignStyle = customizer.styleOverride || template.designStyle;
  const activeStyleMeta = DESIGN_STYLE_MAP[activeStyle];
  const effectiveAccent = customizer.accentOverride || template.accentHex;
  const styleOptions = DESIGN_STYLES.filter(({ id }) => id !== 'all');
  const hasLinkFields = Boolean(templateModule?.linkFields?.length);
  const hasShowcaseDraft = Boolean(hasLinkFields || templateModule?.profile);
  const { links, profileName, profileBio, profileHandle } = customizer;

  useEffect(() => {
    if (hasShowcaseDraft) saveShowcaseDraft(template.id, { links, profileName, profileBio, profileHandle });
  }, [hasShowcaseDraft, links, profileBio, profileHandle, profileName, template.id]);

  useEffect(() => {
    if (!allowHtmlExport) return;
    let active = true;
    void import('../lib/htmlExporter')
      .then(({ generateStandaloneHtml }) => {
        if (active) setExportHtml(() => generateStandaloneHtml);
      })
      .catch((error: unknown) => {
        if (active) console.error('Could not load the HTML exporter', error);
      });
    return () => { active = false; };
  }, [allowHtmlExport]);

  const generatedHtml = useMemo(
    () => (allowHtmlExport ? exportHtml?.(template, lang, theme, customizer) ?? '' : ''),
    [allowHtmlExport, exportHtml, template, lang, theme, customizer]
  );

  const handleCopyCode = async () => {
    if (!allowHtmlExport) return;
    try {
      await navigator.clipboard.writeText(generatedHtml);
      setCopied(true);
      onNotify(ui.copied);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify('Clipboard unavailable');
    }
  };

  const handleSaveHtml = async () => {
    if (!allowHtmlExport) return;
    const filename = `${template.slug}-${activeStyle}-${lang}-${themeId}.html`;
    const res = await exportHtmlFile(filename, generatedHtml);
    onNotify(
      res.mode === 'tauri'
        ? `${ui.savedToTauri} ${res.location}`
        : `${ui.downloadedInWeb} ${res.location}`
    );
  };

  const viewportContainerClass =
    viewport === 'mobile'
      ? 'w-full max-w-[398px] rounded-[2.4rem] border-[6px] border-slate-800 shadow-[0_24px_70px_rgba(0,0,0,0.65)]'
      : viewport === 'tablet'
      ? 'w-full max-w-[800px] rounded-[1.8rem] border-[5px] border-slate-800 shadow-[0_24px_60px_rgba(0,0,0,0.55)]'
      : 'w-full max-w-full rounded-2xl border border-white/15 shadow-2xl';

  return (
    <div
      data-click-accent={effectiveAccent}
      className="fixed inset-0 z-50 flex flex-col bg-slate-950/96 text-white"
    >
      {/* Redesigned Ultra-Clean Single-Row Studio Toolbar */}
      <header className="border-b border-white/10 bg-slate-900/95 px-3 py-2.5 sm:px-5">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-2 sm:gap-3">
          {/* Left Zone: Back Pill + Brand Title + Style Pill */}
          <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onClose}
              className="doto-btn-fx cursor-pointer inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.08] px-3 text-xs font-bold text-white hover:bg-white/[0.16]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{ui.backToLibrary}</span>
            </button>

            <div className="h-5 w-px shrink-0 bg-white/15 hidden sm:block" />

            <div className="flex min-w-0 items-center gap-2">
              <span className="truncate text-xs font-extrabold tracking-tight text-white sm:text-sm">
                {customizer.brandNameOverride.trim() || template.brandName}
              </span>
              <span className="hidden truncate text-xs text-slate-400 xl:inline">
                — {template.title[lang].replace(/^[^—]+—\s*/, '')}
              </span>
              <span
                className="hidden shrink-0 items-center rounded-full px-2.5 py-0.5 text-[10px] font-extrabold text-white shadow-sm md:inline-flex"
                style={{ background: activeStyleMeta.accent }}
              >
                {activeStyleMeta.label[lang]}
              </span>
            </div>
          </div>

          {/* Center Zone: Floating Segmented Device Switcher */}
          <div className="flex shrink-0 items-center gap-0.5 rounded-xl border border-white/12 bg-slate-950/80 p-1 shadow-inner">
            {(
              [
                { id: 'desktop', icon: Monitor, label: ui.viewportDesktop },
                { id: 'tablet', icon: Tablet, label: ui.viewportTablet },
                { id: 'mobile', icon: Smartphone, label: ui.viewportMobile },
              ] as const
            ).map((vp) => {
              const Icon = vp.icon;
              const active = viewport === vp.id;
              return (
                <button
                  key={vp.id}
                  type="button"
                  onClick={() => setViewport(vp.id)}
                  className={`cursor-pointer inline-flex h-7 items-center gap-1.5 rounded-lg px-2.5 text-[11px] font-bold transition-all sm:px-3 ${
                    active
                      ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/30'
                      : 'text-slate-400 hover:text-white'
                  }`}
                  title={vp.label}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden md:inline">{vp.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Zone: Compact Controls (HTML code/save STRICTLY Tauri Desktop only!) */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Compact Multi-Background Picker */}
            <label
              title={ui.themePickerLabel}
              className="hidden h-9 items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.06] px-2.5 text-xs font-semibold transition-colors hover:bg-white/[0.12] lg:inline-flex"
            >
              <span
                className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/40"
                style={{ background: theme.swatch }}
              />
              <select
                value={themeId}
                onChange={(e) => setThemeId(e.target.value as ThemeId)}
                className="max-w-[126px] cursor-pointer truncate bg-transparent text-xs font-bold text-white outline-none"
              >
                {THEME_LIST.map((t) => (
                  <option key={t.id} value={t.id} className="bg-slate-900 text-white">
                    {t.name[lang]}
                  </option>
                ))}
              </select>
            </label>

            {/* Compact Language Picker */}
            <label
              title={ui.languagePickerLabel}
              className="hidden h-9 items-center gap-1 rounded-xl border border-white/12 bg-white/[0.06] px-2.5 text-xs font-semibold transition-colors hover:bg-white/[0.12] sm:inline-flex"
            >
              <Globe className="h-3.5 w-3.5 text-indigo-300" />
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value as Language)}
                className="cursor-pointer bg-transparent text-xs font-bold text-white outline-none"
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code} className="bg-slate-900 text-white">
                    {l.flag}
                  </option>
                ))}
              </select>
            </label>

            {/* Primary Customize UI Toggle */}
            <button
              type="button"
              onClick={() => {
                setShowCustomizer((v) => !v);
                setShowCode(false);
              }}
              className={`doto-btn-fx cursor-pointer inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-bold transition-all sm:px-3.5 ${
                showCustomizer
                  ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/30'
                  : 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25 hover:bg-indigo-400'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{ui.customizePanel}</span>
            </button>

            <button type="button" onClick={onOrder} className="inline-flex h-9 shrink-0 cursor-pointer items-center whitespace-nowrap rounded-xl bg-[#dcf5a5] px-2.5 text-xs font-extrabold text-[#183021]">
              {ORDER_TEXT.order[lang]}
            </button>

            {/* Tauri Desktop ONLY: View & Save Standalone HTML */}
            {allowHtmlExport && (
              <>
                <button
                  type="button"
                  disabled={!generatedHtml}
                  onClick={() => {
                    setShowCode((v) => !v);
                    setShowCustomizer(false);
                  }}
                  className={`doto-btn-fx cursor-pointer inline-flex h-9 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-bold transition-colors ${
                    showCode
                      ? 'border-indigo-400 bg-indigo-500/30 text-indigo-200'
                      : 'border-white/15 bg-white/[0.08] text-white hover:bg-white/[0.16]'
                  }`}
                  title={ui.viewHtmlCode}
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span className="hidden xl:inline">{ui.viewHtmlCode}</span>
                </button>

                <button
                  type="button"
                  disabled={!generatedHtml}
                  onClick={handleSaveHtml}
                  className="doto-btn-fx cursor-pointer inline-flex h-9 items-center gap-1.5 rounded-xl bg-emerald-500 px-3 text-xs font-bold text-slate-950 shadow-lg transition-all hover:bg-emerald-400"
                  title={ui.saveHtmlFile}
                >
                  <Download className="h-3.5 w-3.5" />
                  <span className="hidden xl:inline">{ui.saveHtmlFile}</span>
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Preview Stage + Responsive Slide-over Drawers */}
      <div className="relative flex flex-1 overflow-hidden">
        <div className="flex-1 overflow-y-auto bg-slate-950/90 p-2 sm:p-5">
          <div className={`mx-auto min-h-full overflow-hidden transition-all duration-300 ${viewportContainerClass}`}>
            {viewport === 'mobile' && (
              <div className="flex items-center justify-between bg-slate-900 px-5 py-2 text-[11px] font-bold text-white">
                <span>9:41</span>
                <span className="h-3.5 w-20 rounded-full bg-black" />
                <span className="flex items-center gap-1.5">
                  <Wifi className="h-3 w-3" />
                  <span>5G</span>
                </span>
              </div>
            )}

            {viewport === 'tablet' && (
              <div className="flex items-center justify-between bg-slate-900 px-5 py-2 text-[11px] font-semibold text-slate-300">
                <span>Tablet · 768px</span>
                <span className="h-1.5 w-14 rounded-full bg-slate-700" />
                <span>100%</span>
              </div>
            )}

            <LandingPageRenderer
               onOrder={onOrder}
              template={template}
              lang={lang}
              theme={theme}
              customizer={customizer}
              viewport={viewport}
              page={templateModule?.page}
              HeroVisual={templateModule?.HeroVisual}
            />
          </div>
        </div>

        {/* Customizer Side Panel */}
        {showCustomizer && (
          <aside className="fixed inset-y-0 right-0 z-40 w-[min(352px,100vw)] shrink-0 overflow-y-auto border-l border-white/15 bg-slate-900/98 p-5 shadow-2xl lg:static">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-sm font-extrabold">
                <SlidersHorizontal className="h-4 w-4 text-cyan-400" />
                {ui.customizePanel}
              </h3>
              <button
                type="button"
                onClick={() => setShowCustomizer(false)}
                className="cursor-pointer rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              {/* Language Selector on Mobile */}
              <div className="sm:hidden">
                <label className="text-xs font-bold text-slate-300">
                  {ui.languagePickerLabel}
                </label>
                <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                  {LANGUAGES.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => setLang(l.code)}
                      className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-bold ${
                        lang === l.code
                          ? 'border-indigo-400 bg-indigo-500/25 text-white'
                          : 'border-white/10 bg-white/5 text-slate-300'
                      }`}
                    >
                      {l.flag} · {l.native}
                    </button>
                  ))}
                </div>
              </div>

              {/* Brand Name Override */}
              <div>
                <label className="text-xs font-bold text-slate-300">
                  {ui.customizerBrand}
                </label>
                <input
                  type="text"
                  value={customizer.brandNameOverride}
                  placeholder={template.brandName}
                  onChange={(e) =>
                    setCustomizer((c) => ({ ...c, brandNameOverride: e.target.value }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-xs text-white outline-none focus:border-cyan-400"
                />
              </div>

              {templateModule?.profile && (
                <fieldset className="grid gap-2">
                  {(['profileName', 'profileHandle', 'profileBio'] as const).map((field, index) => (
                    <label key={field} className="grid gap-1 text-xs font-bold text-slate-300">
                      {[showcaseFields.name, showcaseFields.handle, showcaseFields.bio][index][lang]}
                      <input
                        type="text" maxLength={field === 'profileBio' ? 400 : 90} value={customizer[field] || ''}
                        onChange={(event) => setCustomizer((current) => ({ ...current, [field]: event.target.value }))}
                        className="min-h-10 rounded-xl border border-white/15 bg-white/5 px-3 text-sm text-white"
                      />
                    </label>
                  ))}
                </fieldset>
              )}

              {hasLinkFields && (
                <fieldset className="grid gap-2">
                  <legend className="mb-1 text-xs font-bold text-slate-300">{showcaseFields.links[lang]}</legend>
                  <p className="text-xs text-slate-400">{showcaseFields.saved[lang]}</p>
                  {templateModule?.linkFields?.map((field) => {
                    const value = links?.[field.id] ?? '';
                    const invalid = Boolean(value.trim() && !resolveShowcaseLink(field, value));
                    const errorId = `showcase-link-error-${field.id}`;
                    return (
                      <label key={field.id} className="grid gap-1 text-xs font-bold text-slate-300">
                        {field.label[lang]}
                        <input
                          type={field.email ? 'email' : 'url'} maxLength={2048} value={value}
                          placeholder={field.email ? 'name@example.com' : 'https://'}
                          aria-invalid={invalid || undefined} aria-describedby={invalid ? errorId : undefined}
                          onChange={(event) => setCustomizer((current) => ({
                            ...current, links: { ...current.links, [field.id]: event.target.value },
                          }))}
                          className="min-h-10 rounded-xl border border-white/15 bg-white/5 px-3 text-sm text-white"
                        />
                        {invalid && <span id={errorId} className="text-rose-300">{showcaseFields.invalid[lang]}</span>}
                      </label>
                    );
                  })}
                </fieldset>
              )}

              {/* Live style switch */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-bold text-slate-300">
                  <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                  {ui.customizerStyle} ({styleOptions.length})
                </label>
                <div className="mt-2 grid grid-cols-2 gap-1.5">
                  {styleOptions.map((st) => {
                    const isSelected = activeStyle === st.id;
                    return (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() =>
                          setCustomizer((c) => ({
                            ...c,
                            styleOverride: st.id as TemplateDesignStyle,
                          }))
                        }
                        className={`doto-btn-fx cursor-pointer flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left text-[11px] font-bold transition-all ${
                          isSelected
                            ? 'border-cyan-400 bg-cyan-500/20 text-white'
                            : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ background: st.accent }}
                        />
                        <span className="truncate">{st.label[lang]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Accent Color */}
              <div>
                <label className="text-xs font-bold text-slate-300">
                  {ui.customizerAccent}
                </label>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  {ACCENT_PRESETS.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() =>
                        setCustomizer((c) => ({ ...c, accentOverride: hex }))
                      }
                      className={`cursor-pointer h-7 w-7 rounded-full border-2 transition-transform hover:scale-110 ${
                        effectiveAccent === hex ? 'border-white scale-110' : 'border-transparent'
                      }`}
                      style={{ background: hex }}
                    />
                  ))}
                  <input
                    type="color"
                    value={effectiveAccent}
                    onChange={(e) =>
                      setCustomizer((c) => ({ ...c, accentOverride: e.target.value }))
                    }
                    className="h-7 w-7 cursor-pointer rounded-full border border-white/20 bg-transparent"
                  />
                </div>
              </div>

              {/* Multi-Background (10 Modes) */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-bold text-slate-300">
                  <Palette className="h-3.5 w-3.5 text-cyan-400" />
                  {ui.themePickerLabel} ({THEME_LIST.length} Modes)
                </label>
                <div className="mt-2 grid grid-cols-1 gap-1.5">
                  {THEME_LIST.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setThemeId(t.id)}
                      className={`cursor-pointer flex items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-all ${
                        t.id === themeId
                          ? 'border-cyan-400 bg-cyan-500/20 text-white'
                          : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      <span
                        className="h-4 w-4 shrink-0 rounded-full border border-white/30"
                        style={{ background: t.swatch }}
                      />
                      <span className="flex-1">{t.name[lang]}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setThemeId(template.defaultTheme);
                  setCustomizer({
                    brandNameOverride: '',
                    accentOverride: '',
                    styleOverride: null,
                  });
                }}
                className="doto-btn-fx cursor-pointer inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 py-2.5 text-xs font-bold text-white hover:bg-white/20"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {ui.customizerReset}
              </button>
            </div>
          </aside>
        )}

        {/* HTML Code Viewer — STRICTLY Tauri Desktop only */}
        {allowHtmlExport && showCode && (
          <aside className="fixed inset-y-0 right-0 z-40 flex w-[min(560px,100vw)] shrink-0 flex-col border-l border-white/15 bg-slate-950 shadow-2xl lg:static">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <span className="font-mono-code truncate text-xs font-bold text-cyan-300">
                {template.slug}-{activeStyle}-{lang}.html
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/20"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copied ? ui.copied : ui.copyHtml}
                </button>
                <button
                  type="button"
                  onClick={() => setShowCode(false)}
                  className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <pre className="font-mono-code flex-1 overflow-auto p-4 text-[11px] leading-relaxed text-slate-200">
              <code>{generatedHtml}</code>
            </pre>
          </aside>
        )}
      </div>
    </div>
  );
};
