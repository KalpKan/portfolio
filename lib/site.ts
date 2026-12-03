/** One song per line; `tag` shows as a small pill ("unreleased"). */
export type Track = {
  title: string;
  artist: string;
  tag?: string;
  /** Official single artwork under public/images/music (Apple Music artwork, displayed for identification; unreleased tracks keep the generated cover). */
  cover?: string;
  /** Real Spotify track link (https://open.spotify.com/track/<id>), oEmbed-verified; a double-click or Enter-on-current opens it. Empty/missing hides the "open ↗" hint and refuses to open (URL guard in MusicWindow.tsx). */
  spotifyUrl?: string;
};

/** The songs Kalp has on repeat, in the order the desk plays them. */
export const PLAYLIST: readonly Track[] = [
  { title: "Suffer", artist: "BEX", cover: "/images/music/suffer.jpg", spotifyUrl: "https://open.spotify.com/track/1rp2VekrJkaJ71HEaQUwAx" },
  { title: "These Words", artist: "Badger & Natasha Bedingfield", cover: "/images/music/these-words.jpg", spotifyUrl: "https://open.spotify.com/track/7leW1Dmvs9A4oDh9i5Qwpz" },
  { title: "Sleep", artist: "The Kid LAROI", cover: "/images/music/sleep.jpg", spotifyUrl: "https://open.spotify.com/track/0eXJqGwphplL1PYYVMIMGj" },
];

/**
 * One book on the READING widget. `cover` is the real jacket, committed under
 * public/images/reading/ (Open Library's cover API, shown for identification);
 * `url` is where a reader can go and look the book up.
 */
export type Book = {
  title: string;
  authors: string;
  cover: string;
  url: string;
  /** A short line under the title on a shelf, e.g. "13 books" for a series. */
  note?: string;
};

/** What Kalp is reading right now; the first entry is the one on the desk. */
export const READING: readonly Book[] = [
  {
    title: "A Brief History of Time",
    authors: "Stephen Hawking",
    cover: "/images/reading/a-brief-history-of-time.jpg",
    url: "https://openlibrary.org/isbn/9780553380163",
  },
];

/**
 * The three books Kalp finished most recently (older ones, such as The
 * Molecule of More, are deliberately not shown), in series order. They show as a
 * cover shelf in the Reading window, the phone sheet and the terminal's
 * /about/reading.md, never on the desk widget; the shelf hides while empty.
 */
export const RECENTLY_READ: readonly Book[] = [
  {
    title: "Red Rising",
    authors: "Pierce Brown",
    cover: "/images/reading/red-rising.jpg",
    url: "https://openlibrary.org/isbn/9780345539786",
  },
  {
    title: "Golden Son",
    authors: "Pierce Brown",
    cover: "/images/reading/golden-son.jpg",
    url: "https://openlibrary.org/isbn/9780345539816",
  },
  {
    title: "Morning Star",
    authors: "Pierce Brown",
    cover: "/images/reading/morning-star.jpg",
    url: "https://openlibrary.org/isbn/9780345539847",
  },
];

/**
 * Kalp's three favourite books: exactly three slots on the "Favourites" shelf
 * of the Reading window, the phone sheet and /about/reading.md (hidden while
 * empty). A Series of Unfortunate Events stands for the whole series (13 books),
 * so its jacket is book 1, The Bad Beginning, and `url` is that book's page.
 */
export const FAVOURITES: readonly Book[] = [
  {
    title: "Surely You're Joking, Mr. Feynman!",
    authors: "Richard P. Feynman",
    cover: "/images/reading/surely-youre-joking-mr-feynman.jpg",
    url: "https://openlibrary.org/isbn/9780393316049",
  },
  {
    title: "A Series of Unfortunate Events",
    authors: "Lemony Snicket",
    note: "13 books",
    cover: "/images/reading/a-series-of-unfortunate-events.jpg",
    url: "https://openlibrary.org/isbn/9780060283124",
  },
  {
    title: "The Stranger",
    authors: "Albert Camus",
    cover: "/images/reading/the-stranger.jpg",
    url: "https://openlibrary.org/isbn/9780679720201",
  },
];

