import { A, G, L, S, T, type Candidate, type Hero, type LatLng } from "./types";
import { AEGEAN_SOUTH, ROUND_PELOPONNESE, TO_SOUNION, geraestus, lesbos, malea, sounion, tenedos, troy } from "./shared";

const nauplia = (): Candidate => ({
  id: "nauplia",
  label: "Nauplia and Tiryns",
  modern: "Nafplio, head of the Argolic Gulf",
  coords: [37.565, 22.805],
  kind: "conjectural",
  proposer: "Richard Hope Simpson",
  evidence: [
    A("Built roads connected Mycenae with neighbouring citadels in the palatial period."),
    S("“At this time Tiryns (presumably together with Nauplion) would have been the main port for Mycenae.”"),
    T("The Catalogue of Ships lists Argos and walled Tiryns in the contingent of Diomedes (Iliad 2.559–568)."),
  ],
  limits: "Identifies a port area from the road network. The precise Bronze Age landing site remains unknown.",
});

const TO_ARGOLIC: LatLng[] = [[37.22, 23.5], [37.18, 23.1], [37.4, 22.92]];
const SARONIC_IN: LatLng[] = [[37.66, 23.52], [37.675, 23.3]];

export const agamemnon: Hero = {
  id: "agamemnon",
  name: "Agamemnon",
  epithet: "Home by way of Cape Malea",
  summary:
    "Agamemnon weeps and kisses the ground when he reaches home; a lookout alerts Aegisthus, who invites him to a feast and kills him. Proteus names Cape Malea, well south of a direct voyage to Mycenae. The position of the cape is what leads to different reconstructions of the final approach.",
  stages: [
    {
      id: "troy",
      name: "Troy",
      summary: "Agamemnon stays behind to sacrifice to Athena while Menelaus urges the Greeks to sail. The Catalogue of Ships places a hundred ships under his command.",
      passages: [
        { text: "And they that held Mycenae, the well-built citadel, and wealthy Corinth, and well-built Cleonae … of these was the son of Atreus, lord Agamemnon, captain, with an hundred ships.", cite: "Iliad 2.569–576, trans. A. T. Murray" },
      ],
      candidates: [troy()],
    },
    {
      id: "cape",
      name: "The cape where the storm strikes",
      summary: "As the fleet approaches the cape, a storm-wind drives it off course to the edge of the land held by Aegisthus. It reaches home only after the wind changes.",
      passages: [
        { text: "But when he was now about to reach the steep height of Malea, then the storm-wind caught him up and bore him over the teeming deep, groaning heavily, to the border of the land, where aforetime Thyestes dwelt, but where now dwelt Thyestes' son Aegisthus. But when from hence too a safe return was shewed him, and the gods changed the course of the wind that it blew fair, and they reached home, then verily with rejoicing did Agamemnon set foot on his native land", cite: "Proteus to Menelaus, Odyssey 4.514–522, trans. Murray" },
      ],
      candidates: [
        malea(),
        {
          id: "argive-cape",
          label: "Southern cape of the Argive peninsula",
          modern: "Southern Argolid (schematic point)",
          coords: [37.28, 23.2],
          kind: "conjectural",
          proposer: "Martin P. Nilsson",
          evidence: [
            S("Nilsson substitutes “the southernmost cape of the Argive peninsula” for Malea at Odyssey 4.514 and removes 4.519–520, the lines in which the wind changes."),
            S("He suggests Menelaus's own trouble at Malea may have introduced that cape into his brother's story."),
          ],
          limits: "Makes the geographical case by changing the transmitted text. The mapped point is schematic.",
        },
      ],
    },
    {
      id: "sounion",
      name: "Cape Sounion (eastern approach)",
      summary: "Not named in Agamemnon's story. The two Saronic routes pass the cape as alternatives to the southern detour.",
      passages: [],
      candidates: [{ ...sounion(), kind: "proxy", proposer: "Project routes B and C", limits: "A waypoint for the project's eastern approaches; Homer does not place Agamemnon here." }],
    },
    {
      id: "landing",
      name: "The landing",
      summary: "A watchman reports the king's arrival and Aegisthus sends a chariot to bring him to the feast. A landing therefore needs a shore within reach of Aegisthus's residence, which Homer describes without naming.",
      passages: [
        { text: "…to the border of the land, where aforetime Thyestes dwelt, but where now dwelt Thyestes' son Aegisthus.", cite: "Odyssey 4.517–518, trans. Murray" },
      ],
      candidates: [
        {
          ...nauplia(),
          evidence: [
            ...nauplia().evidence.slice(0, 2),
            S("Rob Hardy reads the border of Aegisthus's land as “probably meaning the border of the territory of Argos.”"),
            G("A persistent north wind would oppose the leg from Malea up the Argolic Gulf, giving Homer's change of wind a practical role."),
          ],
        },
        {
          id: "epidauros",
          label: "Epidauros",
          modern: "Palaia Epidavros, Saronic Gulf",
          coords: [37.637, 23.16],
          kind: "conjectural",
          proposer: "Hope Simpson (road evidence); project route B",
          evidence: [A("Hope Simpson traces a road and bridges between Epidauros and Tiryns, giving an eastern landing a practical connection to the inland network.")],
          limits: "Shows a landing was practicable, not that the story uses it. The route was drawn by the project as an alternative to the southern detour.",
        },
        {
          id: "kalamianos",
          label: "Kalamianos",
          modern: "Near Korphos, Saronic Gulf",
          coords: [37.76, 23.13],
          kind: "conjectural",
          proposer: "Tartaron et al. (harbour evidence); project route C",
          evidence: [A("A thirteenth-century BCE harbour settlement with buildings and routes into the hills; it “may have been Mycenae's principal Saronic harbor.”")],
          limits: "Strong harbour archaeology, but no ancient text connects it with Agamemnon's return.",
        },
        {
          id: "laconian-coast",
          label: "Laconian coast",
          modern: "Head of the Laconian Gulf (schematic point)",
          coords: [36.79, 22.62],
          kind: "proxy",
          proposer: "Project model for the Laconian hypothesis",
          evidence: [G("If the destination lies in Lacedaemon, Cape Malea stands near the entrance to the gulf the fleet would approach, on a broadly southwesterly heading that avoids the northbound leg.")],
          limits: "No source names the Laconian landing. The point only shows a possible approach to Amyklai.",
        },
      ],
    },
    {
      id: "home",
      name: "Home",
      summary: "Two traditions place the king's inland destination, death and tomb on different sides of the Peloponnese.",
      passages: [
        { text: "Seven years he reigned over Mycenae, rich in gold, after slaying the son of Atreus, and the people were subdued under him", cite: "Nestor, Odyssey 3.304–305, trans. Murray" },
        { text: "Thus died the hero himself, the son of Atreus, when after long time he came unto famous Amyklai, and drew down with him to death the maiden prophetess", cite: "Pindar, Pythian 11.31–33, trans. Ernest Myers" },
      ],
      candidates: [
        {
          id: "mycenae",
          label: "Mycenae",
          modern: "Mykines, Argolid",
          coords: [37.731, 22.756],
          kind: "named",
          proposer: "Homer",
          evidence: [
            T("Mycenae heads Agamemnon's entry in the Catalogue of Ships, and Nestor links the royal seat to Mycenae."),
            L("Pausanias (2.16.6–7) records a tomb attributed to Agamemnon at Mycenae."),
          ],
          limits: "The citadel is secure but inland; the poem does not name its harbour.",
        },
        {
          id: "amyklai",
          label: "Amyklai",
          modern: "Near Sparta, Laconia",
          coords: [37.037, 22.45],
          kind: "conjectural",
          proposer: "Eduard Schwartz (as discussed by Nilsson)",
          evidence: [
            T("Pindar places the deaths of Agamemnon and Cassandra at Amyklai."),
            L("Pausanias (3.19.6) describes a sanctuary of Alexandra with “a statue of Clytaemnestra, together with what is supposed to be the tomb of Agamemnon.”"),
            A("Salapata identifies Alexandra with Cassandra; votives from the early seventh century BCE show the two worshipped together as heroes."),
          ],
          limits: "Shows how the story became rooted at Amyklai from the seventh century on, not where a Bronze Age king landed.",
        },
      ],
    },
  ],
  routes: [
    {
      id: "mycenae-malea",
      name: "Hypothesis 1: Mycenae via Cape Malea",
      proposer: "Transmitted text; Hardy, Hope Simpson",
      description:
        "Keeps Malea as a waypoint and Mycenae as the destination. The storm drives the fleet towards the Argolid, and the turn from a southbound course to the northbound passage up the gulf gives the change of wind a practical role. Follows the transmitted account most closely.",
      stops: [
        { stage: "troy", candidate: "hisarlik" },
        { stage: "cape", candidate: "malea", via: AEGEAN_SOUTH },
        { stage: "landing", candidate: "nauplia", via: [[36.8, 23.27], [37.3, 22.98]] },
        { stage: "home", candidate: "mycenae", leg: "overland" },
      ],
    },
    {
      id: "amyklai",
      name: "Hypothesis 2: A Laconian homecoming",
      proposer: "Eduard Schwartz; Pindar, Pausanias",
      description:
        "Places Agamemnon and Aegisthus in Lacedaemon. If northerly winds persisted, this approach is easier to reconcile with the wind than the turn north to Nauplia.",
      stops: [
        { stage: "troy", candidate: "hisarlik" },
        { stage: "cape", candidate: "malea", via: AEGEAN_SOUTH },
        { stage: "landing", candidate: "laconian-coast", via: [[36.38, 23.05], [36.42, 22.88], [36.6, 22.75]] },
        { stage: "home", candidate: "amyklai", leg: "overland" },
      ],
    },
    {
      id: "nilsson",
      name: "Hypothesis 3A: Without Malea, via the Argive cape",
      proposer: "Martin P. Nilsson",
      description:
        "Nilsson's emended text puts the storm close to the Argolid, so the shore where the gale takes Agamemnon is the shore he recognises as home. Nauplia shows a possible approach; the shore where Aegisthus receives him remains unspecified.",
      stops: [
        { stage: "troy", candidate: "hisarlik" },
        { stage: "cape", candidate: "argive-cape", via: [...TO_SOUNION, [37.25, 23.6]] },
        { stage: "landing", candidate: "nauplia", via: [[37.18, 23.1], [37.4, 22.92]] },
        { stage: "home", candidate: "mycenae", leg: "overland" },
      ],
    },
    {
      id: "epidauros",
      name: "Hypothesis 3B: Saronic approach to Epidauros",
      proposer: "Project route, on Hope Simpson's road evidence",
      description: "An eastern approach from the Aegean past Sounion, drawn as an alternative to the southern detour.",
      stops: [
        { stage: "troy", candidate: "hisarlik" },
        { stage: "sounion", candidate: "sounion", via: TO_SOUNION },
        { stage: "landing", candidate: "epidauros", via: SARONIC_IN },
        { stage: "home", candidate: "mycenae", leg: "overland" },
      ],
    },
    {
      id: "kalamianos",
      name: "Hypothesis 3C: Saronic approach to Kalamianos",
      proposer: "Project route, on Tartaron's harbour evidence",
      description: "The same eastern approach, branching to the harbour settlement near Korphos.",
      stops: [
        { stage: "troy", candidate: "hisarlik" },
        { stage: "sounion", candidate: "sounion", via: TO_SOUNION },
        { stage: "landing", candidate: "kalamianos", via: SARONIC_IN },
        { stage: "home", candidate: "mycenae", leg: "overland" },
      ],
    },
  ],
};

