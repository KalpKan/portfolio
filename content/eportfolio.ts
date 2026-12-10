import type { StaticImageData } from "next/image";
import headshot from "@/public/eportfolio/kalp-headshot.webp";
import team from "@/public/eportfolio/clarity-team.webp";
import cvPreview from "@/public/eportfolio/cv-1.webp";
import execPreview from "@/public/eportfolio/exec-1.webp";
import reflPreview from "@/public/eportfolio/refl-1.webp";
import deckTitle from "@/public/eportfolio/deck-slide-01.webp";
import deckAgenda from "@/public/eportfolio/deck-slide-02.webp";
import siteHome from "@/public/images/projects/clarity/site-home.webp";
import siteDevice from "@/public/images/projects/clarity/site-device.webp";
import siteTimeline from "@/public/images/projects/clarity/site-timeline.webp";

/*
  Med Sci 4000E ePortfolio (kalpkan.com/eportfolio). Every page reads its
  words from here, so the tests can check every artifact link and every tab.

  Sources, facts only (2026-12-03): Kalp's formal reflection infographic
  "From a rendering to a real build", the Clarity executive summary, the
  Clarity team site (~/projects/clarity content/*.json), the General résumé,
  lib/site.ts, lib/research.ts and lib/outside.ts. The personal, reflective
  passages are drafts in Kalp's voice for him to edit before he submits; the
  hand-off report lists every one of them.

  Course framing: the guidebook's three principles, inquiry, reflection and
  integration (Eynon & Gambino, 2017), each owned by one tab.
*/

export const EP_BASE = "/eportfolio";

export type Tab = { href: string; label: string; principle?: Principle };
export type Principle = "Inquiry" | "Reflection" | "Integration";

export const TABS: readonly Tab[] = [
  { href: "/eportfolio", label: "Profile" },
  { href: "/eportfolio/clarity", label: "CEL Project", principle: "Inquiry" },
  { href: "/eportfolio/reflection", label: "Learning & Reflection", principle: "Reflection" },
  { href: "/eportfolio/goals", label: "Goals", principle: "Integration" },
  { href: "/eportfolio/beyond", label: "Beyond the Classroom" },
  { href: "/eportfolio/bibliography", label: "Bibliography" },
];

export const COURSE = "Med Sci 4000E · Western University · 2026 to 2027";

export type Img = { src: StaticImageData; alt: string; caption?: string };

/* ------------------------------------------------------------ profile */

export const PROFILE = {
  name: "Kalp Kansara",
  role: "Fourth-year Medical Sciences student, Western University",
  program: "BMSc, Honours Double Major in Physiology and Interdisciplinary Medical Sciences, 2023 to 2027",
  portrait: {
    src: headshot,
    alt: "Head-and-shoulders photo of Kalp Kansara in a light blue hoodie against a plain grey wall",
  } satisfies Img,
  /** DRAFT (Kalp to edit). */
  statement: [
    "I want to become a physician-scientist in neurotech: building tools that read and repair the brain, and getting them safely to patients.",
    "Most of what I know I learned by building things: a two-channel EEG from the analog front end up, a wearable for freezing of gait in Parkinson's, and the apps on this site. My research at the University Health Network is on whether brain implants stay safe inside an MRI. I've also been tutoring since high school, and teaching is still one of my favourite things to do.",
    "Med Sci 4000E is teaching me the part building alone never did: working with a team and a real partner to take a device idea toward the people it is for.",
  ],
  cv: {
    href: "/eportfolio/Kalp_Kansara_CV.pdf",
    preview: { src: cvPreview, alt: "First page of Kalp Kansara's one-page CV" } satisfies Img,
    note: "One page, updated November 2026.",
  },
};

export type Accomplishment = { title: string; detail: string };
export type AccomplishmentGroup = { heading: string; items: readonly Accomplishment[] };

