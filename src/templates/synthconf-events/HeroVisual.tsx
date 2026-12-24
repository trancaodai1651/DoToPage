import { Ticket } from 'lucide-react';
import type { HeroVisualProps } from '../shared/types';

export function HeroVisual({
  template,
  theme,
  activeStyle,
  viewport,
  accentColor,
  surfaceClass,
  surfaceInlineStyle,
}: HeroVisualProps) {
  const isMobile = viewport === 'mobile';
  const isBrutal = activeStyle === 'neubrutalism';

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
