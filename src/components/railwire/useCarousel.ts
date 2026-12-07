import { useCallback, useEffect, useRef, useState } from "react";

export function useCarousel(length: number, interval = 6500) {
  const [[index, dir], set] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const touch = useRef<number | null>(null);

  const go = useCallback((d: number) => set(([c]) => [(c + d + length) % length, d]), [length]);

  const goTo = useCallback((n: number) => set(([c]) => [n, n > c ? 1 : -1]), []);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => go(1), interval);
    return () => clearTimeout(t);
  }, [index, paused, go, interval]);

  const handlers = {
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onTouchStart: (e: React.TouchEvent) => (touch.current = e.touches[0]!.clientX),
    onTouchEnd: (e: React.TouchEvent) => {
      if (touch.current === null) return;
      const dx = e.changedTouches[0]!.clientX - touch.current;
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      touch.current = null;
    },
  };

  return { index, dir, paused, go, goTo, handlers };
}
