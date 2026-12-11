import type { EvidenceType, PlaceKind } from "@/data/types";
import { cn } from "@/lib/utils";

export const KIND_LABEL: Record<PlaceKind, string> = {
  named: "Named in the text",
  conjectural: "Conjectural location",
  proxy: "Modelling proxy",
  unlocated: "No map point",
};

export const EVIDENCE_LABEL: Record<EvidenceType, string> = {
  text: "Ancient text",
  archaeology: "Archaeology",
  geography: "Geography",
  tradition: "Local tradition",
  scholarship: "Scholarship",
};

/** The same glyph used for markers on the map. */
export function KindGlyph({ kind, className }: { kind: PlaceKind; className?: string }) {
  if (kind === "unlocated") {
    return <span className={cn("inline-block size-3 shrink-0 rounded-full border border-dashed border-muted-foreground", className)} />;
  }
  return (
    <span
      className={cn(
        "inline-block size-3 shrink-0 border-2 border-(--hc)",
        kind === "named" && "rounded-full bg-(--hc)",
        kind === "conjectural" && "rounded-full bg-card",
        kind === "proxy" && "rounded-[2px] border-dashed bg-card",
        className,
      )}
    />
  );
}

export function LineSample({ style }: { style: "attested" | "inferred" | "overland" }) {
  return (
    <svg width="34" height="8" aria-hidden className="shrink-0">
      <line
        x1="2"
        y1="4"
        x2="32"
        y2="4"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        {...(style === "inferred" ? { strokeDasharray: "6 6" } : style === "overland" ? { strokeDasharray: "1 5" } : {})}
      />
    </svg>
  );
}

export function Legend() {
  return (
    <div className="hero-menelaus rounded-md border border-border bg-card/95 p-3 text-xs text-foreground shadow-sm">
      <p className="mb-2 font-semibold uppercase tracking-wider text-muted-foreground">Legend</p>
      <ul className="space-y-1.5">
        <li className="flex items-center gap-2"><KindGlyph kind="named" /> Place named in the text</li>
        <li className="flex items-center gap-2"><KindGlyph kind="conjectural" /> Conjectural location</li>
        <li className="flex items-center gap-2"><KindGlyph kind="proxy" /> Modelling proxy</li>
        <li className="flex items-center gap-2 text-(--hc)"><LineSample style="attested" /><span className="text-foreground">Leg between named places</span></li>
        <li className="flex items-center gap-2 text-(--hc)"><LineSample style="inferred" /><span className="text-foreground">Inferred leg</span></li>
        <li className="flex items-center gap-2 text-(--hc)"><LineSample style="overland" /><span className="text-foreground">Overland link</span></li>
      </ul>
    </div>
  );
}
