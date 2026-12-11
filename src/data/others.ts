import { A, G, L, S, T, type Candidate, type Hero, type LatLng, type Passage } from "./types";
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

const TROY_DEPARTURE: Passage = {
  text: "Half, indeed, of the host held back and remained there with Agamemnon, son of Atreus, shepherd of the host, but half of us embarked and rowed away; and swiftly the ships sailed, for a god made smooth the cavernous sea.",
  cite: `Nestor to Telemachus, Odyssey 3.153–158, ${MURRAY}`,
};
const TENEDOS_QUARREL: Passage = {
  text: "But when we came to Tenedos, we offered sacrifice to the gods, being eager to reach our homes, howbeit Zeus did not yet purpose our return, stubborn god, who roused evil strife again a second time. Then some turned back their curved ships and departed, even the lord Odysseus, the wise and crafty-minded, with his company, once more showing favour to Agamemnon, son of Atreus; but I with the full company of ships that followed me fled on, for I knew that the god was devising evil.",
  cite: `Nestor to Telemachus, Odyssey 3.159–166, ${MURRAY}`,
};
const LESBOS_CROSSING: Passage = {
  text: "And the warlike son of Tydeus fled and urged on his men; and late upon our track came fair-haired Menelaus, and overtook us in Lesbos, as we were debating the long voyage, whether we should sail to sea-ward of rugged Chios, toward the isle Psyria, keeping Chios itself on our left, or to land-ward of Chios past windy Mimas. So we asked the god to shew us a sign, and he shewed it us, and bade us cleave through the midst of the sea to Euboea, that we might the soonest escape from misery.",
  cite: `Nestor to Telemachus, Odyssey 3.167–175, ${MURRAY}`,
};
const GERAESTUS_ARRIVAL: Passage = {
  text: "And a shrill wind sprang up to blow, and the ships ran swiftly over the teeming ways, and at night put in to Geraestus. There on the altar of Poseidon we laid many thighs of bulls, thankful to have traversed the great sea.",
  cite: `Nestor to Telemachus, Odyssey 3.176–179, ${MURRAY}`,
};
const ARGOS_ARRIVAL: Passage = {
  text: "It was the fourth day when in Argos the company of Diomedes, son of Tydeus, tamer of horses, stayed their shapely ships; but I held on toward Pylos, and the wind was not once quenched from the time when the god first sent it forth to blow.",
  cite: `Nestor to Telemachus, Odyssey 3.180–183, ${MURRAY}`,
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
    {
      id: "troy",
      name: "Troy: the divided fleet",
      summary:
        "After Troy falls, Menelaus urges the Greeks to sail and Agamemnon wants them to stay and sacrifice to Athena. The army divides. Nestor launches his ships with the departing group while Agamemnon remains behind.",
      passages: [TROY_DEPARTURE],
      candidates: [
        {
          ...troy(),
          evidence: [
            A("Hisarlık preserves Late Bronze Age levels among a long sequence of occupation (UNESCO, Archaeological Site of Troy)."),
            G("The pin identifies the settlement mound. A separate approximate coastal control point would be needed to measure an embarkation leg."),
            T("Nestor narrates the division and departure in Odyssey 3.130–158."),
          ],
          limits: "Nestor names Troy as the departure region and leaves the embarkation beach and sailed course open.",
        },
      ],
    },
    {
      id: "tenedos",
      name: "Tenedos: sacrifice and renewed quarrel",
      summary:
        "Nestor's group sacrifices at Tenedos, hoping to reach home. A fresh quarrel divides them. Odysseus turns back with his men to support Agamemnon, while Nestor continues with his own ships.",
      passages: [TENEDOS_QUARREL],
      candidates: [
        {
          ...tenedos(),
          evidence: [
            G("Bozcaada lies off the Troad. The gazetteer represents the island; the older model used a separate north-side offshore proxy."),
            T("Odyssey 3.159–166 gives the visit. Pseudo-Apollodorus, Epitome 6.5 assigns Agamemnon a later visit in a different account."),
          ],
          limits: "The island is named. The landing beach, ritual site and subsequent channel remain open.",
        },
      ],
    },
    {
      id: "lesbos",
      name: "Lesbos: choosing the crossing",
      summary:
        "Menelaus catches up with Nestor's party on Lesbos. The crews discuss sailing seaward of Chios towards Psyria or landward past windy Mimas. They ask for a divine sign and are directed to cross the open sea towards Euboea.",
      passages: [LESBOS_CROSSING],
      candidates: [
        {
          ...lesbos(),
          evidence: [
            G("The west-coast point is representative. Chios, Psyria/Psara and Mimas are references in the route choice, not additional port calls."),
            T("Odyssey 3.167–175 preserves the two alternatives and the divine sign. Psyria is an island; Mimas is a mainland headland or mountain."),
          ],
          limits: "The text names the meeting island. Its port and the exact track relative to Chios remain uncertain.",
        },
        {
          id: "chios",
          label: "Chios (route-choice reference)",
          coords: null,
          kind: "unlocated",
          proposer: "Named in Odyssey 3.170–172",
          evidence: [T("The crews consider keeping Chios on their left in the seaward option or passing landward of it.")],
          limits: "A landmark in the deliberation, not a confirmed call, so no port marker or route leg is drawn.",
        },
        {
          id: "psyria",
          label: "Psyria / Psara (route-choice reference)",
          coords: null,
          kind: "unlocated",
          proposer: "Named in Odyssey 3.170–171",
          evidence: [G("Psyria is the islet towards which the seaward alternative would sail.")],
          limits: "A sailing reference in one rejected alternative, not a visited island.",
        },
        {
          id: "mimas",
          label: "Windy Mimas (route-choice reference)",
          coords: null,
          kind: "unlocated",
          proposer: "Named in Odyssey 3.172",
          evidence: [G("Mimas is a mainland geographic feature in the landward alternative.")],
          limits: "A headland or mountain used to describe a possible course, not a landing place.",
        },
      ],
    },
    {
      id: "geraestus",
      name: "Geraestus: arrival by night",
      summary: "A strong wind carries the ships across. They put in at Geraestus by night and thank Poseidon for the crossing with a sacrifice of bulls.",
      passages: [GERAESTUS_ARRIVAL],
      candidates: [
        {
          ...geraestus(),
          evidence: [
            A("Two Kimolian decrees attest a sanctuary of Poseidon Geraistios. The inscriptions and historical harbour help localise the later cult at Kastri (Hesperia, pp. 183–194)."),
            G("Lesbos to Geraestus is about 189.9 km in the sea-grid model: 8.54, 5.70 or 4.27 knots for 12, 18 or 24 hours under way."),
            T("The arrival is at night, but Homer records neither departure time nor duration."),
          ],
          limits: "Historical cult evidence can anchor the named harbour. The sea grid supplies conditional speeds against a modern shoreline, not a measured ancient voyage.",
        },
      ],
    },
    {
      id: "sounion",
      name: "Cape Sounion: Menelaus stays behind",
      summary:
        "Nestor recalls sailing with Menelaus as far as Sounion. Apollo kills Phrontis, Menelaus's helmsman, and Menelaus stays to bury him. This retrospective belongs to the later account of Menelaus's voyage, not the earlier crossing sequence in 3.130–183.",
      passages: [
        {
          text: "Now we were sailing together on our way from Troy, the son of Atreus and I, in all friendship; but when we came to holy Sunium, the cape of Athens, there Phoebus Apollo assailed with his gentle shafts and slew the helmsman of Menelaus, as he held in his hands the steering-oar of the speeding ship, even Phrontis, son of Onetor, who excelled the tribes of men in piloting a ship when the storm winds blow strong. So Menelaus tarried there, though eager for his journey, that he might bury his comrade and over him pay funeral rites.",
          cite: `Nestor on Menelaus, Odyssey 3.276–285, ${MURRAY}`,
          note: "Retrospective passage. The burial belongs to Menelaus's party; the earlier crossing narrative does not specify this stop.",
        },
      ],
      candidates: [
        {
          ...sounion(),
          evidence: [
            L("The standing temple belongs to the Classical sanctuary of Poseidon. Homer's Phrontis episode instead describes Apollo and a funeral."),
            G("The headland is named and identifiable. ‘Shared reach’ is more precise than a confirmed landing by Nestor."),
            T("Pseudo-Apollodorus, Epitome 6.1 groups Nestor and Diomedes as successful returners and contrasts them with Menelaus's storm, without supplying a measured itinerary."),
          ],
          limits: "The Sounion burial belongs to Menelaus's party. The exact moment and route of the separation remain open.",
        },
      ],
    },
    {
      id: "harbour",
      name: "Romanou: an approach to inland Pylos",
      summary:
        "Nestor says that he continued to Pylos, but the Odyssey names no shore for his arrival. When Telemachus visits years later, he finds people sacrificing on the shore. The inland palace requires a separate coastal approach in the Romanou model.",
      passages: [
        {
          text: "Here the townsfolk on the shore of the sea were offering sacrifice of black bulls to the dark-haired Earth-shaker.",
          cite: `Odyssey 3.5–6, ${MURRAY}`,
          note: "Related Homeric passage: Telemachus's later visit, not Nestor's return from Troy.",
        },
      ],
      candidates: [
        {
          id: "romanou",
          label: "Romanou and the Selas floodplain",
          modern: "Coast north of Navarino Bay",
          coords: [36.985, 21.645],
          kind: "conjectural",
          proposer: "Pylos Regional Archaeological Project; later harbour research",
          evidence: [
            A("PRAP used sediment cores to propose a rectangular basin and channel in the modified Selas floodplain. A later review notes that the artificial Late Helladic harbour remains controversial and has had limited follow-up (Harbours and Hinterlands, Romanou, p. 7)."),
            G("The pin represents a coastal approach, distinct from the core and basin area, any proposed canal or ancient outlet, and the land route to the palace ridge."),
            S("Romanou has been proposed for the Linear B place ro-o-wa. That toponym identification interprets administrative and landscape evidence; Homer leaves the harbour unnamed."),
          ],
          limits: "Romanou is a possible palace-port landscape. The dates, function, outlet and exact berth require distinct evidential claims.",
        },
        {
          id: "navarino-landing",
          label: "Navarino Bay landing proxy",
          modern: "Illustrative coastal point near Koryphasion",
          coords: [36.94, 21.68],
          kind: "proxy",
          proposer: "Project illustration for the Koryphasion coastal model",
          evidence: [
            G("This separate point keeps a possible bay landing distinct from the promontory and Classical settlement at Koryphasion."),
            T("Telemachus's shore sacrifice helps discuss the relation between shore and town, but belongs to a different voyage."),
          ],
          limits: "An illustrative landing marker only. The age and location of landscape features remain independent research questions.",
        },
      ],
    },
    {
      id: "pylos",
      name: "Pylos: the home named by Nestor",
      summary:
        "Nestor says he kept sailing for Pylos and the wind stayed with him. The fourth-day arrival in the same sentence concerns Diomedes's company at Argos. The candidates preserve the ancient debate over which Pylos Nestor called home.",
      passages: [
        ARGOS_ARRIVAL,
        {
          text: "It contains a sanctuary of Athena with the title Coryphasia, and a house called the house of Nestor, in which there is a painting of him.",
          cite: "Pausanias 4.36.2, trans. W. H. S. Jones",
          note: "Ancient witness in context. The full paragraph also names tombs and a cattle cave.",
        },
      ],
      candidates: [
        {
          id: "englianos",
          label: "Palace at Ano Englianos",
          modern: "Messenia",
          coords: [37.027, 21.695],
          kind: "conjectural",
          proposer: "University of Cincinnati excavations; Messenian reconstruction",
          evidence: [
            A("The Mycenaean palace and its extensive Linear B archive provide the strongest site-level support for the Messenian reconstruction; pu-ro belongs to the Bronze Age administrative record."),
            G("The palace stands inland on a ridge. Hypothesis 1 uses the Romanou coastal model before an overland connection; the modelled sea distance is about 709.4 km."),
            T("Odyssey 3.180–183 names Pylos as Nestor's destination. Odyssey 3.1–15 describes Telemachus's later visit; Iliad 2.591–602 links Nestor to Pylos and gives him ninety ships in the expedition catalogue."),
          ],
          limits: "The palace and archive anchor the pairing with Bronze Age Pylos. Nestor's personal residence and voyage remain literary claims, and the poem never names the port.",
        },
        {
          id: "koryphasion",
          label: "Pylos at Koryphasion",
          modern: "Bay of Navarino, Messenia",
          coords: [36.957, 21.657],
          kind: "conjectural",
          proposer: "Pausanias 4.36.1–3",
          evidence: [
            L("Pausanias reports a sanctuary of Athena Koryphasia, a house attributed to Nestor, and tomb and cattle-cave traditions."),
            G("This pin represents the promontory and Classical settlement, separate from the illustrative Navarino landing proxy. The model reports about 703.5 km."),
            T("Thucydides 4.3 and 4.26–41 concern Pylos and Sphacteria in 425 BCE and clarify the historical location, not the Homeric voyage."),
          ],
          limits: "The ancient reception tradition has a firm geographical focus. Its buildings and tombs do not date the Homeric voyage.",
        },
        {
          id: "triphylia",
          label: "Triphylian coastal proxy",
          modern: "Near Lepreon, western Peloponnese (regional endpoint)",
          coords: [37.5, 21.58],
          kind: "proxy",
          proposer: "Project coastal proxy for Strabo's regional reading",
          evidence: [
            G("The regional coastal proxy is separate from the unlocated ancient place record. The model's roughly 763.2 km total depends on this selected endpoint."),
            T("Strabo 8.3.7, 14 and 26–29 uses rival place names and Homeric geography to favour Triphylia, including the Alpheus and the geography of Nestor's youthful exploits."),
          ],
          limits: "Strabo localises a region in an ancient geographical debate, not a shore at which the returning fleet moored. The settlement and port coordinates remain open.",
        },
        {
          id: "triphylian-pylos",
          label: "Triphylian Pylos (ancient place record)",
          coords: null,
          kind: "unlocated",
          proposer: "Strabo's regional reading; Pleiades 573490",
          evidence: [S("The gazetteer leaves the ancient site unlocated; the Atlas coastal proxy must not be mistaken for a securely identified settlement.")],
          limits: "An unlocated place record, provided to keep the literary identification separate from the model endpoint.",
        },
        {
          id: "kakovatos",
          label: "Kakovatos archaeological site",
          modern: "Triphylia",
          coords: [37.455, 21.65],
          kind: "conjectural",
          proposer: "Wilhelm Dörpfeld, Alt-Pylos (1908)",
          evidence: [
            A("The early Mycenaean settlement and rich tholos tombs include Late Helladic IIA material. Modern re-excavation documented settlement buildings as well as the previously known tombs, a different chronological profile from the later palatial archive at Ano Englianos."),
            S("Dörpfeld's 1908 Alt-Pylos linked the site to the Homeric debate (AM 33, pp. 295–317, pls. XV–XVII), separately from Strabo's regional reading."),
            G("The site is inland of the modelled sea endpoint. The 0.2 km difference between the published Triphylian model totals has no power to distinguish their literary identifications."),
          ],
          limits: "The archaeological feature supports a site-specific proposal; the actual landing remains unspecified and requires its own coastal proxy.",
        },
        {
          id: "kakovatos-approach",
          label: "Kakovatos coastal approach",
          modern: "Schematic sea endpoint west of the site",
          coords: [37.45, 21.55],
          kind: "proxy",
          proposer: "Project model for Dörpfeld's site identification",
          evidence: [G("This separate sea endpoint allows the model to draw an overland connection to the archaeological site rather than sailing to the settlement pin.")],
          limits: "A modelling feature only. No ancient source identifies this shore as Nestor's berth.",
        },
        {
          id: "eleian-pylos",
          label: "Eleian Pylos (ancient namesake)",
          modern: "Pleiades 570639 representative point",
          coords: [37.899734, 21.518025],
          kind: "conjectural",
          proposer: "Strabo 8.3.7, 26–29; Pausanias 4.36.1 and 6.22.5–6",
          evidence: [
            T("Strabo records Eleian Pylos among the three rival names. Pausanias distinguishes its foundation tradition and describes its site."),
            G("The pin uses the Pleiades representative point for the ancient namesake; it is not a plotted return landing."),
          ],
          limits: "An ancient namesake and rival claim in the Pylos debate. Any return landing remains open.",
        },
      ],
    },
    {
      id: "gerenia",
      name: "Gerenia: biographical context",
      summary: "Nestor's epithet and later traditions about his upbringing or refuge belong before the homecoming from Troy, not to its itinerary.",
      passages: [],
      candidates: [
        {
          id: "gerenia",
          label: "Gerenia (related-place note)",
          coords: null,
          kind: "unlocated",
          proposer: "Pausanias 3.26.8–9; Odyssey 3.102",
          evidence: [
            L("Pausanias preserves versions in which Nestor grew up at Gerenia or took refuge there when Heracles captured Pylos."),
            T("The epithet ‘Gerenian’ appears at Odyssey 3.102."),
          ],
          limits: "Biographical context before the homecoming. No return voyage stop or coordinate is inferred.",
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
      description: "Tests Dörpfeld's identification of Nestor's Pylos with the early Mycenaean site at Kakovatos, using a separate coastal approach and an overland connection.",
      metrics: [{ label: "Modelled sea distance", value: "≈ 763.4 km" }],
      stops: [
        ...nestorOpening,
        { stage: "sounion", candidate: "sounion", via: [[37.6, 24.16]] },
        { stage: "pylos", candidate: "kakovatos-approach", via: TO_PYLOS, overlandTo: [37.455, 21.65] },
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
    {
      id: "troy",
      name: "Troy: the departure group",
      summary:
        "The Greeks split at Troy after a quarrel over whether to sail or stay and sacrifice to Athena. Nestor leaves with part of the fleet and later names Diomedes among those who press on after the second quarrel at Tenedos.",
      passages: [TROY_DEPARTURE],
      candidates: [
        {
          ...troy(),
          evidence: [
            A("The archaeological mound preserves many settlement phases, including Late Bronze Age levels (UNESCO, Archaeological Site of Troy)."),
            T("Odyssey 3.130–167 gives the split and places Diomedes in the group that continues after it. Pseudo-Apollodorus, Epitome 6.1 later describes Nestor, Diomedes and Menelaus sailing in company."),
          ],
          limits: "The city serves as a departure-region pin. An exact anchorage or an individual ship's track remains unlocated.",
        },
      ],
    },
    {
      id: "tenedos",
      name: "Tenedos: Diomedes presses on",
      summary:
        "The departing Greeks make offerings at Tenedos. When another quarrel breaks out, Odysseus turns back and Nestor continues. Diomedes also urges his men to sail on; Menelaus then catches up on Lesbos.",
      passages: [TENEDOS_QUARREL],
      candidates: [
        {
          ...tenedos(),
          evidence: [
            G("The island-scale location leaves the berth and sacrifice site unplaced."),
            T("The sacrifice is narrated in the plural. Diomedes is named as pressing onward in Odyssey 3.167, so his use of Tenedos is a reading of the shared itinerary."),
          ],
          limits: "Attribute the stop to Nestor's company account and the order to sail onward to Diomedes; no individual berth is known.",
        },
      ],
    },
    {
      id: "lesbos",
      name: "Lesbos: the shared route discussion",
      summary:
        "Diomedes presses on with his men. Menelaus catches up with the company on Lesbos while they consider how to pass Chios. A divine sign directs them across open water towards Euboea.",
      passages: [LESBOS_CROSSING],
      candidates: [
        {
          ...lesbos(),
          evidence: [
            G("Lesbos is marked as an island with an approximate west-coast model control. Chios, Psyria and Mimas remain route-choice references."),
            T("The Greek dual at Odyssey 3.168 links the two leaders. Nestor narrates the deliberation collectively and leaves the anchorage open."),
          ],
          limits: "The intermediate landfall belongs to the group narrative, not to Diomedes alone, and the exact anchorage is unknown.",
        },
        {
          id: "chios",
          label: "Chios (route-choice reference)",
          coords: null,
          kind: "unlocated",
          proposer: "Named in Odyssey 3.170–172",
          evidence: [T("The company considers sailing seaward or landward of Chios before the divine sign directs it towards Euboea.")],
          limits: "A geographic reference in the deliberation, not a confirmed call, so no port marker or route leg is drawn.",
        },
        {
          id: "psyria",
          label: "Psyria / Psara (route-choice reference)",
          coords: null,
          kind: "unlocated",
          proposer: "Named in Odyssey 3.170–171",
          evidence: [G("Psyria is the islet towards which the seaward alternative would sail.")],
          limits: "A sailing reference in one rejected alternative, not a visited island.",
        },
        {
          id: "mimas",
          label: "Windy Mimas (route-choice reference)",
          coords: null,
          kind: "unlocated",
          proposer: "Named in Odyssey 3.172",
          evidence: [G("Mimas is a mainland geographic feature in the landward alternative.")],
          limits: "A headland or mountain used to describe a possible course, not a landing place.",
        },
      ],
    },
    {
      id: "geraestus",
      name: "Geraestus: the last shared arrival",
      summary:
        "The company crosses to Euboea and puts in at Geraestus by night. The narrative next gives Diomedes's fourth-day arrival at Argos and leaves his final sea leg undescribed.",
      passages: [GERAESTUS_ARRIVAL],
      candidates: [
        {
          ...geraestus(),
          evidence: [
            A("The two Kimolian decrees provide later epigraphic evidence for the sanctuary of Poseidon Geraistios."),
            G("The harbour at the south end of Euboea is more precise than an island-centre marker and remains distinct from the offshore routing point."),
            T("This is the final named shared arrival in Odyssey 3.167–179. Diomedes is not mentioned in the later Sounion episode at 3.276–285."),
          ],
          limits: "Geraestus anchors the shared company account. Assigning the later stop at Sounion to Diomedes would require a further assumption.",
        },
      ],
    },
    {
      id: "landing",
      name: "The Argos landing: which shore?",
      summary:
        "Nestor says that the ships of Diomedes's men moor at Argos on the fourth day, then returns to his own voyage towards Pylos. Argos is the destination name; the surveyed or plotted coast points are alternatives for the unspecified landing shore.",
      passages: [ARGOS_ARRIVAL],
      candidates: [
        {
          ...nauplia(),
          label: "Nauplia coastal candidate",
          proposer: "Project hypothesis 1; Strabo 8.6.2; Hope Simpson",
          evidence: [
            A("Nearby Tiryns is a Late Bronze Age fortified centre with substantial remains. Hope Simpson discusses the larger road and port network and its relation to Mycenae."),
            G("Nauplia is the possible coastal point; Tiryns is a separate inland or formerly coast-adjacent citadel landscape. The two points represent different features."),
            T("Iliad 2.559–568 names Tiryns and Argos. Strabo 8.6.2 describes Nauplia as an Argive naval station, a later source for coastal access."),
            G("About 159.9 km from Geraestus: at least 3.60, 2.40 or 1.80 knots for 24, 36 or 48 hours under way. These great-circle values are lower-bound scenarios, not navigable tracks."),
          ],
          limits: "The combination supplies a plausible coastal and inland connection. Neither source identifies a berth used by this fleet, and Homer does not specify where the fourth-day count starts.",
        },
        {
          id: "asine",
          label: "Asine / Kastraki",
          modern: "Near Tolo, Argolic Gulf",
          coords: [37.527, 22.875],
          kind: "conjectural",
          proposer: "Project hypothesis 2, from the Catalogue of Ships",
          evidence: [
            A("Swedish excavations document Bronze Age activity. Combined underwater fieldwork describes a wider harbour area towards the Tolo–Romvi strait; apparent waterfront structures require individual dates."),
            G("The site occupies a coastal promontory flanked by beaches. The harbour study encompasses a wider zone than the acropolis pin."),
            T("Asine is a Catalogue town in the contingent. Pausanias 2.36.4–5 gives later destruction and settlement traditions."),
            G("About 154.6 km from Geraestus: at least 3.48, 2.32 or 1.74 knots for 24, 36 or 48 hours. These are lower-bound great-circle scenarios."),
          ],
          limits: "The topography supports comparison and does not decide where the returning boats moored. The 5.3 km difference from Nauplia does not distinguish the hypotheses.",
        },
        {
          id: "temenion",
          label: "Temenion (coastal research note)",
          coords: null,
          kind: "unlocated",
          proposer: "Strabo 8.6.2; Pausanias 2.38.1",
          evidence: [
            L("Pausanias connects the coastal area to Temenus and notes cults of Poseidon and Aphrodite."),
            G("Strabo places Temenion by the sea, 26 stadia from Argos, giving another coastal access reference closer to the inland centre."),
          ],
          limits: "A low-confidence regional research note with the identification and period kept visible. A Bronze Age berth or a Diomedes-specific visit would require independent evidence.",
        },
      ],
    },
    {
      id: "argos",
      name: "Argos: the destination and its region",
      summary:
        "The Iliad gives Diomedes, Sthenelus and Euryalus a contingent drawn from Argos, Tiryns and other towns. In the Odyssey, Nestor reports that Diomedes's company reaches Argos on the fourth day, a destination that can encompass its coastal approaches.",
      passages: [
        {
          text: "And they that held Argos and Tiryns, famed for its walls, and Hermione and Asine, that enfold the deep gulf, Troezen and Eïonae and vine-clad Epidaurus, and the youths of the Achaeans that held Aegina and Mases,—these again had as leaders Diomedes, good at the war-cry, and Sthenelus, dear son of glorious Capaneus. And with them came a third, Euryalus, a godlike warrior, son of king Mecisteus, son of Talaus; but leader over them all was Diomedes, good at the war-cry. And with these there followed eighty black ships.",
          cite: "The Catalogue of Ships, Iliad 2.559–568, trans. A. T. Murray (1924)",
        },
      ],
      candidates: [
        {
          id: "argos",
          label: "Argos",
          modern: "Argos, Argolid",
          coords: [37.63, 22.72],
          kind: "named",
          proposer: "Named in Odyssey 3.180–183",
          evidence: [
            L("Pausanias 2.24.2 attributes the shrine of Athena Oxyderkes to Diomedes and connects it with Athena clearing his sight at Troy; compare Iliad 5.124–128."),
            G("The city pin is inland, so the model uses an overland connection from the coast. Strabo 8.6.5–7 discusses differing uses of the name Argos."),
            T("The Catalogue's eighty ships describe the expedition contingent, not the size of the returning fleet."),
          ],
          limits: "The text establishes an Argive homecoming. It leaves the returning contingent size and precise shore open; ships should not be described as moored at the inland city pin.",
        },
        {
          id: "tiryns",
          label: "Tiryns",
          modern: "Fortified Bronze Age centre near Nauplia",
          coords: [37.599, 22.799],
          kind: "named",
          proposer: "Iliad 2.559–568; UNESCO World Heritage record",
          evidence: [
            A("Tiryns is a Late Bronze Age fortified centre with substantial architectural remains, separate from the Nauplia coastal candidate."),
            T("The Catalogue names walled Tiryns and Argos in Diomedes's contingent."),
            G("The site belongs to the inland or formerly coast-adjacent citadel landscape linked to the possible Nauplia approach."),
          ],
          limits: "An archaeological centre and Catalogue town, not an identified berth for the returning ships.",
        },
      ],
    },
    {
      id: "daunia",
      name: "Daunia: later foundations and port geography",
      summary:
        "In later accounts Diomedes becomes a founder in Daunia. Virgil's envoys find him establishing Argyripa and seek military help, which he refuses. Strabo names Argyrippa and Canusium in the foundation tradition and describes Salapia separately as Argyrippa's port.",
      passages: [
        {
          text: "He was founding a town, named Argyripa after his ancestral people, on the conquered fields of Iapygian Garganus.",
          cite: "Virgil, Aeneid 11.245–247, trans. J. W. Mackail",
          note: "Later Latin witness: Venulus reports to the Latins. The envoys' report and Diomedes's refusal to enter a new war extend through 11.295.",
        },
      ],
      candidates: [
        {
          id: "arpi",
          label: "Argyrippa / Argos Hippium / Arpi",
          modern: "Near Foggia, Apulia",
          coords: [41.56, 15.6],
          kind: "conjectural",
          proposer: "Strabo 6.3.9; Virgil, Aeneid 11",
          evidence: [
            G("The Arpi site near Foggia is an inland settlement; the Greek and Latin name variants are kept together."),
            T("Strabo gives the name sequence and reports the city's attribution to Diomedes. Virgil's foundation narrative is a separate Roman literary witness."),
            S("The University of Zurich source register distinguishes the literary association from the lack of an identified local find for Diomedes himself."),
          ],
          limits: "A foundation tradition anchored to an ancient settlement. The route from Argos remains open.",
        },
        {
          id: "canusium",
          label: "Canusium / Canosa di Puglia",
          modern: "Canosa di Puglia",
          coords: [41.22, 16.07],
          kind: "conjectural",
          proposer: "Strabo 6.3.9",
          evidence: [
            G("Strabo describes a town in the plain and an emporium of the Canusitae on the Aufidus, modern Ofanto; the inland city and river facility are separate features."),
            T("In Strabo 6.3.9, ‘Both are said to have been founded by Diomedes’ refers to Canusium and Argyrippa."),
          ],
          limits: "The passage attests the foundation claim and regional port geography, without a Diomedes landing or secure itinerary.",
        },
        {
          id: "salapia",
          label: "Salapia / Salpia wetland and port landscape",
          modern: "Apulian coast",
          coords: [41.39, 15.96],
          kind: "conjectural",
          proposer: "Strabo 6.3.9; Vitruvius 1.4.12; Goffredo and Totten (2024)",
          evidence: [
            A("Survey, excavation and environmental work distinguish pre-Roman Salpia vetus, Roman Salapia and medieval Salpi, with changes in lagoon access; the pin's phase must be explicit when using site imagery."),
            G("Strabo calls Salapia the Argyrippini's port and discusses the river and lagoon separately from the foundation of the two inland cities."),
            T("Vitruvius 1.4.12 gives Diomedes and Elpias of Rhodes as rival founders of Old Salpia and describes the later relocation and opening of the lagoon to the sea."),
          ],
          limits: "The material anchors a later settlement and port history. It leaves the hero's place of landing unresolved.",
        },
      ],
    },
    {
      id: "adriatic-traditions",
      name: "Sipontum and the Adriatic traditions",
      summary:
        "Strabo reports a further foundation claim at Sipus, traditions of Diomedes's disappearance and his men becoming birds, and competing endings to his story. Excavated cult evidence in Dalmatia answers a different question from the ancient island names.",
      passages: [],
      candidates: [
        {
          id: "sipontum",
          label: "Sipus / Sipontum",
          modern: "Near Manfredonia, Apulia (approximate)",
          coords: [41.6, 15.883],
          kind: "conjectural",
          proposer: "Strabo 6.3.9",
          evidence: [T("Strabo reports a further foundation claim at Sipus alongside traditions of Diomedes's disappearance and his men becoming birds.")],
          limits: "A foundation-tradition card, not a narrated leg from Argos or evidence for a particular landing.",
        },
        {
          id: "diomedean-islands",
          label: "Islands of Diomedes (regional motif)",
          coords: null,
          kind: "unlocated",
          proposer: "Strabo 6.3.9; MANTO source register",
          evidence: [T("Strabo records competing endings, including return home, remaining in Italy and the Heneti's apotheosis account. The island names have competing modern correlations.")],
          limits: "A regional island-motif note. No single modern island equation is treated as secure.",
        },
        {
          id: "tremiti",
          label: "Tremiti Islands (modern correlation)",
          modern: "Apulia, Italy (approximate island-group point)",
          coords: [42.12, 15.51],
          kind: "conjectural",
          proposer: "Modern correlation registered separately from Strabo's account",
          evidence: [S("The Tremiti equation is one modern identification of the Islands of Diomedes and must remain separately sourced from the ancient island motif.")],
          limits: "A modern correlation, not a secure identification of the islands Strabo described or a plotted voyage.",
        },
        {
          id: "palagruza",
          label: "Palagruža (cult evidence)",
          modern: "Dalmatian island (approximate)",
          coords: [42.39, 16.26],
          kind: "conjectural",
          proposer: "Čače, Johnston, Kirigin and Šešelj, corpus of Greek graffiti from Dalmatia",
          evidence: [A("Pottery graffiti and related finds support the presence of a sanctuary of Diomedes on Palagruža.")],
          limits: "The material shows later cult and maritime activity. It does not settle which island Strabo described or supply the hero's voyage.",
        },
        {
          id: "cape-ploca",
          label: "Cape Ploča (cult evidence)",
          coords: null,
          kind: "unlocated",
          proposer: "Čače, Johnston, Kirigin and Šešelj, corpus of Greek graffiti from Dalmatia",
          evidence: [A("The edited corpus distinguishes Cape Ploča from Palagruža and records material associated with Diomedes's cult.")],
          limits: "Later cult evidence, kept separate from the island identification and from any reconstructed itinerary.",
        },
      ],
    },
    {
      id: "later-alternatives",
      name: "Aegialia and Libya: separate later accounts",
      summary: "These later episodes are preserved by different witnesses and remain separate from Homer's Argive homecoming.",
      passages: [],
      candidates: [
        {
          id: "aegialia",
          label: "Aegialia and Cometes (later episode)",
          coords: null,
          kind: "unlocated",
          proposer: "Pseudo-Apollodorus, Epitome 6.9",
          evidence: [T("Epitome 6.9 makes Nauplius responsible for bringing Aegialia and Cometes together.")],
          limits: "A related literary note about Diomedes's household, not a place on his Homeric return route.",
        },
        {
          id: "libya",
          label: "Libya (regional later account)",
          coords: null,
          kind: "unlocated",
          proposer: "Pseudo-Plutarch, Parallel Stories 23, attributing Juba, Libyan History 3",
          evidence: [T("Pseudo-Plutarch attributes to Juba a storm-driven landfall in Libya and rescue by Callirrhoe.")],
          limits: "A regional-scale account from a named later witness. It is not connected to the Argive homecoming by a drawn route.",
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

const menelausOpening = [
  { stage: "tenedos", candidate: "bozcaada" },
  { stage: "lesbos", candidate: "lesbos" },
  { stage: "geraestus", candidate: "porto-kastri", via: [[38.2, 24.78], [38.0, 24.66]] as LatLng[] },
  { stage: "sounion", candidate: "sounion", via: [[37.75, 24.3]] as LatLng[] },
  { stage: "malea", candidate: "malea", via: [[36.9, 23.65]] as LatLng[] },
];
/** Shared Homeric ending: the text gives the events but no course, so neither stop receives a measured line. */
const menelausEnding = [
  { stage: "nile", candidate: "nile-region" },
  { stage: "lacedaemon", candidate: "sparta", noLeg: true },
];

export const menelaus: Hero = {
  id: "menelaus",
  name: "Menelaus",
  epithet: "A divided fleet and the problem of Pharos",
  summary:
    "Menelaus returns in the eighth year, an elapsed absence rather than eight years of sailing. Did he himself stop on Crete, or did his five ships reach Egypt while another part of the fleet was wrecked there? A second question concerns Pharos, which Homer places a day's sail from Egypt. The Egyptian branch and the Cretan episode are competing versions of one portion of the voyage; both carry the same Homeric ending, from Pharos back to the Nile and home to Lacedaemon.",
  stages: [
    {
      id: "tenedos",
      name: "Departure from the Troad",
      summary:
        "Menelaus urges the Greeks to sail, while Agamemnon wants to remain and appease Athena. Part of the fleet leaves. Nestor recalls sacrificing with his group on Tenedos and a second quarrel. Menelaus is individually named again when he catches up at Lesbos.",
      passages: [
        {
          text: "Then in truth Menelaus bade all the Achaeans think of their return over the broad back of the sea, but in no wise did he please Agamemnon, for he was fain to hold back the host and to offer holy hecatombs, that he might appease the dread wrath of Athena,—fool! nor knew he this, that with her was to be no hearkening; for the mind of the gods that are forever is not quickly turned.",
          cite: `Nestor to Telemachus, Odyssey 3.141–147, ${MURRAY}`,
        },
        {
          text: "But when we came to Tenedos, we offered sacrifice to the gods, being eager to reach our homes, howbeit Zeus did not yet purpose our return, stubborn god, who roused evil strife again a second time.",
          cite: `Nestor to Telemachus, Odyssey 3.159–161, ${MURRAY}`,
        },
      ],
      candidates: [
        {
          ...tenedos(true),
          evidence: [
            G("Bozcaada is the offshore island of the Troad. The pin at 39.83° N, 26.05° E is the shared starting point of the model."),
            T("Odyssey 3.141–179 distinguishes Menelaus's policy at Troy from the collective sacrifice at Tenedos and his joining at Lesbos. Pseudo-Apollodorus, Epitome 6.1 and Proclus give differently compressed departures."),
          ],
          limits: "A model origin with a group-source note. The actual embarkation harbour and Menelaus's individual sequence between Troy and Lesbos are unknown.",
        },
        {
          ...troy(),
          proposer: "Standard identification; city and departure region",
          evidence: [
            A("Hisarlık is the multi-period site of Troy, with Late Bronze Age levels (UNESCO, Archaeological Site of Troy)."),
            T("The Catalogue identifies Menelaus's Laconian contingent (Iliad 2.581–590)."),
          ],
          limits: "Marks the city and departure region. It does not identify the harbour from which Menelaus's ships put out.",
        },
      ],
    },
    {
      id: "lesbos",
      name: "Lesbos: Menelaus catches up",
      summary:
        "Menelaus catches up with Nestor and Diomedes on Lesbos. The company considers two courses around Chios. A divine sign sends them across open water towards Euboea.",
      passages: [LESBOS_CROSSING],
      candidates: [
        {
          ...lesbos(),
          modern: "Lesbos, Greece (island-scale marker)",
          evidence: [
            T("Menelaus “overtook us in Lesbos, as we were debating the long voyage” (Odyssey 3.168–169)."),
            G("Chios, Psyria and Mimas describe alternative courses considered during the meeting; they are not stops (Dickinson College Commentaries on Odyssey 3)."),
          ],
          limits: "The meeting is explicit. The harbour and the exact track across the Aegean are unspecified.",
        },
      ],
    },
    {
      id: "geraestus",
      name: "Geraestus: the shared arrival",
      summary: "The ships cross open water with a strong wind, arrive at Geraestus at night and sacrifice to Poseidon.",
      passages: [GERAESTUS_ARRIVAL],
      candidates: [
        {
          ...geraestus(),
          evidence: [
            T("The arrival and the sacrifice are narrated in the plural, for the whole company (Odyssey 3.176–179)."),
            L("Later inscribed decrees attest the sanctuary of Poseidon Geraistios (Two Kimolian Dikast Decrees from Geraistos, Hesperia, pp. 183–194)."),
            G("The harbour-area gazetteer entry is used (ToposText, Geraistos / Porto Kastri)."),
          ],
          limits: "The arrival and sacrifice are collective. “At night” gives the time of arrival, not a sailing duration.",
        },
      ],
    },
    {
      id: "sounion",
      name: "Cape Sounion: the burial of Phrontis",
      summary:
        "Nestor and Menelaus sail together as far as Sounion. Apollo kills Phrontis, Menelaus's helmsman, while he is steering. Menelaus interrupts his voyage to bury and honour him. Nestor gives no length for the delay.",
      passages: [
        {
          text: "Now we were sailing together on our way from Troy, the son of Atreus and I, in all friendship; but when we came to holy Sunium, the cape of Athens, there Phoebus Apollo assailed with his gentle shafts and slew the helmsman of Menelaus, as he held in his hands the steering-oar of the speeding ship, even Phrontis, son of Onetor, who excelled the tribes of men in piloting a ship when the storm winds blow strong. So Menelaus tarried there, though eager for his journey, that he might bury his comrade and over him pay funeral rites.",
          cite: `Nestor to Telemachus, Odyssey 3.276–285, ${MURRAY}`,
        },
      ],
      candidates: [
        {
          ...sounion(),
          evidence: [
            T("Odyssey 3.276–285 joins the two captains at Sounion and assigns the delay to Menelaus. Epitome 6.29 also names Sounion and then sends Menelaus to Crete."),
            A("The headland's documented sanctuary of Poseidon supplies later sacred context. The standing Classical temple and the story of Phrontis are evidence from different periods."),
            G("The headland at the southern tip of Attica gives a secure regional point (Pleiades 580108)."),
          ],
          limits: "A secure cape. The poem gives no burial site on it and no length for the delay.",
        },
      ],
    },
    {
      id: "malea",
      name: "Cape Malea: the storm divides the fleet",
      summary:
        "Menelaus makes for the steep headland of Malea. Zeus unleashes winds and waves and divides the fleet. Nestor next describes wrecked ships on Crete and five ships carried to Egypt.",
      passages: [
        {
          text: "But when he in his turn, as he passed over the wine-dark sea in the hollow ships, reached in swift course the steep height of Malea, then verily Zeus, whose voice is borne afar, planned for him a hateful path and poured upon him the blasts of shrill winds, and the waves were swollen to huge size, like unto mountains. Then, parting his ships in twain, he brought some to Crete, where the Cydonians dwelt about the streams of Iardanus.",
          cite: `Nestor to Telemachus, Odyssey 3.286–293, ${MURRAY}`,
        },
        {
          note: "Historical witness: the Corcyraeans' explanation",
          text: "They had prepared an excuse for the Greeks, which they did in fact use. When the Greeks blamed them for failing to come to their aid, the Corcyraeans said they had crewed sixty triremes but could not round Malea because of the Etesian winds. That was how they had missed Salamis, they said, and cowardice had played no part in their absence from the sea battle.",
          cite: "Herodotus 7.168.4, translation from the project supplement",
        },
      ],
      candidates: [
        {
          ...malea(),
          evidence: [
            G("The cape is at the southeastern tip of the Peloponnese, opposite the waters around Kythera. It marks the approximate point of the narrative's storm; the Tenedos-to-Malea total is a model distance."),
            T("Herodotus 7.168.2–4 says the Corcyraeans waited off Pylos and Taenarum to see how the war would go. The wind claim is their explanation to the Greeks."),
            G("Modern summer Etesian statistics illustrate regional wind hazards (Poupkou et al., 1979–2009)."),
          ],
          limits: "The pin stands for a storm and fleet-divergence event. The Homeric storm has no specified season or initial wind bearing; the southwest wind in 3.295 belongs to the Cretan coast scene.",
        },
      ],
    },
    {
      id: "crete",
      name: "Crete: Menelaus himself (later version)",
      summary:
        "In Nestor's account the Cretan wreck concerns part of the fleet and does not place Menelaus on the island. A later compilation drives Menelaus himself from Sounion to Crete and then into broader wanderings. The fleet wreck has its own card under the related places.",
      passages: [
        {
          note: "Homeric context: Nestor does not place Menelaus on Crete",
          text: "Then, parting his ships in twain, he brought some to Crete, where the Cydonians dwelt about the streams of Iardanus.",
          cite: `Nestor to Telemachus, Odyssey 3.291–292, ${MURRAY}`,
        },
      ],
      candidates: [
        {
          id: "south-crete",
          label: "Off southern Crete",
          modern: "Arbitrary model waypoint",
          coords: [34.85, 24.9],
          kind: "proxy",
          proposer: "Project model, illustrating Pseudo-Apollodorus, Epitome 6.29",
          evidence: [
            T("Epitome 6.29 explicitly drives Menelaus himself from Sounion to Crete and then into broader wanderings. In 6.1 the same compilation gives a shorter Egypt account."),
            G("The arbitrary point (34.85° N, 24.90° E) illustrates a possible branch. The two modelled sections after Malea total 880.4 km; the 12.6 km difference from Hypothesis 1 reflects the selected control points."),
          ],
          limits: "Evidence for a later narrative version, not a detail to insert into Homer. The chart's Malea and Pharos come from joining accounts; the precise waypoints, stop order and landfalls remain open.",
        },
      ],
    },
    {
      id: "egypt",
      name: "Egypt: the five ships arrive",
      summary:
        "Wind and sea carry five ships to Egypt, where Menelaus wanders and gathers wealth. This first arrival is a separate event from the later detention at Pharos, and the landfall is unnamed.",
      passages: [
        {
          text: "But the five other dark-prowed ships the wind, as it bore them, and the wave brought to Egypt. So he was wandering there with his ships among men of strange speech, gathering much livelihood and gold; but meanwhile Aegisthus devised this woeful work at home.",
          cite: `Nestor to Telemachus, Odyssey 3.299–302, ${MURRAY}`,
        },
      ],
      candidates: [
        {
          id: "egypt-region",
          label: "Egypt (region only)",
          coords: null,
          kind: "unlocated",
          proposer: "Odyssey 3.299–302; Proclus's summary of the Nostoi",
          evidence: [
            T("Odyssey 3.299–302 gives five ships and Egypt as the outcome of the storm. Odyssey 4.81–85 includes Egypt in the account of much broader wanderings."),
            T("Proclus likewise has five ships reach Egypt following a storm."),
          ],
          limits: "A regional event. The Egyptian landing and its chronological relation to the list of wanderings are unspecified, so no point is placed.",
        },
      ],
    },
    {
      id: "pharos",
      name: "Pharos: twenty days without wind",
      summary:
        "Menelaus says the gods hold him back because he has left sacrifices undone. He describes a sheltered harbour and a water supply on Pharos. For twenty days there are no sailing winds. With supplies running low, Eidothea intervenes and teaches him how to catch Proteus, who can tell him how to get home.",
      passages: [
        {
          text: "In Egypt, eager though I was to journey hither, the gods still held me back, because I offered not to them hecatombs that bring fulfillment, and the gods ever wished that men should be mindful of their commands. Now there is an island in the surging sea in front of Egypt, and men call it Pharos, distant as far as a hollow ship runs in a whole day when the shrill wind blows fair behind her. Therein is a harbor with good anchorage, whence men launch the shapely ships into the sea, when they have drawn supplies of black water. There for twenty days the gods kept me, nor ever did the winds that blow over the deep spring up, which speed men's ships over the broad back of the sea. And now would all my stores have been spent and the strength of my men, had not one of the gods taken pity on me and saved me, even Eidothea, daughter of mighty Proteus, the old man of the sea; for her heart above all others had I moved.",
          cite: `Menelaus to Telemachus, Odyssey 4.351–365, ${MURRAY}`,
        },
      ],
      candidates: [
        {
          id: "pharos",
          label: "Pharos",
          modern: "Alexandria, Egypt (island-scale centre)",
          coords: [31.213, 29.885],
          kind: "proxy",
          proposer: "Named in Odyssey 4.355; used as the model endpoint for the Egyptian episode",
          evidence: [
            T("Odyssey 4.351–395 supplies the anchorage, the detention and the meeting with Eidothea. The twenty days (4.360–369) are a detention while the winds fail; no sailing time elapses."),
            T("Strabo 17.1.6 supplies later Alexandrian geography. Pliny, Natural History 5.34 repeats a former day's sail and records the island's later connection to the city."),
            A("CEAlex's orthophoto and excavation photographs document the submerged Lighthouse site and other later structures at Qaitbay; these are Ptolemaic, Roman or later."),
            G("Ancient Pharos is taken as an island-scale centre (Pleiades 727197). Today's headland and engineered harbour belong to a changed shoreline."),
            G("The modelled Malea–Pharos section is 867.8 km; the common Tenedos–Sounion–Malea section is 465.3 km."),
          ],
          limits: "The pin is a model endpoint. The island account does not identify the first landfall, the exact Bronze Age beach, the berthing point or a direct Cape Malea–Pharos track.",
        },
      ],
    },
    {
      id: "nile",
      name: "Return to the Nile: sacrifices and memorial",
      summary:
        "Menelaus follows Proteus's instructions. He sails back from Pharos to the Nile, moors his ships, makes the required sacrifices and raises a memorial mound for Agamemnon. He then sets out for home and says the gods give him a fair wind and a swift return. The poem leaves his Greek port and the course of the crossing unnamed.",
      passages: [
        {
          text: "So back again to the waters of Aegyptus, the heaven-fed river, I sailed, and there moored my ships and offered hecatombs that bring fulfillment. But when I had stayed the wrath of the gods that are forever, I heaped up a mound to Agamemnon, that his fame might be unquenchable. Then, when I had made an end of this, I set out for home, and the immortals gave me a fair wind, and brought me swiftly to my dear native land.",
          cite: `Menelaus to Telemachus, Odyssey 4.581–586, ${MURRAY}`,
        },
        {
          note: "Proteus explains the required return",
          text: "For it is not thy fate to see thy friends, and reach thy well-built house and thy native land, before that thou hast once more gone to the waters of Aegyptus, the heaven-fed river, and hast offered holy hecatombs to the immortal gods who hold broad heaven. Then at length shall the gods grant thee the journey thou desirest.",
          cite: `Proteus, as retold by Menelaus, Odyssey 4.475–480, ${MURRAY}`,
        },
      ],
      candidates: [
        {
          id: "nile-region",
          label: "The Nile (river at regional scale)",
          coords: null,
          kind: "unlocated",
          proposer: "Odyssey 4.475–480 and 4.581–586",
          evidence: [
            T("The “heaven-fed river” is explicit in Odyssey 4.477 and 4.581. The return to it is an attested narrative step."),
            T("Menelaus leaves Pharos at dawn (4.575–586) and speaks of a swift return after the Nile rituals. Both are narrative markers; no numerical sailing time is stated."),
          ],
          limits: "The branch of the river, the mooring and the mound for Agamemnon have no known coordinates. The Canopic reference point is discussed on the separate Aigyptos card.",
        },
      ],
    },
    {
      id: "lacedaemon",
      name: "Lacedaemon: Menelaus at home",
      summary:
        "Telemachus and Nestor's son Peisistratus reach Lacedaemon by chariot. They find Menelaus hosting wedding celebrations at his palace; Helen joins the guests later in the scene (4.120–146). Their visit establishes that Menelaus and Helen are back home in Greece. The crossing from Egypt is marked “course and landing site unspecified”, so no line is drawn to this stop.",
      passages: [
        {
          text: "And they came to the hollow land of Lacedaemon with its many ravines, and drove to the palace of glorious Menelaus. Him they found giving a marriage feast to his many kinsfolk for his noble son and daughter within his house.",
          cite: `Narrator, Odyssey 4.1–4, ${MURRAY}`,
        },
      ],
      candidates: [
        {
          id: "sparta",
          label: "Sparta and the Eurotas valley",
          modern: "Sparti, Laconia (region-level anchor)",
          coords: [37.074, 22.43],
          kind: "named",
          proposer: "Lacedaemon named in Odyssey 4.1; Sparta point from Pleiades 570685",
          evidence: [
            T("Odyssey 4.1–19 and 15.1–10 locate Menelaus's household in Lacedaemon."),
            T("Iliad 2.581–590 lists Sparta, Amyclae and other communities in his contingent. The catalogue describes a realm, with no landing sequence (Hope Simpson, The Catalogue of the Ships in the Iliad)."),
            G("The inland Sparta point is a region-level anchor. It keeps the sea arrival distinct from the inland home."),
          ],
          limits: "A home region, not a harbour. The arrival port and the inland track are left open.",
        },
        {
          id: "greek-landfall",
          label: "Greek landfall (unknown)",
          coords: null,
          kind: "unlocated",
          proposer: "Odyssey 4.585–586",
          evidence: [T("“The immortals gave me a fair wind, and brought me swiftly to my dear native land.” No port, course or number of days is given.")],
          limits: "The maritime crossing from Egypt has no measured geometry: course and landing site unspecified.",
        },
        {
          id: "menelaion",
          label: "Therapne (Menelaion)",
          modern: "Menelaion ridge, east of Sparta",
          coords: [37.066, 22.454],
          kind: "conjectural",
          proposer: "Royal and cult landscape; Pausanias 3.19.9",
          evidence: [
            A("Mycenaean buildings on the ridge and later votives at the shrine document different phases (Oxford Classical Dictionary, “Menelaion”; Hope Simpson)."),
            L("Pausanias 3.19.9 records a sanctuary of Menelaus and the local claim that he and Helen were buried there. The attribution concerns cult and reception."),
          ],
          limits: "The site can illustrate the Spartan hinterland and the historical cult. Assigning the Homeric house an exact coordinate remains hypothetical.",
        },
        {
          id: "ayios-vasileios",
          label: "Ayios Vasileios",
          modern: "Near Xirokambi, Laconia",
          coords: [36.981, 22.478],
          kind: "conjectural",
          proposer: "Archaeological comparison (Vasilogamvrou et al.)",
          evidence: [A("The excavated palatial complex and Linear B documents establish a Mycenaean administrative centre in Laconia.")],
          limits: "Supports the regional setting. The poetry supplies no named match to the excavation.",
        },
        {
          id: "gythion",
          label: "Gythion, Cranae and Migonitis",
          modern: "Gytheio, Laconian Gulf",
          coords: [36.761, 22.565],
          kind: "conjectural",
          proposer: "Laconian coastal context; Pausanias 3.21.6 and 3.22.1–2",
          evidence: [
            L("Pausanias places Gythium on the coast and associates nearby Cranae and Migonitis with Helen's departure and with dedications made by Menelaus after his return."),
            G("The area offers a coastal reference south of inland Sparta, as context or an optional access scenario."),
          ],
          limits: "Pausanias records what Menelaus did after he got home. The text gives no landfall there.",
        },
      ],
    },
    {
      id: "crete-wreck",
      name: "Crete: the wrecked ships",
      summary:
        "Nestor first places part of the fleet off Crete in a landscape of rivers, headlands and reefs. Some crews escape, but waves smash their ships. Wind and sea carry five other ships to Egypt. This is a fleet event: it does not put Menelaus himself on Crete.",
      passages: [
        {
          text: "Then, parting his ships in twain, he brought some to Crete, where the Cydonians dwelt about the streams of Iardanus. Now there is a smooth cliff, sheer towards the sea, on the border of Gortyn in the misty deep, where the Southwest Wind drives the great wave against the headland on the left toward Phaestus, and a little rock holds back a great wave. Thither came some of his ships, and the men with much ado escaped destruction, howbeit the ships the waves dashed to pieces against the reef. But the five other dark-prowed ships the wind, as it bore them, and the wave brought to Egypt. So he was wandering there with his ships among men of strange speech, gathering much livelihood and gold; but meanwhile Aegisthus devised this woeful work at home.",
          cite: `Nestor to Telemachus, Odyssey 3.291–302, ${MURRAY}`,
        },
      ],
      candidates: [
        {
          id: "kommos",
          label: "Kommos and Cape Nisos",
          modern: "Kommos, south-central Crete (approximate)",
          coords: [35.013, 24.761],
          kind: "conjectural",
          proposer: "A. Taramelli (1899), as traced by J. W. Shaw",
          evidence: [
            A("The Kommos excavations document a Bronze Age harbour community and proposed maritime installations (Shaw, The Exploration and Excavation of the Kommos Site, ch. 2; Earliest Harbour Installations on Aegean Foreshores)."),
            G("The passage names the Cydonians and Iardanus along with Gortyn and Phaistos. The western Cretan and south-central references are not a sequence of stops."),
            S("Shaw traces the proposal of the Cape Nisos cliff, south and west of Kommos, to Taramelli's 1899 work: a specific scholarly localization of the fleet wreck."),
          ],
          limits: "An approximate candidate for the wreck setting. The excavations identify the harbour landscape; the fleet wreck is a literary association.",
        },
      ],
    },
    {
      id: "aigyptos",
      name: "“Aigyptos”, a day's sail from Pharos",
      summary:
        "The island is described as a whole day's sail from Aigyptos with a following wind. What does Homer measure it from: the nearby coast, the river, or nothing measurable at all? This question explains an expression in Book 4; the return to the river for the sacrifices is a separate event with its own stop.",
      passages: [
        {
          text: "Now there is an island in the surging sea in front of Egypt, and men call it Pharos, distant as far as a hollow ship runs in a whole day when the shrill wind blows fair behind her. Therein is a harbor with good anchorage, whence men launch the shapely ships into the sea, when they have drawn supplies of black water.",
          cite: `Menelaus to Telemachus, Odyssey 4.354–359, ${MURRAY}`,
        },
      ],
      candidates: [
        {
          id: "canopus",
          label: "Canopic branch of the Nile",
          modern: "Abu Qir, Egypt (modern reference point)",
          coords: [31.3, 30.08],
          kind: "conjectural",
          proposer: "Historical-geographical reading (Aigyptos as the Nile); Hamilton and Falconer's note on Strabo",
          evidence: [
            T("Reading Aigyptos as “the Nile” in 4.355 is an interpretation, represented by Hamilton and Falconer's note (Geography of Strabo, vol. 1, 1854). The “heaven-fed river” itself is explicit only in 4.477 and 4.581."),
            T("Strabo 17.1.6 gives 150 stadia from the Canopic mouth to Pharos in his own coastal account. Pliny's association of Canopus with a pilot of Menelaus is a later name tradition."),
            A("Geomorphological work traces a buried distributary and ancient channels (Stanley, Geoarchaeology 2006). The town, the channel and its ancient outlet are separate features."),
            G("The modern Pharos and Abu Qir points are 21.2 km apart in a straight line, about 1.9–2.9 hours at an illustrative 4–6 knots."),
          ],
          limits: "A modern point for sensitivity testing. It does not recover a full day's sail or locate the outlet used in the story; the comparison depends on the endpoints and the reconstructed shoreline.",
        },
        {
          id: "literary",
          label: "Mainland, changed coast and poetic distance",
          coords: null,
          kind: "unlocated",
          proposer: "Strabo 1.2.30–31",
          evidence: [T("Strabo combines a discussion of Nile silting with Homer's exaggeration: in his reasoning, the poet could enlarge an older separation to heighten the fiction.")],
          limits: "The nearby coast is a qualitative comparison and the poetic distance an unmapped reading. Neither supplies a plotted voyage or identifies a river branch.",
        },
      ],
    },
    {
      id: "orestes",
      name: "Mycenae: the same day as Orestes' feast",
      summary:
        "Nestor says Menelaus arrives with treasure on the day Orestes holds a funeral feast after killing Aegisthus. This links the two returns in time. The later Epitome makes the Argolid stop explicit and follows it with Menelaus's arrival in Sparta.",
      passages: [
        {
          text: "Now when he had slain him, he made a funeral feast for the Argives over his hateful mother and the craven Aegisthus; and on the self-same day there came to him Menelaus, good at the war-cry, bringing much treasure, even all the burden that his ships could bear.",
          cite: `Nestor to Telemachus, Odyssey 3.308–312, ${MURRAY}`,
        },
      ],
      candidates: [
        {
          id: "mycenae",
          label: "Mycenae",
          modern: "Mykines, Argolid (inland citadel)",
          coords: [37.731, 22.756],
          kind: "conjectural",
          proposer: "Pseudo-Apollodorus, Epitome 6.29; implied by Odyssey 3.303–312",
          evidence: [
            T("Odyssey 3.303–312 associates the same-day arrival with Orestes' action after Aegisthus's reign in Mycenae."),
            T("Epitome 6.29 explicitly sends Menelaus to Mycenae, where he finds Orestes, and then to Sparta."),
            A("The Mycenaean citadel is inland (UNESCO, Archaeological Sites of Mycenae and Tiryns), so the pin marks a city and is kept out of harbour routing."),
          ],
          limits: "A later-source stop and a synchronism. It does not identify where the ships disembarked or the onward route to Sparta.",
        },
      ],
    },
    {
      id: "wanderings",
      name: "The eighth year and the wider wanderings",
      summary:
        "Menelaus says that he brought his wealth home in the eighth year after wide wandering. He lists Cyprus, Phoenicia, Egypt, the Ethiopians, Sidonians, Erembi and Libya, and singles out Libya for the fertility of its flocks. The list is unordered; “in the eighth year” is the total elapsed chronology and cannot be allocated to a single leg.",
      passages: [
        {
          text: "For of a truth after many woes and wide wanderings I brought my wealth home in my ships and came in the eighth year. Over Cyprus and Phoenicia I wandered, and Egypt, and I came to the Ethiopians and the Sidonians and the Erembi, and to Libya, where the lambs are horned from their birth. For there the ewes bear their young thrice within the full course of the year; there neither master nor shepherd has any lack of cheese or of meat or of sweet milk, but the flocks ever yield milk to the milking the year through.",
          cite: `Menelaus to Telemachus, Odyssey 4.81–89, ${MURRAY}`,
        },
      ],
      candidates: [
        {
          id: "cyprus",
          label: "Cyprus",
          modern: "Cyprus (representative island point)",
          coords: [35.0, 33.2],
          kind: "named",
          proposer: "Named in Odyssey 4.83",
          evidence: [T("Cyprus opens Menelaus's list of wanderings.")],
          limits: "An island-scale card. The list gives no order of visits, harbour or duration.",
        },
        {
          id: "sidon",
          label: "Phoenicia and Sidon",
          modern: "Saida, Lebanon (representative point)",
          coords: [33.563, 35.37],
          kind: "named",
          proposer: "Named in Odyssey 4.83–84",
          evidence: [T("Phoenicia and the Sidonians are listed separately in the passage; the two overlap geographically and share one card.")],
          limits: "A regional reference at the city of Sidon. No landing or sequence is given.",
        },
        {
          id: "libya",
          label: "Libya",
          coords: null,
          kind: "unlocated",
          proposer: "Named in Odyssey 4.85",
          evidence: [T("Menelaus singles out Libya for flocks that bear young three times a year.")],
          limits: "Ancient Libya covers a broader geography than the modern state, so no point is placed.",
        },
        {
          id: "ethiopians-erembi",
          label: "The Ethiopians and the Erembi",
          coords: null,
          kind: "unlocated",
          proposer: "Named in Odyssey 4.84; ancient speculation in Strabo 1.2.34",
          evidence: [T("Both peoples appear in the list without any geographical detail. Strabo 1.2.34 records ancient attempts to identify the Erembi.")],
          limits: "Left unresolved and unpinned.",
        },
        {
          id: "helen-in-egypt",
          label: "Helen in Egypt and the phantom",
          coords: null,
          kind: "unlocated",
          proposer: "Euripides, Helen; Pseudo-Apollodorus, Epitome 6.29",
          evidence: [L("A later tradition keeps the real Helen in Egypt while a phantom goes to Troy; Menelaus recovers her there on his way home.")],
          limits: "A later-source note. It belongs to the reception of the Egyptian episode, not to the Homeric route.",
        },
      ],
    },
  ],
  routes: [
    {
      id: "egyptian",
      name: "Hypothesis 1: The Egyptian branch",
      proposer: "Nestor's account, Odyssey 3.276–302",
      description:
        "Follows the distinction in Nestor's account: Menelaus's five ships are carried towards Egypt, while the Cretan wreck concerns other ships. The initial Egyptian landfall is unnamed. Distances are the project's model totals between the Tenedos, Sounion, Malea and Pharos control points; the return to the Nile and to Lacedaemon is listed without a measured line.",
      metrics: [{ label: "Tenedos → Sounion → Malea", value: "465.3 km" }, { label: "Malea → Pharos", value: "867.8 km" }],
      stops: [
        ...menelausOpening,
        { stage: "egypt", candidate: "egypt-region" },
        { stage: "pharos", candidate: "pharos", via: [...WEST_OF_CRETE, [34.7, 24.0]] },
        ...menelausEnding,
      ],
    },
    {
      id: "cretan",
      name: "Hypothesis 2: A Cretan episode",
      proposer: "Pseudo-Apollodorus, Epitome 6.29",
      description:
        "Combines Homer's Malea with an arbitrary point off southern Crete and Pharos, to illustrate the later version in which Menelaus himself reaches Crete. The chart's Malea and Pharos come from joining accounts; the same Homeric ending is listed without a measured line.",
      metrics: [{ label: "Malea → Crete → Pharos", value: "880.4 km" }],
      stops: [
        ...menelausOpening,
        { stage: "crete", candidate: "south-crete", via: [...WEST_OF_CRETE, [34.75, 23.9]] },
        { stage: "egypt", candidate: "egypt-region" },
        { stage: "pharos", candidate: "pharos" },
        ...menelausEnding,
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
      name: "Departure from the Troad",
      summary:
        "After Troy falls, the Greek force splits over when to sail. Nestor describes the early company making offerings at Tenedos. Ajax is not named in this episode; Proteus later includes him among those who die on the homeward voyage.",
      passages: [
        {
          note: "Nestor recalls a divided fleet; Ajax is not named",
          text: "Half, indeed, of the host held back and remained there with Agamemnon, son of Atreus, shepherd of the host, but half of us embarked and rowed away; and swiftly the ships sailed, for a god made smooth the cavernous sea. But when we came to Tenedos, we offered sacrifice to the gods, being eager to reach our homes, howbeit Zeus did not yet purpose our return, stubborn god, who roused evil strife again a second time.",
          cite: `Nestor to Telemachus, Odyssey 3.155–161, ${MURRAY}`,
        },
      ],
      candidates: [
        {
          ...tenedos(true),
          evidence: [
            G("The island sits off the Troad. The point (39.83° N, 26.05° E) is a fixed western departure control for comparing the two model spans."),
            T("In Odyssey 3.153–164 Nestor is speaking about his own company. Epitome 6.5–6 places Agamemnon's group at Tenedos before the Tenos storm and then relates Ajax's death; for that later account Tenedos is useful group context."),
          ],
          limits: "Ajax's particular ship, berth and departure time are unspecified. The distance model uses the Tenedos control without claiming him as an individual visitor.",
        },
        {
          ...troy(),
          proposer: "Standard identification; city and departure region",
          evidence: [A("Hisarlık is the multi-period site of Troy, with Late Bronze Age levels (UNESCO, Archaeological Site of Troy).")],
          limits: "Marks the departure region. Neither the harbour nor Ajax's course from it is given.",
        },
      ],
    },
    {
      id: "gyrae",
      name: "Where were the Gyraean rocks?",
      summary:
        "Proteus tells Menelaus that Poseidon first drives Ajax onto the rocks of Gyrae and saves him from the sea. Ajax boasts that he survived against the gods' will. Poseidon then splits the rock with his trident; the section holding Ajax falls into the sea and he drowns. Athena's hatred is mentioned without an explanation here. In later accounts the outrage against Cassandra during the sack helps explain it (Proclus's summary of the Iliou Persis; Epitome 5.22; Philostratus, On Heroes 31.4–6; Pausanias 10.26.3 and 10.31.1), each framed differently.",
      passages: [
        {
          text: "Aias truly was lost amid his long-oared ships. Upon the great rocks of Gyrae Poseidon at first drove him, but saved him from the sea; and he would have escaped his doom, hated of Athena though he was, had he not uttered a boastful word in great blindness of heart. He declared that it was in spite of the gods that he had escaped the great gulf of the sea; and Poseidon heard his boastful speech, and straightway took his trident in his mighty hands, and smote the rock of Gyrae and clove it in sunder. And one part abode in its place, but the sundered part fell into the sea, even that on which Aias sat at the first when his heart was greatly blinded, and it bore him down into the boundless surging deep. So there he perished, when he had drunk the salt water.",
          cite: `Proteus, as retold by Menelaus, Odyssey 4.499–511, ${MURRAY}`,
        },
        {
          note: "Later witness: surviving summary of the Nostoi",
          text: "The storm at the rocks called Capherides is then described, with the end of Locrian Aias.",
          cite: "Proclus, summary of the Returns, trans. H. G. Evelyn-White (1914)",
        },
        {
          note: "Later witness: the fleet leaves Tenedos",
          text: "The others put out to sea and were caught in a storm off Tenos. Athena had asked Zeus to send a storm against the Greeks. Many ships sank.",
          cite: "Pseudo-Apollodorus, Epitome 6.5, translation from the project supplement",
        },
      ],
      candidates: [
        {
          id: "caphareus",
          label: "Cape Caphareus",
          modern: "Kafireas, southeast Euboea (regional proxy)",
          coords: [38.16, 24.6],
          kind: "proxy",
          proposer: "C. M. Bowra (1940); Proclus; Quintus Smyrnaeus",
          evidence: [
            T("Proclus's summary joins the Kapherides storm and Ajax's death in the same narrative sequence."),
            S("Bowra reads Archilochus's Akra Gyreon at Euboea (“Signs of Storm”, Classical Review 54, 1940, pp. 127–129)."),
            T("In Posthomerica 14.548–589, Gyrae and Caphareus occur within Quintus's expanded death scene: later evidence for the association."),
            G("The exposed headland is the northern of the two mapped options. The pin and the 228.8 km span from the Tenedos point are project controls."),
          ],
          limits: "Proclus names the storm's rocks Kapherides; Quintus places both names in the same setting. Neither gives an identifiable individual rock. Epitome 6.7 separately relates the disaster of other ships at the Capharean rocks after Nauplius lights a beacon.",
        },
        {
          id: "tenos",
          label: "Tenos, south coast",
          modern: "Tinos, Cyclades (town-area proxy)",
          coords: [37.54, 25.16],
          kind: "proxy",
          proposer: "F. H. Sandbach (1942, pp. 63–65), cited through Milićević Bradač",
          evidence: [
            S("Sandbach proposes the southern headland of Tenos for Archilochus's Akra Gyreon. The Kyknias (Tsiknias) peak and its storm clouds inform his argument."),
            S("The name Gyras and the Gyraieis in the island's toponymic and epigraphic discussion support a name association (Realencyclopädie VII.2, cols. 2100–2101)."),
            T("The Epitome's Tenos storm (6.5), unnamed rock and Mykonos burial (6.6) supply three distinct data points."),
            G("The pin at 37.54° N, 25.16° E represents the town area, not the proposed headland. Model span from the Tenedos point: 282.2 km."),
          ],
          limits: "The physical and the name arguments rest on different sources. The 282.2 km span and its 53.4 km difference from the Euboea model do not identify the rocks or imply a sailing duration.",
        },
        {
          id: "andros-tenos",
          label: "Andros–Tenos waters",
          modern: "Between southern Andros and northern Tinos",
          coords: null,
          kind: "unlocated",
          proposer: "Philostratus, On Heroes 31.5–7",
          evidence: [
            L("Philostratus has Protesilaus give an account of Ajax's conduct, flight, death and the Locrians' commemorative ritual. In this account Ajax escapes aboard a small boat during a storm."),
            T("On Heroes 31.5–7 connects the passage towards Tenos and Andros with the Gyrian rock, and assigns a different sequence and motive to the escape than the other sources."),
          ],
          limits: "An explicit alternative from an ancient author, distinct from Sandbach's headland argument. The direction and the named islands leave the rock and the voyage geometry open, so no point is placed.",
        },
        {
          id: "mykonos-delos-waters",
          label: "Mykonos–Delos vicinity",
          coords: null,
          kind: "unlocated",
          proposer: "Scholia and later commentary, surveyed by Milićević Bradač (pp. 199–200, notes 25–28)",
          evidence: [S("The comments on Odyssey 4.500–501, Eustathius on Odyssey 1507 and Hesychius give a wider Cycladic field for ancient localizations around Delos and Mykonos.")],
          limits: "A low-confidence commentary note. The death and storm traditions are kept separate from the places where the body is said to have washed ashore or been buried.",
        },
        {
          id: "unlocated",
          label: "Gyrae remains unlocated",
          coords: null,
          kind: "unlocated",
          proposer: "J. Strauss Clay (1982, pp. 201–204); M. Milićević Bradač, “A Storm on the Gyraean Rocks”",
          evidence: [
            S("Strauss Clay and Milićević Bradač discuss poetic or symbolic readings of the storm and rocks. Milićević Bradač connects the story to the dangers known by Cycladic sailors and to a mythic threshold."),
            T("Odyssey 4.499–511 names Gyrae and leaves its position open."),
          ],
          limits: "A valid outcome even for a straightforward reading of the Odyssey: a named rock, a later identification and an observed wreck site have different evidential status.",
        },
      ],
    },
    {
      id: "mykonos",
      name: "Burial traditions: Mykonos and Delos",
      summary:
        "The Epitome says Ajax's body washes ashore and Thetis buries him on Mykonos. Other ancient commentary gives Delos. Homer's story ends with his drowning and gives no destination for his body.",
      passages: [
        {
          note: "Later witness: Thetis and the body",
          text: "Poseidon struck the rock with his trident and split it. Ajax fell into the sea and died. When his body was cast ashore, Thetis buried him on Mykonos.",
          cite: "Pseudo-Apollodorus, Epitome 6.6, translation from the project supplement",
        },
      ],
      candidates: [
        {
          id: "mykonos",
          label: "Mykonos",
          modern: "Mykonos, Cyclades",
          coords: [37.445, 25.33],
          kind: "conjectural",
          proposer: "Pseudo-Apollodorus, Epitome 6.6; pseudo-Aristotelian Peplos epitaph",
          evidence: [L("The Epitome tradition and the pseudo-Aristotelian Peplos epitaph give Mykonos as the place of burial.")],
          limits: "Evidence of a literary burial association. The sources provide no archaeological grave identification, and no drift route is known.",
        },
        {
          id: "delos",
          label: "Delos",
          modern: "Delos, Cyclades (island-level marker)",
          coords: [37.396, 25.268],
          kind: "conjectural",
          proposer: "Scholion on Iliad 13.66 (cited by Frazer); Lycophron, Alexandra 373–407",
          evidence: [T("The Iliad scholion and Lycophron preserve a Delian strand. Frazer notes the restrictions on deaths and burials in historical Delos, which is context for the variant.")],
          limits: "An island-level literary marker. The association does not establish a grave, a death site or a drift path.",
        },
        {
          id: "locrian-rite",
          label: "The Locrians' funeral ship",
          coords: null,
          kind: "unlocated",
          proposer: "Philostratus, On Heroes 31.7–11",
          evidence: [L("Philostratus describes the Locrians' rites for Ajax with a ship.")],
          limits: "A commemorative tradition with no burial coordinate.",
        },
      ],
    },
    {
      id: "opous",
      name: "East Locris: Ajax's homeland",
      summary:
        "The Catalogue identifies Ajax as the son of Oileus, distinguishes him from Ajax of Salamis, and gives him forty ships drawn from communities across East Locris. These are the places his followers come from when they go to Troy; his death at sea precludes a return to them.",
      passages: [
        {
          text: "And the Locrians had as leader the swift son of Oïleus, Aias the less, in no wise as great as Telamonian Aias, but far less. Small of stature was he, with corselet of linen, but with the spear he far excelled the whole host of Hellenes and Achaeans. These were they that dwelt in Cynus and Opus and Calliarus and Bessa and Scarphe and lovely Augeiae and Tarphe and Thronium about the streams of Boagrius. With Aias followed forty black ships of the Locrians that dwell over against sacred Euboea.",
          cite: "Catalogue of Ships, Iliad 2.527–535, trans. A. T. Murray (1924)",
        },
      ],
      candidates: [
        {
          id: "opous",
          label: "Opous",
          modern: "Atalanti, East Locris (representative inland point)",
          coords: [38.65, 23.0],
          kind: "proxy",
          proposer: "Project reference point for the homeland",
          evidence: [
            T("Opus is listed among the Locrian communities in the Catalogue of Ships."),
            A("The gazetteer associates Classical and Roman finds at Atalanti with Opous (ToposText)."),
            L("An Opuntian stater depicts Ajax son of Oileus (Fitzwilliam Museum CM.MC.5434-R): evidence for regional commemoration."),
          ],
          limits: "A home-region reference. The Homeric death precludes a return to this point in this voyage.",
        },
        {
          id: "kynos",
          label: "Kynos",
          modern: "Livanates, East Locris coast",
          coords: [38.722, 23.063],
          kind: "named",
          proposer: "Named in Iliad 2.531; traditional outport of Opous",
          evidence: [
            T("Cynus opens the Catalogue's list of Locrian communities."),
            A("The gazetteer describes separate remains near coastal Kynos (ToposText)."),
            G("Kynos is the traditional outport and a separate Catalogue community from Opous."),
          ],
          limits: "A coastal reference within the homeland. The event at sea has no destination harbour.",
        },
      ],
    },
  ],
  routes: [
    {
      id: "euboea",
      name: "Hypothesis 1: Southeast Euboea",
      proposer: "Bowra; Proclus's Nostoi summary; Quintus Smyrnaeus",
      description:
        "Proclus places the Kapherides storm beside the death of Ajax, Bowra links Archilochus's storm landmark with Euboea, and Quintus later sets Gyrae in the Caphareus setting. The line is a model corridor between control points, not Ajax's course.",
      metrics: [{ label: "Model corridor", value: "228.8 km" }],
      stops: [
        { stage: "start", candidate: "bozcaada" },
        { stage: "gyrae", candidate: "caphareus", via: [[39.6, 25.75], [38.6, 24.95]] },
      ],
    },
    {
      id: "tenos",
      name: "Hypothesis 2: The Tenos area",
      proposer: "Sandbach; Epitome 6.5–6",
      description:
        "Sandbach proposes the southern headland of Tenos; the Epitome reports a storm near Tenos and Ajax dying at an unnamed rock. The 53.4 km difference from Hypothesis 1 compares model controls and cannot locate Gyrae.",
      metrics: [{ label: "Model corridor", value: "282.2 km" }],
      stops: [
        { stage: "start", candidate: "bozcaada" },
        { stage: "gyrae", candidate: "tenos", via: [[39.6, 25.75], [38.6, 24.95], [38.05, 24.66], [37.7, 24.8]] },
      ],
    },
    {
      id: "unlocated",
      name: "Hypothesis 3: Gyrae remains unlocated",
      proposer: "Strauss Clay; Milićević Bradač",
      description:
        "The named event stays in the narrative and the map has no corridor. Literary readings and insufficient geographic evidence independently support keeping the rock unlocated.",
      stops: [
        { stage: "start", candidate: "bozcaada" },
        { stage: "gyrae", candidate: "unlocated" },
      ],
    },
  ],
};
