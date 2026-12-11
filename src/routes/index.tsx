import { ClientOnly, Link, createFileRoute } from "@tanstack/react-router";
import { Suspense, lazy, useMemo } from "react";
import { z } from "zod";
import { heroes } from "@/data";
import type { LatLng } from "@/data/types";
import { findCandidate, findStage, resolveRoute } from "@/lib/atlas";
import { cn } from "@/lib/utils";
import type { MapFocus, MapLine, MapMarker } from "@/components/atlas/AtlasMap";
import { HeroSidebar, OverviewSidebar } from "@/components/atlas/Sidebar";
import { StageCard } from "@/components/atlas/StageCard";
import { Legend } from "@/components/atlas/meta";

const AtlasMap = lazy(() => import("@/components/atlas/AtlasMap"));

const searchSchema = z.object({
  hero: z.string().optional(),
  route: z.string().optional(),
  stage: z.string().optional(),
  cand: z.string().optional(),
  compare: z.boolean().optional(),
});

export const Route = createFileRoute("/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Nostoi Atlas — Mapping the Return from Troy" },
      { name: "description", content: "Follow six heroes home from Troy on an interactive map, switch between scholars' route reconstructions and inspect the evidence for every landfall." },
      { property: "og:title", content: "Nostoi Atlas — Mapping the Return from Troy" },
      { property: "og:description", content: "Follow six heroes home from Troy, switch between route reconstructions and inspect the evidence for every landfall." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const MEDITERRANEAN: LatLng[] = [
  [31, -6],
  [45, 34],
];

function Index() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();

  const hero = heroes.find((h) => h.id === search.hero);
  const route = hero ? (hero.routes.find((r) => r.id === search.route) ?? hero.routes[0]) : undefined;
  const stage = hero ? findStage(hero, search.stage) : undefined;
  const compare = search.compare === true;

  const view = useMemo(() => {
    if (!hero || !route) {
      const lines: MapLine[] = [];
      const markers: MapMarker[] = [];
      for (const h of heroes) {
        const r = h.routes[0];
        if (!r) continue;
        const res = resolveRoute(h, r);
        res.segments.forEach((s, i) => lines.push({ id: `${h.id}-${i}`, heroId: h.id, coords: s.coords, style: s.style }));
        const seen = new Set<string>();
        for (const s of res.stops) {
          if (!s.candidate.coords || seen.has(s.stage.id)) continue;
          seen.add(s.stage.id);
          markers.push({
            id: `${h.id}-${s.stage.id}`,
            heroId: h.id,
            stageId: s.stage.id,
            candidateId: s.candidate.id,
            coords: s.candidate.coords,
            kind: s.candidate.kind,
            label: `${s.stage.name} (${h.name})`,
            state: "small",
            showLabel: false,
          });
        }
      }
      const focus: MapFocus = { key: "overview", points: MEDITERRANEAN, mode: "fit" };
      return { lines, markers, focus, resolved: undefined, contextStages: [], active: undefined, routeCandidateId: undefined };
    }

    const resolved = resolveRoute(hero, route);
    const routeCandidate = stage ? resolved.stops.find((s) => s.stage.id === stage.id)?.candidate : undefined;
    const active = stage ? (findCandidate(stage, search.cand) ?? routeCandidate ?? stage.candidates[0]) : undefined;

    const lines: MapLine[] = resolved.segments.map((s, i) => ({ id: `${route.id}-${i}`, heroId: hero.id, coords: s.coords, style: s.style }));
    const markers: MapMarker[] = [];
    const shown = new Set<string>();
    const routePoints: LatLng[] = resolved.segments.flatMap((s) => s.coords);

    // A place the route visits twice (two narrative nodes, one location) gets one marker: the first visit's, or the selected node's.
    const markerAt = new Map<string, number>();
    for (const s of resolved.stops) {
      const key = `${s.stage.id}/${s.candidate.id}`;
      if (!s.candidate.coords || shown.has(key)) continue;
      shown.add(key);
      routePoints.push(s.candidate.coords);
      const isActive = stage?.id === s.stage.id && active?.id === s.candidate.id;
      const at = markerAt.get(s.candidate.coords.join(","));
      if (at !== undefined && stage?.id !== s.stage.id) continue;
      if (at === undefined) markerAt.set(s.candidate.coords.join(","), markers.length);
      const marker: MapMarker = {
        id: key,
        heroId: hero.id,
        stageId: s.stage.id,
        candidateId: s.candidate.id,
        coords: s.candidate.coords,
        kind: s.candidate.kind,
        label: s.candidate.label,
        number: s.order,
        state: isActive ? "active" : "normal",
        showLabel: isActive || (compare && stage?.id === s.stage.id),
      };
      if (at === undefined) markers.push(marker);
      else markers[at] = marker;
    }

    const usedStages = new Set(hero.routes.flatMap((r) => r.stops.map((s) => s.stage)));
    const contextStages = hero.stages.filter((s) => !usedStages.has(s.id));
    for (const s of contextStages) {
      for (const c of s.candidates) {
        if (!c.coords) continue;
        shown.add(`${s.id}/${c.id}`);
        const isActive = stage?.id === s.id && active?.id === c.id;
        markers.push({
          id: `${s.id}/${c.id}`,
          heroId: hero.id,
          stageId: s.id,
          candidateId: c.id,
          coords: c.coords,
          kind: c.kind,
          label: c.label,
          state: isActive ? "active" : "context",
          showLabel: isActive || (compare && stage?.id === s.id),
        });
      }
    }

    if (stage && active) {
      for (const c of stage.candidates) {
        const key = `${stage.id}/${c.id}`;
        if (!c.coords || shown.has(key)) continue;
        if (!compare && c.id !== active.id) continue;
        markers.push({
          id: key,
          heroId: hero.id,
          stageId: stage.id,
          candidateId: c.id,
          coords: c.coords,
          kind: c.kind,
          label: c.label,
          state: c.id === active.id ? "active" : "normal",
          showLabel: true,
        });
      }
    }

    let focus: MapFocus;
    if (stage && compare) {
      const pts = stage.candidates.flatMap((c) => (c.coords ? [c.coords] : []));
      focus = { key: `${hero.id}/${stage.id}/compare`, points: pts, mode: "fit" };
    } else if (stage && active?.coords) {
      focus = { key: `${hero.id}/${route.id}/${stage.id}/${active.id}`, points: [active.coords], mode: "reveal" };
    } else {
      focus = { key: `${hero.id}/${route.id}`, points: routePoints.length > 0 ? routePoints : MEDITERRANEAN, mode: "fit" };
    }

    return { lines, markers, focus, resolved, contextStages, active, routeCandidateId: routeCandidate?.id };
  }, [hero, route, stage, search.cand, compare]);

  const selectHero = (id: string | undefined) => navigate({ to: ".", search: id ? { hero: id } : {} });
  const selectRoute = (id: string) =>
    navigate({ to: ".", search: (prev) => ({ hero: prev.hero, route: id, ...(prev.stage ? { stage: prev.stage } : {}) }) });
  const selectStage = (stageId: string, cand?: string) =>
    navigate({
      to: ".",
      search: (prev) => ({
        hero: prev.hero,
        ...(prev.route ? { route: prev.route } : {}),
        stage: stageId,
        ...(cand ? { cand } : {}),
        ...(prev.compare && prev.stage === stageId ? { compare: true } : {}),
      }),
    });

  return (
    <div className="flex h-dvh flex-col bg-background text-foreground">
      <header className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-border px-4 py-2.5">
        <button type="button" onClick={() => selectHero(undefined)} className="text-left">
          <span className="block font-display text-2xl font-semibold leading-none">Nostoi Atlas</span>
          <span className="block text-[11px] uppercase tracking-wider text-muted-foreground">Mapping the return from Troy</span>
        </button>
        <nav aria-label="Heroes" className="flex min-w-0 flex-1 flex-wrap items-center gap-1">
          <button
            type="button"
            aria-pressed={!hero}
            onClick={() => selectHero(undefined)}
            className={cn("rounded-sm px-2.5 py-1.5 text-sm font-medium transition-colors", !hero ? "bg-primary text-primary-foreground" : "hover:bg-accent")}
          >
            All heroes
          </button>
          {heroes.map((h) => {
            const on = hero?.id === h.id;
            return (
              <button
                key={h.id}
                type="button"
                aria-pressed={on}
                onClick={() => selectHero(h.id)}
                className={cn(
                  `hero-${h.id}`,
                  "flex items-center gap-1.5 rounded-sm border px-2.5 py-1.5 text-sm font-medium transition-colors",
                  on ? "border-(--hc) bg-card" : "border-transparent hover:bg-accent",
                )}
              >
                <span className="size-2 rounded-full bg-(--hc)" />
                {h.name}
              </button>
            );
          })}
        </nav>
        <Link to="/method" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
          Method &amp; sources
        </Link>
      </header>

      <div className="flex min-h-0 flex-1 flex-col-reverse lg:flex-row">
        <aside key={hero?.id ?? "overview"} className="min-h-0 flex-1 overflow-y-auto border-border lg:w-[360px] lg:flex-none lg:border-r">
          {hero && route && view.resolved ? (
            <HeroSidebar
              hero={hero}
              route={route}
              stops={view.resolved.stops}
              contextStages={view.contextStages}
              selectedStageId={stage?.id}
              onSelectRoute={selectRoute}
              onSelectStage={(id) => selectStage(id)}
            />
          ) : (
            <OverviewSidebar heroes={heroes} onSelectHero={selectHero} />
          )}
        </aside>

        <main className="relative h-[52dvh] shrink-0 border-b border-border lg:h-auto lg:min-w-0 lg:flex-1 lg:border-b-0">
          <ClientOnly fallback={<div className="h-full w-full bg-muted" />}>
            <Suspense fallback={<div className="h-full w-full bg-muted" />}>
              <AtlasMap
                lines={view.lines}
                markers={view.markers}
                focus={view.focus}
                overview={!hero}
                cardOpen={Boolean(stage)}
                onMarkerClick={(m) => {
                  if (!hero) navigate({ to: ".", search: { hero: m.heroId, stage: m.stageId } });
                  else selectStage(m.stageId, m.candidateId);
                }}
                onLineClick={(id) => selectHero(id)}
              />
            </Suspense>
          </ClientOnly>

          <div className="pointer-events-none absolute bottom-6 left-3 z-[500] hidden sm:block">
            <Legend />
          </div>

          {hero && route && stage && view.active && (
            <div className="absolute inset-x-2 bottom-2 top-2 z-[600] flex items-start lg:left-auto lg:right-3 lg:top-3 lg:bottom-3 lg:w-[390px]">
              <StageCard
                hero={hero}
                stage={stage}
                route={route}
                active={view.active}
                routeCandidateId={view.routeCandidateId}
                compare={compare}
                onSelectCandidate={(id) => selectStage(stage.id, id)}
                onToggleCompare={() =>
                  navigate({
                    to: ".",
                    search: (prev) => {
                      const { compare: was, ...rest } = prev;
                      return was ? rest : { ...rest, compare: true };
                    },
                  })
                }
                onSwitchRoute={(id) => navigate({ to: ".", search: (prev) => ({ ...prev, route: id }) })}
                onClose={() =>
                  navigate({ to: ".", search: (prev) => ({ hero: prev.hero, ...(prev.route ? { route: prev.route } : {}) }) })
                }
              />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
