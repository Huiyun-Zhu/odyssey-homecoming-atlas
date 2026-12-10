import { odysseus } from "./odysseus";
import { agamemnon, ajax, diomedes, menelaus, nestor } from "./others";
import type { Hero } from "./types";

/** The atlas covers six heroes, matching the project brief. */
export const heroes: Hero[] = [odysseus, agamemnon, nestor, diomedes, menelaus, ajax];
export * from "./types";
