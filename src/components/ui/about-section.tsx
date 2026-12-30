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
      className="relative w-full bg-[#090909] px-6 py-28 text-[#f4f3ef] md:px-12 md:py-36"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center">
        <span className="mb-10 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-white/65">
          {eyebrow}
        </span>

        {/* Interactive variable-weight typography centerpiece */}
        <div className="w-full max-w-5xl py-6 text-center">
          <ProximityText
            text={statement}
            minWeight={330}
            maxWeight={860}
            radius={150}
            className="text-center text-[clamp(1.65rem,3.8vw,3.35rem)] leading-[1.24] tracking-[-0.03em] text-white"
          />
          <p className="mt-8 text-xs uppercase tracking-[0.2em] text-white/35">
            Move your cursor across the words above
          </p>
        </div>

        {/* Deep-dive pillars for visitors who want to know Vatsal in depth */}
        <div className="mt-20 grid w-full grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((item) => (
            <div
              key={item.index}
              className="flex flex-col justify-between gap-6 bg-[#0d0d0d] p-7 transition-colors duration-300 hover:bg-[#131313]"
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
