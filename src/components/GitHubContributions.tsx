"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionResponse {
  total?: Record<string, number>;
  contributions?: ContributionDay[];
}

const LEVEL_COLORS: Record<number, string> = {
  0: "var(--contrib-0)",
  1: "var(--contrib-1)",
  2: "var(--contrib-2)",
  3: "var(--contrib-3)",
  4: "var(--contrib-4)",
};

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatDate(dateStr: string) {
  const parts = dateStr.split("-");
  if (parts.length !== 3) return dateStr;
  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  if (Number.isNaN(year) || Number.isNaN(month) || Number.isNaN(day)) {
    return dateStr;
  }
  return `${MONTH_NAMES[month]} ${day}, ${year}`;
}

function buildWeeks(days: ContributionDay[]) {
  if (days.length === 0) return { weeks: [] as (ContributionDay | null)[][], monthLabels: [] as { col: number; label: string }[] };

  const firstDate = new Date(`${days[0].date}T00:00:00Z`);
  const startPad = firstDate.getUTCDay(); // 0 = Sun

  const padded: (ContributionDay | null)[] = [
    ...Array.from({ length: startPad }, () => null),
    ...days,
  ];

  const weeks: (ContributionDay | null)[][] = [];
  for (let i = 0; i < padded.length; i += 7) {
    weeks.push(padded.slice(i, i + 7));
  }

  const monthLabels: { col: number; label: string }[] = [];
  let lastMonth = -1;

  weeks.forEach((week, colIndex) => {
    const firstValid = week.find((d) => d !== null);
    if (!firstValid) return;
    const month = Number(firstValid.date.split("-")[1]) - 1;
    if (month !== lastMonth) {
      if (monthLabels.length === 0 || colIndex - monthLabels[monthLabels.length - 1].col >= 3) {
        monthLabels.push({ col: colIndex, label: MONTH_NAMES[month] });
      }
      lastMonth = month;
    }
  });

  return { weeks, monthLabels };
}

