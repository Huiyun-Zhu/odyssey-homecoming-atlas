import type { Hero, Route, Stage } from "@/data/types";
import type { ResolvedStop } from "@/lib/atlas";
import { cn } from "@/lib/utils";
import { KindGlyph } from "./meta";

interface OverviewProps {
  heroes: Hero[];
  onSelectHero: (id: string) => void;
}

export function OverviewSidebar({ heroes, onSelectHero }: OverviewProps) {
  return (
    <div className="space-y-5 p-5">
      <div>
        <h1 className="text-3xl font-semibold leading-tight">The returns from Troy</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Six heroes sail home in the Odyssey. The poem names some of their landfalls and leaves others open, and scholars
          have placed the same stop on islands far apart. Pick a hero to follow one voyage, switch between
          reconstructions, and open any place to see why it is marked there.
        </p>
      </div>
      <ul className="space-y-2">
        {heroes.map((h) => (
          <li key={h.id}>
            <button
              type="button"
              onClick={() => onSelectHero(h.id)}
              className={cn(
                `hero-${h.id}`,
                "flex w-full items-start gap-3 rounded-md border border-border bg-card p-3 text-left transition-colors hover:border-(--hc)",
              )}
            >
              <span className="mt-1.5 h-1 w-6 shrink-0 rounded-full bg-(--hc)" />
              <span className="min-w-0">
                <span className="block font-display text-xl font-semibold leading-tight">{h.name}</span>
                <span className="block text-xs text-muted-foreground">{h.epithet}</span>
                <span className="mt-1 block text-xs text-muted-foreground">
                  {h.routes.length} reconstructions · {h.stages.length} places
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p className="text-xs leading-relaxed text-muted-foreground">
        The overview draws each hero's default reconstruction. Coordinates are approximate working values.
      </p>
    </div>
  );
}

interface HeroProps {
  hero: Hero;
  route: Route;
  stops: ResolvedStop[];
  contextStages: Stage[];
  selectedStageId: string | undefined;
  onSelectRoute: (id: string) => void;
  onSelectStage: (id: string) => void;
}

export function HeroSidebar({ hero, route, stops, contextStages, selectedStageId, onSelectRoute, onSelectStage }: HeroProps) {
  return (
    <div className={cn(`hero-${hero.id}`, "space-y-6 p-5")}>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-(--hc)">{hero.epithet}</p>
        <h1 className="mt-1 text-3xl font-semibold leading-tight">{hero.name}</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{hero.summary}</p>
      </div>

      <section aria-labelledby="routes-h">
        <h2 id="routes-h" className="mb-2 font-sans text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Route reconstructions
        </h2>
        <div role="radiogroup" aria-labelledby="routes-h" className="space-y-1.5">
          {hero.routes.map((r, i) => {
            const active = r.id === route.id;
            return (
              <button
                key={r.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onSelectRoute(r.id)}
                className={cn(
                  "w-full rounded-md border p-3 text-left transition-colors",
                  active ? "border-(--hc) bg-card" : "border-border hover:bg-card",
                )}
              >
                <span className="flex items-center gap-2">
                  <span className={cn("size-3 shrink-0 rounded-full border-2 border-(--hc)", active && "bg-(--hc)")} />
                  <span className="min-w-0 text-sm font-semibold leading-snug">{r.name}</span>
                </span>
                <span className="mt-1 block pl-5 text-xs text-muted-foreground">
                  {r.proposer}
                  {i === 0 ? " · default" : ""}
                </span>
                {active && (
                  <span className="mt-2 block pl-5 text-xs leading-relaxed text-foreground">{r.description}</span>
                )}
                {active && r.metrics && (
                  <span className="mt-2 flex flex-wrap gap-1.5 pl-5">
                    {r.metrics.map((m) => (
                      <span key={m.label} className="rounded-sm bg-muted px-1.5 py-0.5 text-[11px] text-muted-foreground">
                        {m.label}: <span className="font-semibold text-foreground">{m.value}</span>
                      </span>
                    ))}
                  </span>
                )}
              </button>
            );
          })}
        </div>
        {hero.note && <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{hero.note}</p>}
      </section>

      <section aria-labelledby="stops-h">
        <h2 id="stops-h" className="mb-2 font-sans text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Stops on this route
        </h2>
        <ol className="space-y-0.5">
          {stops.map((s) => (
            <li key={`${s.order}-${s.stage.id}`}>
              <button
                type="button"
                onClick={() => onSelectStage(s.stage.id)}
                className={cn(
                  "grid w-full grid-cols-[1.5rem_minmax(0,1fr)_auto] items-center gap-2 rounded-md px-2 py-1.5 text-left transition-colors hover:bg-accent",
                  selectedStageId === s.stage.id && "bg-accent",
                )}
              >
                <span className="text-right text-xs tabular-nums text-muted-foreground">{s.order}</span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium">{s.stage.name}</span>
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <KindGlyph kind={s.candidate.kind} className="size-2.5" />
                    <span className="truncate">{s.candidate.label}</span>
                  </span>
                </span>
                {s.stage.candidates.length > 1 && (
                  <span className="rounded-sm bg-muted px-1.5 py-0.5 text-[11px] text-muted-foreground">
                    {s.stage.candidates.length} candidates
                  </span>
                )}
              </button>
            </li>
          ))}
        </ol>
      </section>

      {contextStages.length > 0 && (
        <section aria-labelledby="ctx-h">
          <h2 id="ctx-h" className="mb-2 font-sans text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Related places, not on a route
          </h2>
          <ul className="space-y-0.5">
            {contextStages.map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => onSelectStage(s.id)}
                  className={cn(
                    "w-full rounded-md px-2 py-1.5 text-left text-sm font-medium transition-colors hover:bg-accent",
                    selectedStageId === s.id && "bg-accent",
                  )}
                >
                  {s.name}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