export const ACCOMPLISHMENTS: readonly AccomplishmentGroup[] = [
  {
    heading: "Academic",
    items: [
      { title: "Dean's Honor List, 2023 to 2026", detail: "Every year of my Honours Double Major in Physiology and Interdisciplinary Medical Sciences." },
      {
        title: "Co-first author, systematic review (in review)",
        detail: "Neuromodulation (deep brain stimulation, TMS and tDCS) for spinocerebellar ataxia, with the University Health Network. Written and in review.",
      },
      {
        title: "Contributing author, PROTACs textbook chapter",
        detail: "Drafted and revised a subsection on PROTAC mechanisms from the primary literature, Apple Academic Press.",
      },
    ],
  },
  {
    heading: "Professional",
    items: [
      {
        title: "Undergraduate research assistant, NeuroImprint Lab, UHN",
        detail:
          "Since October 2025 at Toronto Western Hospital: MRI safety testing of deep brain stimulation and stereo-EEG implants, and segmenting focused-ultrasound lesions on patient MRI for an essential tremor study.",
      },
      {
        title: "CTO, Clarity",
        detail: "In our Med Sci 4000E team's business plan I lead hardware and product, and I built our Project Implementation Plan website.",
      },
      {
        title: "Lifeguard and swim instructor, City of Toronto",
        detail: "Since January 2023. National Lifeguard with Standard First Aid and CPR-C.",
      },
    ],
  },
  {
    heading: "Extracurricular",
    items: [
      { title: "Director of Lab and Research, Western iGEM", detail: "Helping launch Western's team for the international synthetic biology competition." },
      { title: "Tutor since 2019", detail: "One student at a time: English, math and science." },
      {
        title: "Hospice Vaughan and LHSC Victoria Hospital",
        detail: "Front desk and residence volunteer at the hospice since June 2025; Helping Hand volunteer at Victoria Hospital since June 2026.",
      },
      {
        title: "Things I've built",
        detail: "A two-channel EEG, the UnPark freezing-of-gait wearable, and the apps on kalpkan.com.",
      },
    ],
  },
];

/** Outside the course: the personal side of the landing page. */
export const OUTSIDE_CLASS =
  "Away from a desk I swim and play tennis, and I'm really into sim racing. Right now I'm reading A Brief History of Time.";

/** The three principles, in Kalp's words, with where each one lives. DRAFT. */
export const PRINCIPLES: readonly { name: Principle; text: string; href: string; where: string }[] = [
  {
    name: "Inquiry",
    text: "Working on a real problem, asking questions, and changing the approach as the answers come in.",
    href: "/eportfolio/clarity",
    where: "CEL Project",
  },
  {
    name: "Reflection",
    text: "Looking back at what happened, questioning what I assumed, and saying what I'll do differently.",
    href: "/eportfolio/reflection",
    where: "Learning & Reflection",
  },
  {
    name: "Integration",
    text: "Connecting this course to my other courses, my research, my extracurriculars and where I want to go.",
    href: "/eportfolio/goals",
    where: "Goals",
  },
];

/* ------------------------------------------------------------ clarity */

export const CLARITY = {
  /** DRAFT intro. */
  intro: [
    "Clarity is my Med Sci 4000E capstone, in the Industry/Entrepreneurship stream. Four of us, Kathryn, Jessie, Vitalina and me, are working with Dr. Aaron Fenster at Robarts Research Institute.",
    "The problem: a hot, swollen joint in someone with arthritis can be a flare, a fluid build-up or a bleed into the joint, and from the outside they look the same. Telling them apart today means a specialist, a needle or an MRI. Clarity is a knee sleeve that combines 3D ultrasound with near-infrared and temperature sensing, so a nurse, physiotherapist or rural family physician could tell a bleed from inflammation in the same visit.",
    "We are at the concept and plan stage. The prototype gets built in January and February, and we pitch in April 2027.",
  ],
  team: {
    src: team,
    alt: "The four Clarity team members in business clothes, standing together in a bright atrium at Western University",
    caption: "The four of us at Western. Photo from the Clarity team site.",
  } satisfies Img,
  /** Course terms, defined in plain words (rubric: course content). DRAFT. */
  terms: [
    {
      term: "Community-engaged learning (CEL)",
      text: "The project is set by a real partner with a real need, and the work answers to what they need, not only to a marking sheet. Our partner is Dr. Fenster, whose lab develops 3D ultrasound; we meet him every Monday at Robarts.",
    },
    {
      term: "Project Implementation Plan (PIP)",
      text: "Our plan for the year: aim and objectives, a timeline worked backward from every deadline, risks and contingencies, and our team charter. We published it as a website.",
    },
    {
      term: "Team charter",
      text: "The rules we agreed on in September: weekly meetings, who plays which role, how we settle disagreements, and that every deliverable is finished three days before it is due.",
    },
  ],
  /** Kalp's roles, from the charter and the executive summary. */
  role: "On our team charter my role is devil's advocate: I argue the other side of every major decision so weak assumptions get tested before they reach Dr. Fenster. In our business plan I'm the CTO, leading hardware and product.",
};

