import { FAVOURITES, PLAYLIST, READING, RECENTLY_READ, type Book, type Track } from "@/lib/site";
import { OUTSIDE, type OutsideEntry } from "@/lib/outside";
import { loadProjects } from "@/lib/projects";

/*
  "Beyond the Classroom" (/eportfolio/beyond), Kalp 2026-12-03: "everyone to
  know I am more than just academics and chasing career goals".

  HOW TO ADD KALP'S PHOTOS (no code change needed):
    1. Drop the file into public/eportfolio/beyond/ (WebP or JPEG, under
       300 KB; ~1600 px on the long side is plenty). The suggested filename
       is in each slot's comment.
    2. In the slot below, set `src: "/eportfolio/beyond/<file>"` and write an
       `alt` that says what is in the picture.
  A slot without `src` renders as a soft tinted frame with its `label`, never
  a broken image. The tests check that every `src` exists in public/.

  HOW TO ADD KALP'S OWN LINES: replace a string that starts with "TODO" with
  his words. Anything still starting with "TODO" (or empty) is never rendered
  (`filled()` below; tested).

  Facts only: hobbies and their lines come from lib/site.ts HOBBIES and the
  coordinator's brief; projects from projects.json; volunteering and teaching
  from lib/outside.ts; books and songs from lib/site.ts.
*/

export type PhotoSlot = { src?: string; alt: string; label: string };

/** True once Kalp has written the line (not empty, not a TODO). */
export function filled(s: string | undefined | null): s is string {
  return typeof s === "string" && s.trim() !== "" && !/^TODO\b/.test(s.trim());
}

/* ---------------------------------------------------------- hero */

/** Kalp's one line over the collage. Not rendered until written. */
export const HERO_LINE = "TODO(Kalp): one line of yours to sit over the photos.";

/** Factual intro under the title (drawn from the sections below). */
export const HERO_LEDE =
  "Swimming, tennis, sim racing, ten years of Clash Royale, a sneaker and streetwear side hustle, the people I volunteer with and teach, and the things I build for friends.";

/** Six slots: a big one, then five. The two filled ones are the photos already on the desk. */
export const HERO_PHOTOS: readonly PhotoSlot[] = [
  // already public on the desk's photo frame
  { src: "/images/kalp/desk.webp", alt: "Kalp in a white T-shirt, adjusting his glasses with both hands in a bright white room", label: "Photo: me" },
  // suggested file: beyond/hero-friends.webp
  { alt: "", label: "Photo: me with friends" },
  // suggested file: beyond/hero-pool.webp
  { alt: "", label: "Photo: me at the pool" },
  // already public in the desk's About window
  { src: "/images/kalp/about.webp", alt: "Kalp sitting on the grass at night in a black sweater, smiling at the camera", label: "Photo: me" },
  // suggested file: beyond/hero-sneakers.webp
  { alt: "", label: "Photo: a favourite pair from KK Sneaks" },
  // suggested file: beyond/hero-rig.webp
  { alt: "", label: "Photo: my sim racing setup" },
];

/** The Profile page's teaser strip: four of the hero slots, so one photo fills both places. */
export const TEASER_PHOTOS: readonly PhotoSlot[] = [HERO_PHOTOS[0], HERO_PHOTOS[2], HERO_PHOTOS[3], HERO_PHOTOS[4]];

/* -------------------------------------------------------- hobbies */

export type Hobby = {
  name: string;
  photo: PhotoSlot;
  /** One or two lines, facts in Kalp's words. */
  line: string;
  /** "How it shows up in the rest of my life": rendered only once filled. */
  shows: string;
};

export const HOBBIES: readonly Hobby[] = [
  {
    name: "Swimming",
    // suggested file: beyond/swimming.webp
    photo: { alt: "", label: "Photo: me swimming, or on the pool deck" },
    line: "I love swimming.",
    // fact from the brief + résumé (lifeguard and swim instructor, City of Toronto, since January 2023)
    shows: "It turned into a job: I've been a lifeguard and swim instructor with the City of Toronto since 2023.",
  },
  {
    name: "Tennis",
    // suggested file: beyond/tennis.webp
    photo: { alt: "", label: "Photo: me on the tennis court" },
    line: "I love playing tennis.",
    shows: "TODO(Kalp): how tennis shows up in the rest of your life.",
  },
  {
    name: "Sim racing",
    // suggested file: beyond/sim-racing.webp
    photo: { alt: "", label: "Photo: my sim racing rig" },
    line: "Really into sim racing.",
    shows: "TODO(Kalp): how sim racing shows up in the rest of your life.",
  },
  {
    name: "Clash Royale",
    // suggested file: beyond/clash-royale.webp (a screenshot of your profile works)
    photo: { alt: "", label: "Screenshot: my Clash Royale profile" },
    line: "Ten years in, 14K trophies.",
    // fact from projects.json (emotes tagline)
    shows: "It's why I built the Emote Detector: webcam gestures that fire Clash Royale emotes.",
  },
  {
    name: "Reselling",
    // suggested file: beyond/kk-sneaks.webp
    photo: { alt: "", label: "Photo: KK Sneaks, sneakers and streetwear" },
    line: "Sneakers and streetwear, as KK Sneaks. I love the hunt.",
    shows: "TODO(Kalp): how reselling shows up in the rest of your life.",
  },
];

