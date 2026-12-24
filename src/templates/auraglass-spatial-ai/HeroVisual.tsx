import { ArrowUpRight, CheckCircle2, Globe, Layers, Sparkles } from 'lucide-react';
import type { HeroVisualProps } from '../shared/types';

export function HeroVisual({
  template,
  lang,
  theme,
  activeStyle,
  viewport,
  accentColor,
  surfaceClass,
  surfaceInlineStyle,
}: HeroVisualProps) {
  const isMobile = viewport === 'mobile';
  const showAmbient = activeStyle === 'aurora-gradient';

  return (
    <div className="relative mx-auto mt-8 max-w-4xl">
      {showAmbient && (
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