export type Artifact = {
  id: string;
  title: string;
  /** Format line, e.g. "PDF · 2 pages". */
  format: string;
  date: string;
  image: Img;
  /** Extra pictures (gallery). */
  more?: readonly Img[];
  /**
   * A team document (Kalp, 2026-12-10: "Don't allow the downloading of team
   * files"): shown as a preview only, with no link to the file, and this note.
   */
  teamPreview?: string;
  /** Why it is here and what it shows (DRAFT, Kalp to edit). */
  why: string;
  shows: string;
  links: readonly { label: string; href: string }[];
  /** Bibliography key, so every artifact is cited. */
  cite: string;
};

export const ARTIFACTS: readonly Artifact[] = [
  {
    id: "pip-site",
    title: "Project Implementation Plan website",
    format: "Website",
    date: "October to December 2026",
    image: {
      src: siteHome,
      alt: "Opening screen of the Clarity team site: the headline beside a line drawing of a knee with two compartments marked, bleed and inflammation",
      caption: "Opening screen of the PIP site.",
    },
    more: [
      {
        src: siteTimeline,
        alt: "The Clarity timeline from September 2026 to April 2027, with course deadlines as diamonds and team milestones as bars",
        caption: "The timeline, worked backward from each course deadline.",
      },
      {
        src: siteDevice,
        alt: "The device section of the Clarity site: concept renderings of a grey knit knee sleeve",
        caption: "Concept renderings of the sleeve. Not a built device.",
      },
    ],
    why: "This is our PIP, the plan the whole project runs on, and the piece of Clarity I built myself: the site, its layout and its animations, using what I'd learned from my own software projects.",
    shows: "The scope and objectives, the timeline, the risks, the team charter and our open questions, all in one place our partner can check every week. It also shows the hand-off I write about below: my teammates wrote the content and I implemented it.",
    links: [{ label: "Visit the site", href: "https://clarity-murex-nine.vercel.app" }],
    cite: "Medeiros, Chao, Batig, & Kansara, 2026",
  },
  {
    id: "exec-summary",
    title: "Executive summary, BerQ RNG Business Plan Competition",
    format: "Team document · preview of page 1 of 2",
    date: "November 2026",
    image: { src: execPreview, alt: "Preview of the first page of the Clarity executive summary for the BerQ RNG Business Plan Competition 2027" },
    teamPreview: "A team document, shown here as a preview only.",
    why: "I found this competition through what I knew of the venture capital space, as a way to fund a better prototype. It is also the clearest example of the planning mistake I reflect on: we found it with two days or less to apply.",
    shows: "Clarity written as a business: the problem, the product, the market, operations, the team and the financials. Writing it was my first time putting a device idea into those terms.",
    links: [],
    cite: "Kansara, Medeiros, Chao, & Batig, 2026",
  },
  {
    id: "reflection",
    title: "Formal reflection: From a rendering to a real build",
    format: "Infographic · PDF · 1 page",
    date: "November 2026",
    image: { src: reflPreview, alt: "The reflection infographic: three columns for strengths and an area for growth, then a team-structure section, a then-now-next timeline and one strategy" },
    why: "My first formal reflection of the course. It is the first of the two reflections I showcase on the Learning & Reflection page.",
    shows: "What I did well, where I fell short, an assumption about teamwork that turned out to be wrong, and the one strategy I committed to because of it.",
    links: [
      { label: "Open the PDF", href: "/eportfolio/Reflection_Infographic.pdf" },
      { label: "Read the context", href: "/eportfolio/reflection#showcase" },
    ],
    cite: "Kansara, 2026b",
  },
  {
    id: "pitch-deck",
    title: "Pitch deck, in progress",
    format: "Team document · preview of 2 slides",
    date: "November 2026 to April 2027",
    image: { src: deckTitle, alt: "Title slide of the Clarity pitch deck: the word Clarity, large, with the line Joint Inflammation, Measured" },
    // Only finished slides: the title and the agenda. The rest still hold
    // placeholder text, so they are not shown.
    more: [{ src: deckAgenda, alt: "Agenda slide listing ten sections from Company Overview to The Ask" }],
    teamPreview: "A team document, shown here as a preview only. The rest of the deck is still being built.",
    why: "The deck we will pitch with. I'm including it now, before it is finished, so the final portfolio can show how it changed.",
    shows: "The structure and look of our pitch: the title and the ten sections we will cover, from the company overview to the ask.",
    links: [],
    cite: "Medeiros, Kansara, Chao, & Batig, 2026",
  },
];

