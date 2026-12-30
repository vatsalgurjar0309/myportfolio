"use client";

import { motion } from "framer-motion";
import { Cloud, Compass, Cpu, PenTool } from "lucide-react";
import { ProximityText } from "@/components/ui/proximity-text";
import type { AboutItem } from "@/data/portfolio";

const PILLAR_ICONS = [PenTool, Cpu, Cloud, Compass];
const PILLAR_ACCENTS = [
  "#c4b5fd",
  "#93c5fd",
  "#86efac",
  "#fcd34d",
];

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
        <motion.span
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-white/65 md:mb-10"
        >
          {eyebrow}
        </motion.span>

        {/* Interactive variable-weight typography centerpiece */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-5xl py-3 text-center md:py-6"
        >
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
        </motion.div>

        {/* Refined compact pillar cards */}
        <div className="mt-12 grid w-full grid-cols-1 gap-3 sm:grid-cols-2 md:mt-20 md:gap-4 lg:grid-cols-4">
          {pillars.map((item, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            const accent = PILLAR_ACCENTS[idx % PILLAR_ACCENTS.length];

            return (
              <motion.div
                key={item.index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col justify-between gap-7 overflow-hidden rounded-2xl border border-white/10 bg-[#101012] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-[#141417]"
              >
                {/* Crisp 1px top accent line */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ backgroundColor: accent }}
                />

                <div className="flex items-center justify-between gap-2">
                  <span className="grid size-9 place-items-center rounded-xl border border-white/10 bg-white/[0.04]">
                    <Icon className="size-4" style={{ color: accent }} />
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/55">
                    {item.index} &middot; {item.tag}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
