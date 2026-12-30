"use client";

import { ArrowUp } from "lucide-react";
import LiquidText from "@/components/ui/liquid-text";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function ThankYouFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="thanks"
      aria-label="Thank you finale"
      className="relative flex min-h-[68svh] w-full flex-col justify-between bg-[#090909] px-5 pt-14 pb-8 text-white md:min-h-[78vh] md:px-12 md:pt-20 md:pb-10"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.18em] text-white/45 sm:text-xs sm:tracking-[0.2em]">
        <span>{PORTFOLIO_DATA.fullName}</span>
        <span>Open to build &amp; collaborate</span>
      </div>

      {/* LiquidText interactive centerpiece */}
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center py-8 md:py-10">
        <LiquidText
          text="Thank you."
          tone="dark"
          fontSize={200}
          fontFamily='"Inter Variable", "Orbit Inter", ui-sans-serif, system-ui, sans-serif'
          accentColor="#7b61ff"
          className="w-full"
        />
        <p className="mt-4 max-w-md text-center text-sm leading-relaxed text-white/60">
          Thanks for scrolling this far. Drag through the ink above before you
          head back up.
        </p>

        <button
          type="button"
          onClick={scrollToTop}
          className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-xs font-medium text-white/75 transition-colors hover:border-white/30 hover:bg-white/[0.1] hover:text-white"
        >
          <ArrowUp className="size-3.5" /> Back to top
        </button>
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
        <span>
          © {new Date().getFullYear()} {PORTFOLIO_DATA.fullName}.
        </span>
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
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
          <a href="#contact" className="transition-colors hover:text-white">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}

export default ThankYouFooter;
