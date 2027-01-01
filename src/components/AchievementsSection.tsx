import { Award, BadgeCheck, Code2, Users } from "lucide-react";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  type AchievementItem,
} from "@/data/portfolio";
import { EditorialReveal } from "./MotionProvider";
import { SectionHeader } from "./SectionHeader";

function AchievementIcon({ kind }: { kind: AchievementItem["icon"] }) {
  switch (kind) {
    case "code":
      return <Code2 className="h-4.5 w-4.5" strokeWidth={1.75} />;
    case "award":
      return <Award className="h-4.5 w-4.5" strokeWidth={1.75} />;
    case "users":
      return <Users className="h-4.5 w-4.5" strokeWidth={1.75} />;
  }
}

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="border-b border-border py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1080px] px-6 sm:px-8">
        <div id="achievements-heading">
          <SectionHeader
            number="03"
            eyebrow="Recognition & Learning"
            title="Achievements & Certifications"
          />
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Key Achievements */}
          <EditorialReveal className="lg:col-span-6">
            <h3 className="mb-4 font-mono text-xs font-medium tracking-wide text-text-secondary uppercase">
              Key Achievements
            </h3>

            <div className="space-y-4">
              {ACHIEVEMENTS.map((item) => (
                <article
                  key={item.title}
                  className="rounded-xl border border-border bg-surface p-5 transition-colors duration-200 hover:border-border-strong"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-pill-bg text-accent">
                      <AchievementIcon kind={item.icon} />
                    </div>
                    <span className="inline-flex items-center rounded-full border border-border bg-surface-elevated px-2.5 py-0.5 font-mono text-[10.5px] text-text-secondary">
                      {item.metric}
                    </span>
                  </div>

                  <h4 className="mt-4 font-display text-[16.5px] font-bold tracking-[-0.015em] text-text-primary">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-[14px] leading-[1.65] text-text-secondary">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </EditorialReveal>

          {/* Right: AWS Certifications */}
          <EditorialReveal delay={0.08} className="lg:col-span-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h3 className="font-mono text-xs font-medium tracking-wide text-text-secondary uppercase">
                AWS Certifications
              </h3>
              <span className="font-mono text-[11px] text-text-secondary">
                {CERTIFICATIONS.length} completed
              </span>
            </div>

            <div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface">
              {CERTIFICATIONS.map((cert, index) => (
                <div
                  key={cert.title}
                  className="flex items-start justify-between gap-4 p-5 transition-colors duration-150 hover:bg-surface-elevated/60"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <BadgeCheck
                      className="mt-0.5 h-4.5 w-4.5 shrink-0 text-accent"
                      strokeWidth={1.75}
                    />
                    <div className="min-w-0">
                      <p className="font-display text-[15px] font-semibold leading-snug text-text-primary">
                        {cert.title}
                      </p>
                      <p className="mt-1 font-mono text-[11.5px] text-text-secondary">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-col items-end gap-1.5">
                    <span className="inline-flex items-center rounded-md bg-pill-bg px-2 py-0.5 font-mono text-[10.5px] font-medium text-pill-text">
                      {cert.tag}
                    </span>
                    <span className="font-mono text-[10px] text-text-secondary">
                      0{index + 1}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
