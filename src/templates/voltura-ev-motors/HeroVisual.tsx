import { useState } from 'react';
import { Gauge, Zap } from 'lucide-react';
import type { HeroVisualProps } from '../shared/types';

export function HeroVisual({
  template,
  theme,
  viewport,
  accentColor,
  surfaceClass,
  surfaceInlineStyle,
}: HeroVisualProps) {
  const [driveMode, setDriveMode] = useState<'touring' | 'sport' | 'track'>('track');
  const isMobile = viewport === 'mobile';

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
