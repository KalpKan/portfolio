/**
 * What is in the Trash: the ideas Kalp scrapped. Rendered by the
 * Trash window (2e: "opening it shows scrapped ideas") and listed as files
 * under /trash in the terminal's virtual filesystem (lib/vfs.ts). The desk's
 * trash icon draws "full" while this list is non-empty.
 */
export type Scrapped = { name: string; line: string; href?: string };

export const SCRAPPED: readonly Scrapped[] = [
  {
    name: "Widget flashcards",
    line: "A native flashcards app whose widget shows you cards passively, right on your home screen.",
  },
  {
    name: "Paid widget ads",
    line: "Ads that live in a widget on your phone, and you get paid for having them there.",
  },
];
