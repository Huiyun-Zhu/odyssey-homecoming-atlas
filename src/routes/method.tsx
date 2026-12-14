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

// APA 7 references supplied in Nostoi_APA7_References.docx, in document order.
const sources = [
  <>{"Aeschylus. (1926). "}<i>{"Agamemnon"}</i>{" (H. W. Smyth, Trans.). William Heinemann; G. P. Putnam’s Sons. (Original work published 458 B.C.E.)"}</>,
  <>{"Bérard, V. (1902). Les origines de l’Odyssée. I. Kalypso [The origins of the Odyssey. I. Calypso]. "}<i>{"Revue des Deux Mondes, 9"}</i>{"(2), 327–356. "}<a href={"https://fr.wikisource.org/wiki/Les_Origines_de_l’Odyssée/01"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">{"https://fr.wikisource.org/wiki/Les_Origines_de_l’Odyssée/01"}</a></>,
  <>{"Bérard, V. (1903). "}<i>{"Les Phéniciens et l’Odyssée"}</i>{" [The Phoenicians and the Odyssey] (Vol. 2). Armand Colin."}</>,
  <>{"Butler, S. (1922). "}<i>{"The authoress of the Odyssey: Where and when she wrote, who she was, the use she made of the Iliad, and how the poem grew under her hands"}</i>{". E. P. Dutton & Company. "}<a href={"https://www.gutenberg.org/ebooks/49324"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">{"https://www.gutenberg.org/ebooks/49324"}</a>{" (Original work published 1897)"}</>,
  <>{"Dörpfeld, W. (1927). "}<i>{"Alt-Ithaka: Ein Beitrag zur Homer-Frage. Studien und Ausgrabungen auf der Insel Leukas-Ithaka"}</i>{" [Ancient Ithaca: A contribution to the Homeric question. Studies and excavations on the island of Leukas-Ithaca] (P. Goessler, Ed., Vol. 2). Verlag Richard Uhde. "}<a href={"https://doi.org/10.11588/diglit.5423"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">{"https://doi.org/10.11588/diglit.5423"}</a></>,
  <>{"Herodotus. (1922). "}<i>{"The histories"}</i>{" (A. D. Godley, Trans., Vol. 3). William Heinemann; G. P. Putnam’s Sons. (Original work published ca. 425 B.C.E.)"}</>,
  <>{"Homer. (1919). "}<i>{"The Odyssey"}</i>{" (A. T. Murray, Trans., Vols. 1–2). William Heinemann; G. P. Putnam’s Sons. (Original work published ca. 8th–7th century B.C.E.)"}</>,
  <>{"Homer. (1924). "}<i>{"The Iliad"}</i>{" (A. T. Murray, Trans., Vol. 1). William Heinemann; G. P. Putnam’s Sons. (Original work published ca. 8th–7th century B.C.E.)"}</>,
  <>{"Hope Simpson, R. (2018). "}<i>{"Mycenaean Greece and Homeric tradition"}</i>{". Queen’s University. "}<a href={"https://ecampusontario.pressbooks.pub/mycenaeangreeceandhomerictradition/"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">{"https://ecampusontario.pressbooks.pub/mycenaeangreeceandhomerictradition/"}</a></>,
  <>{"Kirschbaum, M. (2009). [Review of the book "}<i>{"Homers Reise: Auf den Spuren des Odysseus"}</i>{", by A. Wolf]. "}<i>{"Journal für Kunstgeschichte, 13"}</i>{"(4), 231–237. "}<a href={"https://journals.ub.uni-heidelberg.de/index.php/jfk/article/view/33198/26883"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">{"https://journals.ub.uni-heidelberg.de/index.php/jfk/article/view/33198/26883"}</a></>,
  <>{"Lycophron. (1921). "}<i>{"Alexandra"}</i>{" (A. W. Mair, Trans.). William Heinemann; G. P. Putnam’s Sons. (Original work published ca. 3rd–2nd century B.C.E.)"}</>,
  <>{"Nagy, G. (2015, September 8). "}<i>{"A poetics of sisterly affect in the Brothers Song and in other songs of Sappho"}</i>{". Center for Hellenic Studies, Harvard University. "}<a href={"https://nrs.harvard.edu/urn-3:hlnc.essay:NagyG.A_Poetics_of_Sisterly_Affect.2015"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">{"https://nrs.harvard.edu/urn-3:hlnc.essay:NagyG.A_Poetics_of_Sisterly_Affect.2015"}</a></>,
  <>{"Nilsson, M. P. (1932). "}<i>{"The Mycenaean origin of Greek mythology"}</i>{". University of California Press."}</>,
  <>{"Pausanias. (1918–1935). "}<i>{"Description of Greece"}</i>{" (W. H. S. Jones & H. A. Ormerod, Trans., Vols. 1–4). William Heinemann; G. P. Putnam’s Sons. (Original work published ca. 2nd century C.E.)"}</>,
  <>{"Philostratus. (2003). "}<i>{"On heroes"}</i>{" (J. K. B. Maclean & E. B. Aitken, Trans.). Society of Biblical Literature. (Original work published ca. 3rd century C.E.)"}</>,
  <>{"Pindar. (1874). "}<i>{"The extant odes of Pindar"}</i>{" (E. Myers, Trans.). Macmillan. (Original work published ca. 5th century B.C.E.)"}</>,
  <>{"Pseudo-Apollodorus. (1921). "}<i>{"The library"}</i>{" (J. G. Frazer, Trans., Vol. 2). William Heinemann; G. P. Putnam’s Sons. (Original work published ca. 2nd century C.E.)"}</>,
  <>{"Pylos Regional Archaeological Project. (n.d.). "}<i>{"The Pylos Regional Archaeological Project: Internet edition"}</i>{". University of Cincinnati. "}<a href={"https://classics.uc.edu/prap/"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">{"https://classics.uc.edu/prap/"}</a></>,
  <>{"Strabo. (1854–1857). "}<i>{"The geography of Strabo"}</i>{" (H. C. Hamilton & W. Falconer, Trans., Vols. 1–3). Henry G. Bohn. (Original work published ca. 23 C.E.)"}</>,
  <>{"Tartaron, T. F., Pullen, D. J., Dunn, R. K., Tzortzopoulou-Gregory, L., Dill, A., & Boyce, J. I. (2011). The Saronic Harbors Archaeological Research Project (SHARP): Investigations at Mycenaean Kalamianos, 2007–2009. "}<i>{"Hesperia: The Journal of the American School of Classical Studies at Athens, 80"}</i>{"(4), 559–634. "}<a href={"https://doi.org/10.2972/hesperia.80.4.0559"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">{"https://doi.org/10.2972/hesperia.80.4.0559"}</a></>,
  <>{"Thucydides. (1874). "}<i>{"The history of the Peloponnesian War"}</i>{" (R. Crawley, Trans.). Longmans, Green, and Co. (Original work published ca. 400 B.C.E.)"}</>,
  <>{"Velleius Paterculus. (1924). "}<i>{"Compendium of Roman history"}</i>{" (F. W. Shipley, Trans.). William Heinemann; G. P. Putnam’s Sons. (Original work published 30 C.E.)"}</>,
  <>{"West, M. L. (2016). Odysseus re-routed. "}<i>{"Eikasmós, 27"}</i>{", 11–23. "}<a href={"https://www2.classics.unibo.it/eikasmos/eik_pdf/2016/West_16.pdf"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">{"https://www2.classics.unibo.it/eikasmos/eik_pdf/2016/West_16.pdf"}</a></>,
  <>{"Zangger, E., Timpson, M. E., Yazvenko, S. B., Kuhnke, F., & Knauss, J. (1997). The Pylos Regional Archaeological Project, part II: Landscape evolution and site preservation. "}<i>{"Hesperia: The Journal of the American School of Classical Studies at Athens, 66"}</i>{"(4), 549–641. "}<a href={"https://doi.org/10.2307/148467"} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">{"https://doi.org/10.2307/148467"}</a></>,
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
              APA 7 references, numbered for ease of browsing. Numbers identify entries in this list, not footnotes or endnotes in the atlas.
            </p>
            <ol aria-label="Principal sources" className="mt-5 list-decimal space-y-5 pl-7 leading-relaxed [overflow-wrap:anywhere] marker:font-semibold marker:text-muted-foreground">
              {sources.map((source, index) => (
                <li key={index} className="pl-2">
                  {source}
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
