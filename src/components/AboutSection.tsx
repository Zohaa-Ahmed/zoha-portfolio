import { GraduationCap } from "lucide-react";
import { ABOUT_BIO, EDUCATION, STACK_CATEGORIES } from "@/data/portfolio";
import { GitHubContributions } from "./GitHubContributions";
import { EditorialReveal } from "./MotionProvider";
import { SectionHeader } from "./SectionHeader";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-border py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1080px] px-6 sm:px-8">
        <div id="about-heading">
          <SectionHeader number="02" eyebrow="How I work" title="About" />
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Bio + Education */}
          <EditorialReveal className="lg:col-span-5">
            <div className="space-y-4">
              {ABOUT_BIO.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-[15.5px] leading-[1.72] text-text-secondary"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Education Card */}
            <div className="mt-8 rounded-xl border border-border bg-surface-elevated p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-wide text-accent uppercase">
                  <GraduationCap className="h-4 w-4" strokeWidth={1.75} />
                  <span>Education</span>
                </div>
                <span className="inline-flex items-center rounded-full bg-pill-bg px-2.5 py-0.5 font-mono text-[11px] font-medium text-pill-text">
                  CGPA: {EDUCATION.cgpa}
                </span>
              </div>

              <h3 className="mt-3.5 font-display text-lg font-bold tracking-[-0.02em] text-text-primary">
                {EDUCATION.institution}
              </h3>
              <p className="mt-1 text-[14.5px] leading-snug text-text-secondary">
                {EDUCATION.degree}
              </p>
              <p className="mt-3 font-mono text-[12px] text-text-secondary">
                Graduating: {EDUCATION.graduation}
              </p>
            </div>
          </EditorialReveal>

          {/* Right Column: Structured Stack Grid */}
          <EditorialReveal delay={0.08} className="lg:col-span-7">
            <h3 className="mb-4 font-mono text-xs font-medium tracking-wide text-text-secondary uppercase">
              Stack
            </h3>

            <div className="divide-y divide-border border-y border-border">
              {STACK_CATEGORIES.map((group) => (
                <div
                  key={group.category}
                  className="grid grid-cols-1 gap-1.5 py-3.5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <dt className="font-mono text-[12px] font-medium text-text-primary sm:col-span-4">
                    {group.category}
                  </dt>
                  <dd className="text-[14px] leading-[1.65] text-text-secondary sm:col-span-8">
                    {group.items.join(" · ")}
                  </dd>
                </div>
              ))}
            </div>
          </EditorialReveal>
        </div>

        {/* GitHub Contributions */}
        <EditorialReveal delay={0.12}>
          <GitHubContributions />
        </EditorialReveal>
      </div>
    </section>
  );
}
