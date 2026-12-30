"use client";

import * as React from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";

import { cn } from "@/lib/utils";

export interface HeroCarouselItem {
  /** Stable key; falls back to the index. */
  id?: string | number;
  /** Headline for the active slide. Newlines become separate reveal lines. */
  title: string;
  /** Image URL, used both in the card and as the graded background. */
  image: string;
  /** Optional CSS object-position for the card thumbnail. @default "50% 26%" */
  objectPosition?: string;
  /** Optional CSS object-position for the full-bleed background. @default "50% 22%" */
  bgPosition?: string;
  /** How the background photo scales: "cover" fills edge-to-edge; "framed" zooms out slightly over a blurred ambient backdrop so wide/tall group shots keep everyone visible. @default "cover" */
  bgFit?: "cover" | "framed";
  /** Height scale percentage when bgFit is "framed" (e.g. 100–118). @default 106 */
  bgFrameHeight?: number;
  /** Byline printed beside the headline. */
  credit?: string;
  /** Right-aligned facts. */
  meta?: string[];
  /** CSS colour the background is graded to. @default "#8a8a8a" */
  accent?: string;
  /** Optional detailed write-up shown in the story drawer. */
  story?: string[];
  /** Optional highlights / features built. */
  highlights?: string[];
  /** Optional team, mentor, judge, and organizer credits. */
  credits?: { label: string; value: string }[];
  /** Optional extra photos for the story modal. */
  gallery?: string[];
}

export interface HeroCarouselProps {
  /** Slides, in strip order. */
  items: HeroCarouselItem[];
  /** Focused slide when controlled. */
  index?: number;
  /** Focused slide on mount when uncontrolled. @default 0 */
  defaultIndex?: number;
  /** Fires on every focus change, from any input. */
  onIndexChange?: (index: number) => void;
  /** Wordmark in the middle of the top bar. */
  brand?: React.ReactNode;
  /** Renders the "Top" control when provided. */
  onBack?: () => void;
  /** Renders the "Projects" control when provided. */
  onMenu?: () => void;
  /** Advance on a timer. Pauses on hover, drag and focus. @default false */
  autoplay?: boolean;
  /** Milliseconds between autoplay steps. @default 4000 */
  autoplayDelay?: number;
  /** Extra classes for the stage. */
  className?: string;
}

const CARD_H = 0.21;
const CARD_AR = 1.18;
const GAP = 0.038;
const STRIP_TOP = 0.65;
const TITLE = 0.056;
const LABEL = 0.015;
const PAD = 0.028;
const RAIL = 0.2;

const WHEEL_THRESHOLD = 180;
const WHEEL_COOLDOWN = 950;

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));

