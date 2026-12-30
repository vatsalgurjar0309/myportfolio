"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  MapPin,
  Phone,
} from "lucide-react";
import {
  PARTICLE_AGENT_STATES,
  ParticleAgent,
  type ParticleAgentState,
} from "@/components/ui/particle-agent";
import { PORTFOLIO_DATA } from "@/data/portfolio";

const CONTACT_STATES: ParticleAgentState[] = [
  "idle",
  "listening",
  "thinking",
  "voice",
  "reading",
  "speaking",
];

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: PORTFOLIO_DATA.socials.github,
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: PORTFOLIO_DATA.socials.linkedin,
    icon: Linkedin,
  },
  {
    label: "Instagram",
    href: PORTFOLIO_DATA.socials.instagram,
    icon: Instagram,
  },
];

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [agentState, setAgentState] = useState<ParticleAgentState>("idle");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = PORTFOLIO_DATA.emailHref;
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="w-full bg-[#f4f1ea] px-5 py-20 text-[#141414] md:px-12 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Top hairline & index */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-2 border-b border-[#141414]/15 pb-4 font-mono text-xs uppercase tracking-[0.18em]"
        >
          <span className="font-semibold text-[#d9481f]">05</span>
          <span className="text-[#141414]/35">&mdash;</span>
          <span className="text-[#5c5a55]">Contact</span>
        </motion.div>

        {/* Big bold display heading */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 max-w-4xl text-[clamp(2.4rem,6.5vw,5.4rem)] leading-[0.96] font-bold tracking-[-0.045em] text-[#111111] md:mt-10"
        >
          Open to build
          <br />
          &amp; collaborate.
        </motion.h2>

        {/* Two-column editorial grid: content on left, ParticleAgent on right */}
        <div className="mt-12 grid grid-cols-1 items-center gap-10 md:mt-14 md:grid-cols-[1fr_1.1fr] md:gap-14">
          {/* Left column: Vatsal's details, email, phone, location, socials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between gap-8"
          >
            <div>
              <p className="max-w-md text-base leading-relaxed text-[#4f4d48]">
                Reach out directly for UI/UX design, full-stack web engineering,
                AI/ML systems, DevOps, or content collaborations.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={PORTFOLIO_DATA.emailHref}
                  className="group inline-flex items-center gap-2 text-xl font-semibold tracking-[-0.025em] text-[#111111] transition-colors hover:text-[#d9481f] sm:text-2xl md:text-[1.75rem]"
                >
                  <span>{PORTFOLIO_DATA.email}</span>
                  <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#141414]/15 bg-white/60 px-3 py-1 font-mono text-[11px] font-medium text-[#3b3935] transition-colors hover:bg-white"
                >
                  {copied ? (
                    <>
                      <Check className="size-3.5 text-emerald-600" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5" /> Copy
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-5 font-mono text-sm text-[#5c5a55]">
                <a
                  href={PORTFOLIO_DATA.phoneHref}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#111111]"
                >
                  <Phone className="size-3.5" />
                  <span>{PORTFOLIO_DATA.phoneDisplay}</span>
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5" />
                  <span>{PORTFOLIO_DATA.location}</span>
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#2d2b28] transition-colors hover:text-[#d9481f]"
                >
                  <Icon className="size-4" />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right column: Interactive Particle Agent */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-[360px] w-full flex-col items-center justify-end overflow-hidden rounded-3xl border border-black/15 bg-black p-4 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.35)] sm:h-[420px] md:h-[470px]"
          >
            <ParticleAgent state={agentState} className="absolute inset-0" />

            <div
              role="radiogroup"
              aria-label="Particle agent state"
              className="relative z-10 flex max-w-full flex-wrap justify-center gap-1 rounded-2xl border border-white/10 bg-white/5 p-1.5 backdrop-blur-md"
            >
              {PARTICLE_AGENT_STATES.filter((s) =>
                CONTACT_STATES.includes(s.id)
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={agentState === item.id}
                  title={item.note}
                  onClick={() => setAgentState(item.id)}
                  className={`cursor-pointer rounded-xl px-2.5 py-1 text-[11px] transition-colors sm:px-3 sm:py-1.5 sm:text-xs ${
                    agentState === item.id
                      ? "bg-white/15 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.2)]"
                      : "text-white/55 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
