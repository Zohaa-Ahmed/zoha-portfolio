import { EditorialReveal } from "./MotionProvider";

interface SectionHeaderProps {
  number: string;
  eyebrow: string;
  title: string;
  accentTitle?: string;
  counter?: string;
}

export function SectionHeader({
  number,
  eyebrow,
  title,
  accentTitle,
  counter,
}: SectionHeaderProps) {
  return (
    <EditorialReveal className="mb-12 sm:mb-14">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-medium tracking-wider text-accent">
            {number}
          </span>
          <span className="h-px w-8 bg-border-strong" aria-hidden="true" />
          <span className="font-mono text-xs tracking-wide text-text-secondary uppercase">
            {eyebrow}
          </span>
        </div>

        {counter ? (
          <span className="inline-flex items-center rounded-full border border-border bg-surface-elevated px-3 py-1 font-mono text-[11px] text-text-secondary">
            {counter}
          </span>
        ) : null}
      </div>

      <div className="mt-4 flex items-baseline gap-4">
        <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-text-primary sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
          {title}
          {accentTitle ? (
            <>
              {" "}
              <span className="text-accent">{accentTitle}</span>
            </>
          ) : null}
        </h2>
      </div>
    </EditorialReveal>
  );
}
