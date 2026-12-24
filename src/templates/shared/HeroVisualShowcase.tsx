import React, { useState } from 'react';
import {
  Activity,
  Calendar,
  CreditCard,
  ShieldCheck,
  Wifi,
} from 'lucide-react';
import type { HeroVisualProps } from './types';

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
  const [doohChannel, setDoohChannel] = useState<'led' | 'bus' | 'car' | 'overseas'>('led');

  const isMobile = viewport === 'mobile';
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

  // 5. Fintech 3D Card & Multi-Currency Widget
  if (template.layout === 'fintech-dashboard') {
    return (
      <div className="relative mx-auto mt-8 max-w-4xl">
        <div
          className={`grid items-center gap-5 ${
            isMobile ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-12'
          }`}
        >
          <div className={isMobile ? '' : 'md:col-span-6'}>
            <div
              className={`surface-highlight relative mx-auto aspect-[1.58/1] max-w-sm rounded-3xl p-5 text-left text-white shadow-2xl ${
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
                <span className="self-start rounded-full bg-black/25 px-2 py-0.5 text-[10px] font-bold">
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
