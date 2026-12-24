import React, { useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  CreditCard,
  Gauge,
  Globe,
  Headphones,
  Layers,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  Ticket,
  Wifi,
  Zap,
} from 'lucide-react';
import type {
  DeviceViewport,
  Language,
  StudioTemplate,
  TemplateDesignStyle,
  ThemeConfig,
} from '../../types';

interface HeroVisualProps {
  template: StudioTemplate;
  lang: Language;
  theme: ThemeConfig;
  activeStyle: TemplateDesignStyle;
  viewport: DeviceViewport;
  accentColor: string;
  surfaceClass: string;
  surfaceInlineStyle: React.CSSProperties;
}

export const HeroVisualShowcase: React.FC<HeroVisualProps> = ({
  template,
  lang,
  theme,
  activeStyle,
  viewport,
  accentColor,
  surfaceClass,
  surfaceInlineStyle,
}) => {
  const [selectedCurrency, setSelectedCurrency] = useState<'USD' | 'EUR' | 'JPY' | 'VND'>('USD');
  const [selectedSlot, setSelectedSlot] = useState(0);
  const [driveMode, setDriveMode] = useState<'touring' | 'sport' | 'track'>('track');
  const [audioPlaying, setAudioPlaying] = useState(true);
  const [aiMasterOn, setAiMasterOn] = useState(true);
  const [doohChannel, setDoohChannel] = useState<'led' | 'bus' | 'car' | 'overseas'>('led');

  const isMobile = viewport === 'mobile';
  const isGlass = activeStyle === 'glassmorphism';
  const isBrutal = activeStyle === 'neubrutalism';

  const balances: Record<'USD' | 'EUR' | 'JPY' | 'VND', string> = {
    USD: '$482,910.40',
    EUR: '€446,120.80',
    JPY: '¥71,840,000',
    VND: '₫12,240,500,000',
  };

  // 0. Canva-inspired DOOH LED, LCD & Roadshow Interactive Showcase
  if (template.layout === 'dooh-media') {
    const channels = {
      led: {
        title: lang === 'vi' ? 'LED Outdoor – Indoor & LCD TTTM' : 'Nationwide LED & Mall LCD',
        stat: '500+ Campaigns',
        reach: '1.8M+ views / tuần',
        spots: lang === 'vi' ? 'LED Outdoor toàn quốc · LED Indoor · LCD TTTM' : 'Outdoor LED · Indoor LED · Mall LCD',
      },
      bus: {
        title: lang === 'vi' ? 'Roadshow Xe Buýt 2 Tầng Full Wrap' : 'Double-Decker Bus Roadshow',
        stat: '50+ Roadshows',
        reach: '360° đại lộ trung tâm',
        spots: lang === 'vi' ? 'Quận 1 · Phố Đi Bộ · Hoàn Kiếm · Cầu Rồng' : 'Downtown Plazas · Central Boulevards',
      },
      car: {
        title: lang === 'vi' ? 'Roadshow Đoàn Xe Mui Trần Luxury' : 'Luxury Convertible Parade',
        stat: '5–10 Cars / Fleet',
        reach: 'Check-in & Recap 4K',
        spots: lang === 'vi' ? 'Khai trương · Ra mắt MV/Phim · Concert · FM' : 'Launches · Premieres · Concerts · FM',
      },
      overseas: {
        title: lang === 'vi' ? 'LED Hàn Quốc · Tàu Điện Ngầm & Thái Lan' : 'Korea Subway LED & Thailand TukTuk',
        stat: '10+ Overseas Agencies',
        reach: 'Seoul · Bangkok',
        spots: lang === 'vi' ? 'LED Seoul · Tàu điện ngầm KR · LED & TukTuk Thái Lan' : 'Seoul Subway · Gangnam LED · Bangkok TukTuk',
      },
    };
    const activeCh = channels[doohChannel];

    return (
      <div className="mx-auto mt-8 max-w-4xl">
        <div style={surfaceInlineStyle} className={`${surfaceClass} p-4 text-left sm:p-6`}>
          {/* Asymmetric 3-Bento + Overseas Switcher inspired directly by Canva Slide 1 & 4 */}
          <div className={`grid gap-3 ${isMobile ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-4'}`}>
            {(
              [
                { id: 'led', label: 'LED – LCD', sub: 'Toàn quốc' },
                { id: 'bus', label: 'Bus Roadshow', sub: 'Xe 2 tầng' },
                { id: 'car', label: 'Car Roadshow', sub: 'Xe mui trần' },
                { id: 'overseas', label: 'Hàn – Thái', sub: 'LED & TukTuk' },
              ] as const
            ).map((btn) => {
              const selected = doohChannel === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setDoohChannel(btn.id)}
                  className={`doto-btn-fx cursor-pointer rounded-2xl border p-3.5 text-left transition-all ${
                    selected
                      ? 'border-transparent text-white shadow-lg scale-[1.02]'
                      : `${theme.borderClass} bg-current/[0.03] hover:bg-current/[0.08]`
                  }`}
                  style={
                    selected
                      ? {
                          background: `linear-gradient(135deg, #056839, ${accentColor})`,
                        }
                      : undefined
                  }
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold">{btn.label}</span>
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ background: selected ? '#eaff45' : accentColor }}
                    />
                  </div>
                  <div className={`mt-1 text-[11px] ${selected ? 'text-lime-200' : theme.textMutedClass}`}>
                    {btn.sub}
                  </div>
                </button>
              );
            })}
          </div>

          <div
            className={`mt-4 grid items-center gap-4 rounded-2xl border p-4 ${
              isMobile ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-12'
            } ${theme.borderClass} bg-current/[0.04]`}
          >
            <div className={isMobile ? '' : 'sm:col-span-8'}>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eaff45] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#056839]">
                ● {activeCh.stat}
              </span>
              <div className="mt-2 text-base font-extrabold sm:text-lg">{activeCh.title}</div>
              <div className={`mt-1 text-xs ${theme.textMutedClass}`}>{activeCh.spots}</div>
            </div>
            <div
              className={`rounded-xl p-3 text-center text-white ${isMobile ? '' : 'sm:col-span-4'}`}
              style={{ background: 'linear-gradient(135deg, #056839, #0f766e)' }}
            >
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#eaff45]">
                {lang === 'vi' ? 'Hiệu quả phủ sóng' : 'Impact Reach'}
              </div>
              <div className="mt-1 text-sm font-extrabold">{activeCh.reach}</div>
              <div className="mt-0.5 text-[10px] text-emerald-100/85">
                {lang === 'vi' ? 'Nghiệm thu Ảnh & Video HD' : 'Full HD Photo & Video Proof'}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 1. EV Showcase Interactive Telemetry Cockpit
  if (template.layout === 'ev-showcase') {
    const modeData = {
      touring: { hp: '480 HP', zeroTo100: '3.9s', range: '820 km', ride: 'Comfort Air' },
      sport: { hp: '680 HP', zeroTo100: '3.1s', range: '760 km', ride: 'Dynamic -15mm' },
      track: { hp: '1,020 HP', zeroTo100: '2.3s', range: '690 km', ride: 'Track -25mm' },
    }[driveMode];

    return (
      <div className="mx-auto mt-8 max-w-4xl">
        <div style={surfaceInlineStyle} className={`${surfaceClass} p-4 sm:p-6 text-left`}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-current/10 pb-3.5">
            <div className="flex items-center gap-2">
              <Gauge className="h-4 w-4" style={{ color: accentColor }} />
              <span className="font-mono-code text-xs font-bold uppercase tracking-wider">
                DOTOVOLT TELEMETRY · 800V SOLID-STATE
              </span>
            </div>
            <div className="flex gap-1.5">
              {(['touring', 'sport', 'track'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setDriveMode(m)}
                  className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-bold uppercase transition-all ${
                    driveMode === m ? 'text-white shadow' : 'opacity-65 hover:opacity-100'
                  }`}
                  style={driveMode === m ? { background: accentColor } : undefined}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`mt-4 grid gap-3 ${
              isMobile ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-4'
            }`}
          >
            {[
              { label: 'Output', val: modeData.hp },
              { label: '0–100 km/h', val: modeData.zeroTo100 },
              { label: 'WLTP Range', val: modeData.range },
              { label: 'Suspension', val: modeData.ride },
            ].map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-current/10 bg-black/15 p-3"
              >
                <div className={`text-[10px] uppercase tracking-wider ${theme.textMutedClass}`}>
                  {item.label}
                </div>
                <div
                  className="mt-1 font-mono-code text-base font-extrabold sm:text-lg"
                  style={{ color: idx === 1 ? accentColor : undefined }}
                >
                  {item.val}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-3">
            <Zap className="h-4 w-4 shrink-0" style={{ color: accentColor }} />
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-current/10">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: driveMode === 'touring' ? '96%' : driveMode === 'sport' ? '86%' : '76%',
                  background: `linear-gradient(90deg, ${accentColor}, ${template.secondaryHex})`,
                }}
              />
            </div>
            <span className="font-mono-code text-xs font-bold">800V · 12m</span>
          </div>
        </div>
      </div>
    );
  }

  // 2. Event Conference Pass Stub (Neubrutalism friendly!)
  if (template.layout === 'event-ticket') {
    return (
      <div className="mx-auto mt-8 max-w-3xl">
        <div
          style={surfaceInlineStyle}
          className={`${surfaceClass} overflow-hidden text-left`}
        >
          <div
            className={`grid ${isMobile ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-12'}`}
          >
            <div className="p-5 sm:col-span-8">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase text-white"
                  style={{ background: accentColor }}
                >
                  <Ticket className="h-3 w-3" />
                  ALL-ACCESS PASS #0042
                </span>
                <span className="font-mono-code text-xs font-bold">NOV 18–20, 2026</span>
              </div>
              <div className="mt-3 text-lg font-extrabold tracking-tight sm:text-xl">
                DOTOCONF 2026 · SAIGON + 4K LIVE
              </div>
              <div className={`mt-2 flex flex-wrap gap-2 text-xs font-semibold ${theme.textMutedClass}`}>
                <span>● Stage A: Design Systems</span>
                <span>● Stage B: AI &amp; Tauri v2</span>
                <span>● 12 Live Labs</span>
              </div>
            </div>
            <div
              className={`flex flex-col justify-between p-5 text-white sm:col-span-4 ${
                isBrutal ? 'border-t-2 border-slate-950 sm:border-t-0 sm:border-l-2' : ''
              }`}
              style={{
                background: `linear-gradient(135deg, ${accentColor}, ${template.secondaryHex})`,
              }}
            >
              <div className="font-mono-code text-[10px] font-bold uppercase opacity-90">
                EARLY BIRD -35%
              </div>
              <div className="my-2 text-3xl font-extrabold">$199</div>
              <div className="font-mono-code text-[10px] tracking-widest opacity-90">
                |||| || ||| |||| |||
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. Spatial Media / Podcast Waveform Studio
  if (template.layout === 'media-audio') {
    const bars = [26, 54, 82, 46, 94, 68, 38, 86, 62, 98, 52, 74, 42, 88, 60, 34, 78, 50, 90, 44];
    return (
      <div className="mx-auto mt-8 max-w-3xl">
        <div style={surfaceInlineStyle} className={`${surfaceClass} p-5 text-left`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setAudioPlaying((p) => !p)}
                className="cursor-pointer flex h-11 w-11 items-center justify-center rounded-full text-white shadow-lg transition-transform hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, ${accentColor}, ${template.secondaryHex})`,
                }}
              >
                {audioPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
              </button>
              <div>
                <div className="flex items-center gap-1.5 text-sm font-extrabold">
                  <Headphones className="h-4 w-4" style={{ color: accentColor }} />
                  <span>EP. 48 — Designing Multi-Device UI</span>
                </div>
                <div className={`font-mono-code text-[11px] ${theme.textMutedClass}`}>
                  48kHz Lossless · Track 1 &amp; 2 Synced
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setAiMasterOn((v) => !v)}
              className={`cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-bold transition-all ${
                aiMasterOn ? 'text-white shadow' : `${theme.badgeClass} opacity-75`
              }`}
              style={aiMasterOn ? { background: accentColor } : undefined}
            >
              AI Mastering: {aiMasterOn ? 'ON (-14 LUFS)' : 'RAW'}
            </button>
          </div>

          <div className="mt-5 flex h-14 items-end gap-1.5">
            {bars.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-full transition-all duration-300"
                style={{
                  height: `${audioPlaying ? (aiMasterOn ? h : Math.max(18, h - 18)) : 22}%`,
                  background:
                    i % 3 === 0
                      ? accentColor
                      : `linear-gradient(180deg, ${accentColor}, ${template.secondaryHex})`,
                  opacity: i < 12 ? 0.95 : 0.35,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 4. Spatial AI Cockpit (Glassmorphism / Multi-style adaptive)
  if (template.layout === 'glass-spatial') {
    return (
      <div className="relative mx-auto mt-8 max-w-4xl">
        {isGlass && (
          <>
            <div
              className="animate-orb-slow pointer-events-none absolute -top-10 -left-8 h-40 w-40 rounded-full opacity-50 blur-3xl"
              style={{ background: accentColor }}
            />
            <div
              className="animate-orb-reverse pointer-events-none absolute -right-8 -bottom-10 h-44 w-44 rounded-full opacity-45 blur-3xl"
              style={{ background: template.secondaryHex }}
            />
          </>
        )}

        <div style={surfaceInlineStyle} className={`${surfaceClass} relative p-4 sm:p-6`}>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-current/10 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span className={`ml-2 text-xs font-medium ${theme.textMutedClass}`}>
                dotoglass.space / workspace-v2
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {lang === 'vi' ? 'AI Đang Đồng Bộ' : 'AI Live Sync'}
            </span>
          </div>

          <div
            className={`grid gap-4 ${
              isMobile ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-12'
            }`}
          >
            <div className={`space-y-3 ${isMobile ? '' : 'md:col-span-5'}`}>
              <div style={surfaceInlineStyle} className={`${surfaceClass} p-4 text-left`}>
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-medium ${theme.textMutedClass}`}>
                    {lang === 'vi' ? 'Tốc độ hoàn thành Sprint' : 'Sprint Velocity'}
                  </span>
                  <Sparkles className="h-4 w-4" style={{ color: accentColor }} />
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold tracking-tight sm:text-3xl">+312%</span>
                  <span className="text-xs font-semibold text-emerald-500">▲ 18.4%</span>
                </div>
                <div className="mt-3 flex h-11 items-end gap-1.5">
                  {[38, 52, 46, 68, 74, 88, 96].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t-md"
                      style={{
                        height: `${h}%`,
                        background:
                          i === 6
                            ? `linear-gradient(180deg, ${accentColor}, ${template.secondaryHex})`
                            : 'rgba(148,163,184,0.32)',
                      }}
                    />
                  ))}
                </div>
              </div>

              <div
                style={surfaceInlineStyle}
                className={`${surfaceClass} flex items-center justify-between p-3.5 text-left`}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className="flex h-8 w-8 items-center justify-center rounded-xl text-white"
                    style={{
                      background: `linear-gradient(135deg, ${accentColor}, ${template.secondaryHex})`,
                    }}
                  >
                    <Globe className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold">
                      {lang === 'vi' ? '4 Ngôn ngữ hoạt động' : '4 Active Locales'}
                    </div>
                    <div className={`text-[11px] ${theme.textMutedClass}`}>VI · EN · JA · KO</div>
                  </div>
                </div>
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              </div>
            </div>

            <div
              style={surfaceInlineStyle}
              className={`${surfaceClass} flex flex-col justify-between p-4 text-left ${
                isMobile ? '' : 'md:col-span-7'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4" style={{ color: accentColor }} />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    {lang === 'vi' ? 'Luồng Tác Nhân AI' : 'Autonomous AI Pipeline'}
                  </span>
                </div>
                <span className="font-mono-code text-[11px] opacity-70">v2.6</span>
              </div>

              <div className="my-3.5 space-y-2">
                {[
                  {
                    label: lang === 'vi' ? 'Phân tích phản hồi người dùng Q4' : 'Synthesize Q4 user feedback',
                    pct: '100%',
                    done: true,
                  },
                  {
                    label: lang === 'vi' ? 'Đồng bộ giao diện Desktop / Tablet / Phone' : 'Sync Desktop, Tablet & Phone layouts',
                    pct: '96%',
                    done: true,
                  },
                  {
                    label: lang === 'vi' ? 'Tối ưu chuyển đổi & độ tương phản' : 'Calibrate optical contrast tokens',
                    pct: 'Live',
                    done: false,
                  },
                ].map((row, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-xl border border-current/10 bg-current/[0.04] px-3 py-2"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`h-2 w-2 shrink-0 rounded-full ${
                          row.done ? 'bg-emerald-400' : 'animate-pulse bg-cyan-400'
                        }`}
                      />
                      <span className="truncate text-xs font-medium">{row.label}</span>
                    </div>
                    <span className="font-mono-code ml-2 text-[11px] font-semibold opacity-80">
                      {row.pct}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between text-[11px] opacity-75">
                <span>Multi-Device Ready</span>
                <span className="inline-flex items-center gap-1 font-semibold" style={{ color: accentColor }}>
                  Explore <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 5. Fintech 3D Card & Multi-Currency Widget
  if (template.layout === 'glass-fintech') {
    return (
      <div className="relative mx-auto mt-8 max-w-4xl">
        <div
          className={`grid items-center gap-5 ${
            isMobile ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-12'
          }`}
        >
          <div className={isMobile ? '' : 'md:col-span-6'}>
            <div
              className={`glass-specular relative mx-auto aspect-[1.58/1] max-w-sm rounded-3xl p-5 text-left text-white shadow-2xl ${
                isBrutal ? 'border-[3px] border-slate-950 shadow-[6px_6px_0_#020617]' : 'border border-white/30'
              }`}
              style={{
                background: `linear-gradient(135deg, ${accentColor}dd 0%, #1e1b4bdd 55%, ${template.secondaryHex}dd 100%)`,
                backdropFilter: 'blur(22px)',
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4" />
                  <span className="text-xs font-bold tracking-wider uppercase">
                    {template.brandName}
                  </span>
                </div>
                <Wifi className="h-4 w-4 rotate-90 opacity-80" />
              </div>

              <div className="mt-6 font-mono-code text-base tracking-[0.2em] sm:text-lg">
                4892 •••• •••• 9024
              </div>

              <div className="mt-6 flex items-end justify-between">
                <div>
                  <div className="text-[10px] uppercase opacity-70">
                    {lang === 'vi' ? 'Chủ thẻ Doanh nghiệp' : 'Corporate Holder'}
                  </div>
                  <div className="text-xs font-semibold sm:text-sm">DOTO TREASURY LTD</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] uppercase opacity-70">VALID THRU</div>
                  <div className="font-mono-code text-xs font-semibold">09/29</div>
                </div>
              </div>
            </div>
          </div>

          <div
            style={surfaceInlineStyle}
            className={`${surfaceClass} p-5 text-left ${isMobile ? '' : 'md:col-span-6'}`}
          >
            <div className="flex items-center justify-between">
              <span className={`text-xs font-semibold uppercase tracking-wider ${theme.textMutedClass}`}>
                {lang === 'vi' ? 'Số dư đa tiền tệ trực tiếp' : 'Live Multi-Currency Treasury'}
              </span>
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
            </div>

            <div className="mt-2.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
              {balances[selectedCurrency]}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {(['USD', 'EUR', 'JPY', 'VND'] as const).map((cur) => (
                <button
                  key={cur}
                  type="button"
                  onClick={() => setSelectedCurrency(cur)}
                  className={`cursor-pointer rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                    selectedCurrency === cur
                      ? 'text-white shadow-md'
                      : `${theme.badgeClass} opacity-80 hover:opacity-100`
                  }`}
                  style={selectedCurrency === cur ? { background: accentColor } : undefined}
                >
                  {cur}
                </button>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-current/10 pt-3.5 text-xs">
              <div>
                <span className={theme.textMutedClass}>APY Yield</span>
                <div className="font-bold text-emerald-500">+4.85% / yr</div>
              </div>
              <div>
                <span className={theme.textMutedClass}>FX Markup</span>
                <div className="font-bold">0.00% Interbank</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 6. Healthcare / PetCare Live Booking Slot Widget
  if (template.layout === 'healthcare-clinic') {
    const slots = ['09:00', '10:30', '14:00', '16:15'];
    return (
      <div className="mx-auto mt-8 max-w-3xl">
        <div style={surfaceInlineStyle} className={`${surfaceClass} p-5 text-left`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-2xl text-white"
                style={{ background: accentColor }}
              >
                <Calendar className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-bold">
                  {lang === 'vi'
                    ? 'Đặt lịch chuyên gia trực tuyến hôm nay'
                    : lang === 'ja'
                    ? '本日の専門予約枠'
                    : lang === 'ko'
                    ? '오늘의 실시간 예약 가능 시간'
                    : 'Same-Day Instant Availability'}
                </div>
                <div className={`text-xs ${theme.textMutedClass}`}>
                  {template.brandName} · {lang === 'vi' ? 'Xác nhận ngay lập tức' : 'Instant confirmation'}
                </div>
              </div>
            </div>
            <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-500">
              ● {lang === 'vi' ? 'Đang mở lịch' : 'Open Now'}
            </span>
          </div>

          <div className={`mt-4 grid gap-2.5 ${isMobile ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-4'}`}>
            {slots.map((slot, idx) => (
              <button
                key={slot}
                type="button"
                onClick={() => setSelectedSlot(idx)}
                className={`cursor-pointer rounded-xl border px-3 py-2.5 text-center text-xs font-bold transition-all ${
                  selectedSlot === idx
                    ? 'border-transparent text-white shadow-md'
                    : `${theme.borderClass} opacity-85 hover:opacity-100`
                }`}
                style={selectedSlot === idx ? { background: accentColor } : undefined}
              >
                {slot} · {lang === 'vi' ? 'Hôm nay' : 'Today'}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 7. Default Showcase Strip (responsive for Phone / Tablet / Desktop)
  return (
    <div className="mx-auto mt-8 max-w-4xl">
      <div style={surfaceInlineStyle} className={`${surfaceClass} p-4 sm:p-5`}>
        <div
          className={`grid gap-3.5 text-left ${
            isMobile ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-3'
          }`}
        >
          {template.showcaseItems.map((item, idx) => (
            <div
              key={idx}
              className={`overflow-hidden rounded-2xl border transition-transform duration-300 hover:-translate-y-0.5 ${
                isBrutal
                  ? 'border-2 border-slate-950 bg-white text-slate-950'
                  : 'border-current/10 bg-current/[0.03]'
              }`}
            >
              <div
                className="flex h-20 flex-col justify-between p-3 text-white"
                style={{
                  background: `linear-gradient(135deg, ${item.accentFrom}, ${item.accentTo})`,
                }}
              >
                <span className="self-start rounded-full bg-black/25 px-2 py-0.5 text-[10px] font-bold backdrop-blur-sm">
                  {item.badge ? item.badge[lang] : template.brandName}
                </span>
                <span className="text-xs font-extrabold tracking-tight sm:text-sm">
                  {item.meta}
                </span>
              </div>
              <div className="p-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="truncate text-xs font-bold">{item.title[lang]}</div>
                  <Activity className="h-3.5 w-3.5 shrink-0 opacity-60" />
                </div>
                <p className={`mt-1 line-clamp-2 text-[11px] ${theme.textMutedClass}`}>
                  {item.subtitle[lang]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
