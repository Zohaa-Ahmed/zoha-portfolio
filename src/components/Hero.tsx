"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, MapPin } from "lucide-react";
import { MARQUEE_SKILLS, SITE_CONFIG } from "@/data/portfolio";
import { EDITORIAL_EASE } from "./MotionProvider";

export function Hero() {
  const tickerItems = [...MARQUEE_SKILLS, ...MARQUEE_SKILLS];

  return (
    <section id="top" className="relative">
      <div className="hero-wash">
        <div className="mx-auto max-w-[1080px] px-6 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-24 lg:pt-28 lg:pb-28">
          {/* Role Badge */}
          <motion.div
            initial={{ opacity: 0.9, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-border bg-pill-bg px-3.5 py-1.5 font-mono text-[12px] font-medium text-pill-text"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span>{SITE_CONFIG.roleBadge}</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0.92, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34, delay: 0.02, ease: EDITORIAL_EASE }}
            className="font-display text-[clamp(3rem,8vw,5.4rem)] font-extrabold leading-[1.02] tracking-[-0.045em] text-text-primary"
          >
            {SITE_CONFIG.headline}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0.92, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34, delay: 0.04, ease: EDITORIAL_EASE }}
            className="mt-6 max-w-[650px] text-[17px] leading-[1.68] text-text-secondary sm:text-[18.5px]"
          >
            {SITE_CONFIG.subtitle}
          </motion.p>

          {/* Metadata Line */}
          <motion.div
            initial={{ opacity: 0.9, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: 0.06, ease: EDITORIAL_EASE }}
            className="mt-5 flex items-center gap-2 font-mono text-[12.5px] text-text-secondary"
          >
            <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" strokeWidth={1.75} />
            <span>{SITE_CONFIG.metaLine}</span>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0.9, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: 0.08, ease: EDITORIAL_EASE }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              id="hero-cta-work"
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[14px] font-semibold text-white transition-all duration-200 hover:bg-accent-hover dark:text-[#130D10]"
            >
              <span>View my work</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                strokeWidth={2}
              />
            </a>

            <a
              id="hero-cta-contact"
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-6 py-3 text-[14px] font-semibold text-text-primary transition-colors duration-200 hover:border-accent hover:bg-surface-elevated"
            >
              <span>Get in touch</span>
              <ArrowRight
                className="h-4 w-4 text-text-secondary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-accent"
                strokeWidth={1.75}
              />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Infinite Skills Marquee Ticker */}
      <div
        aria-label="Core technical skills"
        className="marquee-viewport relative overflow-hidden border-y border-border bg-surface/60 py-4"
      >
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-bg to-transparent sm:w-24"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-bg to-transparent sm:w-24"
          aria-hidden="true"
        />

        <div className="marquee-track">
          {tickerItems.map((skill, idx) => (
            <span
              key={`${skill}-${idx}`}
              aria-hidden={idx >= MARQUEE_SKILLS.length}
              className="inline-flex items-center whitespace-nowrap font-mono text-[13px] tracking-tight text-text-secondary transition-colors hover:text-text-primary"
            >
              <span>{skill}</span>
              <span
                className="mx-5 text-accent/70 select-none"
                aria-hidden="true"
              >
                ·
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
