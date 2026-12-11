import type { Candidate, Hero, LatLng, LegStyle, Route, Stage } from "@/data/types";

export interface ResolvedStop {
  order: number;
  stage: Stage;
  candidate: Candidate;
}

export interface Segment {
  coords: LatLng[];
  style: LegStyle;
}

export function findStage(hero: Hero, stageId: string | undefined): Stage | undefined {
  return hero.stages.find((s) => s.id === stageId);
}

export function findCandidate(stage: Stage, candidateId: string | undefined): Candidate | undefined {
  return stage.candidates.find((c) => c.id === candidateId);
}

/** Resolves a route into its ordered stops and drawable segments. Unlocated stops and stops marked noLeg produce no arriving segment. */
export function resolveRoute(hero: Hero, route: Route): { stops: ResolvedStop[]; segments: Segment[] } {
  const stops: ResolvedStop[] = [];
  const segments: Segment[] = [];
  let prev: { coords: LatLng; named: boolean } | null = null;

  route.stops.forEach((stop, i) => {
    const stage = findStage(hero, stop.stage);
    const candidate = stage ? findCandidate(stage, stop.candidate) : undefined;
    if (!stage || !candidate) {
      throw new Error(`Route ${hero.id}/${route.id} references unknown ${stop.stage}/${stop.candidate}`);
    }
    stops.push({ order: i + 1, stage, candidate });
    if (!candidate.coords) return;

    const named = candidate.kind === "named";
    if (prev && !stop.noLeg) {
      const style: LegStyle = stop.leg ?? (prev.named && named ? "attested" : "inferred");
      segments.push({ coords: [prev.coords, ...(stop.via ?? []), candidate.coords], style });
    }
    prev = { coords: candidate.coords, named };
    if (stop.overlandTo) {
      segments.push({ coords: [candidate.coords, stop.overlandTo], style: "overland" });
      prev = { coords: stop.overlandTo, named: false };
    }
  });

  return { stops, segments };
}
