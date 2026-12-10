import { G, T, type Candidate, type LatLng } from "./types";

// Coordinates are approximate working values (decimal degrees, lat/lng).
// Replace them with the project gazetteer (Pleiades / ToposText) when it is merged.

export const troy = (): Candidate => ({
  id: "hisarlik",
  label: "Troy (Ilios)",
  modern: "Hisarlık, Turkey",
  coords: [39.957, 26.239],
  kind: "named",
  proposer: "Standard identification",
  evidence: [T("Homer names Ilios as the point of departure for the returning fleet.")],
  limits: "The site fixes the start of every route; it says nothing about the course taken from it.",
});

export const tenedos = (proxy = false): Candidate => ({
  id: "bozcaada",
  label: "Tenedos",
  modern: "Bozcaada, Turkey",
  coords: [39.83, 26.05],
  kind: proxy ? "proxy" : "named",
  proposer: proxy ? "Project model (offshore starting proxy)" : "Named in Odyssey 3.159",
  evidence: [
    T("Nestor: “when we came to Tenedos, we offered sacrifice to the gods, being eager to reach our homes” (Odyssey 3.159–164)."),
    G("The island lies just off the Troad and keeps its position under the modern name Bozcaada."),
  ],
  limits: proxy
    ? "Used here as an offshore starting proxy for the model. It is not a documented embarkation point for this hero."
    : "A secure, text-named island. The poem gives no landing place on it.",
});

export const lesbos = (): Candidate => ({
  id: "lesbos",
  label: "Lesbos",
  modern: "Lesbos, Greece (representative west-coast point)",
  coords: [39.2, 25.9],
  kind: "named",
  proposer: "Named in Odyssey 3.169",
  evidence: [
    T("Menelaus catches up with the party at Lesbos, where they debate sailing seaward of Chios towards Psyria or landward past windy Mimas (Odyssey 3.168–172)."),
  ],
  limits: "The island is named, but the anchorage is not. The mapped point is a representative coordinate.",
});

export const geraestus = (): Candidate => ({
  id: "porto-kastri",
  label: "Geraestus",
  modern: "Porto Kastri, southern Euboea",
  coords: [37.975, 24.53],
  kind: "named",
  proposer: "Named in Odyssey 3.177; harbour identified with Porto Kastri",
  evidence: [
    T("The crews cross open water, reach Geraestus by night and sacrifice to Poseidon (Odyssey 3.174–179)."),
    G("The harbour at the southern end of Euboea is a more useful point than the centre of the island, since the poem names the place where the ships came in."),
  ],
  limits: "The gazetteer coordinate locates the place itself. The line to it reconstructs the movement of the ships.",
});

export const sounion = (): Candidate => ({
  id: "sounion",
  label: "Cape Sounion",
  modern: "Cape Sounio, Attica",
  coords: [37.65, 24.025],
  kind: "named",
  proposer: "Named in Odyssey 3.278",
  evidence: [
    T("Nestor and Menelaus reach Sounion together, where Menelaus stops to bury his helmsman Phrontis (Odyssey 3.276–285)."),
  ],
  limits: "A secure cape. It gives a shared reach before the two heroes' paths separate.",
});

export const malea = (): Candidate => ({
  id: "malea",
  label: "Cape Malea",
  modern: "Cape Maleas, Peloponnese",
  coords: [36.44, 23.2],
  kind: "named",
  proposer: "Named in the Odyssey",
  evidence: [
    G("The cape forms the southeastern tip of the Peloponnese, with Cythera lying off it."),
    T("Herodotus 7.168: the Corcyreans claimed they “had not been able to get past Malea owing to the Etesian Winds”."),
    G("On Etesian days in June–September 1979–2009 the most frequent wind direction in the central Aegean was north, then north-northwest; most daily speeds fell between 5 and 7 m/s (Poupkou et al.)."),
  ],
  limits: "The cape is secure. The season of the storm and the direction of the wind are not given, so the modern wind record is an analogy only.",
});

export const messinaStrait = (): Candidate => ({
  id: "messina-strait",
  label: "Strait of Messina",
  modern: "Between Ganzirri (Sicily) and Punta Pezzo (Calabria)",
  coords: [38.235, 15.63],
  kind: "conjectural",
  proposer: "Thucydides; followed by Bérard and Wolf",
  evidence: [
    T("Thucydides calls the passage between Rhegium and Messina “the Charybdis through which the story makes Ulysses sail”."),
    G("A submerged sill rises to about 80 m below the surface. Tides at the two ends of the strait are out of phase, driving a reversing current that reaches about 3 m/s locally (Brandt et al.)."),
  ],
  limits: "The clearest meeting of ancient testimony and physical geography on the voyage. It explains fast water in light winds; it does not prove the poet had this strait in mind.",
});

/** Rough sea corridor from the Troad down the western Aegean to the approach to Cape Malea. */
export const AEGEAN_SOUTH: LatLng[] = [
  [39.6, 25.75],
  [38.6, 24.95],
  [38.07, 24.67],
  [37.6, 24.18],
  [36.9, 23.65],
];
export const TO_SOUNION: LatLng[] = [
  [39.6, 25.75],
  [38.6, 24.95],
  [38.07, 24.67],
  [37.6, 24.18],
];
export const ROUND_PELOPONNESE: LatLng[] = [
  [36.36, 22.48],
  [36.68, 21.88],
  [36.76, 21.62],
];
