import { useEffect, useRef, type RefObject } from "react";

export function useVisibleLoop(
  ref: RefObject<HTMLElement | null>,
  onFrame: (dt: number) => void,
  options: { enabled?: boolean } = {}
) {
  const { enabled = true } = options;
  const cbRef = useRef(onFrame);
  cbRef.current = onFrame;

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;

    let visible = true;
    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      if (!visible) {
        raf = 0;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      cbRef.current(dt);
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        if (visible) {
          start();
        } else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0.01 }
    );
    io.observe(el);
    start();

    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref, enabled]);
}
