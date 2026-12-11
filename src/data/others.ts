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

const MURRAY = "trans. A. T. Murray (1919)";

export const agamemnon: Hero = {
  id: "agamemnon",
  name: "Agamemnon",
  epithet: "Home by way of Cape Malea",
  summary:
    "Agamemnon weeps and kisses the ground when he reaches home; a lookout alerts Aegisthus, who comes with chariot and horses, brings him to a feast and kills him. Proteus names Cape Malea, well south of a direct voyage to Mycenae. The position of the cape is what leads to different reconstructions of the final approach.",
  note:
    "The received Odyssey gives Troy, the approach to Malea, an unnamed shore once held by Thyestes, an arrival in native land and a banquet in Aegisthus's house. It leaves the sea track, the storm shore, the final harbour and the place of the murder unresolved. “The border of the land”, “native land” and “Aegisthus's house” are three distinct roles: the received account moves from one to the next, while Nilsson's textual repair makes the first two converge. Mycenae is named in other Homeric passages. Later traditions that give Agamemnon other stops are listed below as related places.",
  stages: [
    {
      id: "troy",
      name: "Troy: the divided fleet",
      summary: "After Troy falls, Menelaus urges the Greeks to sail home. Agamemnon wants them to stay and offer sacrifices to Athena. The army splits. Nestor sails with one group, while Agamemnon remains behind with the other. Proteus's account later resumes Agamemnon's journey near Cape Malea.",
      passages: [
        { text: "Then in truth Menelaus bade all the Achaeans think of their return over the broad back of the sea, but in no wise did he please Agamemnon, for he was fain to hold back the host and to offer holy hecatombs, that he might appease the dread wrath of Athena,—fool! nor knew he this, that with her was to be no hearkening; for the mind of the gods that are forever is not quickly turned.", cite: `Nestor to Telemachus, Odyssey 3.141–147, ${MURRAY}` },
        { text: "Half, indeed, of the host held back and remained there with Agamemnon, son of Atreus, shepherd of the host, but half of us embarked and rowed away; and swiftly the ships sailed, for a god made smooth the cavernous sea.", cite: `Nestor to Telemachus, Odyssey 3.155–158, ${MURRAY}` },
      ],
      candidates: [
        {
          ...troy(),
          modern: "Hisarlık, Turkey",
          evidence: [
            T("Nestor tells the departure story in Odyssey 3.130–164. Proteus's account of the voyage opens at 4.512–513."),
            A("The excavated mound preserves a long sequence of settlements, including Late Bronze Age levels (UNESCO, Archaeological Site of Troy)."),
            G("The pin represents the citadel mound. It marks the city or departure region and leaves the embarkation point open."),
          ],
          limits: "The excavated city provides a departure reference. The assembly site, the fleet anchorage and the course are unresolved.",
        },
      ],
    },
    {
      id: "cape",
      name: "The cape where the storm strikes",
      summary: "Proteus says that Hera saves Agamemnon and his ships. As the king is about to reach steep Malea, a storm carries him to the edge of the country once held by Thyestes and now held by Aegisthus. The received account then describes a change of wind before the king steps onto his native land.",
      passages: [
        { text: "But thy brother escaped, indeed, the fates and shunned them with his hollow ships, for queenly Hera saved him. But when he was now about to reach the steep height of Malea, then the storm-wind caught him up and bore him over the teeming deep, groaning heavily, to the border of the land, where aforetime Thyestes dwelt, but where now dwelt Thyestes' son Aegisthus.", cite: `Proteus to Menelaus, Odyssey 4.512–518, ${MURRAY}`, note: "Transmitted reading. Nilsson's route replaces Malea at 4.514 and drops 4.519–520." },
      ],
      candidates: [
        {
          ...malea(),
          evidence: [
            G("The headland forms the southeastern tip of the Peloponnese. The route plots an approach to the cape; whether the fleet rounded it remains open."),
            G("A northerly wind is a scenario for comparing tracks. Poupkou et al. (fig. 4) sample Etesian days in 1979–2009 at a central Aegean grid point."),
            T("Herodotus 7.168 has the Corcyreans cite the Etesian winds as their reason for failing to reach Salamis; their claim follows his account of their decision to wait."),
            S("Agamemnon's storm has no specified wind direction or season. Odysseus's north wind at Odyssey 9.79–81 belongs to his own voyage."),
          ],
          limits: "Malea is named in the transmitted text. Weather records illustrate sailing constraints under a stated scenario.",
        },
        {
          id: "argive-cape",
          label: "Southern cape of the Argive peninsula",
          modern: "Southern Argolid (schematic point)",
          coords: [37.28, 23.2],
          kind: "proxy",
          proposer: "Martin P. Nilsson",
          evidence: [
            S("Nilsson (The Mycenaean Origin of Greek Mythology, pp. 71–72) proposes replacing “the steep height of Malea” at Odyssey 4.514 and dropping 4.519–520, the lines in which the wind changes."),
            S("He connects the transmitted Malea reference with Menelaus's own difficulty near the cape."),
            G("Nilsson's description leaves the precise headland open. The point at 37.28° N, 23.20° E is an explicit proxy."),
          ],
          limits: "The reading depends on changes to the transmitted lines. Nauplia is a project landing hypothesis, independent of the proposed textual repair.",
        },
      ],
    },
    {
      id: "sounion",
      name: "Cape Sounion: a Saronic waypoint",
      summary: "The two project routes toward the Saronic Gulf use Cape Sounion as a waypoint. In Nestor's account, he and Menelaus reach the cape and Menelaus stops to bury his helmsman Phrontis. No surviving Homeric passage assigns Agamemnon a stop here.",
      passages: [
        { text: "Now we were sailing together on our way from Troy, the son of Atreus and I, in all friendship; but when we came to holy Sunium, the cape of Athens, there Phoebus Apollo assailed with his gentle shafts and slew the helmsman of Menelaus, as he held in his hands the steering-oar of the speeding ship, even Phrontis, son of Onetor, who excelled the tribes of men in piloting a ship when the storm winds blow strong. So Menelaus tarried there, though eager for his journey, that he might bury his comrade and over him pay funeral rites.", cite: `Nestor on Menelaus, Odyssey 3.276–285, ${MURRAY}`, note: "Related Homeric passage. The sailors are Nestor and Menelaus, not Agamemnon." },
      ],
      candidates: [
        {
          ...sounion(),
          kind: "proxy",
          proposer: "Project routes 3B and 3C",
          evidence: [
            G("At the southeast end of Attica, the headland is a useful plotted reference for the eastern approach before the routes separate toward Epidauros and Kalamianos. The shared coastal leg is schematic."),
            T("Odyssey 3.276–285 is a related account with different sailors."),
            S("The arguments for landing infrastructure on the east coast come from the road and harbour studies (Hope Simpson; Tartaron et al.) and appear under the landing."),
          ],
          limits: "A modelling waypoint, not a landing. Proximity to other Homeric sailing accounts supports comparison at the headland, nothing more.",
        },
      ],
    },
    {
      id: "landing",
      name: "The landfall: storm shore and arrival",
      summary: "After the wind changes, Agamemnon reaches his native land, steps ashore, kisses the ground and weeps. A lookout reports his arrival. Aegisthus goes with chariot and horses to bring him to a feast. Proteus leaves the final landing and the house unnamed. The storm-driven shore of 4.517–518 is a separate moment; each candidate here is a proposed final coastal approach.",
      passages: [
        { text: "But when from hence too a safe return was shewed him, and the gods changed the course of the wind that it blew fair, and they reached home, then verily with rejoicing did Agamemnon set foot on his native land, and he clasped his land and kissed it, and many were the hot tears that streamed from his eyes, for welcome to him was the sight of his land.", cite: `Proteus on reaching home, Odyssey 4.519–523, ${MURRAY}` },
      ],
      candidates: [
        {
          ...nauplia(),
          label: "Nauplia / Tiryns",
          proposer: "Hope Simpson (port area); project routes 1 and 3A",
          evidence: [
            A("Late Bronze Age roads connect Mycenae with neighbouring centres. Hope Simpson (ch. 1, on the Argolid highways) treats Tiryns, possibly together with Nauplion, as the main port area of palatial Mycenae."),
            G("The pin stands for the coastal approach near Nauplia. Tiryns is a separate fortified centre inland of it. A northerly wind would oppose the model's northbound leg up the gulf."),
            S("Hardy's note on Odyssey 4.517 interprets the unnamed edge of the land as probably the edge of Argos's territory. This is a regional reading and does not name Nauplia."),
          ],
          limits: "The coastal connection is plausible at area scale. A Bronze Age landing point and the house of Aegisthus remain open.",
        },
        {
          id: "laconian-coast",
          label: "Laconian coast",
          modern: "Head of the Laconian Gulf (schematic point)",
          coords: [36.79, 22.62],
          kind: "proxy",
          proposer: "Project model for route 2",
          evidence: [
            G("The pin at approximately 36.79° N, 22.62° E represents an approach to the head of the gulf. The model avoids the northbound leg to Nauplia. Whether a specific ancient port served the inland approach requires independent evidence."),
            T("Pindar and Pausanias support Amyklai as a later setting for the death and the cult."),
            S("Schwartz's reading, as reported by Nilsson, takes the region to be Lacedaemon."),
          ],
          limits: "A modelling proxy. No cited ancient source names a Laconian landing for Agamemnon.",
        },
        {
          id: "epidauros",
          label: "Epidauros (coastal)",
          modern: "Palaia Epidavros, Saronic Gulf",
          coords: [37.637, 23.16],
          kind: "conjectural",
          proposer: "Hope Simpson (road evidence); project route 3B",
          evidence: [
            A("Hope Simpson discusses roads and bridges in the corridor connecting Epidauros and Tiryns. The candidate is coastal Palaia Epidavros, not the inland sanctuary."),
            G("The east-coast approach illustrates possible movement from the Saronic Gulf into the Argive inland network."),
          ],
          limits: "Road evidence supports regional connectivity. The project supplies the sea leg and the proposed landing.",
        },
        {
          id: "kalamianos",
          label: "Kalamianos",
          modern: "Near Korphos, Saronic Gulf",
          coords: [37.76, 23.13],
          kind: "conjectural",
          proposer: "Tartaron et al. (harbour evidence); project route 3C",
          evidence: [
            A("The Saronic Harbors Archaeological Research Project documents a significant 13th-century BCE coastal settlement, with associated buildings and routes inland. Tartaron et al. (2011, p. 628) weigh its possible role as Mycenae's principal Saronic harbour."),
            G("The point is the surveyed coastal site, not the centre of modern Korphos. The approach is a model."),
          ],
          limits: "Bronze Age use is well supported. A landfall specific to Agamemnon would require ancient testimony.",
        },
      ],
    },
    {
      id: "home",
      name: "Home, the banquet and later tomb traditions",
      summary: "Aegisthus takes Agamemnon to his house and kills him at a banquet. In Book 11 Agamemnon's ghost also names Clytemnestra as Aegisthus's accomplice and says that she killed Cassandra beside him. Nestor says that Aegisthus rules Mycenae for seven years and that Orestes returns in the eighth to avenge his father. The city of Aegisthus's rule is named; the house of the murder is not.",
      passages: [
        { text: "Then he went with chariot and horses to summon Agamemnon, shepherd of the people, his mind pondering a dastardly deed. So he brought him up all unaware of his doom, and when he had feasted him he slew him, as one slays an ox at the stall. And not one of the comrades of the son of Atreus was left, of all that followed him, nor one of the men of Aegisthus, but they were all slain in the halls.", cite: `Proteus, Odyssey 4.532–537, ${MURRAY}` },
        { text: "Seven years he reigned over Mycenae, rich in gold, after slaying the son of Atreus, and the people were subdued under him; but in the eighth came as his bane the goodly Orestes back from Athens, and slew his father's murderer, the guileful Aegisthus, for that he had slain his glorious father.", cite: `Nestor, Odyssey 3.304–310, ${MURRAY}` },
        { text: "Thus died the hero himself, the son of Atreus, when after long time he came unto famous Amyklai, and drew down with him to death the maiden prophetess, after that he consumed with fire the Trojans' habitations of softness.", cite: "Pindar, Pythian 11.31–33, trans. Ernest Myers (1874)", note: "Later lyric: the Amyklai tradition." },
      ],
      candidates: [
        {
          id: "mycenae",
          label: "Mycenae",
          modern: "Mykines, inland centre in the Argolid",
          coords: [37.731, 22.756],
          kind: "named",
          proposer: "Homer; Pseudo-Apollodorus, Epitome 6.23",
          evidence: [
            T("The Catalogue of Ships gives Agamemnon command of the contingent of Mycenae and the surrounding places, a hundred ships (Iliad 2.569–580). That figure describes the force in the Catalogue, not the size of his returning fleet."),
            T("Odyssey 3.304–310 identifies Mycenae as the seat of Aegisthus's reign. Epitome 6.23 explicitly places Agamemnon's return at Mycenae in its later version."),
            A("Mycenae is an excavated Bronze Age palatial centre (UNESCO, Archaeological Sites of Mycenae and Tiryns). The pin marks the citadel; the Lion Gate documents its architecture."),
            L("Pausanias 2.16.6–7 describes graves attributed to Agamemnon and his companions, and places Clytemnestra and Aegisthus outside the wall in the tradition he records."),
          ],
          limits: "Site archaeology and ancient reception support the prominence of Mycenae. The banquet house and the individual tomb identifications remain open.",
        },
        {
          id: "amyklai",
          label: "Amyklai",
          modern: "Near Sparta, inland Laconia",
          coords: [37.037, 22.45],
          kind: "conjectural",
          proposer: "Pindar; Eduard Schwartz (as reported by Nilsson)",
          evidence: [
            T("Pindar's Pythian 11.31–33 explicitly places the deaths of Agamemnon and Cassandra at Amyklai."),
            L("Pausanias 3.19.6 reports the sanctuary of Alexandra, a statue of Clytemnestra and a tomb supposed to be Agamemnon's. Local tradition identifies Alexandra with Cassandra."),
            A("Salapata interprets the offerings, including material from the early seventh century BCE, in terms of joint hero worship (see also Pavlides, Kernos 34). The votives date to their own archaeological contexts."),
            S("Schwartz's Laconian reading is known here through Nilsson; see also J. M. Hall."),
          ],
          limits: "The literary and cult records document a Laconian tradition. The landing, the actual burial and the identification of excavated remains with individuals are unresolved.",
        },
      ],
    },
    {
      id: "tenedos-epitome",
      name: "Tenedos (later mythography)",
      summary: "In this later account, Agamemnon sacrifices before setting out and calls at Tenedos. The same work later brings him to Mycenae with Cassandra (Epitome 6.23). The intervening track remains unclear.",
      passages: [
        { text: "After sacrificing, Agamemnon put to sea and touched at Tenedos.", cite: "Pseudo-Apollodorus, Epitome 6.5, trans. J. G. Frazer (1921)", note: "Later mythography, not Homer." },
      ],
      candidates: [
        {
          ...tenedos(),
          proposer: "Pseudo-Apollodorus, Epitome 6.5",
          evidence: [
            T("Epitome 6.5 names Tenedos as a stop made by Agamemnon himself."),
            T("In Odyssey 3.159–165 it is Nestor who visits Tenedos, and Odysseus who turns back to favour Agamemnon. Nestor's account leaves Agamemnon himself behind at Troy."),
            G("Bozcaada lies just off the Troad. The pin stands for the island."),
          ],
          limits: "Named for Agamemnon only in the later mythographic branch. Homer does not bring him here, and the onward sailing is left open.",
        },
      ],
    },
    {
      id: "lesbos-nagy",
      name: "Lesbos and Messon (Nagy's lyric reconstruction)",
      summary: "Sappho 17 invokes Hera and recalls a ritual involving the sons of Atreus after Troy. Gregory Nagy reads the festival and a proposed sacrifice as part of a Lesbian variant of both brothers' returns. The berth and the onward track are left open.",
      passages: [],
      candidates: [
        {
          ...lesbos(),
          kind: "conjectural",
          label: "Lesbos (island scale)",
          proposer: "Gregory Nagy, “A poetics of sisterly affect”, §§51–67, 87, 95–109",
          evidence: [
            L("Sappho 17 recalls a ritual on Lesbos involving the sons of Atreus after Troy."),
            T("Odyssey 3.165–179 describes Menelaus catching up with Nestor at Lesbos and the discussion of the route that follows. It is a comparison for Nagy's reconstruction; Chios and Psyria there are sailing landmarks."),
          ],
          limits: "A reconstructed stop from lyric and ritual. Homer places Menelaus at Lesbos, not Agamemnon.",
        },
        {
          id: "messon",
          label: "Messon sanctuary",
          modern: "Mesa, central Lesbos (approximate)",
          coords: [39.235, 26.27],
          kind: "conjectural",
          proposer: "Gregory Nagy (proposed sanctuary association)",
          evidence: [L("Nagy associates the festival of Sappho 17 with the sanctuary at Messon, as the ritual setting of the Lesbian variant.")],
          limits: "A candidate sanctuary context for the ritual, not a landing place. The mapped point is approximate.",
        },
      ],
    },
    {
      id: "fleet-hazards",
      name: "Tenos and Caphereus (fleet hazards)",
      summary: "The mythographic branch recounts a broad storm on the fleet near Tenos and wrecks off Euboea. These are hazards for the Greek fleet as a whole; no passage assigns either landing to Agamemnon.",
      passages: [],
      candidates: [
        {
          id: "collective",
          label: "Collective hazard, no stop for Agamemnon",
          coords: null,
          kind: "unlocated",
          proposer: "Pseudo-Apollodorus, Epitome 6.5–7; Proclus's summary of the Nostoi",
          evidence: [
            T("Epitome 6.5–7 recounts a storm on the fleet near Tenos and wrecks off Euboea."),
            T("Proclus's summary places a storm around the Capherean rocks after Agamemnon sails, in its wider account of the Greek return."),
          ],
          limits: "A pin for an individual stop would need a passage that assigns the named landing to the hero, so none is drawn.",
        },
      ],
    },
    {
      id: "crete-velleius",
      name: "Crete (Velleius's foundation tradition)",
      summary: "A separate Roman-era tradition has a storm drive Agamemnon to Crete, where he founds three cities. The text leaves the Cretan berth and the onward course open.",
      passages: [],
      candidates: [
        {
          id: "crete",
          label: "Crete (regional tradition)",
          coords: null,
          kind: "unlocated",
          proposer: "Velleius Paterculus, Roman History 1.1.2",
          evidence: [T("Velleius associates Agamemnon's storm-driven arrival on Crete with the founding of Mycenae, Tegea and Pergamum there. The Cretan names belong to this separate foundation story.")],
          limits: "A tradition at the scale of the island, with no named berth and no onward course.",
        },
      ],
    },
    {
      id: "argos-aeschylus",
      name: "Argos (Aeschylus's tragedy)",
      summary: "Aeschylus dramatises the killing in an Argive setting. Clytemnestra cites Iphigenia and Aegisthus invokes the feast served to Thyestes: a different treatment of the murder from Homer's banquet.",
      passages: [],
      candidates: [
        {
          id: "argos",
          label: "Argos (literary setting)",
          coords: null,
          kind: "unlocated",
          proposer: "Aeschylus, Agamemnon",
          evidence: [
            T("Aeschylus, Agamemnon 184–247, 1412–1420 and 1577–1611 (trans. H. W. Smyth)."),
            T("Strabo distinguishes the city, the region and wider senses of “Argos”."),
          ],
          limits: "Literary context for the home stage. A city pin for a precise murder site would require stronger localisation.",
        },
      ],
    },
  ],
  routes: [
    {
      id: "mycenae-malea",
      name: "Hypothesis 1: Mycenae via Cape Malea",
      proposer: "Project reconstruction on the transmitted text; Hardy, Hope Simpson",
      description:
        "A project reconstruction that retains the transmitted Malea passage and uses Mycenae as the inland destination. Hardy's note reads the unnamed shore as probably Argive, and Hope Simpson supplies the evidence for a port network. The plotted track and the proposed Nauplia landfall are project choices.",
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
      proposer: "Project reconstruction of the Amyklai tradition; Pindar, Pausanias, Schwartz via Nilsson",
      description:
        "A project reconstruction of the Amyklai tradition, supported by Pindar, Pausanias and cult evidence, with Schwartz as reported by Nilsson. Homer supplies Malea, Pindar supplies the setting of the death, and the coastal landing remains a model point.",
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
      proposer: "Martin P. Nilsson (textual repair); project drawing",
      description:
        "Nilsson replaces Malea with the southernmost cape of the Argive peninsula and brackets Odyssey 4.519–520. He reads the storm as bringing Agamemnon to the edge of the Argolid itself, so the shore associated with Aegisthus is the home shore. The cape coordinate and the Nauplia approach are the project's schematic choices.",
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
      proposer: "Project route; Hope Simpson's road evidence",
      description: "A project Saronic route past Sounion. Hope Simpson's road evidence concerns inland access from the east; it is not a textual identification of Agamemnon's route.",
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
      proposer: "Project route; Tartaron et al.'s harbour evidence",
      description: "A project Saronic route past Sounion, branching to the harbour settlement near Korphos. The Saronic Harbors project provides the archaeological evidence for the settlement; it is not a textual identification of Agamemnon's route.",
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
