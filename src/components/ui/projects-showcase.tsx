"use client";

import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { StackingCards } from "@/components/ui/stacking-cards";
import type { ProjectItem } from "@/data/portfolio";

const WOOD_TEXTURE =
  "url(\"data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="520" viewBox="0 0 520 520"><defs><filter id="w" x="0%" y="0%" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.24 0.012" numOctaves="4" seed="7" result="noise"/><feColorMatrix type="matrix" values="0.25 0 0 0 0.22  0.22 0 0 0 0.19  0.18 0 0 0 0.15  0 0 0 1 0"/></filter></defs><rect width="130" height="520" x="0" fill="#6b5e51"/><rect width="130" height="520" x="130" fill="#5f5347"/><rect width="130" height="520" x="260" fill="#6e6154"/><rect width="130" height="520" x="390" fill="#594d42"/><rect width="520" height="520" filter="url(#w)" opacity="0.58"/><path d="M130 0v520M260 0v520M390 0v520M520 0v520" stroke="#2c241d" stroke-width="2" opacity="0.65"/><path d="M132 0v520M262 0v520M392 0v520" stroke="#a89886" stroke-width="1" opacity="0.2"/></svg>`
  ) +
  "\")";

function Rise({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div
      className={className}
      style={{
        animation: `rh-rise 1.1s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s both`,
      }}
    >
      <style>{`@keyframes rh-rise { from { opacity: 0; transform: translateY(28px); } } @media (prefers-reduced-motion: reduce) { @keyframes rh-rise { from { opacity: 0; } } }`}</style>
      {children}
    </div>
  );
}

export interface ProjectsShowcaseProps {
  heading?: string;
  subheading?: string;
  projects: ProjectItem[];
  peek?: number;
  shrink?: number;
  dim?: number;
}

export function ProjectsShowcase({
  heading = "Selected Works",
  subheading = "Where product design, full-stack web, AI/ML, DevOps, and storytelling converge.",
  projects,
  peek = 18,
  shrink = 0.04,
  dim = 0.12,
}: ProjectsShowcaseProps) {
  return (
    <section
      id="work"
      aria-label="Selected Projects"
      className="relative w-full px-4 text-white md:px-10"
      style={{
        backgroundColor: "#574b40",
        backgroundImage: WOOD_TEXTURE,
        backgroundRepeat: "repeat",
      }}
    >
      {/* Subtle studio desk vignette behind the cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 75% at 50% 50%, rgba(18, 14, 10, 0.08) 0%, rgba(18, 14, 10, 0.48) 100%)",
        }}
      />

      <style>{`
        @keyframes sc-drop { 0% { transform: scaleY(0); transform-origin: 50% 0; } 45% { transform: scaleY(1); transform-origin: 50% 0; } 55% { transform: scaleY(1); transform-origin: 50% 100%; } 100% { transform: scaleY(0); transform-origin: 50% 100%; } }
        .sc-line { animation: sc-drop 2.2s cubic-bezier(0.65, 0, 0.35, 1) infinite; }
        @media (prefers-reduced-motion: reduce) { .sc-line { animation: none; } }
      `}</style>

      <div className="relative z-10 flex min-h-[34svh] flex-col items-center justify-center gap-4 pt-14 pb-6 md:min-h-[44svh] md:gap-5 md:pt-20 md:pb-10">
        <Rise>
          <p className="text-center font-mono text-xs font-medium uppercase tracking-[0.22em] text-white/75 drop-shadow-sm">
            Selected Work
          </p>
        </Rise>
        <Rise delay={0.08}>
          <h2
            className="text-center text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] font-medium tracking-[-0.035em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]"
            style={{ fontFamily: '"Orbit Newsreader", Newsreader, serif' }}
          >
            {heading}
          </h2>
        </Rise>
        <Rise delay={0.14}>
          <p className="max-w-lg text-center text-sm leading-relaxed text-white/80 drop-shadow-sm md:text-base">
            {subheading}
          </p>
        </Rise>
        <Rise delay={0.2} className="mt-2 flex flex-col items-center gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/70">
            Scroll
          </span>
          <span
            aria-hidden="true"
            className="relative block h-10 w-px overflow-hidden bg-white/25"
          >
            <span className="sc-line absolute inset-0 bg-white/90" />
          </span>
        </Rise>
      </div>

      <Rise delay={0.25} className="relative z-10">
        <StackingCards
          top={64}
          peek={peek}
          shrink={shrink}
          dim={dim}
          className="mx-auto max-w-6xl"
        >
          {projects.map((p, idx) => {
            const theme = p.theme ?? {
              solidBg: "#1b242c",
              badgeBg: "#d64522",
            };
            const leftNum = String(idx * 2 + 1).padStart(2, "0");
            const rightNum = String(idx * 2 + 2).padStart(2, "0");

            return (
              <article
                key={p.title}
                className="grid overflow-hidden rounded-lg border border-black/25 shadow-[0_28px_60px_-20px_rgba(0,0,0,0.65)] md:h-[64svh] md:grid-cols-[0.95fr_1.35fr]"
              >
                {/* Left Page: Pure solid matte surface + crisp editorial typography */}
                <div
                  className="flex flex-col justify-between gap-5 p-6 text-white md:gap-6 md:p-10"
                  style={{ backgroundColor: theme.solidBg }}
                >
                  <div className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-white/55">
                    <span>
                      {p.kind} &middot; {p.year}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-white/60">
                      <span
                        className="size-1.5 rounded-full"
                        style={{ backgroundColor: theme.badgeBg }}
                      />
                      {String(idx + 1).padStart(2, "0")} /{" "}
                      {String(projects.length).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="flex flex-col items-start">
                    <span
                      className="inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white md:text-[11px]"
                      style={{ backgroundColor: theme.badgeBg }}
                    >
                      <span className="size-1.5 rounded-full bg-white" />
                      {p.kind}
                    </span>

                    <h3 className="mt-4 text-3xl leading-[0.98] font-bold tracking-[-0.04em] text-white sm:text-4xl lg:text-[2.85rem]">
                      {p.title}
                    </h3>

                    <p className="mt-4 max-w-md text-sm leading-[1.6] text-[#c2cdd6] md:text-[15px]">
                      {p.text}
                    </p>

                    {p.href ? (
                      <a
                        href={p.href}
                        className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white/50 hover:bg-white/10"
                      >
                        View case study <ArrowUpRight className="size-3.5" />
                      </a>
                    ) : null}
                  </div>

                  <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-4 font-mono text-[11px] text-white/50">
                    <span className="truncate">
                      {p.tags?.join("  \u00b7  ") ?? ""}
                    </span>
                    <span className="shrink-0">{leftNum}</span>
                  </div>
                </div>

                {/* Right Page: Subtle center crease + pure uncolored screenshot */}
                <div className="relative flex aspect-[16/10] flex-col justify-between overflow-hidden bg-[#2b2926] p-4 md:aspect-auto md:p-6">
                  {/* Ambient photo tint behind the crisp screenshot */}
                  <img
                    src={p.src}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 size-full scale-125 object-cover opacity-45 blur-3xl"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-black/25"
                  />
                  {/* Subtle center gutter shadow (no spirals) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-7 md:block"
                    style={{
                      background:
                        "linear-gradient(to right, rgba(0, 0, 0, 0.34), transparent)",
                    }}
                  />

                  <div className="relative z-10 flex flex-1 items-center justify-center overflow-hidden">
                    <img
                      src={p.src}
                      alt={p.title}
                      className="max-h-full max-w-full rounded-sm object-contain shadow-[0_18px_40px_-14px_rgba(0,0,0,0.65)]"
                    />
                  </div>

                  <div className="relative z-10 mt-3 flex items-center justify-between font-mono text-[11px] text-white/60">
                    <span className="truncate">{p.title}</span>
                    <span className="shrink-0">{rightNum}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </StackingCards>
      </Rise>

      <div aria-hidden="true" className="relative z-10 h-[10svh] md:h-[24svh]" />
    </section>
  );
}

export default ProjectsShowcase;