const nestorOpening = [
  { stage: "troy", candidate: "hisarlik" },
  { stage: "tenedos", candidate: "bozcaada" },
  { stage: "lesbos", candidate: "lesbos" },
  { stage: "geraestus", candidate: "porto-kastri", via: [[38.2, 24.78], [38.0, 24.66]] as LatLng[] },
];
const TO_PYLOS: LatLng[] = [[36.9, 23.6], [36.4, 23.24], ...ROUND_PELOPONNESE];

export const nestor: Hero = {
  id: "nestor",
  name: "Nestor",
  epithet: "The crossing to Euboea and the approach to Pylos",
  summary:
    "Nestor remembers the islands where his party stopped and the crossing it made in a favourable wind, and he knows where he ended up: Pylos. The poem names places along the Aegean crossing but leaves the final coastline and landing place open.",
  stages: [
    { id: "troy", name: "Troy", summary: "The Greek fleet breaks up after the sack; Nestor sails with the first party.", passages: [], candidates: [troy()] },
    {
      id: "tenedos",
      name: "Tenedos",
      summary: "The Greeks sacrifice at Tenedos. A fresh dispute divides the fleet and Odysseus turns back.",
      passages: [{ text: "But when we came to Tenedos, we offered sacrifice to the gods, being eager to reach our homes", cite: "Odyssey 3.159–160, trans. A. T. Murray" }],
      candidates: [tenedos()],
    },
    {
      id: "lesbos",
      name: "Lesbos",
      summary: "Menelaus catches up at Lesbos. The crews weigh two courses round Chios, then choose open water towards Euboea. These places are named while the crews are still deciding which way to go.",
      passages: [],
      candidates: [lesbos()],
    },
    {
      id: "geraestus",
      name: "Geraestus",
      summary: "The crews reach Geraestus by night and sacrifice to Poseidon after the crossing.",
      passages: [],
      candidates: [
        {
          ...geraestus(),
          evidence: [
            ...geraestus().evidence,
            G("Lesbos to Geraestus is about 189.9 km in the sea-grid model: 8.54, 5.70 or 4.27 knots for 12, 18 or 24 hours under way."),
          ],
          limits: "Homer gives no departure hour, so the speeds are conditional. The grid leaves out wind, currents and Late Bronze Age shoreline changes.",
        },
      ],
    },
    {
      id: "sounion",
      name: "Cape Sounion",
      summary: "Nestor and Menelaus reach Sounion together; Menelaus stays to bury his helmsman. The fourth-day marker belongs to Diomedes's ships at Argos, so the duration of Nestor's own voyage remains open.",
      passages: [],
      candidates: [sounion()],
    },
    {
      id: "harbour",
      name: "Harbour for the palace",
      summary: "The palace at Ano Englianos is inland, so the first hypothesis needs a separate point on the coast.",
      passages: [],
      candidates: [
        {
          id: "romanou",
          label: "Romanou",
          modern: "Coast north of Navarino Bay",
          coords: [36.985, 21.645],
          kind: "conjectural",
          proposer: "Pylos Regional Archaeological Project",
          evidence: [A("PRAP discusses a possible harbour basin at Romanou, giving the map a reason to choose this part of the coast.")],
          limits: "A possible basin, with the precise landing left open. The remaining connection to the palace is over land.",
        },
      ],
    },
    {
      id: "pylos",
      name: "Pylos",
      summary: "The Catalogue of Ships gives Nestor Pylos and ninety ships, and Telemachus finds him there. The question is twofold: which place is the Pylos of the poem, and where could the ships have landed to reach it?",
      passages: [],
      candidates: [
        {
          id: "englianos",
          label: "Palace at Ano Englianos",
          modern: "Messenia",
          coords: [37.027, 21.695],
          kind: "conjectural",
          proposer: "Excavated ‘Palace of Nestor’",
          evidence: [
            A("The strongest archaeological anchor for a Late Bronze Age centre in Messenia."),
            A("Its Linear B evidence supports the association with Pylos."),
            G("About 709.4 km of modelled sea distance from Troy via Romanou, excluding the inland approach."),
          ],
          limits: "The preferred reconstruction on archaeological grounds, not on distance. The poem never names the port.",
        },
        {
          id: "koryphasion",
          label: "Pylos at Koryphasion",
          modern: "Bay of Navarino, Messenia",
          coords: [36.957, 21.657],
          kind: "conjectural",
          proposer: "Pausanias 4.36.1–5",
          evidence: [
            L("Pausanias associates Nestor with the coastal Pylos at Koryphasion."),
            G("About 703.5 km in the model, slightly closer than Romanou."),
          ],
          limits: "A local tradition from a later source than the palace evidence.",
        },
        {
          id: "triphylia",
          label: "Triphylian Pylos",
          modern: "Western Peloponnese (regional endpoint)",
          coords: [37.5, 21.58],
          kind: "proxy",
          proposer: "Strabo 8.3.7, 14, 26–29",
          evidence: [
            T("Strabo argues from the geography of the Homeric poems for a Pylos in Triphylia."),
            G("About 763.2 km in the model."),
          ],
          limits: "The city has no secure position, so the model uses a regional endpoint. The distance reflects where the scenario places the approach; it cannot locate the city.",
        },
        {
          id: "kakovatos",
          label: "Kakovatos",
          modern: "Triphylia",
          coords: [37.455, 21.65],
          kind: "conjectural",
          proposer: "Wilhelm Dörpfeld",
          evidence: [
            A("An early Mycenaean site gives this historical interpretation a concrete place to plot."),
            G("About 763.4 km in the model, practically the same as the regional Triphylian scenario."),
          ],
          limits: "Weaker support than the Messenian palace. Distance cannot distinguish two destinations on the same stretch of coast.",
        },
      ],
    },
  ],
  routes: [
    {
      id: "romanou",
      name: "Hypothesis 1: Messenian Pylos via Romanou",
      proposer: "Ano Englianos palace; PRAP",
      description: "The ships reach the coast near Romanou and the remaining connection to the palace is over land. The preferred reconstruction.",
      metrics: [{ label: "Modelled sea distance", value: "≈ 709.4 km" }, { label: "Lesbos → Geraestus", value: "≈ 189.9 km" }],
      stops: [
        ...nestorOpening,
        { stage: "sounion", candidate: "sounion", via: [[37.6, 24.16]] },
        { stage: "harbour", candidate: "romanou", via: TO_PYLOS },
        { stage: "pylos", candidate: "englianos", leg: "overland" },
      ],
    },
    {
      id: "koryphasion",
      name: "Hypothesis 2: Pylos at Koryphasion",
      proposer: "Pausanias",
      description: "Puts the destination on the coast, in the area of the Bay of Navarino.",
      metrics: [{ label: "Modelled sea distance", value: "≈ 703.5 km" }],
      stops: [
        ...nestorOpening,
        { stage: "sounion", candidate: "sounion", via: [[37.6, 24.16]] },
        { stage: "pylos", candidate: "koryphasion", via: TO_PYLOS },
      ],
    },
    {
      id: "triphylia",
      name: "Hypothesis 3: Triphylian Pylos",
      proposer: "Strabo",
      description: "A Pylos farther north along the western Peloponnese, mapped as a regional approach.",
      metrics: [{ label: "Modelled sea distance", value: "≈ 763.2 km" }],
      stops: [
        ...nestorOpening,
        { stage: "sounion", candidate: "sounion", via: [[37.6, 24.16]] },
        { stage: "pylos", candidate: "triphylia", via: TO_PYLOS },
      ],
    },
    {
      id: "kakovatos",
      name: "Hypothesis 4: Kakovatos",
      proposer: "Wilhelm Dörpfeld",
      description: "Tests Dörpfeld's identification of Nestor's Pylos with the early Mycenaean site at Kakovatos.",
      metrics: [{ label: "Modelled sea distance", value: "≈ 763.4 km" }],
      stops: [
        ...nestorOpening,
        { stage: "sounion", candidate: "sounion", via: [[37.6, 24.16]] },
        { stage: "pylos", candidate: "kakovatos", via: [...TO_PYLOS, [37.45, 21.55]] },
      ],
    },
  ],
};