export function HeroCarousel({
  items,
  index: controlled,
  defaultIndex = 0,
  onIndexChange,
  brand,
  onBack,
  onMenu,
  autoplay = false,
  autoplayDelay = 4000,
  className,
}: HeroCarouselProps) {
  const stageRef = React.useRef<HTMLDivElement>(null);
  const [box, setBox] = React.useState({ w: 0, h: 0 });
  const [uncontrolled, setUncontrolled] = React.useState(defaultIndex);
  const [dragging, setDragging] = React.useState(false);
  const [paused, setPaused] = React.useState(false);
  const [openStory, setOpenStory] = React.useState(false);
  const reduced = useReducedMotion();

  const last = items.length - 1;
  const index = clamp(controlled ?? uncontrolled, 0, Math.max(0, last));

  const go = React.useCallback(
    (next: number) => {
      const clamped = clamp(next, 0, Math.max(0, last));
      if (controlled === undefined) setUncontrolled(clamped);
      if (clamped !== index) onIndexChange?.(clamped);
    },
    [controlled, index, last, onIndexChange]
  );

  React.useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const read = () => setBox({ w: stage.clientWidth, h: stage.clientHeight });
    read();
    const ro = new ResizeObserver(read);
    ro.observe(stage);
    return () => ro.disconnect();
  }, []);

  const isMobile = box.w > 0 && box.w < 640;
  const fullH = clamp(box.h * CARD_H, 96, 360);
  const halfH = fullH / 2;
  const rawCardW = fullH * CARD_AR;
  const cardW = isMobile ? Math.min(rawCardW, Math.max(150, box.w * 0.56)) : rawCardW;
  const gap = Math.max(4, Math.round(cardW * GAP));
  const step = cardW + gap;
  const pad = Math.max(16, Math.round(box.w * PAD));
  const label = Math.max(10, Math.round(box.h * LABEL));
  const titleSize = isMobile
    ? Math.max(26, Math.min(Math.round(box.h * 0.048), Math.round(box.w * 0.095)))
    : Math.max(28, Math.round(box.h * TITLE));

  const xFor = React.useCallback(
    (i: number) => box.w / 2 - (i * step + cardW / 2),
    [box.w, step, cardW]
  );
  const x = useMotionValue(0);
  const target = xFor(index);

  const swing = reduced
    ? { duration: 0 }
    : { duration: 1.05, ease: "easeOut" as const };
  const spring = reduced
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 120, damping: 24, mass: 1.1 };

  React.useEffect(() => {
    if (dragging) return;
    const run = animate(x, target, spring);
    return () => run.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, dragging, reduced, x]);

  React.useEffect(() => {
    const stage = stageRef.current;
    if (!stage || openStory) return;
    let acc = 0;
    let until = 0;

    const onWheel = (e: WheelEvent) => {
      const delta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      const now = e.timeStamp;
      const stuck =
        (delta > 0 && index === last) || (delta < 0 && index === 0);
      if (stuck) {
        acc = 0;
        if (now < until) e.preventDefault();
        return;
      }
      e.preventDefault();
      if (now < until) {
        acc = 0;
        return;
      }
      acc += delta;
      if (Math.abs(acc) < WHEEL_THRESHOLD) return;
      go(index + Math.sign(acc));
      acc = 0;
      until = now + WHEEL_COOLDOWN;
    };

    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, [go, index, last, openStory]);

  React.useEffect(() => {
    if (!autoplay || paused || dragging || openStory || items.length < 2)
      return;
    const id = window.setTimeout(
      () => go(index === last ? 0 : index + 1),
      autoplayDelay
    );
    return () => window.clearTimeout(id);
  }, [
    autoplay,
    autoplayDelay,
    dragging,
    go,
    index,
    items.length,
    last,
    openStory,
    paused,
  ]);

  React.useEffect(() => {
    if (!openStory) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenStory(false);
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [openStory]);

  const active = items[index];
  if (!active) return null;

  const lines = active.title.split("\n");
  const accent = active.accent ?? "#8a8a8a";
  const hasDetails = Boolean(
    active.story?.length || active.highlights?.length || active.gallery?.length
  );

  return (
    <div
      ref={stageRef}
      tabIndex={0}
      role="group"
      aria-roledescription="carousel"
      aria-label="Achievements and awards gallery"
      onKeyDown={(e) => {
        if (openStory) return;
        const keys: Record<string, number> = {
          ArrowLeft: index - 1,
          ArrowRight: index + 1,
          Home: 0,
          End: last,
        };
        if (!(e.key in keys)) return;
        e.preventDefault();
        go(keys[e.key]!);
      }}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className={cn(
        "relative h-full min-h-[24rem] w-full overflow-hidden bg-black text-white select-none",
        "outline-none focus-visible:ring-1 focus-visible:ring-white/40 focus-visible:ring-inset",
        className
      )}
    >
      {/* Background: focused photo blown up and re-hued to its accent */}
      <AnimatePresence initial={false}>
        <motion.div
          key={index}
          className="absolute inset-0 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={swing}
        >
          {active.bgFit === "framed" ? (
            <>
              {/* Soft ambient fill so framed/zoomed-out photos blend smoothly edge-to-edge */}
              <img
                src={active.image}
                alt=""
                aria-hidden
                draggable={false}
                className="absolute inset-0 h-full w-full scale-110 object-cover opacity-55 blur-2xl"
                style={{ objectPosition: active.bgPosition ?? "50% 24%" }}
              />
              <div
                className="absolute inset-0 flex items-center justify-center overflow-hidden"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
                  maskImage:
                    "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
                }}
              >
                <motion.img
                  src={active.image}
                  alt=""
                  aria-hidden
                  draggable={false}
                  className="w-auto max-w-full object-contain"
                  style={{
                    height: `${active.bgFrameHeight ?? 106}%`,
                    objectPosition: active.bgPosition ?? "50% 24%",
                  }}
                  initial={{ scale: reduced ? 1 : 1.02 }}
                  animate={{ scale: 1 }}
                  transition={
                    reduced ? { duration: 0 } : { duration: 6, ease: "linear" }
                  }
                />
              </div>
            </>
          ) : (
            <motion.img
              src={active.image}
              alt=""
              aria-hidden
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover"
              style={{ objectPosition: active.bgPosition ?? "50% 22%" }}
              initial={{ scale: reduced ? 1 : 1.06 }}
              animate={{ scale: 1 }}
              transition={
                reduced ? { duration: 0 } : { duration: 6, ease: "linear" }
              }
            />
          )}
          <div
            className="absolute inset-0"
            style={{ backgroundColor: accent, mixBlendMode: "color" }}
          />
          <div
            className="absolute inset-0 opacity-60"
            style={{ backgroundColor: accent, mixBlendMode: "multiply" }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Editorial top/bottom legibility wash keeping the center photo subjects clear */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/75 via-black/15 to-black/80" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.18] mix-blend-overlay"
        style={{ backgroundImage: GRAIN, backgroundSize: "180px 180px" }}
      />

      {/* Top bar */}
      <div
        className="absolute inset-x-0 flex items-center justify-center px-4 drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)]"
        style={{
          top: Math.max(18, box.h * 0.032),
          gap: isMobile ? "14px" : `${Math.max(24, box.w * 0.06)}px`,
        }}
      >
        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            className="shrink-0 cursor-pointer opacity-90 transition-opacity hover:opacity-100"
            style={{ fontSize: isMobile ? 12 : label * 1.15 }}
          >
            <span aria-hidden>↖</span> Top
          </button>
        ) : null}
        {brand ? (
          <div
            className="truncate font-semibold tracking-[0.06em]"
            style={{ fontSize: isMobile ? 12 : label * 1.35 }}
          >
            {brand}
          </div>
        ) : null}
        {onMenu ? (
          <button
            type="button"
            onClick={onMenu}
            className="shrink-0 cursor-pointer opacity-90 transition-opacity hover:opacity-100"
            style={{ fontSize: isMobile ? 12 : label * 1.15 }}
          >
            Projects <span aria-hidden>↓</span>
          </button>
        ) : null}
      </div>

      {/* Headline block: anchored cleanly in the upper band so faces stay unobstructed */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 flex flex-col justify-start"
        style={{
          paddingTop: isMobile
            ? Math.max(58, Math.round(box.h * 0.075))
            : Math.max(72, Math.round(box.h * 0.088)),
          paddingLeft: pad,
          paddingRight: pad,
        }}
      >
        <div className="flex w-full flex-col gap-2.5 md:flex-row md:items-start md:justify-between md:gap-3">
          <div className="flex flex-col items-start gap-2 md:gap-2.5">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.h2
                key={index}
                className="font-semibold leading-[0.98] tracking-[-0.03em] text-white drop-shadow-[0_4px_22px_rgba(0,0,0,0.85)]"
                style={{ fontSize: titleSize }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.18 } }}
              >
                {lines.map((line, i) => (
                  <span key={i} className="block overflow-hidden pb-[0.06em]">
                    <motion.span
                      className="block"
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      transition={
                        reduced
                          ? { duration: 0 }
                          : {
                              duration: 0.85,
                              delay: i * 0.08,
                              ease: [0.22, 1, 0.36, 1],
                            }
                      }
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </motion.h2>
            </AnimatePresence>

            {active.credit ? (
              <motion.p
                key={`credit-${index}`}
                className="rounded-full border border-white/20 bg-black/50 px-3 py-1 font-mono font-medium uppercase tracking-[0.14em] text-white/95 backdrop-blur-sm"
                style={{ fontSize: label }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                {active.credit}
              </motion.p>
            ) : null}
          </div>

          {active.meta?.length ? (
            <div className="flex flex-wrap items-center gap-1.5 md:max-w-[46%] md:justify-end md:gap-2">
              {active.meta.map((fact, i) => (
                <motion.span
                  key={`${index}-${fact}`}
                  className="rounded-full border border-white/20 bg-black/50 px-2.5 py-0.5 font-mono font-medium whitespace-nowrap uppercase tracking-[0.12em] text-white/90 backdrop-blur-sm md:px-3 md:py-1 md:tracking-[0.14em]"
                  style={{ fontSize: isMobile ? 10 : label }}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    reduced
                      ? { duration: 0 }
                      : { duration: 0.45, delay: 0.12 + i * 0.06 }
                  }
                >
                  {fact}
                </motion.span>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      {/* Filmstrip */}
      <div
        className="absolute inset-x-0"
        style={{ top: `${STRIP_TOP * 100}%`, height: fullH }}
      >
        <motion.div
          className="flex items-start"
          style={{ gap, x, cursor: dragging ? "grabbing" : "grab" }}
          drag="x"
          dragMomentum={false}
          dragElastic={0.08}
          dragConstraints={{ left: xFor(last), right: xFor(0) }}
          onDragStart={() => setDragging(true)}
          onDragEnd={(_, info) => {
            setDragging(false);
            const thrown = x.get() + info.velocity.x * 0.12;
            go(Math.round((box.w / 2 - thrown - cardW / 2) / step));
          }}
        >
          {items.map((item, i) => (
            <motion.button
              key={item.id ?? i}
              type="button"
              aria-label={item.title.replace(/\n/g, " ")}
              aria-current={i === index}
              onClick={() => {
                if (i === index && hasDetails) {
                  setOpenStory(true);
                } else {
                  go(i);
                }
              }}
              className="relative shrink-0 cursor-pointer overflow-hidden rounded-none bg-white/5 ring-1 ring-white/25 shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
              style={{ width: cardW }}
              animate={{ height: i === index ? fullH : halfH }}
              transition={spring}
            >
              <img
                src={item.image}
                alt={item.title.replace(/\n/g, " ")}
                draggable={false}
                className="h-full w-full object-cover"
                style={{ objectPosition: item.objectPosition ?? "50% 26%" }}
              />
              <motion.span
                aria-hidden
                className="absolute inset-0 bg-black"
                animate={{ opacity: i === index ? 0 : 0.12 }}
                transition={spring}
              />
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Position rail */}
      <div
        className="absolute drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)]"
        style={{
          left: pad,
          bottom: Math.max(24, box.h * 0.038),
          width: box.w * RAIL,
        }}
      >
        <div
          className="flex justify-between font-mono font-medium tabular-nums text-white/90"
          style={{ fontSize: label }}
        >
          <span>{String(index + 1).padStart(2, "0")}</span>
          <span>{String(items.length).padStart(2, "0")}</span>
        </div>
        <div className="relative mt-2 h-px w-full bg-white/30">
          <motion.div
            className="absolute inset-y-0 bg-white"
            style={{ width: `${100 / items.length}%` }}
            animate={{ left: `${(index / items.length) * 100}%` }}
            transition={spring}
          />
        </div>
      </div>

      {/* Story & Proof pill */}
      {hasDetails ? (
        <button
          type="button"
          onClick={() => setOpenStory(true)}
          style={{ right: pad, bottom: Math.max(24, box.h * 0.038) }}
          className="absolute inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/30 bg-black/60 px-4 py-2 text-xs font-medium tracking-wide text-white shadow-lg backdrop-blur-md transition-all hover:border-white/60 hover:bg-black/80"
        >
          <span>Read story & photos</span>
          <ArrowUpRight className="size-3.5" />
        </button>
      ) : null}

      {/* Achievement Story & Gallery Modal */}
      <AnimatePresence>
        {openStory && hasDetails ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpenStory(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-x-hidden overflow-y-auto rounded-2xl border border-white/15 bg-[#101010] p-5 text-white shadow-2xl select-text md:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/55">
                    {active.credit}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">
                    {active.title.replace(/\n/g, " ")}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close achievement story"
                  onClick={() => setOpenStory(false)}
                  className="sticky top-0 inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <X className="size-4" />
                </button>
              </div>

              {active.meta?.length ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  {active.meta.map((m) => (
                    <span
                      key={m}
                      className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-white/85"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              ) : null}

              {active.story?.length ? (
                <div className="mt-6 space-y-3 text-sm leading-relaxed text-white/80 md:text-base">
                  {active.story.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              ) : null}

              {active.highlights?.length ? (
                <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-5">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/55">
                    What we built
                  </p>
                  <ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-white/85 sm:grid-cols-2">
                    {active.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 size-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: accent }}
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {active.credits?.length ? (
                <div className="mt-6 grid grid-cols-1 gap-3 border-t border-white/10 pt-5 sm:grid-cols-2">
                  {active.credits.map((c) => (
                    <div key={c.label}>
                      <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-white/45">
                        {c.label}
                      </div>
                      <div className="mt-1 text-sm text-white/85">
                        {c.value}
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}

              {active.gallery?.length ? (
                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/55">
                    Moments & Proof
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {active.gallery.map((src) => (
                      <div
                        key={src}
                        className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-black"
                      >
                        <img
                          src={src}
                          alt={active.title.replace(/\n/g, " ")}
                          className="size-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export default HeroCarousel;
