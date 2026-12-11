export type LatLng = [number, number];

/** How a place is anchored: named in the text and securely identified, a scholar's conjecture, a modelling proxy, or unpinned (unlocated places, regional readings, literary parallels and research notes; coords null). */
export type PlaceKind = "named" | "conjectural" | "proxy" | "unlocated";
export type EvidenceType = "text" | "archaeology" | "geography" | "tradition" | "scholarship";
export type LegStyle = "attested" | "inferred" | "overland";

export interface Evidence {
  type: EvidenceType;
  text: string;
}

export interface Candidate {
  id: string;
  label: string;
  modern?: string;
  coords: LatLng | null;
  kind: PlaceKind;
  proposer: string;
  evidence: Evidence[];
  /** How far the evidence goes. */
  limits: string;
}

export interface Passage {
  text: string;
  cite: string;
  /** Short label shown above the quotation when it is not the hero's own Homeric narrative (related passage, later source, reading note). */
  note?: string;
}

/** A narrative node: one stop in the story, with one or more candidate locations. */
export interface Stage {
  id: string;
  name: string;
  summary: string;
  passages: Passage[];
  candidates: Candidate[];
}

export interface RouteStop {
  stage: string;
  candidate: string;
  /** Intermediate sea waypoints for the leg arriving at this stop (drawing aid only). */
  via?: LatLng[];
  /** Style of the leg arriving at this stop; defaults to attested when both ends are named places. */
  leg?: LegStyle;
  /** The text gives the arrival but no course: no line is drawn to this stop. */
  noLeg?: boolean;
  /** Overland crossing made after this stop; the next leg starts from here. */
  overlandTo?: LatLng;
}

export interface Metric {
  label: string;
  value: string;
}

export interface Route {
  id: string;
  name: string;
  proposer: string;
  description: string;
  stops: RouteStop[];
  metrics?: Metric[];
}

export interface Hero {
  id: string;
  name: string;
  epithet: string;
  summary: string;
  note?: string;
  stages: Stage[];
  /** First route is the default. */
  routes: Route[];
}

export const T = (text: string): Evidence => ({ type: "text", text });
export const A = (text: string): Evidence => ({ type: "archaeology", text });
export const G = (text: string): Evidence => ({ type: "geography", text });
export const L = (text: string): Evidence => ({ type: "tradition", text });
export const S = (text: string): Evidence => ({ type: "scholarship", text });