/**
 * One hobby, as a card in the Hobbies window (a pinboard of photos), a row on
 * the phone sheet and the terminal's /hobbies/<slug>.md.
 *
 *  - slug:  names /hobbies/<slug>.md and picks the drawn art
 *           (components/kalpos/HobbyGlyph) used while there is no photo.
 *  - line:  Kalp's own sentence or two. Only facts he has given.
 *  - photo: a real picture. Drop the file at public/images/hobbies/<slug>.webp
 *           (scripts/hobby-photos.mjs makes one from ~/Desktop/eportfolio-photos)
 *           and add `photo: { src: "/images/hobbies/<slug>.webp", alt: "..." }`.
 *           Without it the card shows the drawn art on its own colour.
 *  - stats: small stickers on the picture. Facts only, never a repeat of `line`.
 *  - link:  one link under the line (opens in a new tab).
 *  - more:  an optional extra line in Kalp's words; renders only when filled.
 */
export type Hobby = {
  slug: HobbyGlyphId;
  name: string;
  line: string;
  photo?: { src: string; alt: string };
  stats?: readonly string[];
  link?: { label: string; href: string };
  more?: string;
};
export type HobbyGlyphId = "swimming" | "tennis" | "sim-racing" | "clash-royale" | "reselling";

/** What Kalp does when he is not at the desk. */
export const HOBBIES: readonly Hobby[] = [
  {
    slug: "swimming",
    name: "Swimming",
    line: "I love swimming. It turned into a job: lifeguard and swim instructor with the City of Toronto.",
    stats: ["lifeguarding since Jan 2023"],
    // TODO(Kalp): an extra line in your own words, if you want one.
    more: "",
  },
  {
    slug: "clash-royale",
    name: "Clash Royale",
    line: "Ten years in. I built the Emote Detector because of it.",
    photo: {
      src: "/images/hobbies/clash-royale.webp",
      alt: "Screenshot of the Emote Detector, the Clash Royale web app I built: a dark page with the title, a Start camera button and three gestures, Thumbs Up, Goblin Muscle and Princess Yawn",
    },
    stats: ["14K trophies"],
    link: { label: "emotes.kalpkan.com", href: "https://emotes.kalpkan.com" },
    // TODO(Kalp): an extra line in your own words, if you want one.
    more: "",
  },
  {
    slug: "tennis",
    name: "Tennis",
    line: "I love playing tennis.",
    // TODO(Kalp): an extra line in your own words, if you want one.
    more: "",
  },
  {
    slug: "sim-racing",
    name: "Sim racing",
    line: "Really into sim racing.",
    // TODO(Kalp): an extra line in your own words, if you want one.
    more: "",
  },
  {
    slug: "reselling",
    name: "Reselling",
    line: "Clothing and shoes. I love the hunt. KK Sneaks is my resale side business: sneakers and streetwear on StockX, eBay and Marketplace.",
    stats: ["selling since 2019", "$10K+ in sales"],
    // TODO(Kalp): an extra line in your own words, if you want one.
    more: "",
  },
];