/** What Kalp learned, with a specific example each (outline bullets, DRAFT). */
export const LEARNED: readonly { skill: string; example: string }[] = [
  {
    skill: "Planning backward from deadlines",
    example: "The PIP had us build our timeline by working backward from each course deadline. I also learned what that kind of plan misses: funding was not on it.",
  },
  {
    skill: "Finding and asking for funding",
    example: "I used my exposure to the venture capital space to find pitch competitions that could pay for a better prototype, and we applied to the BerQ RNG Business Plan Competition.",
  },
  {
    skill: "Writing a device as a business",
    example: "The executive summary made us explain the market, the price, the regulatory path and the break-even point, not only the science.",
  },
  {
    skill: "Building for a team",
    example: "I built the PIP website and its animations from what my teammates wrote, with skills from my own software and hardware projects.",
  },
  {
    skill: "Arguing the other side",
    example: "As devil's advocate on our charter, I push back on major decisions before they reach Dr. Fenster.",
  },
  {
    skill: "Teaching the tools",
    example: "I've started helping my teammates learn 3D modelling, so the build is not only mine.",
  },
];

/** "What went well", from the reflection's two strengths. DRAFT. */
export const WENT_WELL: readonly string[] = [
  "Funding. My exposure to the venture capital space helped me find pitch competitions that could fund a better, more effective prototype.",
  "The technical build. I built our PIP website and its animations with skills from my own software and hardware projects, and the team has a plan our partner can open every week.",
];

/** "If I could do this project again", the required prompt. DRAFT. */
export const DO_DIFFERENTLY: readonly { heading: string; body: string }[] = [
  {
    heading: "Put funding on the timeline in the first week",
    body: "When we wrote our team charter we agreed to finish everything three days before it was due, and the PIP had us build our timeline backward from each deadline. Funding was not on that plan. By the time we found the BerQ RNG Business Plan Competition (Ivey and Morrissette) we had two days or less to apply, so the proposal was rushed, not everyone could contribute, and we could not follow our own three-day rule. Next time I would list the funding deadlines next to the course deadlines on the day we build the timeline, and settle much sooner with our partner what needs to get done, what the deliverables are and what is realistic.",
  },
  {
    heading: "Design together instead of splitting the work by skill",
    body: "I assumed splitting work by skill was the most efficient way to run a team project. For the PIP, my teammates wrote the content and I implemented it. It was fast, but I missed details of the project and they missed the tools we'll need to build it. I would run it as co-design from the start: shared working sessions in Onshape, Figma and KiCad, so all four of us see both the content and the tools.",
  },
];

