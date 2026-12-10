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

  it("draws no line to an unlocated place", () => {
    const ajax = heroes.find((h) => h.id === "ajax")!;
    const r = ajax.routes.find((x) => x.id === "unlocated")!;
    expect(resolveRoute(ajax, r).segments).toHaveLength(0);
  });
});
