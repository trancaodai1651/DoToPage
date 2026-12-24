import React, { useEffect, useRef, useState } from 'react';
import type { TemplateDesignStyle } from '../types';

interface ClickBurst {
  id: number;
  x: number;
  y: number;
  style: TemplateDesignStyle;
  accent: string;
}

interface InteractiveCursorFXProps {
  activeStyle: TemplateDesignStyle;
  accentColor: string;
  enabled: boolean;
}

const STYLE_ACCENTS: Record<TemplateDesignStyle, string> = {
  'minimal-editorial': '#0f172a',
  'bento-modern': '#056839',
  neubrutalism: '#f97316',
  neumorphism: '#10b981',
  claymorphism: '#3b82f6',
  glassmorphism: '#06b6d4',
  'luxury-serif': '#b45309',
  'dark-futuristic': '#a855f7',
  'aurora-gradient': '#ec4899',
  'corporate-trust': '#0284c7',
};

export const InteractiveCursorFX: React.FC<InteractiveCursorFXProps> = ({
  activeStyle,
  accentColor,
  enabled,
}) => {
  const [supported, setSupported] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [hoveredStyle, setHoveredStyle] = useState<TemplateDesignStyle | null>(null);
  const [bursts, setBursts] = useState<ClickBurst[]>([]);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: -120, y: -120, rx: -120, ry: -120 });
  const burstIdRef = useRef(0);

  const effectiveStyle: TemplateDesignStyle = hoveredStyle || activeStyle;
  const effectiveAccent = hoveredStyle ? STYLE_ACCENTS[hoveredStyle] : accentColor;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const media = window.matchMedia('(pointer: fine) and (hover: hover)');
    const update = () => setSupported(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!supported || !enabled) {
      document.documentElement.classList.remove('doto-cursor-active');
      return;
    }
    document.documentElement.classList.add('doto-cursor-active');
    return () => {
      document.documentElement.classList.remove('doto-cursor-active');
    };
  }, [supported, enabled]);

  useEffect(() => {
    if (!supported || !enabled) return;

    let rafId = 0;

    const animate = () => {
      const p = posRef.current;
      p.rx += (p.x - p.rx) * 0.2;
      p.ry += (p.y - p.ry) * 0.2;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${p.rx}px, ${p.ry}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    const onMove = (e: PointerEvent) => {
      posRef.current.x = e.clientX;
      posRef.current.y = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest(
        'a, button, input, select, textarea, summary, [role="button"], .doto-interactive'
      );
      setIsHovering(Boolean(interactive));

      const styledEl = target.closest<HTMLElement>('[data-cursor-style]');
      const st = styledEl?.dataset.cursorStyle as TemplateDesignStyle | undefined;
      setHoveredStyle(st || null);
    };

    const onDown = (e: PointerEvent) => {
      setIsPressed(true);
      const target = e.target as HTMLElement | null;
      const styledEl = target?.closest<HTMLElement>('[data-cursor-style]');
      const st = (styledEl?.dataset.cursorStyle as TemplateDesignStyle | undefined) || activeStyle;
      const accent = styledEl?.dataset.cursorAccent || STYLE_ACCENTS[st] || accentColor;

      const id = ++burstIdRef.current;
      setBursts((prev) => [...prev.slice(-5), { id, x: e.clientX, y: e.clientY, style: st, accent }]);
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 650);
    };

    const onUp = () => setIsPressed(false);
    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [supported, enabled, activeStyle, accentColor]);

  if (!supported || !enabled) return null;

  // Render outer cursor shape uniquely tailored to each UI/UX Design Style
  const getRingAppearance = (): React.CSSProperties => {
    const scale = isPressed ? 0.78 : isHovering ? 1.42 : 1;
    const base: React.CSSProperties = {
      width: 36,
      height: 36,
      marginLeft: -18,
      marginTop: -18,
      transform: `scale(${scale})`,
      transition: 'transform 160ms cubic-bezier(0.22,1,0.36,1), border-radius 220ms ease, background 220ms ease, border-color 220ms ease, box-shadow 220ms ease',
    };

    switch (effectiveStyle) {
      case 'neubrutalism':
        return {
          ...base,
          borderRadius: '8px',
          border: '2.5px solid #020617',
          background: isHovering ? 'rgba(250, 204, 21, 0.36)' : 'rgba(255, 255, 255, 0.25)',
          boxShadow: '3px 3px 0px #020617',
          transform: `scale(${scale}) rotate(${isHovering ? '12deg' : '0deg'})`,
        };
      case 'glassmorphism':
        return {
          ...base,
          width: 44,
          height: 44,
          marginLeft: -22,
          marginTop: -22,
          borderRadius: '9999px',
          border: '1.5px solid rgba(255,255,255,0.6)',
          background: 'rgba(255,255,255,0.16)',
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
          boxShadow: `0 0 24px ${effectiveAccent}66, inset 0 1px 4px rgba(255,255,255,0.6)`,
        };
      case 'claymorphism':
        return {
          ...base,
          width: 40,
          height: 40,
          marginLeft: -20,
          marginTop: -20,
          borderRadius: '9999px',
          border: '2px solid rgba(255,255,255,0.9)',
          background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.85), ${effectiveAccent}44)`,
          boxShadow: `6px 8px 16px ${effectiveAccent}44, inset -3px -3px 6px rgba(59,130,246,0.28)`,
        };
      case 'neumorphism':
        return {
          ...base,
          borderRadius: '9999px',
          border: '1.5px solid rgba(255,255,255,0.75)',
          background: 'rgba(234,240,247,0.55)',
          boxShadow: '5px 5px 10px rgba(148,163,184,0.45), -4px -4px 10px rgba(255,255,255,0.9)',
        };
      case 'dark-futuristic':
        return {
          ...base,
          borderRadius: '6px',
          border: `1.5px solid ${effectiveAccent}`,
          background: `${effectiveAccent}18`,
          boxShadow: `0 0 18px ${effectiveAccent}88`,
          transform: `scale(${scale}) rotate(${isHovering ? '45deg' : '0deg'})`,
        };
      case 'luxury-serif':
        return {
          ...base,
          borderRadius: '2px',
          border: '1.5px solid #b45309',
          background: isHovering ? 'rgba(217,119,6,0.12)' : 'transparent',
          transform: `scale(${scale}) rotate(45deg)`,
        };
      case 'aurora-gradient':
        return {
          ...base,
          width: 42,
          height: 42,
          marginLeft: -21,
          marginTop: -21,
          borderRadius: '9999px',
          border: '1.5px solid rgba(255,255,255,0.5)',
          background: 'linear-gradient(135deg, rgba(236,72,153,0.26), rgba(56,189,248,0.28))',
          boxShadow: '0 0 22px rgba(236,72,153,0.4)',
        };
      case 'bento-modern':
        return {
          ...base,
          borderRadius: '11px',
          border: `2px solid ${effectiveAccent}`,
          background: `${effectiveAccent}14`,
        };
      case 'corporate-trust':
      case 'minimal-editorial':
      default:
        return {
          ...base,
          borderRadius: '9999px',
          border: `1.5px solid ${effectiveAccent}`,
          background: isHovering ? `${effectiveAccent}18` : 'transparent',
        };
    }
  };

  return (
    <>
      {/* Outer Style-Morphing Cursor Halo / Reticle */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[9998] will-change-transform"
        style={{ opacity: visible ? 1 : 0 }}
      >
        <div style={getRingAppearance()} className="flex items-center justify-center">
          {effectiveStyle === 'dark-futuristic' && (
            <span
              className="h-1 w-1 rounded-full"
              style={{ background: effectiveAccent }}
            />
          )}
        </div>
      </div>

      {/* Instant Precision Center Core */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[9999] will-change-transform"
        style={{ opacity: visible ? 1 : 0 }}
      >
        <div
          style={{
            width: isPressed ? 6 : effectiveStyle === 'neubrutalism' ? 10 : 8,
            height: isPressed ? 6 : effectiveStyle === 'neubrutalism' ? 10 : 8,
            marginLeft: isPressed ? -3 : effectiveStyle === 'neubrutalism' ? -5 : -4,
            marginTop: isPressed ? -3 : effectiveStyle === 'neubrutalism' ? -5 : -4,
            background: effectiveStyle === 'neubrutalism' ? '#020617' : effectiveAccent,
            borderRadius:
              effectiveStyle === 'neubrutalism' || effectiveStyle === 'luxury-serif'
                ? '2px'
                : '9999px',
            boxShadow: `0 0 10px ${effectiveAccent}80`,
            transform: effectiveStyle === 'luxury-serif' ? 'rotate(45deg)' : undefined,
          }}
        />
      </div>

      {/* Style-Matched Click Burst / Particle Animations */}
      <div className="pointer-events-none fixed inset-0 z-[9997] overflow-hidden">
        {bursts.map((burst) => (
          <div
            key={burst.id}
            style={{ left: burst.x, top: burst.y }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
          >
            {/* Expanding Ring */}
            <span
              className={`doto-click-ring block ${
                burst.style === 'neubrutalism' || burst.style === 'dark-futuristic'
                  ? 'rounded-md'
                  : burst.style === 'luxury-serif'
                  ? 'rounded-xs rotate-45'
                  : 'rounded-full'
              }`}
              style={{
                borderColor: burst.style === 'neubrutalism' ? '#020617' : burst.accent,
                borderWidth: burst.style === 'neubrutalism' ? '2.5px' : '2px',
              }}
            />
            {/* Radial Spark Particles */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <span
                key={deg}
                className="doto-click-spark absolute top-1/2 left-1/2"
                style={
                  {
                    '--spark-angle': `${deg}deg`,
                    background: burst.accent,
                    borderRadius: burst.style === 'neubrutalism' ? '1px' : '9999px',
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
        ))}
      </div>
    </>
  );
};
