import { Link, createFileRoute } from "@tanstack/react-router";
import { KindGlyph, Legend } from "@/components/atlas/meta";

export const Route = createFileRoute("/method")({
  head: () => ({
    meta: [
      { title: "Method & sources — Nostoi Atlas" },
      { name: "description", content: "How the Nostoi Atlas chooses places, builds routes and separates what the text names from what scholars infer." },
      { property: "og:title", content: "Method & sources — Nostoi Atlas" },
      { property: "og:description", content: "The atlas methodology, map legend and numbered principal sources." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Method,
});

// Only include bibliographic details recorded in the project's source material.
const sources: { author: string; year?: string; title: string; detail?: string }[] = [
  { author: "Homer", title: "Iliad", detail: "A. T. Murray, translator. Book 2, Catalogue of Ships." },
  { author: "Homer", title: "Odyssey", detail: "A. T. Murray, translator. Return narratives and geographical passages cited in the atlas." },
  { author: "Strabo", title: "Geography" },
  { author: "Thucydides", title: "History of the Peloponnesian War" },
  { author: "Herodotus", title: "Histories", detail: "Including 7.168.2–4 on the Corcyraeans and the Etesian winds." },
  { author: "Pausanias", title: "Description of Greece" },
  { author: "Pindar", title: "Pythian 11" },
  { author: "Pseudo-Apollodorus", title: "Epitome", detail: "Including 6.5–6 and 6.29." },
  { author: "Velleius Paterculus", title: "Roman History" },
  { author: "Aeschylus", title: "Agamemnon" },
  { author: "Philostratus", title: "On Heroes", detail: "31.4–11: Ajax and the Locrian commemorative tradition." },
  { author: "Lycophron", title: "Alexandra", detail: "373–407: the Delian tradition associated with Ajax." },
  { author: "Bérard, V.", year: "1903", title: "Les Phéniciens et l’Odyssée" },
  { author: "Bérard, V.", year: "1902", title: "Les Origines de l’Odyssée", detail: "Part I, Calypso." },
  { author: "Wolf, A.", year: "2009", title: "Homers Reise", detail: "The atlas uses the reconstruction as reported in M. Kirschbaum’s review, pp. 232–236." },
  { author: "West, M. L.", year: "2016", title: "Odysseus re-routed", detail: "pp. 13–23." },
  { author: "Butler, S.", title: "The Authoress of the Odyssey", detail: "Especially chapters IX–X." },
  { author: "Dörpfeld, W.", year: "1927", title: "Alt-Ithaka" },
  { author: "Nagy, G.", title: "A poetics of sisterly affect", detail: "Especially §§51–67, 87 and 95–109." },
  { author: "Nilsson, M. P.", title: "The Mycenaean Origin of Greek Mythology", detail: "pp. 71–72: the proposed repair of Agamemnon’s return passage." },
  { author: "Hope Simpson, R.", title: "Mycenaean Greece and Homeric Tradition" },
  { author: "Hope Simpson, R.", title: "The Catalogue of the Ships in the Iliad" },
  { author: "Tartaron et al.", year: "2011", title: "Study of Kalamianos and the Saronic harbours", detail: "Descriptive label; the atlas cites p. 628. See the report bibliography for the full article reference." },
  { author: "Pylos Regional Archaeological Project", title: "Archaeological survey and research", detail: "Project materials used for the Pylos region." },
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
        <p className="mt-3 text-muted-foreground">Methodology, map symbols and principal sources.</p>
        <div className="mt-8 space-y-8">
          <section>
            <h2 className="text-2xl font-semibold">Methodology</h2>
            <p className="mt-2 leading-relaxed">Starting with the Catalogue of Ships in Book II of the Iliad, we identify each hero’s homeland and trace the stages of his return from Troy through the ancient sources. We then examine competing geographical interpretations proposed by ancient and modern scholars, drawing on geographical features, cultural practices and archaeological evidence to assess the plausibility of each proposed location. For each reconstruction, we estimate sailing distances between successive stops using great-circle calculations and compare them with the travel times recorded in the texts to evaluate the feasibility of the proposed routes.</p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">Legend</h2>
            <div className="mt-3 max-w-xs"><Legend /></div>
            <div className="hero-menelaus mt-4 rounded-md border border-border bg-card p-4 text-sm">
              <p className="font-semibold">Additional map and sidebar symbols</p>
              <ul className="mt-3 space-y-3">
                <li className="flex items-center gap-3"><KindGlyph kind="unlocated" /><span>No map point — an unlocated place, regional reading or research note.</span></li>
                <li className="flex items-center gap-3"><span aria-hidden="true" className="flex size-5 shrink-0 items-center justify-center rounded-full bg-(--hc) text-[11px] font-semibold text-primary-foreground">1</span><span>Numbered marker — the stop’s order on the selected route.</span></li>
                <li className="flex items-center gap-3"><span aria-hidden="true" className="size-4 shrink-0 rounded-full border-2 border-(--hc) outline-3 outline-offset-2 outline-(--hc)"></span><span>Highlighted marker — the currently selected candidate.</span></li>
                <li>Smaller markers show alternative candidates or related places outside the selected route; their shape still indicates the place type.</li>
                <li>Marker and line colours identify the hero, matching the hero selector on the atlas.</li>
              </ul>
            </div>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">Principal sources</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Numbered bibliography in author–title format, with dates and passage references where recorded. Numbers identify entries in this list, not footnotes in the atlas. Complete edition and publication details are in the report bibliography.
            </p>
            <ol aria-label="Principal sources" className="mt-5 list-decimal space-y-4 pl-7 leading-relaxed marker:font-semibold marker:text-muted-foreground">
              {sources.map((source) => (
                <li key={`${source.author}-${source.title}`} className="pl-2">
                  <span className="font-medium">{source.author}.</span>{source.year ? ` (${source.year}).` : ""}{" "}
                  <cite className="italic">{source.title}</cite>.
                  {source.detail && <span className="mt-1 block text-sm text-muted-foreground">{source.detail}</span>}
                </li>
              ))}
            </ol>
            <p className="mt-6 border-t border-border pt-4 text-sm text-muted-foreground">Gazetteers: Pleiades and ToposText. Base map © OpenStreetMap contributors.</p>
          </section>
        </div>
        <p className="mt-10">
          <Link to="/" className="font-medium text-primary underline underline-offset-4">Back to the atlas</Link>
        </p>
      </main>
    </div>
  );
}
