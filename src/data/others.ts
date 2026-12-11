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