const FROM_GERAESTUS: LatLng[] = [[37.6, 24.16], [37.55, 23.95], ...[[37.22, 23.5], [37.18, 23.1], [37.4, 22.92]] as LatLng[]];

export const diomedes: Hero = {
  id: "diomedes",
  name: "Diomedes",
  epithet: "The fourth day at Argos",
  summary:
    "Nestor singles out the ships of Diomedes's men, which moor at Argos on the fourth day. Argos is the place named by the poem, but the city lies inland. The map has to account for both the destination in the story and the coast where the ships could have come in.",
  stages: [
    { id: "troy", name: "Troy", summary: "After the division at Tenedos, Diomedes, the son of Tydeus, also flees and urges on his men (Odyssey 3.167).", passages: [], candidates: [troy()] },
    { id: "tenedos", name: "Tenedos", summary: "The sacrifice and renewed division of the fleet.", passages: [], candidates: [tenedos()] },
    { id: "lesbos", name: "Lesbos", summary: "The intermediate landfalls are narrated for the group, not for Diomedes alone.", passages: [], candidates: [lesbos()] },
    { id: "geraestus", name: "Geraestus", summary: "The shared crossing ends on Euboea. Assigning the later stop at Sounion to Diomedes would require a further assumption.", passages: [], candidates: [geraestus()] },
    {
      id: "landing",
      name: "The Argos landing",
      summary: "The final sea leg to Argos is left open. Two coastal points on the Argolic Gulf could serve the inland city.",
      passages: [],
      candidates: [
        {
          ...nauplia(),
          proposer: "Project hypothesis 1, from the Catalogue of Ships",
          evidence: [
            T("The Catalogue of Ships places Argos and walled Tiryns in the contingent led by Diomedes, Sthenelus and Euryalus (Iliad 2.559–568)."),
            G("Nauplia lies on the northern shore of the gulf near Tiryns, a coastal point from which travellers could continue inland."),
            G("About 159.9 km from Geraestus: at least 3.60, 2.40 or 1.80 knots for 24, 36 or 48 hours under way."),
          ],
          limits: "Homer marks arrival on the fourth day but not where the count starts or the hours under sail. The Bronze Age landing site is unknown.",
        },
        {
          id: "asine",
          label: "Asine",
          modern: "Near Tolo, Argolic Gulf",
          coords: [37.527, 22.875],
          kind: "conjectural",
          proposer: "Project hypothesis 2, from the Catalogue of Ships",
          evidence: [
            T("Asine also appears in the catalogue entry for the contingent."),
            A("The archaeological site occupies a coastal promontory."),
            G("About 154.6 km from Geraestus: at least 3.48, 2.32 or 1.74 knots for 24, 36 or 48 hours."),
          ],
          limits: "The catalogue names the towns of the expedition, not the return landing. The two distances differ by only 5.3 km and give little reason to favour either.",
        },
      ],
    },
    {
      id: "argos",
      name: "Argos",
      summary: "The destination of the Homeric homecoming.",
      passages: [],
      candidates: [
        {
          id: "argos",
          label: "Argos",
          modern: "Argos, Argolid",
          coords: [37.63, 22.72],
          kind: "named",
          proposer: "Named in Odyssey 3.180–182",
          evidence: [T("Nestor: on the fourth day the companions of Diomedes moored their ships at Argos.")],
          limits: "The city is named but lies inland, so the ships must have come in elsewhere on the gulf.",
        },
      ],
    },
    {
      id: "daunia",
      name: "Later traditions in southern Italy",
      summary: "Later accounts give Diomedes a place in the stories of Daunia. The passages leave the voyage from Argos to Italy unspecified, so these places are not drawn as a route.",
      passages: [],
      candidates: [
        {
          id: "arpi",
          label: "Argyrippa (Arpi)",
          modern: "Near Foggia, Apulia",
          coords: [41.56, 15.6],
          kind: "conjectural",
          proposer: "Strabo 6.3.9",
          evidence: [L("Strabo records traditions crediting Diomedes with founding Argyrippa, later called Arpi."), T("In the Aeneid (11.225–247) envoys find Diomedes in Italy.")],
          limits: "A foundation tradition. It belongs to later sources; Argos remains the Homeric destination.",
        },
        {
          id: "canusium",
          label: "Canusium",
          modern: "Canosa di Puglia",
          coords: [41.22, 16.07],
          kind: "conjectural",
          proposer: "Strabo 6.3.9",
          evidence: [L("Strabo also credits Diomedes with the foundation of Canusium.")],
          limits: "A foundation tradition, without a narrated voyage.",
        },
        {
          id: "salapia",
          label: "Salapia",
          modern: "Apulian coast",
          coords: [41.39, 15.96],
          kind: "conjectural",
          proposer: "Strabo 6.3.9",
          evidence: [L("Strabo identifies Salapia as the port of Argyrippa.")],
          limits: "Anchors the Italian traditions geographically; it is not attested as Diomedes's landing.",
        },
      ],
    },
  ],
  routes: [
    {
      id: "nauplia",
      name: "Hypothesis 1: Landing at Nauplia",
      proposer: "Project reconstruction",
      description: "Tiryns supplies the connection to the Homeric catalogue, while nearby Nauplia supplies the possible landfall.",
      metrics: [{ label: "Geraestus → Nauplia (great circle)", value: "≈ 159.9 km" }],
      stops: [
        { stage: "troy", candidate: "hisarlik" },
        { stage: "tenedos", candidate: "bozcaada" },
        { stage: "lesbos", candidate: "lesbos" },
        { stage: "geraestus", candidate: "porto-kastri", via: [[38.2, 24.78], [38.0, 24.66]] },
        { stage: "landing", candidate: "nauplia", via: FROM_GERAESTUS },
        { stage: "argos", candidate: "argos", leg: "overland" },
      ],
    },
    {
      id: "asine",
      name: "Hypothesis 2: Landing at Asine",
      proposer: "Project reconstruction",
      description: "Keeps Argos as the destination while testing a different approach from the sea, on the eastern shore of the gulf.",
      metrics: [{ label: "Geraestus → Asine (great circle)", value: "≈ 154.6 km" }],
      stops: [
        { stage: "troy", candidate: "hisarlik" },
        { stage: "tenedos", candidate: "bozcaada" },
        { stage: "lesbos", candidate: "lesbos" },
        { stage: "geraestus", candidate: "porto-kastri", via: [[38.2, 24.78], [38.0, 24.66]] },
        { stage: "landing", candidate: "asine", via: FROM_GERAESTUS },
        { stage: "argos", candidate: "argos", leg: "overland" },
      ],
    },
  ],
};