/** Open questions and gaps in knowledge. DRAFT bullets. */
export const GAPS: readonly string[] = [
  "Can a low-cost ultrasound probe tell blood from inflammatory joint fluid in a phantom? It is one of our open questions, and the prototype depends on the answer.",
  "Which sensing mode should lead. The team decides in mid-December, so the concept can still change.",
  "The regulatory path for a medical device like this one, a Health Canada licence and an FDA 510(k). I know the names; I don't know the work yet.",
  "Pitching for funding. It is new to me and a skill I want to have.",
  "Does splitting work by strength keep each of us stuck in what we already know?",
];

/** Next steps, from the PIP timeline. */
export const NEXT_STEPS: readonly { when: string; what: string }[] = [
  { when: "Mid-December 2026", what: "Choose the primary sensing mode." },
  { when: "January 2027", what: "Start the co-design sessions with the next deliverable, all four of us in the tools." },
  { when: "January to February 2027", what: "Build the prototype: one sensing mode as a proof of concept, a guided-scan interface demo, and a form-factor model." },
  { when: "Early March 2027", what: "Usability test: can a first-time user finish the guided scan on their own?" },
  { when: "April 2 and April 5 to 7, 2027", what: "Final deliverable, then the pitch to Dr. Fenster and the course panel." },
];

/** Artifacts the final version will add (outline plan). */
export const PLANNED_ARTIFACTS: readonly string[] = [
  "Photos and CAD renders of the prototype as it is built, with the shared Onshape and KiCad files.",
  "Results of the March usability test.",
  "The finished pitch deck and a recording of the pitch.",
  "The second showcased reflection, from the winter term.",
];

/* --------------------------------------------------------- reflection */

/** Learning philosophy, outline bullets mapped to the guide's prompts. DRAFT. */
export const PHILOSOPHY: readonly { prompt: string; points: readonly string[] }[] = [
  {
    prompt: "How I motivate myself to learn",
    points: [
      "I learn fastest when there is something real to build and someone it is for: an EEG I can test on myself, a wearable for people with Parkinson's, a device a clinician could hold.",
      "A long-term goal I care about, getting neurotech safely to patients, makes the slow parts worth it.",
    ],
  },
  {
    prompt: "What I've learned from my peers",
    points: [
      "My Clarity teammates bring biochemistry, pharmacology, immunology and clinical thinking I don't have. When we split the work, I lost access to what they knew.",
      "Learning next to people works better for me than learning after them.",
    ],
  },
  {
    prompt: "How my approach has changed",
    points: [
      "Then: the project was an idea and a rendering to me, and my part was implementing what my teammates wrote.",
      "Now: I take a more exploratory, technical approach, look for ways to make the device real, and help my teammates learn 3D modelling.",
      "Next: design together from the start, and put outside deadlines on the timeline early.",
    ],
  },
  {
    prompt: "What I've learned about myself as a student",
    points: [
      "I'm strongest once a problem turns technical, and slower to see the planning around it.",
      "Teaching is how I check what I actually understand. I've tutored since high school and it is still one of my favourite things to do.",
    ],
  },
  {
    prompt: "A learning moment that changed how I work",
    points: [
      "Rushing the BerQ application inside our own three-day window. It showed me a rule only works if everything that matters is on the plan.",
    ],
  },
];

export const SHOWCASE: readonly { title: string; when: string; why: string; growth: string; href?: string; image?: Img }[] = [
  {
    title: "From a rendering to a real build",
    when: "Formal reflection · fall term · infographic",
    why: "I chose this one because it is where I questioned something I had believed for a long time, that splitting work by skill is the most efficient way to run a team. It names a real weakness (planning timelines) instead of a safe one, and it ends with one strategy I can be held to: co-design instead of hand-off. It links to the course outcome of collaborating effectively.",
    growth: "For the final version I'll come back to this after our first co-design sessions in January and say honestly whether the strategy worked.",
    href: "/eportfolio/Reflection_Infographic.pdf",
    image: { src: reflPreview, alt: "The reflection infographic, From a rendering to a real build" },
  },
  {
    title: "Second reflection: chosen in the winter term",
    when: "Planned · winter term",
    why: "I plan to pick a reflection written around the prototype build, so the two together show my thinking before and after we changed how the team works.",
    growth: "To be written once the reflection is chosen.",
  },
];

