"use client";

import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { StackingCards } from "@/components/ui/stacking-cards";
import type { ProjectItem } from "@/data/portfolio";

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
      className="w-full bg-background px-4 text-foreground md:px-10"
    >
      <style>{`
        @keyframes sc-drop { 0% { transform: scaleY(0); transform-origin: 50% 0; } 45% { transform: scaleY(1); transform-origin: 50% 0; } 55% { transform: scaleY(1); transform-origin: 50% 100%; } 100% { transform: scaleY(0); transform-origin: 50% 100%; } }
        .sc-line { animation: sc-drop 2.2s cubic-bezier(0.65, 0, 0.35, 1) infinite; }
        @media (prefers-reduced-motion: reduce) { .sc-line { animation: none; } }
      `}</style>

      <div className="flex min-h-[34svh] flex-col items-center justify-center gap-4 pt-14 pb-6 md:min-h-[46svh] md:gap-5 md:pt-20 md:pb-10">
        <Rise>
          <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Selected Work
          </p>
        </Rise>
        <Rise delay={0.08}>
          <h2
            className="text-center text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] font-medium tracking-[-0.035em]"
            style={{ fontFamily: '"Orbit Newsreader", Newsreader, serif' }}
          >
            {heading}
          </h2>
        </Rise>
        <Rise delay={0.14}>
          <p className="max-w-lg text-center text-sm leading-relaxed text-muted-foreground md:text-base">
            {subheading}
          </p>
        </Rise>
        <Rise delay={0.2} className="mt-2 flex flex-col items-center gap-3">
          <span className="text-[13px] leading-none text-muted-foreground">
            Scroll
          </span>
          <span
            aria-hidden="true"
            className="relative block h-10 w-px overflow-hidden bg-foreground/15"
          >
            <span className="sc-line absolute inset-0 bg-foreground/80" />
          </span>
        </Rise>
      </div>

      <Rise delay={0.25}>
        <StackingCards
          top={64}
          peek={peek}
          shrink={shrink}
          dim={dim}
          className="mx-auto max-w-6xl"
        >
          {projects.map((p) => (
            <article
              key={p.title}
              className="grid overflow-hidden rounded-2xl border border-border bg-muted text-foreground shadow-[0_20px_50px_-28px_rgba(0,0,0,0.22)] md:h-[64svh] md:grid-cols-[0.95fr_1.35fr]"
            >
              <div className="flex flex-col justify-between gap-4 p-5 md:gap-6 md:p-10">
                <div className="flex items-center justify-between text-xs text-muted-foreground md:text-sm">
                  <span className="font-medium uppercase tracking-[0.12em]">
                    {p.kind}
                  </span>
                  <span className="font-mono">{p.year}</span>
                </div>

                <div>
                  <h3 className="text-2xl leading-[1.08] font-medium tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
                    {p.title}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground md:mt-4 md:text-base">
                    {p.text}
                  </p>

                  {p.tags?.length ? (
                    <div className="mt-4 flex flex-wrap gap-1.5 md:mt-6 md:gap-2">
                      {p.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-medium text-foreground/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  ) : null}

                  {p.href ? (
                    <a
                      href={p.href}
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline-offset-4 hover:underline"
                    >
                      View case study <ArrowUpRight className="size-4" />
                    </a>
                  ) : null}
                </div>
              </div>

              <div className="relative aspect-[16/10] overflow-hidden bg-foreground/[0.04] p-3 md:aspect-auto md:p-5">
                <img
                  src={p.src}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 size-full scale-110 object-cover opacity-20 blur-2xl"
                />
                <img
                  src={p.src}
                  alt={p.title}
                  className="relative z-10 size-full rounded-xl object-contain shadow-[0_14px_34px_-14px_rgba(0,0,0,0.35)]"
                />
              </div>
            </article>
          ))}
        </StackingCards>
      </Rise>

      <div aria-hidden="true" className="h-[10svh] md:h-[24svh]" />
    </section>
  );
}

export default ProjectsShowcase;
