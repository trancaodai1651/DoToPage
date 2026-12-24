import { useEffect, useRef, useState } from 'react';

interface Pulse {
  id: number;
  x: number;
  y: number;
  accent: string;
}

export function ClickFeedback() {
  const [pulses, setPulses] = useState<Pulse[]>([]);
  const nextId = useRef(0);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || event.button !== 0 || !motion.matches) return;
      if (!(event.target instanceof Element)) return;
      const control = event.target.closest('a[href], button:not(:disabled), summary, [role="button"]');
      if (!control || control.closest('[aria-disabled="true"]')) return;
      const pulse = {
        id: ++nextId.current,
        x: event.clientX,
        y: event.clientY,
        accent: control.closest('[data-click-accent]')?.getAttribute('data-click-accent') || '#4f46e5',
      };
      setPulses((previous) => [...previous.slice(-5), pulse]);
    };
    const clear = () => setPulses([]);

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    motion.addEventListener('change', clear);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      motion.removeEventListener('change', clear);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] overflow-hidden">
      {pulses.map(({ id, x, y, accent }) => (
        <span
          key={id}
          className="doto-click-ring"
          style={{ left: x, top: y, borderColor: accent }}
          onAnimationEnd={() => setPulses((previous) => previous.filter((pulse) => pulse.id !== id))}
        />
      ))}
    </div>
  );
}