/**
 * Hub identity, copy and links. Every optional field renders nothing while it
 * is empty, so Kalp can fill these in later with a one-line edit and a push:
 * no code change is needed (STATUS.md H6).
 *
 *  - note:      the yellow NOTE widget on the desk (and the phone note).
 *  - tagline:   the one-line identity under the name (About window, phone).
 *  - resumeUrl: the menubar "Résumé ↓" pill, the dock PDF tile and the About
 *               link; all hidden while empty.
 *  - photo:     a path under /public for the desk photo frame (a 640×640 WebP,
 *               public/images/kalp/desk.webp); the striped "photo of Kalp"
 *               placeholder shows while empty.
 *  - portrait:  a path under /public for the small portrait beside the bio in
 *               the About window (a 3:4 WebP, 720 px tall); hidden while empty.
 *  - playlist:  the songs on repeat: the NOW PLAYING widget, the ♪ desk icon,
 *               the dock Music tile and the Music window; all hidden while
 *               the list is empty. One `{ title, artist, tag? }` per song; the
 *               first entry is what the desk plays first. `nowPlaying` is a
 *               getter on the first entry for anything that still reads it.
 *  - musicTitle: the heading of the Music window ("On repeat").
 *  - reading:   the books on the READING widget and the Reading window; the
 *               widget, the window, the phone row and the terminal's
 *               /about/reading.md all hide while the list is empty.
 *  - recentlyRead: the cover shelf under the current book in the Reading
 *               window, the phone sheet and /about/reading.md; hidden while
 *               empty. The desk widget never shows it.
 *  - favourites: the three favourite books, a second shelf under Recently read
 *               in the same three places; hidden while empty.
 *  - hobbies:   the Hobbies window, the phone sheet and the terminal's
 *               /hobbies/<slug>.md; the folder badge counts them.
 *  - contact:   email / GitHub handle or URL / LinkedIn handle or URL.
 */
export const SITE = {
  name: "Kalp Kansara",
  url: "https://kalpkan.com",
  repo: "https://github.com/KalpKan/portfolio",
  note: "Hi, I'm Kalp. I want to become a physician-scientist in neurotech, building tools that read and repair the brain, from brain–computer interfaces to deep brain stimulation, and bringing them safely to patients.",
  tagline: "Western University. I build things that measure something real.",
  resumeUrl: "",
  /** Kalp's Med Sci 4000E ePortfolio (app/eportfolio): one quiet link in the About window; hidden while empty. */
  eportfolio: "/eportfolio",
  photo: "/images/kalp/desk.webp",
  portrait: "/images/kalp/about.webp",
  musicTitle: "On repeat",
  playlist: PLAYLIST,
  reading: READING,
  recentlyRead: RECENTLY_READ,
  favourites: FAVOURITES,
  hobbies: HOBBIES,
  /** The first song of the playlist (empty strings while the list is empty). */
  get nowPlaying(): NowPlaying {
    return PLAYLIST[0] ?? { title: "", artist: "" };
  },
  contact: {
    email: "Kalpkansara123@gmail.com",
    github: "https://github.com/KalpKan",
    linkedin: "https://www.linkedin.com/in/kalp-kansara123/",
  },
} as const;

export type Contact = { email: string; github: string; linkedin: string };
export type NowPlaying = { title: string; artist: string };

/** The subset of SITE the KalpOS components read (tests pass their own). */
export type SiteConfig = {
  name: string;
  note: string;
  tagline: string;
  resumeUrl: string;
  /** Optional; the About window's ePortfolio link, hidden while empty. */
  eportfolio?: string;
  photo: string;
  /** Optional so older fixtures that only set photo still type-check. */
  portrait?: string;
  nowPlaying: NowPlaying;
  /** Optional so older fixtures that only set nowPlaying still type-check. */
  playlist?: readonly Track[];
  musicTitle?: string;
  /** Optional so older fixtures still type-check; empty hides the widget. */
  reading?: readonly Book[];
  /** Optional; empty hides the Recently read shelf. */
  recentlyRead?: readonly Book[];
  /** Optional; empty hides the Favourites shelf. */
  favourites?: readonly Book[];
  /** Optional so older fixtures still type-check; empty is the Hobbies empty state. */
  hobbies?: readonly Hobby[];
  contact: Contact;
};

/**
 * The songs a component should show: the playlist when one is set, else the
 * single nowPlaying track (when it has a title), else nothing.
 */
export function playlistOf(site: Pick<SiteConfig, "nowPlaying" | "playlist">): readonly Track[] {
  if (site.playlist) return site.playlist;
  return site.nowPlaying?.title ? [site.nowPlaying] : [];
}
