import type { Scene } from "../draw";
import { binary, computer, flow, gates, hex } from "./cse112"; import { cell, dna, ph, protein } from "./cse115"; import { intro, paragraph, sentence, tenses } from "./eng101"; import { area, chain, functions, limits, slope } from "./mat101";
/** One animation for every lesson, by its slug */
export const scenes: Record<string, Scene> = {
  "inside-a-computer": computer, "binary-numbers": binary, "hexadecimal-and-octal": hex, "logic-gates": gates, "first-flowchart": flow,
  functions, limits, "derivative-as-slope": slope, "chain-rule": chain, "area-under-a-curve": area,
  "the-cell": cell, "dna-as-data": dna, "from-dna-to-protein": protein, "ph-and-logs": ph,
  "build-a-sentence": sentence, "tenses-on-a-line": tenses, "one-good-paragraph": paragraph, "sixty-second-introduction": intro,
};
