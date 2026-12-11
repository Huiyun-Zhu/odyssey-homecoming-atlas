import { Link, createFileRoute } from "@tanstack/react-router";
import { Legend } from "@/components/atlas/meta";

export const Route = createFileRoute("/method")({
  head: () => ({
    meta: [
      { title: "Method & sources — Nostoi Atlas" },
      { name: "description", content: "How the Nostoi Atlas chooses places, builds routes and separates what the text names from what scholars infer." },
      { property: "og:title", content: "Method & sources — Nostoi Atlas" },
      { property: "og:description", content: "How the atlas chooses places, builds routes and marks the limits of its evidence." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Method,
});

const sections: { title: string; body: string }[] = [
  {
    title: "One dataset, two outputs",
    body: "The atlas and the written report draw on the same mapping work: for each hero, the places, coordinates, passages, hypotheses and evidence. The atlas lets readers explore and compare. The report explains how places were chosen, how routes were built, how distances and sailing times compare, and where the conclusions stop.",
  },
  {
    title: "Narrative stops and candidate locations",
    body: "Each stop in a hero's story is one narrative node. When scholars place the same stop on different islands, the candidates hang under that node, so they can be switched or compared without changing the story. A scholar who reconstructs a whole voyage appears as a selectable route. A study that discusses a single site appears only as a candidate under its stop.",
  },
  {
    title: "What the lines mean",
    body: "Markers locate places. Lines reconstruct movement between them and are drawing aids: they follow open water roughly and are not measured tracks. A solid line joins two places the text names. A dashed line is inferred. A dotted line is an overland link, such as the road from a harbour to an inland citadel.",
  },
  {
    title: "Distances and sailing times",
    body: "Distances quoted in the atlas come from the report. Some are great-circle distances between mapped points; others are lengths on a 0.025° sea grid built from modern land polygons. Speeds are conditional on assumed hours under way. The models leave out wind, currents and Late Bronze Age shoreline change.",
  },
  {
    title: "Gazetteers and coordinates",
    body: "Places are identified with the Pleiades and ToposText gazetteers where records exist. Coordinates shown in the atlas are approximate working values and some points are explicit proxies, for example a town standing for an island area. A place without coordinates is kept without a map point: that records uncertainty rather than a failed map. The same holds for regional readings, literary parallels and research notes, which appear as cards under their stop but carry no pin.",
  },
  {
    title: "Limits",
    body: "The Odyssey took shape centuries after the period in which its stories are set. A local cult, an altar or a harbour that fits a description shows how a story became rooted in a place, or that a landing was practicable. It does not show that a voyage happened there. Every candidate in the atlas therefore states how far its evidence goes.",
  },
];

function Method() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="border-b border-border px-4 py-2.5">
        <Link to="/" className="inline-block">
          <span className="block font-display text-2xl font-semibold leading-none">Nostoi Atlas</span>
          <span className="block text-[11px] uppercase tracking-wider text-muted-foreground">Mapping the return from Troy</span>
        </Link>
      </header>
      <main className="mx-auto max-w-3xl px-5 py-10">
        <h1 className="text-4xl font-semibold">Method &amp; sources</h1>
        <p className="mt-3 text-muted-foreground">How to read the map, and what it can and cannot show.</p>
        <div className="mt-8 space-y-8">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="text-2xl font-semibold">{s.title}</h2>
              <p className="mt-2 leading-relaxed">{s.body}</p>
            </section>
          ))}
          <section>
            <h2 className="text-2xl font-semibold">Legend</h2>
            <div className="mt-3 max-w-xs"><Legend /></div>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">Report chapter structure</h2>
            <ol className="mt-2 list-decimal space-y-1 pl-5 leading-relaxed">
              <li>The text and an overview of the return</li>
              <li>Known places</li>
              <li>Candidate locations and evidence</li>
              <li>Route and distance comparison</li>
              <li>Conclusion and limits</li>
            </ol>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">Principal sources</h2>
            <p className="mt-2 leading-relaxed">
              Homer, Iliad and Odyssey, trans. A. T. Murray; Strabo, Geography; Thucydides; Herodotus; Pausanias; Pindar,
              Pythian 11; Pseudo-Apollodorus, Epitome; Victor Bérard, Les Phéniciens et l'Odyssée (1903); Armin Wolf,
              Homers Reise (2009), via M. Kirschbaum's review; M. L. West, “Odysseus re-routed”; Samuel Butler, The
              Authoress of the Odyssey; W. Dörpfeld, Alt-Ithaka; Gregory Nagy, “A poetics of sisterly affect”; Velleius Paterculus; Aeschylus, Agamemnon; Martin P. Nilsson; Richard Hope Simpson, Mycenaean Greece and Homeric Tradition;
              Tartaron et al. on Kalamianos; Pylos Regional Archaeological Project. Full references are in the report
              bibliography. Base map © OpenStreetMap contributors.
            </p>
          </section>
        </div>
        <p className="mt-10">
          <Link to="/" className="font-medium text-primary underline underline-offset-4">Back to the atlas</Link>
        </p>
      </main>
    </div>
  );
}