export function GitHubContributions() {
  const [data, setData] = useState<ContributionDay[] | null>(null);
  const [totalCount, setTotalCount] = useState<number | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [hovered, setHovered] = useState<ContributionDay | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadContributions() {
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(
            SITE_CONFIG.githubUsername
          )}?y=last`,
          { signal: controller.signal }
        );
        if (!res.ok) {
          throw new Error(`Status ${res.status}`);
        }
        const json = (await res.json()) as ContributionResponse;
        if (!Array.isArray(json.contributions) || json.contributions.length === 0) {
          throw new Error("Empty contribution payload");
        }
        setData(json.contributions);
        setTotalCount(
          typeof json.total?.lastYear === "number"
            ? json.total.lastYear
            : json.contributions.reduce((acc, day) => acc + day.count, 0)
        );
        setStatus("ready");
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setStatus("error");
      }
    }

    loadContributions();
    return () => controller.abort();
  }, []);

  const { weeks, monthLabels } = useMemo(
    () => buildWeeks(data ?? []),
    [data]
  );

  return (
    <div className="mt-14 border-t border-border pt-10">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="font-mono text-xs font-medium tracking-wide text-text-secondary uppercase">
            Contributions
          </h3>
          {status === "ready" && totalCount !== null ? (
            <span className="rounded-full bg-pill-bg px-2.5 py-0.5 font-mono text-[11px] font-medium text-pill-text">
              {totalCount} in the last year
            </span>
          ) : null}
        </div>

        <a
          href={SITE_CONFIG.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-xs text-text-secondary transition-colors hover:text-accent"
        >
          <span>github.com/{SITE_CONFIG.githubUsername}</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
        </a>
      </div>

      <div className="rounded-xl border border-border bg-surface p-5 sm:p-6">
        {status === "loading" ? (
          <div
            className="flex h-[132px] items-center justify-center font-mono text-xs text-text-secondary"
            role="status"
          >
            Loading contribution graph…
          </div>
        ) : status === "error" ? (
          <div className="flex flex-col items-start justify-between gap-3 py-4 sm:flex-row sm:items-center">
            <p className="text-sm text-text-secondary">
              GitHub contribution activity is temporarily unavailable right now.
              You can view live commits and repositories directly on GitHub.
            </p>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border-strong bg-surface-elevated px-4 py-1.5 font-mono text-xs text-text-primary transition-colors hover:border-accent hover:text-accent"
            >
              <span>View on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </a>
          </div>
        ) : (
          <>
            <div className="subtle-scroll overflow-x-auto pb-2">
              <div className="min-w-[710px]">
                {/* Month labels */}
                <div className="mb-1.5 flex pl-8 font-mono text-[10px] text-text-secondary">
                  {weeks.map((_, colIdx) => {
                    const labelObj = monthLabels.find((m) => m.col === colIdx);
                    return (
                      <div key={colIdx} className="w-[14px] shrink-0">
                        {labelObj ? (
                          <span className="whitespace-nowrap">
                            {labelObj.label}
                          </span>
                        ) : null}
                      </div>
                    );
                  })}
                </div>

                <div className="flex gap-2">
                  {/* Weekday labels */}
                  <div className="flex w-6 shrink-0 flex-col justify-between py-[2px] font-mono text-[9.5px] text-text-secondary">
                    <span className="h-[11px] leading-[11px]"></span>
                    <span className="h-[11px] leading-[11px]">Mon</span>
                    <span className="h-[11px] leading-[11px]"></span>
                    <span className="h-[11px] leading-[11px]">Wed</span>
                    <span className="h-[11px] leading-[11px]"></span>
                    <span className="h-[11px] leading-[11px]">Fri</span>
                    <span className="h-[11px] leading-[11px]"></span>
                  </div>

                  {/* Heatmap cells */}
                  <div
                    className="flex gap-[3px]"
                    role="img"
                    aria-label={`GitHub contribution heatmap for ${SITE_CONFIG.githubUsername} showing ${totalCount ?? 0} contributions over the past year`}
                    onMouseLeave={() => setHovered(null)}
                  >
                    {weeks.map((week, wIdx) => (
                      <div key={wIdx} className="flex flex-col gap-[3px]">
                        {week.map((day, dIdx) =>
                          day ? (
                            <span
                              key={day.date}
                              tabIndex={0}
                              onMouseEnter={() => setHovered(day)}
                              onFocus={() => setHovered(day)}
                              onBlur={() => setHovered(null)}
                              aria-label={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatDate(day.date)}`}
                              style={{ backgroundColor: LEVEL_COLORS[day.level] }}
                              className="block h-[11px] w-[11px] rounded-[2.5px] transition-transform duration-100 hover:scale-125 hover:ring-1 hover:ring-accent focus:scale-125 focus:outline-none"
                            />
                          ) : (
                            <span
                              key={`pad-${wIdx}-${dIdx}`}
                              className="block h-[11px] w-[11px]"
                              aria-hidden="true"
                            />
                          )
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer bar: hovered day readout + legend */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 font-mono text-[11px] text-text-secondary">
              <div className="min-h-[18px]">
                {hovered ? (
                  <span>
                    <strong className="font-medium text-text-primary">
                      {hovered.count} contribution
                      {hovered.count === 1 ? "" : "s"}
                    </strong>{" "}
                    on {formatDate(hovered.date)}
                  </span>
                ) : (
                  <span>Hover a cell to inspect daily activity</span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                <span>Less</span>
                {[0, 1, 2, 3, 4].map((level) => (
                  <span
                    key={level}
                    style={{ backgroundColor: LEVEL_COLORS[level] }}
                    className="inline-block h-[10px] w-[10px] rounded-[2px]"
                    aria-hidden="true"
                  />
                ))}
                <span>More</span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
