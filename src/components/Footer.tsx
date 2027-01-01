"use client";

import { ArrowUp } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="mx-auto flex max-w-[1080px] flex-col items-start justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center sm:px-8">
        <p className="font-mono text-xs text-text-secondary">
          © {SITE_CONFIG.year} {SITE_CONFIG.name} · Built with Next.js &amp;
          Tailwind CSS
        </p>

        <button
          id="back-to-top-btn"
          type="button"
          onClick={scrollToTop}
          className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs text-text-secondary transition-colors hover:text-accent"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} />
        </button>
      </div>
    </footer>
  );
}