/* ------------------------------------------------ made for people */

export type Made = { slug: string; name: string; tagline: string; image: PhotoSlot; photo: PhotoSlot; href: string; linkLabel: string };

function project(slug: string) {
  const p = loadProjects().find((x) => x.slug === slug);
  if (!p) throw new Error(`projects.json has no ${slug}`);
  return p;
}

function made(slug: string, cover: string, coverAlt: string, photo: PhotoSlot, linkLabel: string): Made {
  const p = project(slug);
  const href = p.type === "app" && p.url ? p.url : `/projects/${slug}`;
  return { slug, name: p.name, tagline: p.tagline, image: { src: cover, alt: coverAlt, label: p.name }, photo, href, linkLabel };
}

/**
 * Real images and the registry's own taglines. `photo`, once filled, replaces
 * the project picture (e.g. the keychain on Yash's keys).
 */
export const MADE_FOR_PEOPLE: readonly Made[] = [
  made(
    "porsche-pcb-keychain",
    "/images/covers/porsche-pcb-keychain.webp",
    "KiCad renders of the keychain board, front and back: a green PCB with a Porsche silhouette cut through it and a USB-C plug at one end",
    // suggested file: beyond/keychain.webp
    { alt: "", label: "Photo: the finished keychain" },
    "Read the case study",
  ),
  made(
    "plantit",
    "/images/covers/plantit.webp",
    "The Plant It sign-in screen on a green gradient",
    // suggested file: beyond/plantit.webp
    { alt: "", label: "Photo: the waterer with a plant" },
    "Open Plant It",
  ),
  made(
    "emotes",
    "/images/covers/emotes.webp",
    "The Emote Detector page: three gesture icons, thumbs up, flex and yawn, over the camera frame",
    // suggested file: beyond/emotes.webp
    { alt: "", label: "Photo: me playing with the Emote Detector" },
    "Try the Emote Detector",
  ),
];

/* ---------------------------------------------- showing up for people */

/*
  PHOTOS HERE MUST NOT SHOW PATIENTS, RESIDENTS, FAMILIES OR STUDENTS.
  Hospice and hospital photos: the building, a sign, or Kalp's own badge or
  lanyard only. Tutoring and chess: materials, boards, or Kalp himself; no
  students' faces (many are minors).
*/
export type ShowingUp = { entry: OutsideEntry; photo: PhotoSlot };

function outside(slug: string): OutsideEntry {
  const e = OUTSIDE.find((x) => x.slug === slug);
  if (!e) throw new Error(`lib/outside.ts has no ${slug}`);
  return e;
}

export const SHOWING_UP: readonly ShowingUp[] = [
  // suggested file: beyond/hospice-vaughan.webp
  { entry: outside("hospice-vaughan"), photo: { alt: "", label: "Photo: Hospice Vaughan, or my volunteer badge (no residents)" } },
  // suggested file: beyond/lhsc.webp
  { entry: outside("lhsc-victoria"), photo: { alt: "", label: "Photo: Victoria Hospital, or my volunteer badge (no patients)" } },
  // suggested file: beyond/tutoring.webp
  { entry: outside("ipro-tutoring"), photo: { alt: "", label: "Photo: my tutoring setup (no students)" } },
  // suggested file: beyond/chess.webp
  { entry: outside("tdsb-chess-league"), photo: { alt: "", label: "Photo: the boards at a tournament (no students' faces)" } },
];

/* ---------------------------------------------- shelf and headphones */

export const SHELF: { reading: readonly Book[]; recentlyRead: readonly Book[]; favourites: readonly Book[] } = {
  reading: READING,
  recentlyRead: RECENTLY_READ,
  favourites: FAVOURITES,
};

export const HEADPHONES: readonly Track[] = PLAYLIST;

/** Kalp's own line about books or music; not rendered until written. */
export const SHELF_LINE = "TODO(Kalp): optional line about what you read or listen to.";

/** Every photo slot on the page, for the tests and the hand-off list. */
export const ALL_SLOTS: readonly PhotoSlot[] = [
  ...HERO_PHOTOS,
  ...HOBBIES.map((h) => h.photo),
  ...MADE_FOR_PEOPLE.flatMap((m) => [m.image, m.photo]),
  ...SHOWING_UP.map((s) => s.photo),
];