const WEST_OF_CRETE: LatLng[] = [[36.1, 23.38], [35.2, 23.3]];

export const menelaus: Hero = {
  id: "menelaus",
  name: "Menelaus",
  epithet: "A divided fleet and the problem of Pharos",
  summary:
    "Menelaus returns in the eighth year, an elapsed absence rather than eight years of sailing. Did he himself stop on Crete, or did his five ships reach Egypt while another part of the fleet was wrecked there? A second question concerns Pharos, which Homer places a day's sail from Egypt. These involve different passages and are not one continuous itinerary.",
  stages: [
    {
      id: "tenedos",
      name: "Departure",
      summary: "The catalogue does not identify the port from which Menelaus sailed home. He later catches up with Nestor's party at Lesbos.",
      passages: [],
      candidates: [tenedos(true)],
    },
    {
      id: "sounion",
      name: "Cape Sounion",
      summary: "Menelaus stops at Sounion after the death of his helmsman Phrontis.",
      passages: [],
      candidates: [sounion()],
    },
    {
      id: "malea",
      name: "Cape Malea",
      summary: "A storm strikes at Cape Malea and divides the fleet (Odyssey 3.286–290).",
      passages: [],
      candidates: [malea()],
    },
    {
      id: "crete",
      name: "Crete",
      summary: "In Nestor's account some ships are wrecked near Crete while the other five are carried to Egypt; the passage does not place Menelaus among the wrecked. A later version takes Menelaus himself to Crete.",
      passages: [],
      candidates: [
        {
          id: "south-crete",
          label: "Off southern Crete",
          modern: "Arbitrary model waypoint",
          coords: [34.85, 24.9],
          kind: "proxy",
          proposer: "Project model, illustrating Pseudo-Apollodorus, Epitome 6.29",
          evidence: [
            T("The Epitome explicitly has Menelaus driven from Sounion to Crete before further wandering."),
            G("The two modelled sections after Malea total 880.4 km."),
          ],
          limits: "Evidence for a later narrative version, not a detail to insert into Homer. The waypoint is the project's choice; the difference from Hypothesis 1 depends on the chosen points.",
        },
      ],
    },
    {
      id: "pharos",
      name: "Pharos and Egypt",
      summary: "Menelaus's five ships are carried to Egypt. Homer places the island of Pharos a day's sail with a fair wind from Aigyptos (Odyssey 4.351–359).",
      passages: [],
      candidates: [
        {
          id: "pharos",
          label: "Pharos",
          modern: "Alexandria, Egypt",
          coords: [31.213, 29.885],
          kind: "proxy",
          proposer: "Named in Odyssey 4.355; used as a proxy for the Egyptian episode",
          evidence: [
            T("Pharos is named as the island where Menelaus is detained."),
            G("The modelled Malea–Pharos section is 867.8 km; the common Tenedos–Sounion–Malea section is 465.3 km."),
          ],
          limits: "A proxy for a later Egyptian episode, not an immediate landfall. Homer does not establish a direct Malea–Pharos crossing, and no duration is given for the leg.",
        },
      ],
    },
    {
      id: "aigyptos",
      name: "“Aigyptos”, a day's sail from Pharos",
      summary: "What does Homer measure the day's sail from: the nearby coast, the river, or nothing measurable at all?",
      passages: [],
      candidates: [
        {
          id: "canopus",
          label: "Canopic mouth of the Nile",
          modern: "Canopus (Abu Qir), Egypt",
          coords: [31.3, 30.08],
          kind: "conjectural",
          proposer: "Historical-geographical reading (Aigyptos as the Nile)",
          evidence: [
            G("The modern Pharos and Canopus proxies are 21.2 km apart in a straight line, about 1.9–2.9 hours at an illustrative 4–6 knots."),
          ],
          limits: "Gives a longer distance than the nearby coast but does not explain a whole day's fair-wind sail. A changed shoreline and an uncertain river mouth limit the comparison; the reading needs linguistic and geomorphological support.",
        },
        {
          id: "literary",
          label: "Poetic distance",
          coords: null,
          kind: "unlocated",
          proposer: "Strabo 1.2.30–31",
          evidence: [T("Strabo discusses the apparent discrepancy and allows for poetic exaggeration.")],
          limits: "Leaves the distance unmapped: a valid outcome that records uncertainty rather than a coordinate.",
        },
      ],
    },
  ],
  routes: [
    {
      id: "egyptian",
      name: "Hypothesis 1: The Egyptian branch",
      proposer: "Nestor's account, Odyssey 3.276–302",
      description: "Follows the distinction in Nestor's account: Menelaus's five ships are carried towards Egypt, while the Cretan wreck concerns other ships. The lines join model points for comparison.",
      metrics: [{ label: "Tenedos → Sounion → Malea", value: "465.3 km" }, { label: "Malea → Pharos", value: "867.8 km" }],
      stops: [
        { stage: "tenedos", candidate: "bozcaada" },
        { stage: "sounion", candidate: "sounion", via: TO_SOUNION, leg: "inferred" },
        { stage: "malea", candidate: "malea", via: [[36.9, 23.65]] },
        { stage: "pharos", candidate: "pharos", via: [...WEST_OF_CRETE, [34.7, 24.0]] },
      ],
    },
    {
      id: "cretan",
      name: "Hypothesis 2: A Cretan episode",
      proposer: "Pseudo-Apollodorus, Epitome 6.29",
      description: "Combines Homer's Malea with an arbitrary point off southern Crete and Pharos, to illustrate the later version in which Menelaus himself reaches Crete.",
      metrics: [{ label: "Malea → Crete → Pharos", value: "880.4 km" }],
      stops: [
        { stage: "tenedos", candidate: "bozcaada" },
        { stage: "sounion", candidate: "sounion", via: TO_SOUNION, leg: "inferred" },
        { stage: "malea", candidate: "malea", via: [[36.9, 23.65]] },
        { stage: "crete", candidate: "south-crete", via: [...WEST_OF_CRETE, [34.75, 23.9]] },
        { stage: "pharos", candidate: "pharos" },
      ],
    },
  ],
};

