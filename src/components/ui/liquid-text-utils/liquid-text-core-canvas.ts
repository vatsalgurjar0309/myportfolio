import { useEffect, useState, type RefObject } from "react";

export function defaultMaxDpr(): number {
  if (typeof window === "undefined") return 1;
  return Math.min(2, window.devicePixelRatio || 1);
}

export function sizeCanvas(
  canvas: HTMLCanvasElement,
  width: number,
  height: number,
  maxDpr: number
): number {
  const dpr = Math.max(1, maxDpr);
  canvas.width = Math.max(1, Math.round(width * dpr));
  canvas.height = Math.max(1, Math.round(height * dpr));
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  return dpr;
}

export function useElementSize(ref: RefObject<HTMLElement | null>) {
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const read = () => {
      setSize({
        width: el.clientWidth,
        height: el.clientHeight,
      });
    };
    read();

    const ro = new ResizeObserver(([entry]) => {
      if (!entry) return;
      setSize({
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);

  return size;
}
