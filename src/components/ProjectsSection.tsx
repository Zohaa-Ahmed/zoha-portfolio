"use client";

import { ArrowUpRight, Download } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { GitHubIcon } from "./BrandIcons";
import { EditorialReveal } from "./MotionProvider";
import { ProjectArchitecturePreview } from "./ProjectArchitecturePreview";
import { SectionHeader } from "./SectionHeader";

function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <EditorialReveal>
      <article className="group grid grid-cols-1 gap-8 border-t border-border py-12 first:border-t-0 first:pt-2 lg:grid-cols-12 lg:items-start lg:gap-12 lg:py-14">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-sm font-medium text-accent">
              {project.number}
            </span>
            <span className="h-px w-5 bg-border-strong" aria-hidden="true" />
            <span className="inline-flex items-center rounded-full bg-pill-bg px-3 py-0.5 font-mono text-[11px] font-medium text-pill-text">
              {project.category}
            </span>
          </div>

          <h3 className="mt-4 font-display text-2xl font-bold leading-[1.2] tracking-[-0.025em] text-text-primary sm:text-[1.75rem]">
            {project.title}
          </h3>

          <p className="mt-3.5 max-w-[60ch] text-[15.5px] leading-[1.7] text-text-secondary">
            {project.summary}
          </p>

          {/* Key Highlights */}
          <ul className="mt-5 space-y-2.5" aria-label={`${project.title} highlights`}>
            {project.highlights.map((bullet) => (
              <li
                key={bullet}
                className="flex items-start gap-3 text-[14.5px] leading-[1.62] text-text-primary/90"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80"
                  aria-hidden="true"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          {/* Tech Stack Pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((item) => (
              <span
                key={item}
                className="inline-flex items-center rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11.5px] text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
              >
                {item}
              </span>
            ))}
          </div>

          {/* Action Links */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.links.map((link) => {
              const isPlaceholder = link.href === "#";
              if (link.kind === "download") {
                return (
                  <div key={link.label} className="group/tip relative inline-block">
                    <a
                      href={link.href}
                      aria-disabled={isPlaceholder ? "true" : undefined}
                      title={link.tooltip}
                      target={isPlaceholder ? undefined : "_blank"}
                      rel={isPlaceholder ? undefined : "noopener noreferrer"}
                      onClick={
                        isPlaceholder
                          ? (e) => {
                              e.preventDefault();
                            }
                          : undefined
                      }
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-medium transition-colors duration-200 ${
                        isPlaceholder
                          ? "cursor-help border-border bg-surface-elevated text-text-secondary hover:border-border-strong hover:text-text-primary"
                          : "border-accent bg-accent text-white hover:bg-accent-hover dark:text-[#130D10]"
                      }`}
                    >
                      <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>{link.label}</span>
                      {isPlaceholder ? (
                        <span className="font-mono text-[10px] opacity-75">
                          (soon)
                        </span>
                      ) : null}
                    </a>
                    {isPlaceholder && link.tooltip ? (
                      <span
                        role="tooltip"
                        className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 w-max max-w-[230px] -translate-x-1/2 rounded-lg border border-border bg-surface px-3 py-1.5 text-center font-mono text-[10.5px] leading-snug text-text-secondary opacity-0 shadow-[var(--shadow-card)] transition-opacity duration-150 group-hover/tip:opacity-100 group-focus-within/tip:opacity-100"
                      >
                        {link.tooltip}
                      </span>
                    ) : null}
                  </div>
                );
              }

              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-4 py-2 text-[13px] font-medium text-text-primary transition-colors duration-200 hover:border-accent hover:bg-pill-bg hover:text-pill-text"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" strokeWidth={1.75} />
                </a>
              );
            })}
          </div>
        </div>

        {/* Right Architectural Preview Column */}
        <div className="lg:col-span-5 lg:pt-8">
          <ProjectArchitecturePreview slug={project.slug} />
        </div>
      </article>
    </EditorialReveal>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-border py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1080px] px-6 sm:px-8">
        <div id="projects-heading">
          <SectionHeader
            number="01"
            eyebrow="What I've built"
            title="Projects"
            counter={`${PROJECTS.length} featured projects`}
          />
        </div>

        <div>
          {PROJECTS.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