/* -------------------------------------------------------------- goals */

/** Current educational and career goals, point form. DRAFT. */
export const GOALS: readonly string[] = [
  "Finish my BMSc (Honours Double Major in Physiology and Interdisciplinary Medical Sciences) in April 2027.",
  "Go on to graduate study in neuroscience and keep building my research skills.",
  "Become a physician-scientist in neurotech: building tools that read and repair the brain, from brain-computer interfaces to deep brain stimulation, and getting them safely to patients.",
];

export const CAREERS: readonly string[] = [
  "Physician-scientist, with time split between patients and research.",
  "Research and development of neurotech and medical devices.",
  "Teaching, in some form, alongside either one.",
];

/** How 4000E informed those goals. DRAFT. */
export const COURSE_INFORMED: readonly string[] = [
  "Clarity is the first time I've followed a device past the build: who pays for it, what a regulator needs, and what a clinician would actually do with the answer. \"Getting them safely to patients\" used to be a phrase in my goal. This course is showing me how much work sits inside it.",
  "Working with Dr. Fenster, whose 3D ultrasound work went from his lab into a company he co-founded, shows me one real path from research to patients.",
  "My research at UHN asks whether implants stay safe in an MRI. Clarity's risk and regulatory planning asks the same kind of question from the other side: how do you show a device is safe before it reaches people?",
];

/** Transferable skills with specific examples, tied to goals. DRAFT. */
export const SKILLS: readonly { skill: string; example: string; goal: string }[] = [
  {
    skill: "Collaborating across disciplines",
    example: "Four of us from different programs on one team, and a co-design plan for working in Onshape, Figma and KiCad together.",
    goal: "Neurotech is built by clinicians, engineers and scientists in one room.",
  },
  {
    skill: "Planning backward, with every deadline on the plan",
    example: "The PIP timeline, and the BerQ application that taught me what happens when a deadline is missing from it.",
    goal: "Grant, scholarship and grad school deadlines work the same way.",
  },
  {
    skill: "Finding funding and writing for it",
    example: "Finding the BerQ RNG competition and co-writing the executive summary.",
    goal: "A physician-scientist's research runs on grants.",
  },
  {
    skill: "Building and communicating technical work",
    example: "Building the PIP website so the plan is readable by our partner and the course team.",
    goal: "Turning a device into something other people can understand and use.",
  },
  {
    skill: "Testing assumptions",
    example: "My devil's advocate role on the charter, and questioning my own split-by-skill assumption in my reflection.",
    goal: "Research and patient safety both depend on it.",
  },
];

/** How the course shaped other courses and extracurriculars. DRAFT. */
export const ELSEWHERE: readonly { where: string; text: string }[] = [
  {
    where: "Western iGEM",
    text: "As Director of Lab and Research I'm helping launch a new team that pitches project ideas to a panel of faculty judges in January. I'm bringing the backward-planned timeline and the charter from 4000E, and putting the competition's deadlines on the plan from the start.",
  },
  {
    where: "Research at UHN",
    text: "Thinking about Clarity's risks and regulatory path has changed how I see the MRI safety testing I do: it is part of the same road from a device to a patient.",
  },
  {
    where: "Building things",
    text: "It runs both ways. The PIP website came out of the skills I built making the apps on kalpkan.com, and Clarity is the first time those skills served a team instead of only me.",
  },
];

/* ------------------------------------------------------- bibliography */

