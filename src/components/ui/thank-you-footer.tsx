"use client";

import { useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";
import LiquidText from "@/components/ui/liquid-text";
import { PORTFOLIO_DATA } from "@/data/portfolio";

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: PORTFOLIO_DATA.socials.linkedin,
    icon: Linkedin,
  },
  {
    label: "GitHub",
    href: PORTFOLIO_DATA.socials.github,
    icon: Github,
  },
  {
    label: "Instagram",
    href: PORTFOLIO_DATA.socials.instagram,
    icon: Instagram,
  },
];

export function ThankYouFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = PORTFOLIO_DATA.emailHref;
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      aria-label="Thank you and contact"
      className="relative flex min-h-[85vh] w-full flex-col justify-between border-t border-white/10 bg-[#090909] px-6 pt-20 pb-10 text-white md:px-12"
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between text-xs uppercase tracking-[0.2em] text-white/45">
        <span>{PORTFOLIO_DATA.fullName}</span>
        <span>Open to build & collaborate</span>
      </div>

      {/* LiquidText interactive centerpiece */}
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center py-10">
        <LiquidText
          text="Thank you."
          tone="dark"
          fontSize={200}
          fontFamily='"Inter Variable", "Orbit Inter", ui-sans-serif, system-ui, sans-serif'
          accentColor="#7b61ff"
          className="w-full"
        />
        <p className="mt-4 max-w-lg text-center text-sm leading-relaxed text-white/60">
          Thanks for scrolling this far. Drag through the ink above — or reach
          out directly for UI/UX, Web, AI/ML, DevOps, or content collaborations.
        </p>

        {/* Primary direct contact actions */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={PORTFOLIO_DATA.emailHref}
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[#111] transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <Mail className="size-4" />
            {PORTFOLIO_DATA.email}
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2.5 text-sm font-medium text-white/85 transition-colors hover:bg-white/[0.12]"
          >
            {copied ? (
              <>
                <Check className="size-4 text-emerald-400" /> Copied
              </>
            ) : (
              <>
                <Copy className="size-4" /> Copy email
              </>
            )}
          </button>

          <a
            href={PORTFOLIO_DATA.phoneHref}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 text-sm font-medium text-white/85 transition-colors hover:bg-white/[0.12]"
          >
            <Phone className="size-4" />
            {PORTFOLIO_DATA.phoneDisplay}
          </a>
        </div>

        {/* Social profile links */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-xs font-medium tracking-wide text-white/75 transition-all hover:border-white/30 hover:bg-white/[0.09] hover:text-white"
            >
              <Icon className="size-3.5" />
              <span>{label}</span>
              <ArrowUpRight className="size-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
            </a>
          ))}

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/12 bg-transparent px-4 py-2 text-xs font-medium text-white/55 transition-colors hover:border-white/25 hover:text-white"
          >
            <ArrowUp className="size-3.5" /> Top
          </button>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
        <span>
          © {new Date().getFullYear()} {PORTFOLIO_DATA.fullName}.
        </span>
        <div className="flex items-center gap-6">
          <a href="#top" className="transition-colors hover:text-white">
            Home
          </a>
          <a href="#achievements" className="transition-colors hover:text-white">
            Achievements
          </a>
          <a href="#work" className="transition-colors hover:text-white">
            Projects
          </a>
          <a href="#about" className="transition-colors hover:text-white">
            About
          </a>
        </div>
      </div>
    </footer>
  );
}

export default ThankYouFooter;
