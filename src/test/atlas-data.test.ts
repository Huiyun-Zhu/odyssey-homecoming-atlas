import { describe, expect, it } from "vitest";
import { heroes } from "@/data";
import { resolveRoute } from "@/lib/atlas";

describe("atlas data", () => {
  it("covers exactly the six heroes of the project brief, without Philoctetes", () => {
    expect(heroes.map((h) => h.id)).toEqual(["odysseus", "agamemnon", "nestor", "diomedes", "menelaus", "ajax"]);
  });

  it("resolves every stop of every route to a stage and candidate", () => {
    for (const h of heroes) {
      expect(h.routes.length).toBeGreaterThan(0);
      for (const r of h.routes) expect(() => resolveRoute(h, r)).not.toThrow();
    }
  });

  it("draws a leg between two text-named places as attested and any other as inferred", () => {
    const nestor = heroes.find((h) => h.id === "nestor")!;
    const { segments } = resolveRoute(nestor, nestor.routes[0]!);
    expect(segments[0]!.style).toBe("attested"); // Troy → Tenedos
    expect(segments.at(-2)!.style).toBe("inferred"); // Sounion → Romanou
    expect(segments.at(-1)!.style).toBe("overland"); // Romanou → palace
  });

  it("keeps candidate ids and passage citations unique within each narrative stop, and pins only located kinds", () => {
    for (const h of heroes) {
      for (const st of h.stages) {
        expect(st.candidates.length, `${h.id}/${st.id}`).toBeGreaterThan(0);
        expect(new Set(st.candidates.map((c) => c.id)).size, `${h.id}/${st.id}`).toBe(st.candidates.length);
        expect(new Set(st.passages.map((p) => p.cite)).size, `${h.id}/${st.id}`).toBe(st.passages.length);
        for (const c of st.candidates) expect(c.coords === null, `${h.id}/${st.id}/${c.id}`).toBe(c.kind === "unlocated");
      }
    }
  });

  it("gives Odysseus's return to Aeaea its own stop that reuses the first arrival's candidates", () => {
    const o = heroes.find((h) => h.id === "odysseus")!;
    const first = o.stages.find((s) => s.id === "aeaea")!;
    const second = o.stages.find((s) => s.id === "aeaea-return")!;
    expect(second.candidates.map((c) => c.id)).toEqual(first.candidates.map((c) => c.id));
    expect(second.passages[0]!.cite).not.toBe(first.passages[0]!.cite);
    for (const r of o.routes) {
      const order = r.stops.map((s) => s.stage);
      expect(order.indexOf("aeaea-return")).toBe(order.indexOf("nekyia") + 1);
      expect(order.filter((s) => s === "aeaea")).toHaveLength(1);
    }
  });

  it("draws no line to an unlocated place", () => {
    const ajax = heroes.find((h) => h.id === "ajax")!;
    const r = ajax.routes.find((x) => x.id === "unlocated")!;
    expect(resolveRoute(ajax, r).segments).toHaveLength(0);
  });
});
