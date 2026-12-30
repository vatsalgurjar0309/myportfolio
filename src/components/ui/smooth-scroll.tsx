"use client";

import { useEffect } from "react";

function canScrollInside(target: EventTarget | null, deltaY: number): boolean {
  let el = target instanceof HTMLElement ? target : null;
  while (el && el !== document.body && el !== document.documentElement) {
    const style = window.getComputedStyle(el);
    const overflowY = style.overflowY;
    if (overflowY === "auto" || overflowY === "scroll") {
      const canScrollDown =
        deltaY > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1;
      const canScrollUp = deltaY < 0 && el.scrollTop > 1;
      if (canScrollDown || canScrollUp) return true;
    }
    el = el.parentElement;
  }
  return false;
}

export function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (reduced || !finePointer) return;

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId = 0;
    let animating = false;

    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const stopAnimation = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      animating = false;
      document.documentElement.style.scrollBehavior = "";
    };

    const tick = () => {
      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.45) {
        window.scrollTo(0, targetY);
        currentY = targetY;
        stopAnimation();
        return;
      }
      currentY += diff * 0.042;
      window.scrollTo(0, currentY);
      rafId = requestAnimationFrame(tick);
    };

    const startAnimation = () => {
      document.documentElement.style.scrollBehavior = "auto";
      if (!animating) {
        animating = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (e.defaultPrevented || e.ctrlKey) return;
      if (canScrollInside(e.target, e.deltaY)) return;

      e.preventDefault();

      if (!animating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }

      const delta =
        e.deltaMode === 1
          ? e.deltaY * 36
          : e.deltaMode === 2
            ? e.deltaY * window.innerHeight
            : e.deltaY;

      targetY = Math.min(maxScroll(), Math.max(0, targetY + delta * 0.48));
      startAnimation();
    };

    const onScroll = () => {
      if (!animating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    const onClick = (e: MouseEvent) => {
      const link =
        e.target instanceof HTMLElement
          ? e.target.closest('a[href^="#"]')
          : null;
      if (!(link instanceof HTMLAnchorElement)) return;
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;

      const dest =
        hash === "#top" ? document.body : document.querySelector(hash);
      if (!dest) return;

      e.preventDefault();
      if (!animating) {
        currentY = window.scrollY;
      }
      const nextY =
        hash === "#top"
          ? 0
          : dest.getBoundingClientRect().top + window.scrollY;
      targetY = Math.min(maxScroll(), Math.max(0, nextY));
      startAnimation();
    };

    const onResize = () => {
      targetY = Math.min(maxScroll(), targetY);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("click", onClick);
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      stopAnimation();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("click", onClick);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return null;
}

export default SmoothScroll;
