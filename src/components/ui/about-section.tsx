"use client";

import { ProximityText } from "@/components/ui/proximity-text";
import type { AboutItem } from "@/data/portfolio";

export interface AboutSectionProps {
  eyebrow?: string;
  statement: string;
  pillars: AboutItem[];
}

export function AboutSection({
  eyebrow = "About Vatsal • Indore, India",
  statement,
  pillars,
}: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-label="About Vatsal"
      className="relative w-full bg-[#090909] px-5 py-16 text-[#f4f3ef] md:px-12 md:py-36"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-white/65 md:mb-10">
          {eyebrow}
        </span>

        {/* Interactive variable-weight typography centerpiece */}
        <div className="w-full max-w-5xl py-3 text-center md:py-6">
          <ProximityText
            text={statement}
            minWeight={330}
            maxWeight={860}
            radius={150}
            className="text-center text-[clamp(1.2rem,4.3vw,3.35rem)] leading-[1.35] tracking-[-0.03em] text-white md:leading-[1.24]"
          />
          <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-white/35 md:mt-8 md:text-xs">
            <span className="md:hidden">Touch &amp; drag across the words above</span>
            <span className="hidden md:inline">Move your cursor across the words above</span>
          </p>
        </div>

        {/* Deep-dive pillars for visitors who want to know Vatsal in depth */}
        <div className="mt-12 grid w-full grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
          {pillars.map((item) => (
            <div
              key={item.index}
              className="flex flex-col justify-between gap-5 bg-[#0d0d0d] p-5 transition-colors duration-300 hover:bg-[#131313] md:gap-6 md:p-7"
            >
              <div className="flex items-center justify-between text-xs font-mono tracking-[0.16em] text-white/45">
                <span>{item.index}</span>
                <span>{item.tag}</span>
              </div>
              <div>
                <h3 className="text-lg font-medium tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/65">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
