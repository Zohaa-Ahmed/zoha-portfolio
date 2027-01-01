import {
  ArrowDown,
  Cpu,
  Database,
  Globe,
  Layers,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

function WindowChrome({
  label,
  badge,
}: {
  label: string;
  badge: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-border bg-surface-elevated px-4 py-2.5">
      <div className="flex items-center gap-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-border-strong" />
          <span className="h-2 w-2 rounded-full bg-border-strong" />
          <span className="h-2 w-2 rounded-full bg-accent/70" />
        </div>
        <span className="font-mono text-[11px] text-text-secondary">
          {label}
        </span>
      </div>
      <span className="rounded-full bg-pill-bg px-2.5 py-0.5 font-mono text-[10px] font-medium text-pill-text">
        {badge}
      </span>
    </div>
  );
}

function FlowConnector({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center gap-2 py-2.5 text-text-secondary">
      <ArrowDown className="h-3.5 w-3.5 text-accent" strokeWidth={1.75} />
      <span className="font-mono text-[10.5px] tracking-wide">{label}</span>
    </div>
  );
}

function AgriVisionDiagram() {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-[var(--shadow-card)] transition-shadow duration-300 group-hover:shadow-[var(--shadow-card-hover)]">
      <WindowChrome label="agrivision.architecture" badge="dual-service" />

      <div className="p-5 sm:p-6">
        {/* Client Layer */}
        <div className="flex items-center justify-between gap-3 border border-border bg-surface-elevated/70 px-4 py-3 rounded-lg">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-pill-bg text-accent">
              <Smartphone className="h-4 w-4" strokeWidth={1.75} />
            </div>
            <div className="min-w-0">
              <p className="truncate font-display text-[13px] font-semibold text-text-primary">
                Flutter Mobile Client
              </p>
              <p className="font-mono text-[10.5px] text-text-secondary">
                image upload · async REST
              </p>
            </div>
          </div>
          <span className="hidden shrink-0 rounded border border-border bg-surface px-2 py-0.5 font-mono text-[10px] text-text-secondary xl:inline">
            iOS / Android
          </span>
        </div>

        <FlowConnector label="REST / JSON · multipart image" />

        {/* Dual Service Split */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-border bg-surface p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-text-primary">
                <ShieldCheck className="h-3.5 w-3.5 text-accent" strokeWidth={1.75} />
                Spring Boot
              </span>
              <span className="font-mono text-[10px] text-text-secondary">
                Java
              </span>
            </div>
            <div className="mt-2.5 space-y-1 font-mono text-[10.5px] text-text-secondary">
              <p>· User auth &amp; validation</p>
              <p>· Spring Data JPA layer</p>
              <p>· Scan history records</p>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-surface-elevated/60 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-text-primary">
                <Cpu className="h-3.5 w-3.5 text-accent" strokeWidth={1.75} />
                FastAPI
              </span>
              <span className="font-mono text-[10px] text-pill-text">
                Python
              </span>
            </div>
            <div className="mt-2.5 space-y-1 font-mono text-[10.5px] text-text-secondary">
              <p>· TensorFlow MobileNetV2</p>
              <p>· 16 crop disease classes</p>
              <p>· Real-time inference</p>
            </div>
          </div>
        </div>

        <FlowConnector label="JDBC / JPA · prediction log" />

        {/* Persistence Layer */}
        <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-surface-elevated/50 px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-pill-bg text-accent">
              <Database className="h-4 w-4" strokeWidth={1.75} />
            </div>
            <div>
              <p className="font-display text-[13px] font-semibold text-text-primary">
                Relational SQL Store
              </p>
              <p className="font-mono text-[10.5px] text-text-secondary">
                users · scans · disease_catalog
              </p>
            </div>
          </div>
          <span className="rounded border border-border bg-surface px-2 py-0.5 font-mono text-[10px] text-text-secondary">
            16 classes
          </span>
        </div>

        {/* Footer Caption */}
        <div className="mt-4 flex items-center justify-between border-t border-border pt-3 font-mono text-[10.5px] text-text-secondary">
          <span>Model: MobileNetV2</span>
          <span className="inline-flex items-center gap-1.5 text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            End-to-end pipeline
          </span>
        </div>
      </div>
    </div>
  );
}

function InventoryDiagram() {
  const endpoints = [
    { method: "GET", path: "/api/inventory", note: "list & filter" },
    { method: "POST", path: "/api/inventory", note: "validated create" },
    { method: "PUT", path: "/api/inventory/{id}", note: "stock update" },
    { method: "DELETE", path: "/api/inventory/{id}", note: "safe remove" },
  ];

  const tables = ["products", "categories", "suppliers"];

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-[var(--shadow-card)] transition-shadow duration-300 group-hover:shadow-[var(--shadow-card-hover)]">
      <WindowChrome label="inventory-api.service" badge="multi-tier" />

      <div className="p-5 sm:p-6">
        {/* Web UI Layer */}
        <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-surface-elevated/70 px-4 py-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-pill-bg text-accent">
              <Globe className="h-4 w-4" strokeWidth={1.75} />
            </div>
            <div className="min-w-0">
              <p className="truncate font-display text-[13px] font-semibold text-text-primary">
                Responsive Web Client
              </p>
              <p className="truncate font-mono text-[10.5px] text-text-secondary">
                HTML · CSS · JavaScript fetch
              </p>
            </div>
          </div>
          <span className="hidden shrink-0 font-mono text-[10px] text-text-secondary sm:inline">
            CRUD UI
          </span>
        </div>

        <FlowConnector label="HTTP / JSON · Bean Validation" />

        {/* Spring MVC REST Endpoints */}
        <div className="overflow-hidden rounded-lg border border-border bg-surface">
          <div className="flex items-center justify-between border-b border-border bg-surface-elevated/50 px-3.5 py-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-medium text-text-primary">
              <Layers className="h-3.5 w-3.5 text-accent" strokeWidth={1.75} />
              Spring MVC REST Layer
            </span>
            <span className="font-mono text-[10px] text-text-secondary">
              @RestController
            </span>
          </div>

          <div className="divide-y divide-border">
            {endpoints.map((ep) => (
              <div
                key={`${ep.method}-${ep.path}`}
                className="flex items-center justify-between gap-2 px-3.5 py-2 font-mono text-[10.5px]"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="inline-flex w-12 shrink-0 justify-center rounded bg-pill-bg px-1.5 py-0.5 text-[9.5px] font-medium text-pill-text">
                    {ep.method}
                  </span>
                  <span className="truncate text-text-primary">{ep.path}</span>
                </div>
                <span className="hidden shrink-0 text-[10px] text-text-secondary sm:inline">
                  {ep.note}
                </span>
              </div>
            ))}
          </div>
        </div>

        <FlowConnector label="Spring Data JPA · indexed queries" />

        {/* MySQL Schema Strip */}
        <div className="rounded-lg border border-border bg-surface-elevated/50 px-4 py-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-display text-[13px] font-semibold text-text-primary">
              <Database className="h-4 w-4 text-accent" strokeWidth={1.75} />
              MySQL Relational Schema
            </span>
            <span className="font-mono text-[10px] text-text-secondary">
              FK indexed
            </span>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {tables.map((tbl) => (
              <span
                key={tbl}
                className="rounded border border-border bg-surface px-2.5 py-0.5 font-mono text-[10.5px] text-text-secondary"
              >
                {tbl}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Caption */}
        <div className="mt-4 flex items-center justify-between border-t border-border pt-3 font-mono text-[10.5px] text-text-secondary">
          <span>@ControllerAdvice error handling</span>
          <span className="inline-flex items-center gap-1.5 text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            RESTful CRUD
          </span>
        </div>
      </div>
    </div>
  );
}

export function ProjectArchitecturePreview({
  slug,
}: {
  slug: "agrivision" | "inventory";
}) {
  return slug === "agrivision" ? <AgriVisionDiagram /> : <InventoryDiagram />;
}
