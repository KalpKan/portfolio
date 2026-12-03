import type { CaseStudy } from "@/content/case-study";
import unpark from "./unpark";
import rcCar from "./rc-car";
import porschePcbKeychain from "./porsche-pcb-keychain";
import eeg from "./eeg";
import clarity from "./clarity";

/**
 * Every case study, keyed by registry slug. content/case-study.test.ts checks
 * that this map, the files in this folder and the `type: "showcase"` entries
 * in projects.json are the same set.
 *
 * To add one: create content/projects/<slug>.ts, import it here, add the
 * registry entry (README "How to add a case study").
 */
export const caseStudies: Record<string, CaseStudy> = {
  [unpark.slug]: unpark,
  [rcCar.slug]: rcCar,
  [porschePcbKeychain.slug]: porschePcbKeychain,
  [eeg.slug]: eeg,
  [clarity.slug]: clarity,
};

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies[slug];
}