/** APA 7 reference list, alphabetical. `html` allows <em> and entities only; `href` is rendered after it (a URL as itself, a file on this site as "PDF"). */
export const REFERENCES: readonly { key: string; html: string; href?: string }[] = [
  {
    key: "Apple Music, n.d.",
    html: "Apple Music. (n.d.). <em>Single artwork for &ldquo;Suffer,&rdquo; &ldquo;These Words&rdquo; and &ldquo;Sleep&rdquo;</em> [Digital images]. Apple.",
    href: "https://music.apple.com",
  },
  {
    key: "Clarity team, 2026",
    html: "Clarity team. (2026). <em>Clarity logo</em> [Logo]. Western University.",
  },
  {
    key: "Eynon & Gambino, 2017",
    html: "Eynon, B., &amp; Gambino, L. M. (2017). <em>High-impact ePortfolio practice: A catalyst for student, faculty, and institutional learning</em>. Stylus Publishing.",
  },
  {
    key: "Kansara, 2026a",
    html: "Kansara, K. (2026a). <em>Curriculum vitae</em> [Unpublished document].",
    href: "/eportfolio/Kalp_Kansara_CV.pdf",
  },
  {
    key: "Kansara, 2026b",
    html: "Kansara, K. (2026b). <em>From a rendering to a real build</em> [Infographic]. Formal reflection for Medical Sciences 4000E, Western University.",
    href: "/eportfolio/Reflection_Infographic.pdf",
  },
  {
    key: "Kansara, 2026c",
    html: "Kansara, K. (2026c). <em>Personal photographs</em> [Photographs]. Personal collection.",
  },
  {
    key: "Kansara, Medeiros, Chao, & Batig, 2026",
    html: "Kansara, K., Medeiros, K., Chao, J., &amp; Batig, V. (2026). <em>Clarity: Multimodal joint imaging at the point of care. Executive summary for the BerQ RNG Business Plan Competition 2027</em> [Unpublished manuscript]. Western University.",
  },
  {
    key: "Medeiros, Chao, Batig, & Kansara, 2026",
    html: "Medeiros, K., Chao, J., Batig, V., &amp; Kansara, K. (2026). <em>Clarity: Project implementation plan</em> [Website]. Medical Sciences 4000E, Western University.",
    href: "https://clarity-murex-nine.vercel.app",
  },
  {
    key: "Medeiros, Kansara, Chao, & Batig, 2026",
    html: "Medeiros, K., Kansara, K., Chao, J., &amp; Batig, V. (2026). <em>Clarity: Joint inflammation, measured</em> [Unpublished pitch deck in preparation]. Western University.",
  },
  {
    key: "Open Library, n.d.",
    html: "Open Library. (n.d.). <em>Book cover images</em> [Digital images]. Internet Archive.",
    href: "https://openlibrary.org",
  },
  {
    key: "Photograph of the Clarity team, 2026",
    html: "<em>Photograph of the Clarity team</em> [Photograph]. (2026). In K. Medeiros, J. Chao, V. Batig, &amp; K. Kansara, <em>Clarity: Project implementation plan</em>.",
    href: "https://clarity-murex-nine.vercel.app",
  },
  {
    key: "Portrait of Kalp Kansara, 2026",
    html: "<em>Portrait of Kalp Kansara</em> [Photograph]. (2026). Personal collection.",
  },
  {
    key: "Wells, n.d.",
    html: "Wells, E. A. (n.d.). <em>&ldquo;I think, therefore I learn&rdquo;: Student learning philosophies as tools for motivation, retention and engagement</em>. Mount Allison University.",
    href: "https://elizabethwells.ca/wp-content/uploads/2012/05/Learning-Philosophy-Article.pdf",
  },
  {
    key: "Western University, 2026",
    html: "Western University. (2026). <em>Medical Sciences 4000E assessments guidebook</em> [Unpublished course document].",
  },
];

export const IMAGE_NOTE =
  "Screenshots of the Clarity site and the slide and page previews were made by me from the team's own files in December 2026. The device pictures are the team's concept renderings, not photos of a built device.";