export const ajax: Hero = {
  id: "ajax",
  name: "Lesser Ajax",
  epithet: "A fatal storm and the Gyraean rocks",
  summary:
    "Ajax, son of Oileus and leader of the Locrians, does not reach home. Poseidon saves him from a storm, then splits the rock on which he boasts of survival. The place is called Gyrae, but Homer does not say where it is. The task is to compare proposed locations for his death, not to reconstruct a complete route.",
  stages: [
    {
      id: "start",
      name: "Departure",
      summary: "Neither the route from Troy nor a return port is specified.",
      passages: [],
      candidates: [tenedos(true)],
    },
    {
      id: "gyrae",
      name: "The Gyraean rocks",
      summary: "Poseidon drives Ajax onto the Gyraean rocks, splits the rock after his boast and drowns him (Odyssey 4.499–511). Later accounts set a storm at the Kapherides or near Tenos, without identifying those places with Homer's Gyrae.",
      passages: [],
      candidates: [
        {
          id: "caphareus",
          label: "Cape Caphareus",
          modern: "Southeast Euboea (regional proxy)",
          coords: [38.16, 24.6],
          kind: "proxy",
          proposer: "C. M. Bowra, as reported by later scholarship",
          evidence: [
            T("In Proclus's summary of the lost Nostoi, a storm at the Kapherides is associated with Ajax's death."),
            G("Model corridor from the Tenedos proxy: 228.8 km."),
          ],
          limits: "The summary does not say the Kapherides are Homer's Gyrae; the case combines witnesses that may preserve different traditions. A regional proxy, not an identified rock.",
        },
        {
          id: "tenos",
          label: "Tenos",
          modern: "Tinos, Cyclades (island proxy)",
          coords: [37.54, 25.16],
          kind: "proxy",
          proposer: "F. H. Sandbach, as reported by later discussions",
          evidence: [
            S("A place-name argument from Hesychius's Gyras on Tenos, with inscriptional evidence."),
            T("The Epitome (6.5–7) describes a storm near Tenos, death at an unnamed rock and burial on Mykonos."),
            G("Model corridor from the Tenedos proxy: 282.2 km."),
          ],
          limits: "A name on land, offshore rocks and a storm location are not automatically the same place. The town coordinate only represents the island area.",
        },
        {
          id: "unlocated",
          label: "Gyrae remains unlocated",
          coords: null,
          kind: "unlocated",
          proposer: "Symbolic or allusive reading",
          evidence: [S("Retains Homer's place-name without assigning a coordinate, cautioning against assuming every poetic place can be located.")],
          limits: "A valid outcome for the project: absence of coordinates records uncertainty rather than a failed map.",
        },
      ],
    },
    {
      id: "mykonos",
      name: "Burial tradition",
      summary: "A later account has Ajax buried on Mykonos.",
      passages: [],
      candidates: [
        {
          id: "mykonos",
          label: "Mykonos",
          modern: "Mykonos, Cyclades",
          coords: [37.445, 25.33],
          kind: "conjectural",
          proposer: "Pseudo-Apollodorus, Epitome 6.6",
          evidence: [L("The Epitome reports burial on Mykonos after the storm near Tenos.")],
          limits: "Concerns burial in a later account, not the location of his drowning or a drift trajectory.",
        },
      ],
    },
    {
      id: "opous",
      name: "Locrian home region",
      summary: "The Iliad lists Locrian communities under Ajax (2.527–535) but names no return port.",
      passages: [],
      candidates: [
        {
          id: "opous",
          label: "Opous",
          modern: "East Locris",
          coords: [38.65, 23.0],
          kind: "proxy",
          proposer: "Project reference point",
          evidence: [T("A representative community of the Locrian contingent in the Catalogue of Ships.")],
          limits: "A home-region reference, not a harbour reached by Ajax.",
        },
      ],
    },
  ],
  routes: [
    {
      id: "euboea",
      name: "Hypothesis 1: Southeast Euboea",
      proposer: "Bowra; Proclus's Nostoi summary",
      description: "Caphareus offers a geographical setting for a return narrative involving Ajax, by way of the Kapherides storm.",
      metrics: [{ label: "Model corridor", value: "228.8 km" }],
      stops: [
        { stage: "start", candidate: "bozcaada" },
        { stage: "gyrae", candidate: "caphareus", via: [[39.6, 25.75], [38.6, 24.95]] },
      ],
    },
    {
      id: "tenos",
      name: "Hypothesis 2: The Tenos area",
      proposer: "Sandbach; Epitome 6.5–7",
      description: "Toponymy plus a separate storm tradition. The 53.4 km difference from Hypothesis 1 depends on the model and cannot locate Gyrae.",
      metrics: [{ label: "Model corridor", value: "282.2 km" }],
      stops: [
        { stage: "start", candidate: "bozcaada" },
        { stage: "gyrae", candidate: "tenos", via: [[39.6, 25.75], [38.6, 24.95], [38.05, 24.66], [37.7, 24.8]] },
      ],
    },
    {
      id: "unlocated",
      name: "Hypothesis 3: Gyrae remains unlocated",
      proposer: "Symbolic reading",
      description: "No line is drawn: the start, exact destination, path and duration of the voyage are unknown.",
      stops: [
        { stage: "start", candidate: "bozcaada" },
        { stage: "gyrae", candidate: "unlocated" },
      ],
    },
  ],
};
