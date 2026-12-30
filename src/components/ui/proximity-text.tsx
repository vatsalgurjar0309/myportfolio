"use client";

import { useEffect, useMemo, useRef } from "react";
import { cn } from "@/lib/utils";

export interface ProximityTextProps {
  text: string;
  /** Minimum variable weight when cursor is far. @default 340 */
  minWeight?: number;
  /** Maximum variable weight directly under cursor. @default 860 */
  maxWeight?: number;
  /** Influence radius in CSS px around pointer. @default 145 */
  radius?: number;
  className?: string;
}

interface CharNode {
  el: HTMLSpanElement;
  cx: number;
  cy: number;
  current: number;
  target: number;
}

/**
 * Variable-font proximity weight typography: every letter smoothly thickens as
 * the pointer draws near and eases back the moment the cursor passes.
 */
export function ProximityText({
  text,
  minWeight = 340,
  maxWeight = 860,
  radius = 145,
  className,
}: ProximityTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const charElsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const tokens = useMemo(() => {
    const parts = text.split(/(\s+)/);
    let globalIdx = 0;
    return parts.map((part) => {
      if (/^\s+$/.test(part)) {
        return { isSpace: true as const, value: part, chars: [] };
      }
      const chars = Array.from(part).map((ch) => ({
        ch,
        idx: globalIdx++,
      }));
      return { isSpace: false as const, value: part, chars };
    });
  }, [text]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const nodes: CharNode[] = charElsRef.current
      .filter((el): el is HTMLSpanElement => el !== null)
      .map((el) => ({
        el,
        cx: 0,
        cy: 0,
        current: minWeight,
        target: minWeight,
      }));

    const measure = () => {
      const rect = container.getBoundingClientRect();
      for (const node of nodes) {
        const r = node.el.getBoundingClientRect();
        node.cx = r.left - rect.left + r.width / 2;
        node.cy = r.top - rect.top + r.height / 2;
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(container);
    window.addEventListener("resize", measure, { passive: true });

    let raf = 0;
    let running = false;

    const tick = () => {
      const { x, y, active } = pointerRef.current;
      let moving = false;

      for (const node of nodes) {
        if (active && !reduced) {
          const dist = Math.hypot(x - node.cx, y - node.cy);
          if (dist < radius) {
            const t = 1 - dist / radius;
            // Smooth cubic falloff matching the tactile feel in the reference video
            const ease = t * t * (3 - 2 * t);
            node.target = minWeight + (maxWeight - minWeight) * ease;
          } else {
            node.target = minWeight;
          }
        } else {
          node.target = minWeight;
        }

        const diff = node.target - node.current;
        if (Math.abs(diff) > 0.35) {
          node.current += diff * 0.18;
          moving = true;
        } else {
          node.current = node.target;
        }

        const w = Math.round(node.current);
        node.el.style.fontVariationSettings = `"wght" ${w}`;
        node.el.style.fontWeight = String(w);
      }

      if (moving || active) {
        raf = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const wake = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      pointerRef.current.x = clientX - rect.left;
      pointerRef.current.y = clientY - rect.top;
      pointerRef.current.active = true;
      wake();
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
    };
    const onPointerLeave = () => {
      pointerRef.current.active = false;
      wake();
    };

    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerdown", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);
    container.addEventListener("pointercancel", onPointerLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", measure);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      container.removeEventListener("pointercancel", onPointerLeave);
    };
  }, [minWeight, maxWeight, radius, tokens]);

  return (
    <p
      ref={containerRef}
      className={cn("select-none", className)}
      style={{ fontFamily: '"Inter Variable", Inter, system-ui, sans-serif' }}
    >
      {tokens.map((tok, tIdx) =>
        tok.isSpace ? (
          <span key={`sp-${tIdx}`}>{tok.value}</span>
        ) : (
          <span key={`w-${tIdx}`} className="inline-block whitespace-nowrap">
            {tok.chars.map((c) => (
              <span
                key={c.idx}
                ref={(el) => {
                  charElsRef.current[c.idx] = el;
                }}
                className="inline-block will-change-[font-variation-settings]"
                style={{
                  fontVariationSettings: `"wght" ${minWeight}`,
                  fontWeight: minWeight,
                }}
              >
                {c.ch}
              </span>
            ))}
          </span>
        )
      )}
    </p>
  );
}

export default ProximityText;
