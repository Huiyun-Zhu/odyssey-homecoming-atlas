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
    const r = {
      id: "unlocated-test", name: "Unlocated test", proposer: "Test", description: "",
      stops: [{ stage: "start", candidate: "bozcaada" }, { stage: "gyrae", candidate: "unlocated" }],
    };
    expect(resolveRoute(ajax, r).segments).toHaveLength(0);
  });

  it("gives every deployed Nestor and Diomedes route stop a primary passage", () => {
    for (const id of ["nestor", "diomedes"]) {
      const hero = heroes.find((h) => h.id === id)!;
      const routeStageIds = new Set(hero.routes.flatMap((r) => r.stops.map((s) => s.stage)));
      for (const stageId of routeStageIds) {
        const stage = hero.stages.find((s) => s.id === stageId)!;
        expect(stage.passages.length, `${id}/${stageId}`).toBeGreaterThan(0);
        expect(stage.passages[0]!.text.length, `${id}/${stageId}`).toBeGreaterThan(100);
      }
    }
  });

  it("keeps Nestor's four routes and 25 entries while separating references, namesakes and coastal proxies", () => {
    const nestor = heroes.find((h) => h.id === "nestor")!;
    expect(nestor.routes).toHaveLength(4);
    expect(nestor.routes.reduce((n, r) => n + r.stops.length, 0)).toBe(25);
    const lesbos = nestor.stages.find((s) => s.id === "lesbos")!;
    for (const id of ["chios", "psyria", "mimas"]) {
      const candidate = lesbos.candidates.find((c) => c.id === id)!;
      expect(candidate.coords).toBeNull();
      expect(candidate.kind).toBe("unlocated");
    }
    const pylos = nestor.stages.find((s) => s.id === "pylos")!;
    expect(pylos.candidates.find((c) => c.id === "eleian-pylos")!.coords).toEqual([37.899734, 21.518025]);
    expect(pylos.candidates.find((c) => c.id === "triphylian-pylos")!.coords).toBeNull();
    const kakovatos = nestor.routes.find((r) => r.id === "kakovatos")!.stops.at(-1)!;
    expect(kakovatos.candidate).toBe("kakovatos-approach");
    expect(kakovatos.overlandTo).toEqual([37.455, 21.65]);
  });

  it("keeps Diomedes's two routes and 12 entries while adding the supplement's contextual candidates", () => {
    const diomedes = heroes.find((h) => h.id === "diomedes")!;
    expect(diomedes.routes).toHaveLength(2);
    expect(diomedes.routes.reduce((n, r) => n + r.stops.length, 0)).toBe(12);
    const landing = diomedes.stages.find((s) => s.id === "landing")!;
    expect(landing.candidates.find((c) => c.id === "temenion")!.coords).toBeNull();
    expect(diomedes.stages.find((s) => s.id === "argos")!.candidates.some((c) => c.id === "tiryns")).toBe(true);
    expect(diomedes.stages.find((s) => s.id === "daunia")!.passages[0]!.cite).toContain("Virgil, Aeneid 11.245–247");
    expect(diomedes.stages.filter((s) => ["adriatic-traditions", "later-alternatives"].includes(s.id))).toHaveLength(2);
  });

  it("ends both Menelaus routes at Lacedaemon without drawing a line for the unspecified crossing from Egypt", () => {
    const m = heroes.find((h) => h.id === "menelaus")!;
    expect(m.routes).toHaveLength(2);
    const sparta = m.stages.find((s) => s.id === "lacedaemon")!.candidates.find((c) => c.id === "sparta")!;
    const pharos = m.stages.find((s) => s.id === "pharos")!.candidates[0]!;
    for (const r of m.routes) {
      expect(r.stops.slice(-3).map((s) => s.stage)).toEqual(["pharos", "nile", "lacedaemon"]);
      const { segments } = resolveRoute(m, r);
      expect(segments.at(-1)!.coords.at(-1)).toEqual(pharos.coords);
      expect(segments.some((s) => s.coords.some((c) => c === sparta.coords))).toBe(false);
      for (const stop of r.stops) expect(m.stages.find((s) => s.id === stop.stage)!.passages.length, stop.stage).toBeGreaterThan(0);
    }
    expect(m.routes[0]!.stops.some((s) => s.stage === "crete")).toBe(false);
    expect(m.stages.find((s) => s.id === "crete-wreck")!.candidates[0]!.id).toBe("kommos");
  });

  it("keeps Ajax's first two hypotheses only, with the added Gyrae and burial variants off the sailing lines", () => {
    const ajax = heroes.find((h) => h.id === "ajax")!;
    expect(ajax.routes.map((r) => r.id)).toEqual(["euboea", "tenos"]);
    expect(ajax.routes.reduce((n, r) => n + r.stops.length, 0)).toBe(4);
    const gyrae = ajax.stages.find((s) => s.id === "gyrae")!;
    expect(gyrae.passages[0]!.cite).toContain("Odyssey 4.499–511");
    for (const id of ["andros-tenos", "mykonos-delos-waters", "unlocated"]) expect(gyrae.candidates.find((c) => c.id === id)!.coords).toBeNull();
    expect(ajax.stages.find((s) => s.id === "mykonos")!.candidates.map((c) => c.id)).toEqual(["mykonos", "delos", "locrian-rite"]);
    expect(ajax.stages.find((s) => s.id === "opous")!.candidates.some((c) => c.id === "kynos")).toBe(true);
    for (const r of ajax.routes) expect(r.stops.some((s) => ["mykonos", "opous"].includes(s.stage))).toBe(false);
  });
});
