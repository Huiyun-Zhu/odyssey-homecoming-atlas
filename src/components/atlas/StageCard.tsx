import { X } from "lucide-react";
import type { Candidate, Hero, Route, Stage } from "@/data/types";
import { cn } from "@/lib/utils";
import { EVIDENCE_LABEL, KIND_LABEL, KindGlyph } from "./meta";

interface Props {
  hero: Hero;
  stage: Stage;
  route: Route;
  active: Candidate;
  /** Candidate the selected route uses for this stage, if any. */
  routeCandidateId: string | undefined;
  compare: boolean;
  onSelectCandidate: (id: string) => void;
  onToggleCompare: () => void;
  onSwitchRoute: (id: string) => void;
  onClose: () => void;
}

export function StageCard({ hero, stage, route, active, routeCandidateId, compare, onSelectCandidate, onToggleCompare, onSwitchRoute, onClose }: Props) {
  const located = stage.candidates.filter((c) => c.coords).length;
  const otherRoutes = hero.routes.filter(
    (r) => r.id !== route.id && r.stops.some((s) => s.stage === stage.id && s.candidate === active.id),
  );
  const offRoute = routeCandidateId !== active.id;

  return (
    <article className={cn(`hero-${hero.id}`, "flex max-h-full flex-col overflow-hidden rounded-md border border-border bg-card shadow-lg")} aria-label={stage.name}>
      <header className="flex items-start gap-3 border-b border-border px-4 py-3">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-(--hc)">{hero.name} · narrative stop</p>
          <h2 className="text-2xl font-semibold leading-tight">{stage.name}</h2>
        </div>
        <button type="button" onClick={onClose} aria-label="Close" className="shrink-0 rounded-sm p-1 text-muted-foreground hover:bg-accent hover:text-foreground">
          <X className="size-4" />
        </button>
      </header>

      <div className="space-y-5 overflow-y-auto px-4 py-4">
        <section>
          <h3 className="mb-2 font-sans text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">In the text</h3>
          {stage.passages.map((p) => (
            <figure key={p.cite} className="mb-3 border-l-2 border-(--hc) pl-3">
              {p.note && <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{p.note}</p>}
              <blockquote className="font-display text-[17px] italic leading-snug">“{p.text}”</blockquote>
              <figcaption className="mt-1 text-xs text-muted-foreground">{p.cite}</figcaption>
            </figure>
          ))}
          <p className="text-sm leading-relaxed">{stage.summary}</p>
        </section>

        <section>
          <div className="mb-2 flex items-center justify-between gap-2">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {stage.candidates.length > 1 ? `Candidate locations (${stage.candidates.length})` : "Location"}
            </h3>
            {located > 1 && (
              <button
                type="button"
                aria-pressed={compare}
                onClick={onToggleCompare}
                className={cn(
                  "rounded-sm border px-2 py-1 text-xs font-medium transition-colors",
                  compare ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-accent",
                )}
              >
                Compare candidates
              </button>
            )}
          </div>

          <div className="space-y-1.5">
            {stage.candidates.map((c) => {
              const isActive = c.id === active.id;
              return (
                <div key={c.id} className={cn("rounded-md border", isActive ? "border-(--hc)" : "border-border")}>
                  <button
                    type="button"
                    aria-expanded={isActive}
                    onClick={() => onSelectCandidate(c.id)}
                    className="flex w-full items-start gap-2 p-2.5 text-left"
                  >
                    <KindGlyph kind={c.kind} className="mt-1" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold leading-snug">{c.label}</span>
                      {c.modern && <span className="block text-xs text-muted-foreground">{c.modern}</span>}
                      <span className="block text-xs text-muted-foreground">Proposed by: {c.proposer}</span>
                    </span>
                    {c.id === routeCandidateId && (
                      <span className="shrink-0 rounded-sm bg-muted px-1.5 py-0.5 text-[11px] text-muted-foreground">on route</span>
                    )}
                  </button>
                  {isActive && (
                    <div className="space-y-3 border-t border-border px-2.5 py-3">
                      <p className="text-xs text-muted-foreground">
                        {KIND_LABEL[c.kind]}
                        {c.coords ? ` · ${c.coords[0].toFixed(2)}°, ${c.coords[1].toFixed(2)}°` : ""}
                      </p>
                      <ul className="space-y-2">
                        {c.evidence.map((e, i) => (
                          <li key={i} className="text-sm leading-relaxed">
                            <span className="mr-1.5 rounded-sm bg-accent px-1.5 py-0.5 text-[11px] font-semibold text-accent-foreground">
                              {EVIDENCE_LABEL[e.type]}
                            </span>
                            {e.text}
                          </li>
                        ))}
                      </ul>
                      <div className="rounded-sm bg-muted p-2.5">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">How far the evidence goes</p>
                        <p className="mt-1 text-sm leading-relaxed">{c.limits}</p>
                      </div>
                      {offRoute && routeCandidateId && (
                        <p className="text-xs text-muted-foreground">
                          Not part of the selected route.
                          {otherRoutes.map((r) => (
                            <button key={r.id} type="button" onClick={() => onSwitchRoute(r.id)} className="ml-1 font-medium text-primary underline underline-offset-2">
                              Switch to “{r.name}”
                            </button>
                          ))}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </article>
  );
}
