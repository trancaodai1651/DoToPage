import { useState } from 'react';
import { Headphones, Pause, Play } from 'lucide-react';
import type { HeroVisualProps } from '../shared/types';

export function HeroVisual({
  template,
  theme,
  accentColor,
  surfaceClass,
  surfaceInlineStyle,
}: HeroVisualProps) {
  const [audioPlaying, setAudioPlaying] = useState(true);
  const [aiMasterOn, setAiMasterOn] = useState(true);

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
